// Room: Durable Object that hosts a multiplayer trivia game.
// Hibernatable WS so the DO sleeps between messages.
//
// Phases: lobby → category → voting (optional) → ready → countdown →
//         question → reveal → scoreboard → (question | game_over) → lobby
//
// Anti-cheat: full question objects (including `correct`) stay in
// state.storage. No outbound message except `question_result` carries
// correctIndex. Choice order is shuffled once per question server-side
// and the correct index is remapped to the shuffled order.

import {
  CATEGORY_IDS,
  MAX_CLIENTS,
  PHASE,
  QUESTION_COUNT,
  TIMING,
} from '../../shared/protocol.js';
import { sanitizeNickname, sanitizeChoiceIndex } from './sanitize.js';

const COLOR_PALETTE_SIZE = 10;

// ---------------------------------------------------------------------------
// Seeded RNG + shuffle (deterministic from game seed)
// ---------------------------------------------------------------------------

/** mulberry32 PRNG */
function mulberry32(a) {
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Normalize a nominations payload from storage (JSON keys are strings).
 * @param {unknown} raw
 * @returns {Object<string, string[]>}
 */
function normalizeNominations(raw) {
  const out = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw)) {
    if (!Array.isArray(v)) continue;
    const ids = v
      .filter((x) => typeof x === 'string' && CATEGORY_IDS.includes(x))
      .slice(0, 2);
    if (ids.length) out[String(k)] = ids;
  }
  return out;
}

/** Fisher-Yates shuffle copy using rng(). */
function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

/**
 * Scoring (exact):
 *   speed = 1000 * (0.5 + 0.5 * (remainingMs / questionMs))
 *   streakBonus = min(200, 50 * streak)   // streak BEFORE this question
 *   points = round(speed) + streakBonus
 * wrong/timeout: 0
 */
function scoreForAnswer(remainingMs, questionMs, streakBefore) {
  const clamped = Math.max(0, Math.min(remainingMs, questionMs));
  const speed = 1000 * (0.5 + 0.5 * (clamped / questionMs));
  const streakBonus = Math.min(200, 50 * Math.max(0, streakBefore));
  return Math.round(speed) + streakBonus;
}

export class Room {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    // Instance caches (lazy-loaded from storage). Wiped on hibernation.
    this.code = null;
    this.phase = null;
    this.hostId = null;
    this.nextId = null;
    this.players = null;
    this.resumeTokens = null;
    this.category = null;
    this.vote = null;
    /** @type {Object<string, string[]>|null} playerId -> up to 2 category ids */
    this.nominations = null;
    this.game = null;
    this.questions = null;
    this.answers = null;
    this.inProgress = null;
    this.timers = null;
    // Last reveal payload (question_result fields only). Survives hibernation
    // so mid-reveal reconnects can rebuild the reveal UI.
    this.lastReveal = null;
  }

  // -------------------------------------------------------------------------
  // HTTP + WS upgrade
  // -------------------------------------------------------------------------

  async fetch(request) {
    const url = new URL(request.url);

    // Internal init: POST /init { code }
    if (url.pathname.endsWith('/init') && request.method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const code = String(body.code || '').toUpperCase();
      const existing = await this.state.storage.get('code');
      if (existing) {
        // Already live - treat as collision so the worker retries a new code.
        return new Response(JSON.stringify({ ok: false, taken: true }), {
          status: 409,
          headers: { 'content-type': 'application/json' },
        });
      }
      await this.state.storage.put('code', code);
      await this.state.storage.put('phase', PHASE.LOBBY);
      await this.state.storage.put('inProgress', false);
      await this.state.storage.put('nextId', 1);
      await this.state.storage.put('players', {});
      await this.state.storage.put('resumeTokens', {});
      await this.state.storage.put('timers', []);
      this.code = code;
      this.phase = PHASE.LOBBY;
      this.nextId = 1;
      this.players = {};
      this.resumeTokens = {};
      this.inProgress = false;
      this.timers = [];
      await this.scheduleTimer(Date.now() + TIMING.IDLE_TTL_MS, 'idle');
      return new Response(JSON.stringify({ ok: true }), {
        headers: { 'content-type': 'application/json' },
      });
    }

    if (request.headers.get('Upgrade') !== 'websocket') {
      return new Response('expected websocket', { status: 426 });
    }

    await this.ensureLoaded();

    if (this.code === null) {
      return jsonErr('room not initialized', 404);
    }

    const livePlayers = this.playerList();

    // Resume path: ?resumeToken=
    const resumeToken = url.searchParams.get('resumeToken') || '';
    const queryName = url.searchParams.get('name') || '';

    let playerId = null;
    let sessionId = crypto.randomUUID();
    let color = 0;

    const resumed = resumeToken && this.resumeTokens[resumeToken] != null
      ? this.players[this.resumeTokens[resumeToken]]
      : null;

    if (resumed) {
      playerId = resumed.id;
      color = resumed.color;
      // H2: close every other socket for this player before marking connected,
      // so their close handlers see a remaining socket and do not purge them.
      for (const other of this.state.getWebSockets()) {
        const m = other.deserializeAttachment() || {};
        if (m.playerId === playerId) {
          try {
            other.close(1000, 'resumed');
          } catch {
            /* ignore */
          }
        }
      }
      // Rotate resume token.
      delete this.resumeTokens[resumeToken];
      const newToken = crypto.randomUUID();
      resumed.resumeToken = newToken;
      resumed.sessionId = sessionId;
      resumed.connected = true;
      resumed.disconnectedAt = null;
      this.resumeTokens[newToken] = playerId;
      if (queryName) {
        resumed.name = sanitizeNickname(queryName, resumed.name);
      }
    } else {
      // Fresh join: allocate id + color.
      if (livePlayers.length >= MAX_CLIENTS) {
        return jsonErr('room full', 409);
      }
      playerId = this.nextId;
      this.nextId += 1;
      await this.state.storage.put('nextId', this.nextId);

      const usedColors = new Set(livePlayers.map((p) => p.color));
      color = 0;
      while (color < COLOR_PALETTE_SIZE && usedColors.has(color)) color += 1;
      if (color >= COLOR_PALETTE_SIZE) color = 0;

      const newToken = crypto.randomUUID();
      const name = sanitizeNickname(queryName, `anon${playerId}`);
      this.players[playerId] = {
        id: playerId,
        name,
        color,
        score: 0,
        streak: 0,
        ready: false,
        connected: true,
        resumeToken: newToken,
        sessionId,
        lastAnswerAt: 0,
        disconnectedAt: null,
      };
      this.resumeTokens[newToken] = playerId;
      if (this.hostId == null) {
        this.hostId = playerId;
      }
    }

    await this.persistPlayers();

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.state.acceptWebSocket(server);
    server.serializeAttachment({
      playerId,
      sessionId,
      color: this.players[playerId].color,
    });

    // Broadcast join only for brand-new players (not resumes).
    if (!resumed) {
      this.broadcastExcept(playerId, {
        type: 'player_joined',
        player: this.publicPlayer(this.players[playerId]),
      });
      this.broadcastState();
    } else {
      this.broadcast({
        type: 'player_updated',
        player: this.publicPlayer(this.players[playerId]),
      });
    }

    // Send welcome after accept so the socket is live.
    queueMicrotask(() => {
      try {
        this.sendWelcomeWithResume(server, playerId, sessionId);
      } catch {
        /* ignore */
      }
    });

    return new Response(null, { status: 101, webSocket: client });
  }

  // -------------------------------------------------------------------------
  // WebSocket handlers
  // -------------------------------------------------------------------------

  async webSocketMessage(ws, msg) {
    let data;
    try {
      data = JSON.parse(msg);
    } catch {
      return;
    }
    if (!data || typeof data.type !== 'string') return;

    const meta = ws.deserializeAttachment() || {};
    const playerId = meta.playerId;
    if (playerId == null) return;

    await this.ensureLoaded();
    const player = this.players[playerId];
    if (!player) return;

    switch (data.type) {
      case 'hello': {
        if (typeof data.name === 'string' && data.name.trim()) {
          player.name = sanitizeNickname(data.name, player.name);
          await this.persistPlayers();
          this.broadcast({
            type: 'player_updated',
            player: this.publicPlayer(player),
          });
        }
        try {
          this.sendWelcomeWithResume(ws, playerId, player.sessionId);
        } catch {
          /* ignore */
        }
        break;
      }
      case 'set_nickname': {
        const name = sanitizeNickname(data.name, player.name);
        player.name = name;
        await this.persistPlayers();
        this.broadcast({
          type: 'player_updated',
          player: this.publicPlayer(player),
        });
        break;
      }
      case 'set_ready': {
        if (this.phase !== PHASE.LOBBY && this.phase !== PHASE.READY) break;
        player.ready = data.ready === true;
        await this.persistPlayers();
        this.broadcast({
          type: 'player_updated',
          player: this.publicPlayer(player),
        });
        break;
      }
      case 'host_pick_category': {
        if (player.id !== this.hostId) break;
        const categoryId = String(data.categoryId || '');
        if (!CATEGORY_IDS.includes(categoryId)) {
          this.sendErr(ws, 'bad_category', 'unknown category');
          break;
        }
        // Host pick is allowed in lobby/category/ready and also during a
        // vote (it cancels the vote and locks the category).
        if (
          this.phase !== PHASE.LOBBY &&
          this.phase !== PHASE.CATEGORY &&
          this.phase !== PHASE.READY &&
          this.phase !== PHASE.VOTING
        ) {
          break;
        }
        if (this.phase === PHASE.LOBBY) await this.setPhase(PHASE.CATEGORY);
        await this.selectCategory(categoryId, 'host');
        break;
      }
      case 'nominate_category': {
        await this.handleNominateCategory(ws, playerId, data);
        break;
      }
      case 'host_start_final_vote': {
        if (player.id !== this.hostId) break;
        if (
          this.phase !== PHASE.LOBBY &&
          this.phase !== PHASE.CATEGORY &&
          this.phase !== PHASE.READY
        ) {
          break;
        }
        // Ignore while a final vote is already running.
        if (this.vote && this.vote.kind === 'final') break;
        const ids = this.uniqueNomineeIds();
        if (!ids.length) {
          this.sendErr(ws, 'no_nominees', 'nominate at least one category first');
          break;
        }
        await this.startVote(ids, 'final');
        break;
      }
      case 'host_lock_vote': {
        if (player.id !== this.hostId) break;
        if (this.phase !== PHASE.VOTING || !this.vote) break;
        await this.endVote();
        break;
      }
      case 'host_start_vote': {
        if (player.id !== this.hostId) break;
        if (this.phase !== PHASE.LOBBY && this.phase !== PHASE.CATEGORY && this.phase !== PHASE.READY) {
          break;
        }
        if (this.vote) break;
        let categoryIds;
        if (Array.isArray(data.categoryIds) && data.categoryIds.length) {
          categoryIds = data.categoryIds
            .map((x) => String(x))
            .filter((x) => CATEGORY_IDS.includes(x) && x !== 'mixed');
        } else {
          categoryIds = CATEGORY_IDS.filter((x) => x !== 'mixed');
        }
        if (!categoryIds.length) {
          this.sendErr(ws, 'bad_category', 'no votable categories');
          break;
        }
        if (this.phase === PHASE.LOBBY) await this.setPhase(PHASE.CATEGORY);
        await this.startVote(categoryIds);
        break;
      }
      case 'cast_vote': {
        if (this.phase !== PHASE.VOTING) break;
        const categoryId = String(data.categoryId || '');
        if (!this.vote || !this.vote.categoryIds.includes(categoryId)) break;
        // One vote per player; recasting replaces.
        const prev = this.vote.votes[playerId];
        if (prev && this.vote.tally[prev] > 0) {
          this.vote.tally[prev] -= 1;
        }
        this.vote.votes[playerId] = categoryId;
        this.vote.tally[categoryId] = (this.vote.tally[categoryId] || 0) + 1;
        await this.state.storage.put('vote', this.vote);
        this.broadcast({
          type: 'vote_update',
          tally: { ...this.vote.tally },
          endsAt: this.vote.endsAt,
        });
        // Auto-resolve once every connected player has cast a vote.
        if (this.allConnectedVoted()) {
          await this.endVote();
        }
        break;
      }
      case 'host_start_game': {
        if (player.id !== this.hostId) break;
        if (this.phase !== PHASE.READY && this.phase !== PHASE.LOBBY) break;
        if (!this.category) {
          this.sendErr(ws, 'no_category', 'pick a category first');
          break;
        }
        await this.startGame(ws);
        break;
      }
      case 'submit_answer': {
        await this.handleSubmitAnswer(ws, player, data);
        break;
      }
      case 'host_skip_question': {
        if (player.id !== this.hostId) break;
        if (this.phase === PHASE.QUESTION) {
          await this.enterReveal();
        } else if (this.phase === PHASE.REVEAL) {
          await this.enterScoreboard();
        } else if (this.phase === PHASE.SCOREBOARD) {
          await this.advanceAfterScoreboard();
        }
        break;
      }
      case 'host_kick': {
        if (player.id !== this.hostId) break;
        const targetId = Number(data.targetId);
        if (!Number.isInteger(targetId) || targetId === player.id) break;
        await this.kickPlayer(targetId, 'host');
        break;
      }
      case 'host_end_game': {
        if (player.id !== this.hostId) break;
        if (
          this.phase === PHASE.QUESTION ||
          this.phase === PHASE.REVEAL ||
          this.phase === PHASE.SCOREBOARD ||
          this.phase === PHASE.COUNTDOWN ||
          this.phase === PHASE.VOTING ||
          this.phase === PHASE.READY
        ) {
          await this.enterGameOver();
        }
        break;
      }
      case 'play_again': {
        if (this.phase !== PHASE.GAME_OVER) break;
        await this.resetToLobby();
        break;
      }
      case 'ping': {
        try {
          ws.send(JSON.stringify({ type: 'pong' }));
        } catch {
          /* ignore */
        }
        break;
      }
      default:
        break;
    }
  }

  async webSocketClose(ws, _code, _reason, _wasClean) {
    const meta = ws.deserializeAttachment() || {};
    const playerId = meta.playerId;
    await this.ensureLoaded();
    if (playerId == null || !this.players[playerId]) {
      await this.maybeArmEmptyTimer();
      return;
    }
    // H2: if the player still has another live socket (e.g. this one was a
    // stale duplicate closed by resume), do not mark them disconnected.
    const hasRemainingSocket = this.state.getWebSockets().some((w) => {
      if (w === ws) return false;
      const m = w.deserializeAttachment() || {};
      return m.playerId === playerId;
    });
    if (hasRemainingSocket) return;
    const player = this.players[playerId];
    player.connected = false;
    player.disconnectedAt = Date.now();
    await this.persistPlayers();
    this.broadcast({
      type: 'player_left',
      player: this.publicPlayer(player),
    });

    // Host transfer to next connected player by id order.
    if (this.hostId === playerId) {
      const next = this.playerList()
        .filter((p) => p.connected && p.id !== playerId)
        .sort((a, b) => a.id - b.id)[0];
      if (next) {
        this.hostId = next.id;
        await this.state.storage.put('hostId', this.hostId);
        this.broadcast({
          type: 'player_updated',
          player: this.publicPlayer(next),
        });
      } else {
        this.hostId = null;
        await this.state.storage.put('hostId', null);
      }
    }

    // 60s slot hold, then purge.
    await this.scheduleTimer(
      Date.now() + TIMING.DISCONNECT_HOLD_MS,
      'purge_player',
      { playerId }
    );

    // Early-lock / empty checks.
    if (this.phase === PHASE.QUESTION) {
      await this.maybeEarlyLock();
    }
    await this.maybeArmEmptyTimer();
  }

  async webSocketError(ws, _err) {
    try {
      ws.close();
    } catch {
      /* ignore */
    }
  }

  // -------------------------------------------------------------------------
  // Timers (single DO alarm + in-storage queue)
  // -------------------------------------------------------------------------

  async scheduleTimer(at, type, data = null) {
    if (!this.timers) this.timers = (await this.state.storage.get('timers')) || [];
    this.timers.push({ at, type, data });
    await this.state.storage.put('timers', this.timers);
    await this.armEarliestAlarm();
  }

  async armEarliestAlarm() {
    if (!this.timers) this.timers = (await this.state.storage.get('timers')) || [];
    if (!this.timers.length) {
      await this.state.storage.deleteAlarm();
      return;
    }
    this.timers.sort((a, b) => a.at - b.at);
    await this.state.storage.put('timers', this.timers);
    await this.state.storage.setAlarm(this.timers[0].at);
  }

  async cancelTimersOfType(type) {
    if (!this.timers) this.timers = (await this.state.storage.get('timers')) || [];
    this.timers = this.timers.filter((t) => t.type !== type);
    await this.state.storage.put('timers', this.timers);
    await this.armEarliestAlarm();
  }

  async alarm() {
    await this.ensureLoaded();
    const now = Date.now();
    if (!this.timers) this.timers = [];
    const due = this.timers.filter((t) => t.at <= now);
    this.timers = this.timers.filter((t) => t.at > now);
    await this.state.storage.put('timers', this.timers);

    for (const t of due) {
      await this.fireTimer(t);
    }
    await this.armEarliestAlarm();
    await this.maybeArmEmptyTimer();
  }

  async fireTimer(t) {
    switch (t.type) {
      case 'idle': {
        if (!this.inProgress && this.state.getWebSockets().length === 0) {
          await this.state.storage.deleteAll();
          this.resetCaches();
        }
        break;
      }
      case 'empty': {
        // H4: never wipe an in-progress game (timers will advance it to
        // game_over; only then may GC reclaim the room).
        if (
          this.state.getWebSockets().length === 0 &&
          !this.hasLivePlayers() &&
          !this.inProgress
        ) {
          await this.state.storage.deleteAll();
          this.resetCaches();
        }
        break;
      }
      case 'purge_player': {
        const pid = t.data && t.data.playerId;
        const p = this.players && this.players[pid];
        if (p && !p.connected && p.disconnectedAt && Date.now() - p.disconnectedAt >= TIMING.DISCONNECT_HOLD_MS) {
          await this.removePlayer(pid);
        }
        break;
      }
      case 'vote_end': {
        if (this.phase === PHASE.VOTING) {
          await this.endVote();
        }
        break;
      }
      case 'countdown_end': {
        if (this.phase === PHASE.COUNTDOWN) {
          await this.askQuestion();
        }
        break;
      }
      case 'question_end': {
        if (this.phase === PHASE.QUESTION) {
          await this.enterReveal();
        }
        break;
      }
      case 'reveal_end': {
        if (this.phase === PHASE.REVEAL) {
          await this.enterScoreboard();
        }
        break;
      }
      case 'scoreboard_end': {
        if (this.phase === PHASE.SCOREBOARD) {
          await this.advanceAfterScoreboard();
        }
        break;
      }
      default:
        break;
    }
  }

  async maybeArmEmptyTimer() {
    if (this.state.getWebSockets().length === 0 && !this.hasLivePlayers()) {
      // Keep a single empty timer.
      if (!this.timers) this.timers = (await this.state.storage.get('timers')) || [];
      if (!this.timers.some((t) => t.type === 'empty')) {
        await this.scheduleTimer(Date.now() + TIMING.EMPTY_TTL_MS, 'empty');
      }
    }
  }

  // -------------------------------------------------------------------------
  // State load / persist
  // -------------------------------------------------------------------------

  resetCaches() {
    this.code = null;
    this.phase = null;
    this.hostId = null;
    this.nextId = null;
    this.players = null;
    this.resumeTokens = null;
    this.category = null;
    this.vote = null;
    /** @type {Object<string, string[]>|null} playerId -> up to 2 category ids */
    this.nominations = null;
    this.game = null;
    this.questions = null;
    this.answers = null;
    this.inProgress = null;
    this.timers = null;
    this.lastReveal = null;
  }

  async ensureLoaded() {
    if (this.code === null) this.code = (await this.state.storage.get('code')) ?? null;
    if (this.phase === null) this.phase = (await this.state.storage.get('phase')) ?? PHASE.LOBBY;
    if (this.hostId === null) this.hostId = (await this.state.storage.get('hostId')) ?? null;
    if (this.nextId === null) this.nextId = (await this.state.storage.get('nextId')) ?? 1;
    if (this.players === null) this.players = (await this.state.storage.get('players')) ?? {};
    if (this.resumeTokens === null) {
      this.resumeTokens = (await this.state.storage.get('resumeTokens')) ?? {};
    }
    if (this.category === null) this.category = (await this.state.storage.get('category')) ?? null;
    if (this.vote === null) this.vote = (await this.state.storage.get('vote')) ?? null;
    if (this.nominations === null) {
      this.nominations = normalizeNominations(await this.state.storage.get('nominations'));
    }
    if (this.game === null) this.game = (await this.state.storage.get('game')) ?? null;
    if (this.questions === null) this.questions = (await this.state.storage.get('questions')) ?? null;
    if (this.answers === null) this.answers = (await this.state.storage.get('answers')) ?? {};
    if (this.inProgress === null) {
      this.inProgress = (await this.state.storage.get('inProgress')) ?? false;
    }
    if (this.timers === null) this.timers = (await this.state.storage.get('timers')) ?? [];
    if (this.lastReveal === null) {
      this.lastReveal = (await this.state.storage.get('lastReveal')) ?? null;
    }
  }

  async persistPlayers() {
    await this.state.storage.put('players', this.players);
    await this.state.storage.put('resumeTokens', this.resumeTokens);
    await this.state.storage.put('hostId', this.hostId);
  }

  async setPhase(phase) {
    this.phase = phase;
    await this.state.storage.put('phase', phase);
    this.broadcastState();
  }

  playerList() {
    return Object.values(this.players || {});
  }

  hasLivePlayers() {
    const now = Date.now();
    // Count disconnected-but-still-in-hold players as live so empty GC
    // cannot wipe a room whose players are mid-reconnect (H4).
    return this.playerList().some(
      (p) =>
        p.connected ||
        p.disconnectedAt == null ||
        now - p.disconnectedAt < TIMING.DISCONNECT_HOLD_MS
    );
  }

  connectedPlayers() {
    return this.playerList().filter((p) => p.connected);
  }

  // -------------------------------------------------------------------------
  // Messaging helpers
  // -------------------------------------------------------------------------

  publicPlayer(p) {
    return {
      id: p.id,
      name: p.name,
      color: p.color,
      ready: !!p.ready,
      connected: !!p.connected,
      isHost: p.id === this.hostId,
      score: p.score,
    };
  }

  roster() {
    return this.playerList()
      .slice()
      .sort((a, b) => a.id - b.id)
      .map((p) => this.publicPlayer(p));
  }

  scoreEntries() {
    return this.playerList()
      .slice()
      .sort((a, b) => b.score - a.score || a.id - b.id)
      .map((p, i) => ({
        playerId: p.id,
        name: p.name,
        score: p.score,
        rank: i + 1,
        streak: p.streak,
      }));
  }

  buildWelcome(playerId, sessionId) {
    const p = this.players[playerId];
    const payload = {
      type: 'welcome',
      sessionId,
      resumeToken: p.resumeToken,
      playerId,
      isHost: playerId === this.hostId,
      color: p.color,
      phase: this.phase,
      roster: this.roster(),
      you: {
        id: playerId,
        playerId,
        name: p.name,
        score: p.score,
        streak: p.streak,
        ready: !!p.ready,
      },
      inProgress: !!this.inProgress,
    };
    if (this.category) payload.category = this.category;
    this.applyPhaseSnapshot(payload, playerId);
    return payload;
  }

  /**
   * Attach live-phase fields to a welcome/state snapshot so a single
   * reconnecting socket can rebuild its UI.
   *
   * Anti-cheat: never puts `correct`/`correctIndex` here. Those travel only
   * on `question_result` (see sendResumeFollowUps).
   *
   * @param {object} payload - mutated in place
   * @param {number|null} playerId - receiver, so `myChoice` is per-socket
   */
  applyPhaseSnapshot(payload, playerId = null) {
    // Nomination state is always attached so the lobby can render/resume.
    payload.nominations = this.nomineeCounts();
    payload.myNominations = this.nominationsFor(playerId);
    payload.votable = !!(this.vote && this.vote.kind === 'final');
    if (this.phase === PHASE.VOTING && this.vote) {
      payload.categoryIds = this.vote.categoryIds;
      payload.tally = { ...this.vote.tally };
      payload.endsAt = this.vote.endsAt;
      payload.voteKind = this.vote.kind || 'catalog';
      payload.myVote =
        playerId != null ? this.vote.votes[String(playerId)] ?? this.vote.votes[playerId] ?? null : null;
    }
    if (this.phase === PHASE.COUNTDOWN && this.game) {
      payload.endsAt = this.game.countdownEndsAt;
      payload.questionCount = this.game.questionCount;
    }
    // C1: REVEAL must attach neither `question` nor `entries` to the
    // state/welcome snapshot. `question_result` (broadcast in enterReveal and
    // re-emitted by sendResumeFollowUps) drives the reveal UI; nesting a
    // question/entries here makes the client run showQuestion/showScoreboard
    // and skip the reveal overlay. Resume follow-ups still send
    // `question` then `question_result` as separate messages.
    if (this.phase === PHASE.QUESTION && this.game && this.questions) {
      const q = this.questions[this.game.questionIndex];
      // Nested `question` is what client routePhase/state handlers expect.
      if (q) payload.question = this.buildQuestionMessage(q, this.game.questionIndex, playerId);
    }
    if (this.phase === PHASE.SCOREBOARD) {
      payload.entries = this.scoreEntries();
      payload.remaining = this.game && this.questions
        ? Math.max(0, this.questions.length - (this.game.questionIndex + 1))
        : 0;
    }
    if (this.phase === PHASE.GAME_OVER) {
      payload.finalStandings = this.scoreEntries();
    }
  }

  /**
   * Re-emit the live-phase S2C right after `welcome` so existing client
   * handlers (question / question_result / scoreboard / game_over) rebuild
   * the full UI. correctIndex is only sent via `question_result`.
   */
  sendResumeFollowUps(ws, playerId) {
    const send = (obj) => {
      try {
        ws.send(JSON.stringify(obj));
      } catch {
        /* ignore */
      }
    };
    if (this.phase === PHASE.QUESTION && this.game && this.questions) {
      const q = this.questions[this.game.questionIndex];
      if (q) send(this.buildQuestionMessage(q, this.game.questionIndex, playerId));
    }
    if (this.phase === PHASE.REVEAL) {
      // Choice labels first (no answers), then the reveal (only correctIndex carrier).
      if (this.game && this.questions) {
        const q = this.questions[this.game.questionIndex];
        if (q) send(this.buildQuestionMessage(q, this.game.questionIndex, playerId));
      }
      if (this.lastReveal) {
        send({ type: 'question_result', ...this.lastReveal });
      }
    }
    if (this.phase === PHASE.SCOREBOARD) {
      send({
        type: 'scoreboard',
        entries: this.scoreEntries(),
        remaining: this.game && this.questions
          ? Math.max(0, this.questions.length - (this.game.questionIndex + 1))
          : 0,
      });
    }
    if (this.phase === PHASE.GAME_OVER) {
      send({ type: 'game_over', finalStandings: this.scoreEntries() });
    }
  }

  /** Welcome then phase resume follow-ups, in order, on one socket. */
  sendWelcomeWithResume(ws, playerId, sessionId) {
    try {
      ws.send(JSON.stringify(this.buildWelcome(playerId, sessionId)));
    } catch {
      /* ignore */
    }
    this.sendResumeFollowUps(ws, playerId);
  }

  broadcastState() {
    // Per-socket so `question.myChoice` reflects only the receiving player.
    for (const ws of this.state.getWebSockets()) {
      const m = ws.deserializeAttachment() || {};
      const snapshot = {
        type: 'state',
        phase: this.phase,
        roster: this.roster(),
        inProgress: !!this.inProgress,
      };
      if (this.category) snapshot.category = this.category;
      this.applyPhaseSnapshot(snapshot, m.playerId ?? null);
      try {
        ws.send(JSON.stringify(snapshot));
      } catch {
        /* ignore */
      }
    }
  }

  broadcast(obj) {
    const msg = JSON.stringify(obj);
    for (const ws of this.state.getWebSockets()) {
      try {
        ws.send(msg);
      } catch {
        /* ignore */
      }
    }
  }

  broadcastExcept(excludeId, obj) {
    const msg = JSON.stringify(obj);
    for (const ws of this.state.getWebSockets()) {
      const m = ws.deserializeAttachment() || {};
      if (m.playerId !== excludeId) {
        try {
          ws.send(msg);
        } catch {
          /* ignore */
        }
      }
    }
  }

  sendErr(ws, code, message) {
    try {
      ws.send(JSON.stringify({ type: 'error', code, message }));
    } catch {
      /* ignore */
    }
  }

  // -------------------------------------------------------------------------
  // Category nominations (lobby)
  // -------------------------------------------------------------------------

  /**
   * Toggle a category nomination for one player (max 2).
   * Third nomination is rejected (client also blocks with a toast).
   */
  async handleNominateCategory(ws, playerId, data) {
    // Nominations are a lobby/ready concern; block once a final vote is live.
    if (this.vote && this.vote.kind === 'final') {
      this.sendErr(ws, 'vote_locked', 'voting already started');
      return;
    }
    if (
      this.phase !== PHASE.LOBBY &&
      this.phase !== PHASE.CATEGORY &&
      this.phase !== PHASE.READY
    ) {
      return;
    }
    const categoryId = String(data.categoryId || '');
    // `mixed` is allowed as a nominee (same as CATEGORY_IDS).
    if (!CATEGORY_IDS.includes(categoryId)) {
      this.sendErr(ws, 'bad_category', 'unknown category');
      return;
    }
    if (!this.nominations) this.nominations = {};
    const key = String(playerId);
    const current = (this.nominations[key] || []).slice();
    const idx = current.indexOf(categoryId);
    if (idx >= 0) {
      current.splice(idx, 1); // toggle off
    } else if (current.length < 2) {
      current.push(categoryId);
    } else {
      this.sendErr(ws, 'nominate_limit', 'You can nominate up to 2');
      return;
    }
    if (current.length) this.nominations[key] = current;
    else delete this.nominations[key];
    await this.state.storage.put('nominations', this.nominations);
    this.broadcastNominees();
  }

  /** @returns {string[]} unique nominee category ids, sorted */
  uniqueNomineeIds() {
    const set = new Set();
    for (const list of Object.values(this.nominations || {})) {
      for (const cid of list || []) {
        if (CATEGORY_IDS.includes(cid)) set.add(cid);
      }
    }
    return [...set].sort();
  }

  /**
   * @param {number|string|null} playerId
   * @returns {string[]}
   */
  nominationsFor(playerId) {
    if (playerId == null || !this.nominations) return [];
    return (
      this.nominations[String(playerId)] || this.nominations[playerId] || []
    ).slice();
  }

  /** @returns {{categoryId: string, count: number}[]} */
  nomineeCounts() {
    const counts = new Map();
    for (const list of Object.values(this.nominations || {})) {
      for (const cid of list || []) {
        if (!CATEGORY_IDS.includes(cid)) continue;
        counts.set(cid, (counts.get(cid) || 0) + 1);
      }
    }
    return [...counts.entries()]
      .map(([categoryId, count]) => ({ categoryId, count }))
      .sort((a, b) => a.categoryId.localeCompare(b.categoryId));
  }

  /** True when every connected player has a ballot in the current vote. */
  allConnectedVoted() {
    if (!this.vote) return false;
    const connected = this.playerList().filter((p) => p.connected);
    if (!connected.length) return true;
    return connected.every((p) => {
      const v = this.vote.votes;
      return v[String(p.id)] != null || v[p.id] != null;
    });
  }

  /** Per-socket `nominees` broadcast (myNominations is player-specific). */
  broadcastNominees() {
    const nominations = this.nomineeCounts();
    const votable = !!(this.vote && this.vote.kind === 'final');
    for (const ws of this.state.getWebSockets()) {
      const m = ws.deserializeAttachment() || {};
      const myNominations = this.nominationsFor(m.playerId);
      try {
        ws.send(
          JSON.stringify({
            type: 'nominees',
            nominations,
            myNominations,
            votable,
          })
        );
      } catch {
        /* ignore */
      }
    }
  }

  // -------------------------------------------------------------------------
  // Game flow
  // -------------------------------------------------------------------------

  async selectCategory(categoryId, by) {
    this.category = categoryId;
    await this.state.storage.put('category', categoryId);
    // Category is locked: drop nominations and any in-flight vote.
    this.nominations = {};
    await this.state.storage.put('nominations', this.nominations);
    this.vote = null;
    await this.state.storage.put('vote', null);
    await this.cancelTimersOfType('vote_end');
    this.broadcast({ type: 'category_selected', categoryId, by });
    this.broadcastNominees();
    await this.setPhase(PHASE.READY);
  }

  /**
   * Open a category vote.
   * @param {string[]} categoryIds
   * @param {'final'|'catalog'} [kind] final = nominee ballot on the lobby
   */
  async startVote(categoryIds, kind = 'catalog') {
    const endsAt = Date.now() + TIMING.VOTE_MS;
    this.vote = {
      kind,
      categoryIds,
      tally: Object.fromEntries(categoryIds.map((id) => [id, 0])),
      votes: {},
      endsAt,
    };
    await this.state.storage.put('vote', this.vote);
    this.broadcast({ type: 'vote_started', categoryIds, endsAt, kind });
    await this.setPhase(PHASE.VOTING);
    this.broadcastNominees();
    await this.cancelTimersOfType('vote_end');
    await this.scheduleTimer(endsAt, 'vote_end');
  }

  async endVote() {
    if (!this.vote) return;
    const winner = this.resolveVoteWinner();
    this.vote = null;
    await this.state.storage.put('vote', null);
    await this.selectCategory(winner, 'vote');
  }

  /**
   * Highest tally wins. Tie-break (documented):
   *   1. host's nomination among the tied set
   *   2. host's ballot among the tied set
   *   3. first by category id (stable)
   */
  resolveVoteWinner() {
    const vote = this.vote;
    let max = -1;
    let best = [];
    for (const cid of vote.categoryIds) {
      const n = vote.tally[cid] || 0;
      if (n > max) {
        max = n;
        best = [cid];
      } else if (n === max) {
        best.push(cid);
      }
    }
    if (best.length === 0) return vote.categoryIds[0];
    if (best.length === 1) return best[0];
    const tied = best.slice().sort();
    // Host's nomination among the leaders.
    const hostNoms = this.nominationsFor(this.hostId);
    const hostTied = tied.filter((cid) => hostNoms.includes(cid));
    if (hostTied.length) return hostTied[0];
    // Host's ballot among the leaders (legacy catalog votes).
    const hostVote = vote.votes[this.hostId];
    if (hostVote && tied.includes(hostVote)) return hostVote;
    return tied[0];
  }

  async startGame(ws) {
    const categoryId = this.category;
    // New game: drop any leftover nominations / vote.
    this.nominations = {};
    await this.state.storage.put('nominations', this.nominations);
    this.vote = null;
    await this.state.storage.put('vote', null);
    await this.cancelTimersOfType('vote_end');
    const seed = crypto.getRandomValues(new Uint32Array(1))[0] >>> 0;
    const questions = await this.loadQuestions(categoryId, seed);
    if (!questions || !questions.length) {
      this.sendErr(ws, 'pack_unavailable', `no questions for category ${categoryId}`);
      return;
    }

    this.questions = questions;
    this.answers = {};
    this.game = {
      questionIndex: -1,
      questionCount: questions.length,
      categoryId,
      seed,
      countdownEndsAt: Date.now() + TIMING.COUNTDOWN_MS,
    };
    // Reset per-game player stats.
    for (const p of this.playerList()) {
      p.score = 0;
      p.streak = 0;
      p.ready = false;
    }
    this.inProgress = true;
    await this.persistPlayers();
    await this.state.storage.put('questions', this.questions);
    await this.state.storage.put('answers', this.answers);
    await this.state.storage.put('game', this.game);
    await this.state.storage.put('inProgress', true);
    await this.cancelTimersOfType('idle');

    this.broadcast({
      type: 'game_started',
      categoryId,
      questionCount: questions.length,
      // H5: never send `seed` to clients — it would allow precomputing the
      // shuffled answer order. Seed stays server-side in `this.game.seed`.
    });
    await this.setPhase(PHASE.COUNTDOWN);
    await this.scheduleTimer(this.game.countdownEndsAt, 'countdown_end');
  }

  /**
   * Load question packs from static assets (WS3 provides the JSON).
   * Picks QUESTION_COUNT questions using the room/game seed.
   * Shuffles choice order once per question and remaps `correct`.
   */
  async loadQuestions(categoryId, seed) {
    const packIds =
      categoryId === 'mixed'
        ? CATEGORY_IDS.filter((id) => id !== 'mixed')
        : [categoryId];
    let pool = [];
    for (const id of packIds) {
      try {
        const res = await this.env.ASSETS.fetch(
          new Request(`https://assets.trivia/data/categories/${id}.json`)
        );
        if (!res.ok) continue;
        const pack = await res.json();
        const list = Array.isArray(pack) ? pack : pack.questions || [];
        for (const q of list) {
          // M: `correct` must be an integer 0..3 or the question is unanswerable
          // after shuffle remap (order.indexOf → -1).
          if (
            q &&
            typeof q.q === 'string' &&
            Array.isArray(q.choices) &&
            q.choices.length === 4 &&
            Number.isInteger(q.correct) &&
            q.correct >= 0 &&
            q.correct <= 3
          ) {
            pool.push(q);
          }
        }
      } catch {
        /* skip missing pack */
      }
    }
    if (!pool.length) return null;

    const rng = mulberry32(seed || 1);
    const picked = shuffle(pool, rng).slice(0, QUESTION_COUNT);
    return picked.map((raw, i) => {
      // One shuffle per question; remap correct into shuffled order.
      const order = shuffle([0, 1, 2, 3], rng);
      const choices = order.map((idx) => String(raw.choices[idx]));
      const correct = order.indexOf(Number(raw.correct));
      return {
        id: `q${i}`,
        q: String(raw.q),
        choices,
        correct: correct === -1 ? 0 : correct,
      };
    });
  }

  async askQuestion() {
    if (!this.game || !this.questions) return;
    const nextIndex = this.game.questionIndex + 1;
    if (nextIndex >= this.questions.length) {
      await this.enterGameOver();
      return;
    }
    this.game.questionIndex = nextIndex;
    this.game.questionEndsAt = Date.now() + TIMING.QUESTION_MS;
    await this.state.storage.put('game', this.game);
    // New question: drop the previous reveal payload.
    this.lastReveal = null;
    await this.state.storage.put('lastReveal', null);

    const q = this.questions[nextIndex];
    this.answers[q.id] = this.answers[q.id] || {};
    await this.state.storage.put('answers', this.answers);

    await this.setPhase(PHASE.QUESTION);
    this.broadcast(this.buildQuestionMessage(q, nextIndex));
    await this.scheduleTimer(this.game.questionEndsAt, 'question_end');
    await this.maybeEarlyLock();
  }

  /**
   * Client-safe question payload. NEVER includes correct/correctIndex
   * or other players' choices. `myChoice` is the receiving player's locked
   * answer (0..3), or null if they have not answered yet (H3b).
   */
  buildQuestionMessage(q, index, playerId = null) {
    const bucket = this.answers[q.id] || {};
    const answeredCount = Object.keys(bucket).length;
    const myChoice =
      playerId != null && bucket[playerId] != null ? bucket[playerId] : null;
    return {
      type: 'question',
      questionId: q.id,
      n: index + 1,
      total: this.game.questionCount,
      q: q.q,
      choices: q.choices.slice(),
      endsAt: this.game.questionEndsAt,
      answeredCount,
      myChoice,
    };
  }

  async handleSubmitAnswer(ws, player, data) {
    if (this.phase !== PHASE.QUESTION || !this.game || !this.questions) return;
    const questionId = String(data.questionId || '');
    const q = this.questions[this.game.questionIndex];
    if (!q || q.id !== questionId) return;

    const choiceIndex = sanitizeChoiceIndex(data.choiceIndex);
    if (choiceIndex < 0) return;

    // Rate limit 1 per 200ms.
    const now = Date.now();
    if (now - (player.lastAnswerAt || 0) < TIMING.ANSWER_RATE_LIMIT_MS) return;

    // One answer per question, locked at submit.
    const bucket = this.answers[q.id] || (this.answers[q.id] = {});
    if (bucket[player.id] != null) return;

    player.lastAnswerAt = now;
    // Remaining time at submit drives the speed bonus (not reveal time).
    player.lastAnswerRemainingMs = Math.max(
      0,
      (this.game.questionEndsAt || now) - now
    );
    bucket[player.id] = choiceIndex;
    await this.state.storage.put('answers', this.answers);
    await this.persistPlayers();

    this.broadcast({ type: 'answer_locked', playerId: player.id });
    await this.maybeEarlyLock();
  }

  /** Skip to reveal once every connected player has answered. */
  async maybeEarlyLock() {
    if (this.phase !== PHASE.QUESTION || !this.game || !this.questions) return;
    const q = this.questions[this.game.questionIndex];
    if (!q) return;
    const connected = this.connectedPlayers();
    if (!connected.length) return;
    const bucket = this.answers[q.id] || {};
    const allAnswered = connected.every((p) => bucket[p.id] != null);
    if (allAnswered) {
      await this.enterReveal();
    }
  }

  async enterReveal() {
    if (this.phase !== PHASE.QUESTION) return;
    if (!this.game || !this.questions) return;
    await this.cancelTimersOfType('question_end');
    const q = this.questions[this.game.questionIndex];
    if (!q) {
      await this.enterGameOver();
      return;
    }
    const bucket = this.answers[q.id] || {};
    const distribution = [0, 0, 0, 0];
    const pointsDelta = {};

    for (const p of this.playerList()) {
      const choice = bucket[p.id];
      const streakBefore = p.streak || 0;
      if (choice == null || choice !== q.correct) {
        pointsDelta[p.id] = 0;
        p.streak = 0;
      } else {
        // Speed bonus uses remainingMs at submit time.
        const remainingMs = Math.max(0, p.lastAnswerRemainingMs || 0);
        const pts = scoreForAnswer(remainingMs, TIMING.QUESTION_MS, streakBefore);
        pointsDelta[p.id] = pts;
        p.score += pts;
        p.streak = streakBefore + 1;
      }
      if (choice != null && choice >= 0 && choice <= 3) {
        distribution[choice] += 1;
      }
    }
    await this.persistPlayers();

    // question_result is the ONLY outbound message that may carry correctIndex.
    const result = {
      questionId: q.id,
      correctIndex: q.correct,
      distribution,
      pointsDelta,
      scoreboard: this.scoreEntries(),
    };
    this.lastReveal = result;
    await this.state.storage.put('lastReveal', this.lastReveal);
    this.broadcast({ type: 'question_result', ...result });

    await this.setPhase(PHASE.REVEAL);
    await this.scheduleTimer(Date.now() + TIMING.REVEAL_MS, 'reveal_end');
  }

  async enterScoreboard() {
    await this.cancelTimersOfType('reveal_end');
    // Include remaining so the host button can say "Final standings" when last.
    const remaining = this.game && this.questions
      ? Math.max(0, this.questions.length - (this.game.questionIndex + 1))
      : 0;
    this.broadcast({
      type: 'scoreboard',
      entries: this.scoreEntries(),
      remaining,
    });
    await this.setPhase(PHASE.SCOREBOARD);
    // No auto-advance: host clicks Next question (host_skip_question) so the
    // table can sit and talk. Host disconnect transfers the seat.
  }

  async advanceAfterScoreboard() {
    if (this.phase !== PHASE.SCOREBOARD) return;
    await this.cancelTimersOfType('scoreboard_end');
    if (!this.game || !this.questions) {
      await this.enterGameOver();
      return;
    }
    if (this.game.questionIndex + 1 >= this.questions.length) {
      await this.enterGameOver();
    } else {
      await this.askQuestion();
    }
  }

  async enterGameOver() {
    await this.cancelTimersOfType('question_end');
    await this.cancelTimersOfType('reveal_end');
    await this.cancelTimersOfType('scoreboard_end');
    await this.cancelTimersOfType('countdown_end');
    await this.cancelTimersOfType('vote_end');
    const standings = this.scoreEntries();
    this.broadcast({ type: 'game_over', finalStandings: standings });
    this.inProgress = false;
    await this.state.storage.put('inProgress', false);
    await this.setPhase(PHASE.GAME_OVER);
  }

  async resetToLobby() {
    this.category = null;
    this.vote = null;
    /** @type {Object<string, string[]>|null} playerId -> up to 2 category ids */
    this.nominations = null;
    this.game = null;
    this.questions = null;
    this.answers = {};
    this.inProgress = false;
    this.lastReveal = null;
    await this.state.storage.put('category', null);
    await this.state.storage.put('vote', null);
    await this.state.storage.put('nominations', {});
    await this.state.storage.put('game', null);
    await this.state.storage.put('questions', null);
    await this.state.storage.put('answers', {});
    await this.state.storage.put('inProgress', false);
    await this.state.storage.put('lastReveal', null);
    for (const p of this.playerList()) {
      p.score = 0;
      p.streak = 0;
      p.ready = false;
    }
    await this.persistPlayers();
    await this.setPhase(PHASE.LOBBY);
  }

  async kickPlayer(targetId, reason) {
    const target = this.players[targetId];
    if (!target) return;
    for (const ws of this.state.getWebSockets()) {
      const m = ws.deserializeAttachment() || {};
      if (m.playerId === targetId) {
        try {
          ws.send(JSON.stringify({ type: 'kicked', reason }));
        } catch {
          /* ignore */
        }
        try {
          ws.close(1000, 'kicked');
        } catch {
          /* ignore */
        }
        break;
      }
    }
    await this.removePlayer(targetId);
  }

  async removePlayer(playerId) {
    const p = this.players[playerId];
    if (!p) return;
    if (p.resumeToken) delete this.resumeTokens[p.resumeToken];
    delete this.players[playerId];
    if (this.nominations) {
      delete this.nominations[String(playerId)];
      delete this.nominations[playerId];
      await this.state.storage.put('nominations', this.nominations);
      this.broadcastNominees();
    }
    await this.persistPlayers();
    this.broadcast({
      type: 'player_left',
      player: {
        id: playerId,
        name: p.name,
        color: p.color,
        ready: false,
        connected: false,
        isHost: false,
        score: p.score,
      },
    });

    if (this.hostId === playerId) {
      // Only connected players may inherit host (match webSocketClose).
      const next = this.playerList()
        .filter((p) => p.connected)
        .sort((a, b) => a.id - b.id)[0];
      this.hostId = next ? next.id : null;
      await this.state.storage.put('hostId', this.hostId);
      if (next) {
        this.broadcast({
          type: 'player_updated',
          player: this.publicPlayer(next),
        });
      }
    }

    if (this.phase === PHASE.QUESTION) {
      await this.maybeEarlyLock();
    }
    await this.maybeArmEmptyTimer();
  }
}

function jsonErr(message, status) {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

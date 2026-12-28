// Room: Durable Object that hosts a multiplayer trivia game.
// Hibernatable WS so the DO sleeps between messages.
//
// Phases: lobby → funnel (3-round category picks) → ready → countdown →
//         question → reveal → scoreboard → (question | game_over) → lobby
//
// Anti-cheat: full question objects (including `correct`) stay in
// state.storage. No outbound message except `question_result` carries
// correctIndex. Choice order is shuffled once per question server-side
// and the correct index is remapped to the shuffled order.

import {
  CATEGORY_IDS,
  DEFAULT_QUESTION_COUNT,
  FUNNEL_MAX_PICKS,
  MAX_CLIENTS,
  MAX_SPECTATORS,
  MIXED_ID,
  MIXED_TOPIC_PREFIX,
  PHASE,
  QUESTION_COUNT,
  QUESTION_COUNT_OPTIONS,
  REACTION_EMOJI,
  TIMING,
  WAGER_MIN_FLOOR,
  loadCategoryIds,
  isMixedTopicId,
  topicIdFromMixed,
} from '../../shared/protocol.js';
import { sanitizeNickname, sanitizeChoiceIndex } from './sanitize.js';
import { log, logCaught } from '../../shared/log.js';
import { scoreForAnswer, mulberry32, shuffle } from '../../shared/scoring.js';
import { sameId } from '../../shared/util.js';

const COLOR_PALETTE_SIZE = 10;

// ---------------------------------------------------------------------------
// Seeded RNG + shuffle (deterministic from game seed)
// ---------------------------------------------------------------------------

/**
 * Normalize a funnel picks map from storage (JSON keys are strings).
 * @param {unknown} raw
 * @param {number} maxPicks
 * @param {(id: string) => boolean} isAllowed
 * @returns {Object<string, string[]>}
 */
function normalizePicks(raw, maxPicks, isAllowed) {
  const out = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const [k, v] of Object.entries(raw)) {
    if (!Array.isArray(v)) continue;
    const ids = v
      .filter((x) => typeof x === 'string' && isAllowed(x))
      .slice(0, maxPicks);
    // Keep empty arrays too — they are an explicit "pass" lock.
    out[String(k)] = ids;
  }
  return out;
}

/**
 * Count category occurrences across a playerId → picks map.
 * @param {Object<string, string[]>} picks
 * @returns {Object<string, number>}
 */
function countPicks(picks) {
  const counts = {};
  for (const list of Object.values(picks || {})) {
    for (const cid of list || []) {
      counts[cid] = (counts[cid] || 0) + 1;
    }
  }
  return counts;
}

/**
 * Unique category ids picked by anyone, ordered by pick count desc then id.
 * @param {Object<string, string[]>} picks
 * @returns {string[]}
 */
function uniquePickedIds(picks) {
  const counts = countPicks(picks);
  return Object.keys(counts).sort((a, b) => {
    const d = (counts[b] || 0) - (counts[a] || 0);
    if (d) return d;
    return a.localeCompare(b);
  });
}

/** Fisher-Yates shuffle copy using rng(). */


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
    /** Host-selected game length (5 | 10 | 15). */
    this.questionCount = null;
    /** @type {object|null} 3-round category funnel state */
    this.funnel = null;
    this.game = null;
    this.questions = null;
    this.answers = null;
    this.inProgress = null;
    this.timers = null;
    // Last reveal payload (question_result fields only). Survives hibernation
    // so mid-reveal reconnects can rebuild the reveal UI.
    this.lastReveal = null;
    /**
     * Cached allowlist from /data/categories.json (or protocol fallback).
     * Rebuilt after hibernation on first use.
     * @type {string[]|null}
     */
    this._categoryIds = null;
    /** @type {Promise<string[]>|null} */
    this._categoryIdsPromise = null;
    /** @type {Promise<any>|null} */
    this._taxonomyPromise = null;
  }

  // -------------------------------------------------------------------------
  // Category allowlist (dynamic from assets, static fallback)
  // -------------------------------------------------------------------------

  /**
   * Load and cache category ids from static assets. `mixed` is always allowed.
   * @returns {Promise<string[]>}
   */
  async ensureCategoryIds() {
    if (this._categoryIds && this._categoryIds.length) return this._categoryIds;
    if (!this._categoryIdsPromise) {
      this._categoryIdsPromise = loadCategoryIds(this.env)
        .then((ids) => {
          this._categoryIds = ids && ids.length ? ids : CATEGORY_IDS.slice();
          return this._categoryIds;
        })
        .catch((err) => {
          logCaught('category_allowlist_fallback', err);
          this._categoryIds = CATEGORY_IDS.slice();
          return this._categoryIds;
        });
    }
    return this._categoryIdsPromise;
  }

  /** @returns {string[]} allowlist (may be empty only before first load) */
  categoryIdsSync() {
    return this._categoryIds && this._categoryIds.length
      ? this._categoryIds
      : CATEGORY_IDS;
  }

  /**
   * @param {string} id
   * @returns {boolean}
   */
  isKnownCategory(id) {
    if (id === MIXED_ID) return true;
    if (isMixedTopicId(id)) return this.categoryIdsSync().includes(id);
    return this.categoryIdsSync().includes(id);
  }

  /**
   * Pack ids inside a topic (for mixed:topic picks). Cached from taxonomy.
   * @param {string} topicId
   * @returns {Promise<string[]>}
   */
  async packsForTopic(topicId) {
    if (!this._taxonomyPromise) {
      this._taxonomyPromise = this.env.ASSETS.fetch(
        new Request('https://assets.trivia/data/taxonomy.json')
      )
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null);
    }
    const body = await this._taxonomyPromise;
    const topics = Array.isArray(body?.topics) ? body.topics : [];
    const hit = topics.find((x) => x && x.id === topicId);
    const packs = hit && Array.isArray(hit.packs) ? hit.packs.filter((x) => typeof x === 'string') : [];
    return packs.length ? packs : this.realCategoryIds();
  }

  /** @returns {string[]} all real pack ids (no `mixed`) */
  realCategoryIds() {
    return this.categoryIdsSync().filter((id) => id !== MIXED_ID);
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
      await this.state.storage.put('questionCount', DEFAULT_QUESTION_COUNT);
      this.code = code;
      this.phase = PHASE.LOBBY;
      this.nextId = 1;
      this.players = {};
      this.resumeTokens = {};
      this.inProgress = false;
      this.timers = [];
      this.questionCount = DEFAULT_QUESTION_COUNT;
      await this.scheduleTimer(Date.now() + TIMING.IDLE_TTL_MS, 'idle');
      return new Response(JSON.stringify({ ok: true }), {
        headers: { 'content-type': 'application/json' },
      });
    }

    await this.ensureLoaded();

    // Plain GET = room probe (join UI checks this before connecting).
    if (request.headers.get('Upgrade') !== 'websocket') {
      if (this.code === null) {
        return jsonErr('room not found', 404);
      }
      return new Response(
        JSON.stringify({ ok: true, code: this.code, phase: this.phase }),
        { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } },
      );
    }

    if (this.code === null) {
      // Unknown room: answer the upgrade with an error frame so clients
      // stop immediately instead of reconnecting forever.
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair);
      this.state.acceptWebSocket(server);
      try {
        server.send(JSON.stringify({
          type: 'error',
          code: 'room_not_found',
          message: 'Room not found',
        }));
        server.close(1008, 'Room not found');
      } catch {
        /* ignore */
      }
      return new Response(null, { status: 101, webSocket: client });
    }

    const livePlayers = this.playerList();

    // Resume path: ?resumeToken=
    const resumeToken = url.searchParams.get('resumeToken') || '';
    const queryName = url.searchParams.get('name') || '';
    // Preferred spectator join: GET /api/room/{CODE}?spectate=1
    const querySpectate =
      url.searchParams.get('spectate') === '1' ||
      url.searchParams.get('spectate') === 'true';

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
      // Fresh join: allocate id + color. Player seats vs spectator seats
      // (MAX_CLIENTS players + MAX_SPECTATORS spectators).
      const wantSpectator = querySpectate;
      if (wantSpectator) {
        if (this.spectatorList().length >= MAX_SPECTATORS) {
          return jsonErr('spectator seats full', 409);
        }
      } else if (this.activePlayerList().length >= MAX_CLIENTS) {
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
        isSpectator: wantSpectator,
        resumeToken: newToken,
        sessionId,
        lastAnswerAt: 0,
        disconnectedAt: null,
      };
      this.resumeTokens[newToken] = playerId;
      // Host is always a player seat (never a spectator).
      if (this.hostId == null && !wantSpectator) {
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
          if (this.namesLocked()) {
            this.sendErr(ws, 'name_locked', 'name is locked during the round');
          } else {
            player.name = sanitizeNickname(data.name, player.name);
            await this.persistPlayers();
            this.broadcast({
              type: 'player_updated',
              player: this.publicPlayer(player),
            });
          }
        }
        // C2S join_mode (query `?spectate=1` preferred at upgrade). Switch
        // allowed only before the first question so seats stay consistent.
        if (
          data.joinMode === 'play' ||
          data.joinMode === 'spectate'
        ) {
          await this.setJoinMode(player, data.joinMode === 'spectate');
        }
        try {
          this.sendWelcomeWithResume(ws, playerId, player.sessionId);
        } catch {
          /* ignore */
        }
        break;
      }
      case 'set_nickname': {
        // Editable in lobby/ready/funnel until the first question starts.
        if (this.namesLocked()) {
          this.sendErr(ws, 'name_locked', 'name is locked during the round');
          break;
        }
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
        // Spectators never ready-up and never block player readiness.
        if (player.isSpectator) break;
        if (this.phase !== PHASE.LOBBY && this.phase !== PHASE.READY) break;
        player.ready = data.ready === true;
        await this.persistPlayers();
        this.broadcast({
          type: 'player_updated',
          player: this.publicPlayer(player),
        });
        // Push canStart so the host Start gate is not roster-UI-only.
        this.broadcastState();
        break;
      }
      case 'set_question_count': {
        if (player.id !== this.hostId) break;
        if (this.phase !== PHASE.LOBBY && this.phase !== PHASE.READY) break;
        const n = Number(data.n);
        if (!QUESTION_COUNT_OPTIONS.includes(n)) break;
        this.questionCount = n;
        await this.state.storage.put('questionCount', n);
        this.broadcast({ type: 'question_count', n });
        this.broadcastState();
        break;
      }
      case 'reaction': {
        const emoji = String(data.emoji || '');
        if (!REACTION_EMOJI.includes(emoji)) break;
        const now = Date.now();
        if (now - (player.lastReactionAt || 0) < TIMING.REACTION_RATE_LIMIT_MS) break;
        player.lastReactionAt = now;
        this.broadcast({
          type: 'reaction',
          playerId: player.id,
          name: player.name,
          emoji,
        });
        break;
      }
      case 'submit_wager': {
        await this.handleSubmitWager(ws, player, data);
        break;
      }
      case 'host_wager_continue': {
        if (player.id !== this.hostId) break;
        if (!this.throttleHost(player, 'wager_continue')) break;
        if (this.phase !== PHASE.WAGER) break;
        await this.leaveWagerPhase();
        break;
      }
      case 'host_rematch': {
        if (player.id !== this.hostId) break;
        if (this.phase !== PHASE.GAME_OVER) break;
        if (!this.throttleHost(player, 'rematch')) break;
        await this.rematch();
        break;
      }
      case 'host_pick_category': {
        if (player.id !== this.hostId) break;
        const categoryId = String(data.categoryId || '');
        if (!this.isKnownCategory(categoryId)) {
          this.sendErr(ws, 'bad_category', 'unknown category');
          break;
        }
        // Host pick is a debug/override: allowed in lobby/ready/funnel.
        // Selecting cancels any in-flight funnel.
        if (
          this.phase !== PHASE.LOBBY &&
          this.phase !== PHASE.READY &&
          this.phase !== PHASE.FUNNEL
        ) {
          break;
        }
        await this.clearFunnel();
        await this.selectCategory(categoryId, 'host');
        break;
      }
      case 'funnel_pick': {
        await this.handleFunnelPick(ws, playerId, data);
        break;
      }
      case 'host_funnel_continue': {
        if (player.id !== this.hostId) break;
        if (!this.throttleHost(player, 'funnel_continue')) break;
        if (this.phase !== PHASE.FUNNEL || !this.funnel) break;
        await this.advanceFunnel(ws, this.funnel.round);
        break;
      }
      case 'host_skip_funnel': {
        if (player.id !== this.hostId) break;
        if (!this.throttleHost(player, 'skip_funnel')) break;
        if (this.phase !== PHASE.FUNNEL) break;
        // Skip to mixed and start immediately (debug / "just play").
        await this.clearFunnel();
        await this.selectCategory('mixed', 'host');
        await this.startGame(ws);
        break;
      }
      case 'host_start_game': {
        if (player.id !== this.hostId) break;
        if (!this.throttleHost(player, 'start_game')) break;
        if (this.phase !== PHASE.READY && this.phase !== PHASE.LOBBY) break;
        // Category already locked (host override / resume): start now.
        // Otherwise enter the 3-round category funnel.
        if (this.category) {
          await this.startGame(ws);
        } else {
          await this.beginFunnel();
        }
        break;
      }
      case 'submit_answer': {
        await this.handleSubmitAnswer(ws, player, data);
        break;
      }
      case 'host_skip_question': {
        if (player.id !== this.hostId) break;
        if (!this.throttleHost(player, 'skip_question')) break;
        if (this.phase === PHASE.QUESTION) {
          await this.enterReveal();
        } else if (this.phase === PHASE.REVEAL) {
          await this.enterScoreboard();
        } else if (this.phase === PHASE.WAGER) {
          await this.leaveWagerPhase();
        } else if (this.phase === PHASE.SCOREBOARD) {
          await this.advanceAfterScoreboard();
        }
        break;
      }
      case 'host_kick': {
        if (player.id !== this.hostId) break;
        if (!this.throttleHost(player, 'kick')) break;
        const targetId = Number(data.targetId);
        if (!Number.isInteger(targetId) || targetId === player.id) break;
        await this.kickPlayer(targetId, 'host');
        break;
      }
      case 'host_end_game': {
        if (player.id !== this.hostId) break;
        // Only end once the game has started (not funnel/ready - those would
        // write a history row for a game nobody played).
        if (
          this.phase === PHASE.COUNTDOWN ||
          this.phase === PHASE.QUESTION ||
          this.phase === PHASE.REVEAL ||
          this.phase === PHASE.SCOREBOARD
        ) {
          await this.enterGameOver();
        }
        break;
      }
      case 'play_again': {
        if (this.phase !== PHASE.GAME_OVER) break;
        // Host drives replay so a guest spam cannot reset the room.
        if (player.id !== this.hostId) break;
        if (!this.throttleHost(player, 'play_again')) break;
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

    // Host transfer to next connected *player* by id order (never spectators).
    if (this.hostId === playerId || sameId(this.hostId, playerId)) {
      const next = this.activePlayerList()
        .filter((p) => p.connected && !sameId(p.id, playerId))
        .sort((a, b) => a.id - b.id)[0];
      if (next) {
        this.hostId = next.id;
        await this.state.storage.put('hostId', this.hostId);
      } else {
        this.hostId = null;
        await this.state.storage.put('hostId', null);
      }
      // Full roster so every client drops stale isHost flags.
      this.broadcastState();
    }

    // DISCONNECT_HOLD_MS slot hold, then purge.
    await this.scheduleTimer(
      Date.now() + TIMING.DISCONNECT_HOLD_MS,
      'purge_player',
      { playerId }
    );

    // Early-lock / empty checks.
    if (this.phase === PHASE.QUESTION) {
      await this.maybeEarlyLock();
    }
    if (this.phase === PHASE.FUNNEL && this.allConnectedFunnelMaxed()) {
      await this.advanceFunnel();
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
      case 'funnel_end': {
        if (this.phase === PHASE.FUNNEL) {
          const expected = t.data && t.data.round != null ? t.data.round : null;
          await this.advanceFunnel(null, expected);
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
      case 'wager_end': {
        if (this.phase === PHASE.WAGER) {
          await this.leaveWagerPhase();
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
    this.questionCount = null;
    this.funnel = null;
    this.game = null;
    this.questions = null;
    this.answers = null;
    this.inProgress = null;
    this.timers = null;
    this.lastReveal = null;
  }

  async ensureLoaded() {
    await this.ensureCategoryIds();
    if (this.code === null) this.code = (await this.state.storage.get('code')) ?? null;
    if (this.phase === null) this.phase = (await this.state.storage.get('phase')) ?? PHASE.LOBBY;
    if (this.hostId === null) this.hostId = (await this.state.storage.get('hostId')) ?? null;
    if (this.nextId === null) this.nextId = (await this.state.storage.get('nextId')) ?? 1;
    if (this.players === null) {
      this.players = (await this.state.storage.get('players')) ?? {};
      // Backfill isSpectator for seats created before this flag existed.
      for (const p of Object.values(this.players)) {
        if (p && p.isSpectator == null) p.isSpectator = false;
      }
    }
    if (this.resumeTokens === null) {
      this.resumeTokens = (await this.state.storage.get('resumeTokens')) ?? {};
    }
    if (this.category === null) this.category = (await this.state.storage.get('category')) ?? null;
    if (this.questionCount === null) {
      const qc = await this.state.storage.get('questionCount');
      this.questionCount = QUESTION_COUNT_OPTIONS.includes(qc)
        ? qc
        : DEFAULT_QUESTION_COUNT;
    }
    if (this.funnel === null) {
      const raw = await this.state.storage.get('funnel');
      this.funnel = raw ? this.normalizeFunnel(raw) : null;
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

  /** Player seats only (excludes spectators). */
  activePlayerList() {
    return this.playerList().filter((p) => !p.isSpectator);
  }

  /** Spectator seats only. */
  spectatorList() {
    return this.playerList().filter((p) => !!p.isSpectator);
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

  /** Connected player seats (no spectators). Used for ready/funnel/early-lock. */
  connectedActivePlayers() {
    return this.connectedPlayers().filter((p) => !p.isSpectator);
  }

  /**
   * Switch play ↔ spectate before the first question. Enforces seat caps.
   * @param {object} player
   * @param {boolean} toSpectator
   */
  async setJoinMode(player, toSpectator) {
    if (!!player.isSpectator === toSpectator) return;
    const locked =
      this.inProgress &&
      (this.phase === PHASE.COUNTDOWN ||
        this.phase === PHASE.QUESTION ||
        this.phase === PHASE.REVEAL ||
        this.phase === PHASE.SCOREBOARD ||
        this.phase === PHASE.GAME_OVER);
    if (locked) return;
    if (toSpectator) {
      if (this.spectatorList().length >= MAX_SPECTATORS) return;
      player.isSpectator = true;
      player.ready = false;
      // Host never sits as a spectator — transfer first.
      if (this.hostId === player.id || sameId(this.hostId, player.id)) {
        const next = this.activePlayerList()
          .filter((p) => p.connected && !sameId(p.id, player.id))
          .sort((a, b) => a.id - b.id)[0];
        this.hostId = next ? next.id : null;
        await this.state.storage.put('hostId', this.hostId);
      }
    } else {
      if (this.activePlayerList().length >= MAX_CLIENTS) return;
      player.isSpectator = false;
      if (this.hostId == null) this.hostId = player.id;
    }
    await this.persistPlayers();
    this.broadcast({
      type: 'player_updated',
      player: this.publicPlayer(player),
    });
    this.broadcastState();
    this.broadcastState();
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
      // String-safe: JSON restore can flip id/hostId types and strand host UI.
      isHost: sameId(p.id, this.hostId),
      isSpectator: !!p.isSpectator,
      score: p.isSpectator ? null : p.score,
    };
  }

  roster() {
    return this.playerList()
      .slice()
      .sort((a, b) => {
        // Players first (by id), then spectators (by id).
        const as = a.isSpectator ? 1 : 0;
        const bs = b.isSpectator ? 1 : 0;
        if (as !== bs) return as - bs;
        return a.id - b.id;
      })
      .map((p) => this.publicPlayer(p));
  }

  scoreEntries() {
    const players = this.activePlayerList()
      .slice()
      .sort((a, b) => b.score - a.score || a.id - b.id);
    const spectators = this.spectatorList()
      .slice()
      .sort((a, b) => a.id - b.id);
    const playerEntries = players.map((p, i) => ({
      playerId: p.id,
      name: p.name,
      score: p.score,
      rank: i + 1,
      streak: p.streak,
      isSpectator: false,
    }));
    const spectatorEntries = spectators.map((p) => ({
      playerId: p.id,
      name: p.name,
      score: null,
      rank: null,
      streak: 0,
      isSpectator: true,
    }));
    return playerEntries.concat(spectatorEntries);
  }

  buildWelcome(playerId, sessionId) {
    const p = this.players[playerId];
    const payload = {
      type: 'welcome',
      sessionId,
      resumeToken: p.resumeToken,
      playerId,
      isHost: sameId(playerId, this.hostId),
      hostId: this.hostId,
      isSpectator: !!p.isSpectator,
      color: p.color,
      phase: this.phase,
      roster: this.roster(),
      you: {
        id: playerId,
        playerId,
        name: p.name,
        score: p.isSpectator ? null : p.score,
        streak: p.streak,
        ready: !!p.ready,
        isSpectator: !!p.isSpectator,
      },
      inProgress: !!this.inProgress,
      questionCount: this.effectiveQuestionCount(),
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
    if (this.phase === PHASE.LOBBY || this.phase === PHASE.READY) {
      // Host Start unlocks when every connected player seat is ready.
      const players = this.connectedActivePlayers();
      const canStart =
        players.length >= 2 && players.every((p) => p.ready || !p.connected);
      payload.canStart = canStart;
    }
    if (this.phase === PHASE.FUNNEL && this.funnel) {
      payload.funnel = this.funnelSnapshot(playerId);
    }
    if (this.phase === PHASE.COUNTDOWN && this.game) {
      payload.endsAt = this.game.countdownEndsAt;
      payload.questionCount = this.game.questionCount;
    }
    if (this.phase === PHASE.WAGER) {
      const me = playerId != null ? this.players[playerId] : null;
      payload.wager = {
        endsAt: this.game ? this.game.wagerEndsAt || null : null,
        maxWager: this.wagerMaxFor(me),
      };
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
    if (this.phase === PHASE.FUNNEL && this.funnel) {
      send({ type: 'funnel_state', ...this.funnelSnapshot(playerId) });
    }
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
    if (this.phase === PHASE.WAGER) {
      const wagers = (this.game && this.game.wagers) || {};
      const myWager =
        wagers[playerId] != null ? Number(wagers[playerId]) : null;
      const me = playerId != null ? this.players[playerId] : null;
      send({
        type: 'wager_state',
        endsAt: this.game ? this.game.wagerEndsAt || null : null,
        maxWager: this.wagerMaxFor(me),
        locked: Object.keys(wagers)
          .map(Number)
          .filter((id) => id !== playerId),
        myWager,
        done: false,
      });
    }
    if (this.phase === PHASE.SCOREBOARD) {
      send({
        type: 'scoreboard',
        entries: this.scoreEntries(),
        remaining: this.game && this.questions
          ? Math.max(0, this.questions.length - (this.game.questionIndex + 1))
          : 0,
        results: (this.lastReveal && this.lastReveal.results) || {},
        pointsDelta: (this.lastReveal && this.lastReveal.pointsDelta) || {},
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
        questionCount: this.effectiveQuestionCount(),
        hostId: this.hostId,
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
  // Category funnel (3 rounds)
  // -------------------------------------------------------------------------

  /**
   * Sanitize a funnel object loaded from storage.
   * @param {any} raw
   * @returns {object|null}
   */
  normalizeFunnel(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const isAllowed = (id) => this.isKnownCategory(id);
    const round = raw.round === 2 || raw.round === 3 ? raw.round : 1;
    const maxPicks = FUNNEL_MAX_PICKS[round] || 3;
    const fallback = this.categoryIdsSync().slice();
    const categoryIds = Array.isArray(raw.categoryIds)
      ? raw.categoryIds.filter((x) => typeof x === 'string' && isAllowed(x))
      : fallback;
    return {
      round,
      maxPicks,
      categoryIds: categoryIds.length ? categoryIds : fallback,
      picks: normalizePicks(raw.picks, maxPicks, isAllowed),
      r1Picks: normalizePicks(raw.r1Picks, 3, isAllowed),
      r2Picks: normalizePicks(raw.r2Picks, 2, isAllowed),
      endsAt: Number(raw.endsAt) || Date.now() + TIMING.FUNNEL_ROUND_MS,
      done: !!raw.done,
      winner: typeof raw.winner === 'string' && isAllowed(raw.winner) ? raw.winner : null,
    };
  }

  /**
   * Public funnel payload for one receiver.
   * Picks are private: each socket only gets `myPicks` (like `wager_state`
   * only sends `myWager`). Others appear only as locked/maxed ids.
   * @param {number|null} playerId
   */
  funnelSnapshot(playerId = null) {
    if (!this.funnel) return null;
    const f = this.funnel;
    // Spectators never vote and must not block host Next / status.
    const connected = this.connectedActivePlayers();
    // Submitted = array present (including empty pass). Maxed = filled the round.
    let waitingFor = 0;
    let lockedCount = 0;
    let maxedCount = 0;
    const lockedIds = [];
    const maxedIds = [];
    for (const p of connected) {
      const picks = f.picks[String(p.id)];
      if (!Array.isArray(picks)) waitingFor += 1;
      else {
        lockedCount += 1;
        lockedIds.push(String(p.id));
        if (picks.length >= (f.maxPicks || 0)) {
          maxedCount += 1;
          maxedIds.push(String(p.id));
        }
      }
    }
    const my =
      playerId != null && Array.isArray(f.picks[String(playerId)])
        ? f.picks[String(playerId)].slice()
        : [];
    // Vote counts stay hidden until the round is over (everyone maxed or done).
    // Same visibility for host and players.
    const roundOver = !!f.done || this.allConnectedFunnelMaxed();
    return {
      round: f.round,
      maxPicks: f.maxPicks,
      categoryIds: f.categoryIds.slice(),
      // Viewer-only picks. Never ship the full playerId → picks map.
      myPicks: my,
      counts: roundOver ? countPicks(f.picks) : {},
      roundOver,
      endsAt: f.endsAt,
      done: !!f.done,
      winner: f.winner || undefined,
      lockedCount,
      maxedCount,
      waitingFor,
      connectedCount: connected.length,
      lockedIds,
      maxedIds,
      // Host Next unlocks only when every active player has maxed (or timer).
      canAdvance: this.allConnectedFunnelMaxed(),
    };
  }

  /** Per-socket funnel_state (private picks), like broadcastWagerState. */
  broadcastFunnelState() {
    if (!this.funnel) return;
    for (const ws of this.state.getWebSockets()) {
      const m = ws.deserializeAttachment() || {};
      const snap = this.funnelSnapshot(m.playerId);
      if (!snap) continue;
      try {
        ws.send(JSON.stringify({ type: 'funnel_state', ...snap }));
      } catch {
        /* ignore */
      }
    }
  }

  /**
   * Start the 3-round category funnel from the lobby.
   * Round 1 = all categories, max 3 picks each.
   */
  async beginFunnel() {
    await this.ensureCategoryIds();
    this.funnel = {
      round: 1,
      maxPicks: FUNNEL_MAX_PICKS[1],
      categoryIds: this.categoryIdsSync().slice(),
      picks: {},
      r1Picks: {},
      r2Picks: {},
      endsAt: Date.now() + TIMING.FUNNEL_ROUND_MS,
      done: false,
      winner: null,
    };
    await this.state.storage.put('funnel', this.funnel);
    await this.setPhase(PHASE.FUNNEL);
    await this.cancelTimersOfType('funnel_end');
    await this.scheduleTimer(this.funnel.endsAt, 'funnel_end', {
      round: this.funnel.round,
    });
    this.broadcastFunnelState();
  }

  /** Drop funnel state (game start / play again / host pick). */
  async clearFunnel() {
    this.funnel = null;
    await this.state.storage.put('funnel', null);
    await this.cancelTimersOfType('funnel_end');
  }

  /**
   * Replace this player's picks for the current round.
   * @param {WebSocket} ws
   * @param {number} playerId
   * @param {any} data
   */
  /**
   * Per-action debounce for host controls (start/skip/continue/play again).
   * Different actions are independent so Continue → Lock is not eaten.
   * @param {{id:number, lastHostAt?:number, lastHostAction?:string}} player
   * @param {string} action
   */
  throttleHost(player, action) {
    const now = Date.now();
    if (
      player.lastHostAction === action &&
      now - (player.lastHostAt || 0) < TIMING.HOST_ACTION_RATE_LIMIT_MS
    ) {
      return false;
    }
    player.lastHostAction = action;
    player.lastHostAt = now;
    return true;
  }

  async handleFunnelPick(ws, playerId, data) {
    if (this.phase !== PHASE.FUNNEL || !this.funnel || this.funnel.done) return;
    const player = this.players[playerId];
    if (!player) return;
    // Spectators do not vote in the funnel.
    if (player.isSpectator) return;
    const now = Date.now();
    if (now - (player.lastFunnelPickAt || 0) < TIMING.FUNNEL_PICK_RATE_LIMIT_MS) {
      // Resync so optimistic client state cannot drift.
      this.broadcastFunnelState();
      return;
    }
    player.lastFunnelPickAt = now;
    const allowed = new Set(this.funnel.categoryIds);
    const max = this.funnel.maxPicks;
    const raw = Array.isArray(data.categoryIds) ? data.categoryIds : [];
    const seen = new Set();
    const ids = [];
    for (const x of raw) {
      const cid = String(x);
      if (!allowed.has(cid) || seen.has(cid)) continue;
      seen.add(cid);
      ids.push(cid);
      if (ids.length >= max) break;
    }
    // Empty array = pass (locked with 0 picks). Non-empty replaces prior picks.
    const prev = this.funnel.picks[String(playerId)];
    const same =
      Array.isArray(prev) &&
      prev.length === ids.length &&
      prev.every((v, i) => v === ids[i]);
    if (same) return;
    if (ids.length) this.funnel.picks[String(playerId)] = ids;
    else this.funnel.picks[String(playerId)] = [];
    await this.state.storage.put('funnel', this.funnel);
    this.broadcastFunnelState();
    // Do not auto-advance on max: host clicks Next (same as scoreboard),
    // or the round timer fires. Avoids yanking the table mid-thought.
  }

  /**
   * True when every connected *player* has already sent *some* picks this
   * round (including an explicit empty pass). Spectators do not vote and
   * never block. Progress UI only — do not advance on this.
   */
  allConnectedFunnelPicked() {
    if (!this.funnel) return false;
    const connected = this.connectedActivePlayers();
    if (!connected.length) return true;
    return connected.every((p) => this.funnel.picks[String(p.id)] != null);
  }

  /**
   * Early-advance only when every connected *player* has filled this round's
   * max (R1=3, R2=2, R3=1). Spectators do not block. Otherwise wait for the
   * round timer or host Continue.
   */
  allConnectedFunnelMaxed() {
    if (!this.funnel) return false;
    const connected = this.connectedActivePlayers();
    if (!connected.length) return true;
    const max = this.funnel.maxPicks || 0;
    return connected.every((p) => {
      const picks = this.funnel.picks[String(p.id)];
      return Array.isArray(picks) && picks.length >= max;
    });
  }

  /**
   * Top X categories from R2 pick counts, X = clamp(players+1, 3, 6).
   * Ties: higher R2, then higher R1, then category id order.
   * @returns {string[]}
   */
  shortlistRound3() {
    const f = this.funnel;
    const r1 = countPicks(f.r1Picks);
    const r2 = countPicks(f.r2Picks);
    const pool = f.categoryIds.slice();
    pool.sort((a, b) => {
      const d2 = (r2[b] || 0) - (r2[a] || 0);
      if (d2) return d2;
      const d1 = (r1[b] || 0) - (r1[a] || 0);
      if (d1) return d1;
      return a.localeCompare(b);
    });
    const n = this.activePlayerList().length;
    const x = Math.max(3, Math.min(6, n + 1));
    return pool.slice(0, x);
  }

  /**
   * Winner for R3: highest R3 count, then R2, then R1, then category id.
   * @returns {string}
   */
  resolveFunnelWinner() {
    const f = this.funnel;
    const r1 = countPicks(f.r1Picks);
    const r2 = countPicks(f.r2Picks);
    const r3 = countPicks(f.picks);
    const pool = f.categoryIds.slice();
    pool.sort((a, b) => {
      const d3 = (r3[b] || 0) - (r3[a] || 0);
      if (d3) return d3;
      const d2 = (r2[b] || 0) - (r2[a] || 0);
      if (d2) return d2;
      const d1 = (r1[b] || 0) - (r1[a] || 0);
      if (d1) return d1;
      return a.localeCompare(b);
    });
    return pool[0] || 'mixed';
  }

  /**
   * Advance to the next funnel round, or resolve R3 into a game.
   * @param {WebSocket|null} [ws] for error reporting on pack failure
   */
  /**
   * Advance to the next funnel round, or resolve R3 into a game.
   * @param {WebSocket|null} [ws] for error reporting on pack failure
   * @param {number|null} [expectedRound] ignore if funnel already moved on
   */
  async advanceFunnel(ws = null, expectedRound = null) {
    if (!this.funnel || this.funnel.done || this.phase !== PHASE.FUNNEL) return;
    const f = this.funnel;
    if (expectedRound != null && f.round !== expectedRound) return;
    await this.cancelTimersOfType('funnel_end');

    if (f.round === 1) {
      f.r1Picks = Object.fromEntries(
        Object.entries(f.picks).map(([k, v]) => [k, v.slice()])
      );
      // R2 funnels to categories picked in R1 (shared menu after R1 ends).
      // Counts stay hidden until the round is over.
      const shortlist = uniquePickedIds(f.r1Picks);
      f.round = 2;
      f.maxPicks = FUNNEL_MAX_PICKS[2];
      f.categoryIds = shortlist.length ? shortlist : this.categoryIdsSync().slice();
      f.picks = {};
      f.endsAt = Date.now() + TIMING.FUNNEL_ROUND_MS;
      await this.state.storage.put('funnel', f);
      await this.scheduleTimer(f.endsAt, 'funnel_end', { round: f.round });
      this.broadcastFunnelState();
      return;
    }

    if (f.round === 2) {
      f.r2Picks = Object.fromEntries(
        Object.entries(f.picks).map(([k, v]) => [k, v.slice()])
      );
      f.round = 3;
      f.maxPicks = FUNNEL_MAX_PICKS[3];
      f.categoryIds = this.shortlistRound3();
      f.picks = {};
      f.endsAt = Date.now() + TIMING.FUNNEL_ROUND_MS;
      await this.state.storage.put('funnel', f);
      await this.scheduleTimer(f.endsAt, 'funnel_end', { round: f.round });
      this.broadcastFunnelState();
      return;
    }

    // Round 3 → resolve.
    f.done = true;
    f.winner = this.resolveFunnelWinner();
    await this.state.storage.put('funnel', f);
    this.broadcastFunnelState();
    const winner = f.winner;
    await this.clearFunnel();
    await this.selectCategory(winner, 'vote');
    await this.startGame(ws);
    // If the winning pack is empty, fall back to mixed so the game still starts.
    if (this.phase === PHASE.READY && this.category === winner && winner !== 'mixed') {
      await this.selectCategory('mixed', 'vote');
      await this.startGame(ws);
    }
  }

  // -------------------------------------------------------------------------
  // Game flow
  // -------------------------------------------------------------------------

  async selectCategory(categoryId, by) {
    this.category = categoryId;
    await this.state.storage.put('category', categoryId);
    this.broadcast({ type: 'category_selected', categoryId, by });
    await this.setPhase(PHASE.READY);
  }

  /**
   * @param {WebSocket|null} ws
   * @param {{seed?: number}} [opts] seed override for reproducible tests
   */
  async startGame(ws, opts = {}) {
    const categoryId = this.category;
    // New game: drop any leftover funnel state.
    await this.clearFunnel();
    const seed =
      Number.isFinite(opts.seed) && opts.seed != null
        ? opts.seed >>> 0
        : crypto.getRandomValues(new Uint32Array(1))[0] >>> 0;
    const questions = await this.loadQuestions(categoryId, seed);
    if (!questions || !questions.length) {
      log('pack_unavailable', { categoryId, code: this.code });
      if (ws) {
        this.sendErr(ws, 'pack_unavailable', `no questions for category ${categoryId}`);
      }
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
    const rng = mulberry32(seed || 1);
    let packIds;
    if (categoryId === 'mixed') {
      // Sample a handful of packs instead of fetching all 80+ sequentially
      // (that stalls startGame / host_skip_funnel).
      packIds = shuffle(this.realCategoryIds(), rng).slice(0, 10);
    } else if (isMixedTopicId(categoryId)) {
      // Mixed within one section: sample packs from that topic only.
      const topicId = topicIdFromMixed(categoryId);
      const topicPacks = topicId ? await this.packsForTopic(topicId) : [];
      const base = topicPacks.length ? topicPacks : this.realCategoryIds();
      packIds = shuffle(base, rng).slice(0, Math.min(8, base.length));
    } else {
      packIds = [categoryId];
    }
    let pool = [];
    const fetches = packIds.map(async (id) => {
      /** @type {any[]} */
      const out = [];
      try {
        const res = await this.env.ASSETS.fetch(
          new Request(`https://assets.trivia/data/categories/${id}.json`)
        );
        if (!res.ok) return out;
        const pack = await res.json();
        const list = Array.isArray(pack) ? pack : pack.questions || [];
        for (const q of list) {
          if (
            q &&
            typeof q.q === 'string' &&
            Array.isArray(q.choices) &&
            q.choices.length === 4 &&
            Number.isInteger(q.correct) &&
            q.correct >= 0 &&
            q.correct <= 3
          ) {
            out.push(q);
          }
        }
      } catch (err) {
        logCaught('pack_load_fail', err, { id });
      }
      return out;
    });
    const chunks = await Promise.all(fetches);
    // Deterministic order: packIds order, not fetch completion order.
    for (const chunk of chunks) pool.push(...chunk);
    if (!pool.length) {
      // Resample the remaining packs before giving up on mixed.
      const rest = shuffle(this.realCategoryIds(), rng).slice(0, 20);
      const more = await Promise.all(
        rest.map(async (id) => {
          try {
            const res = await this.env.ASSETS.fetch(
              new Request(`https://assets.trivia/data/categories/${id}.json`)
            );
            if (!res.ok) return [];
            const pack = await res.json();
            const list = Array.isArray(pack) ? pack : pack.questions || [];
            return list.filter(
              (q) =>
                q &&
                typeof q.q === 'string' &&
                Array.isArray(q.choices) &&
                q.choices.length === 4 &&
                Number.isInteger(q.correct) &&
                q.correct >= 0 &&
                q.correct <= 3,
            );
          } catch (err) {
            logCaught('pack_resample_fail', err, { id });
            return [];
          }
        }),
      );
      pool = more.flat();
    }
    if (!pool.length) return null;

    const picked = shuffle(pool, rng).slice(0, this.effectiveQuestionCount());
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

  /** @returns {number} questions per game (host setting, clamped to options) */
  effectiveQuestionCount() {
    return QUESTION_COUNT_OPTIONS.includes(this.questionCount)
      ? this.questionCount
      : DEFAULT_QUESTION_COUNT;
  }

  /**
   * Names are editable in lobby/ready/funnel until the first question starts.
   * @returns {boolean}
   */
  namesLocked() {
    return (
      !!this.inProgress &&
      (this.phase === PHASE.COUNTDOWN ||
        this.phase === PHASE.WAGER ||
        this.phase === PHASE.QUESTION ||
        this.phase === PHASE.REVEAL ||
        this.phase === PHASE.SCOREBOARD ||
        this.phase === PHASE.GAME_OVER)
    );
  }

  /**
   * Final-question wager cap for one player.
   * @param {any} player
   * @returns {number}
   */
  wagerMaxFor(player) {
    return Math.max(player && player.score || 0, WAGER_MIN_FLOOR);
  }

  async askQuestion() {
    if (!this.game || !this.questions) return;
    const nextIndex = this.game.questionIndex + 1;
    if (nextIndex >= this.questions.length) {
      await this.enterGameOver();
      return;
    }
    // Safety: never open the last question without a wager pass.
    const isLast = nextIndex === this.questions.length - 1;
    if (isLast && !this.game.wagerResolved) {
      await this.enterWager();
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

  /** Skip to reveal once every connected *player* has answered. Spectators may answer but never block. */
  async maybeEarlyLock() {
    if (this.phase !== PHASE.QUESTION || !this.game || !this.questions) return;
    const q = this.questions[this.game.questionIndex];
    if (!q) return;
    const connected = this.connectedActivePlayers();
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
    /** Per-player right/wrong for the scoreboard. Safe after reveal. */
    const results = {};

    for (const p of this.playerList()) {
      const choice = bucket[p.id];
      const streakBefore = p.streak || 0;
      const isSpectator = !!p.isSpectator;
      const isLast =
        this.game &&
        this.questions &&
        this.game.questionIndex === this.questions.length - 1;
      const wagers = (this.game && this.game.wagers) || {};
      const wager =
        isLast && !isSpectator && wagers[p.id] != null
          ? Number(wagers[p.id]) || 0
          : 0;
      if (choice == null || choice !== q.correct) {
        // Spectators never score; still record right/wrong for the card.
        if (isSpectator) {
          pointsDelta[p.id] = 0;
          results[p.id] = {
            correct: false,
            choiceIndex: choice == null ? null : Number(choice),
            points: 0,
            isSpectator,
          };
        } else {
          // Final question: lose the stake (floored at 0).
          const loss = wager;
          p.score = Math.max(0, (p.score || 0) - loss);
          p.streak = 0;
          pointsDelta[p.id] = -loss;
          results[p.id] = {
            correct: false,
            choiceIndex: choice == null ? null : Number(choice),
            points: -loss,
            isSpectator: false,
            wager,
          };
        }
      } else {
        if (isSpectator) {
          // Private practice answer: no score, no streak.
          pointsDelta[p.id] = 0;
          results[p.id] = {
            correct: true,
            choiceIndex: Number(choice),
            points: 0,
            isSpectator: true,
          };
        } else {
          // Speed bonus uses remainingMs at submit time.
          const remainingMs = Math.max(0, p.lastAnswerRemainingMs || 0);
          const pts = scoreForAnswer(remainingMs, TIMING.QUESTION_MS, streakBefore);
          const total = pts + wager;
          pointsDelta[p.id] = total;
          p.score += total;
          p.streak = streakBefore + 1;
          results[p.id] = {
            correct: true,
            choiceIndex: Number(choice),
            points: total,
            isSpectator: false,
            wager,
          };
        }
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
      results,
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
      // Who was right this question (from last reveal) so the card is obvious.
      results: (this.lastReveal && this.lastReveal.results) || {},
      pointsDelta: (this.lastReveal && this.lastReveal.pointsDelta) || {},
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
    const nextIndex = this.game.questionIndex + 1;
    if (nextIndex >= this.questions.length) {
      await this.enterGameOver();
      return;
    }
    // Final question: custom wager first (once per game).
    const isLast = nextIndex === this.questions.length - 1;
    if (isLast && !this.game.wagerResolved) {
      await this.enterWager();
      return;
    }
    await this.askQuestion();
  }

  /**
   * Final-question wager phase. Each player locks 0..max(score, 500).
   * Amounts stay private until reveal; only lock state is broadcast.
   */
  async enterWager() {
    if (!this.game) return;
    this.game.wagers = {};
    this.game.wagerResolved = false;
    this.game.wagerEndsAt = Date.now() + TIMING.WAGER_MS;
    await this.state.storage.put('game', this.game);
    await this.setPhase(PHASE.WAGER);
    await this.broadcastWagerState();
    await this.scheduleTimer(Date.now() + TIMING.WAGER_MS, 'wager_end');
  }

  broadcastWagerState() {
    const wagers = (this.game && this.game.wagers) || {};
    const locked = Object.keys(wagers).map(Number);
    for (const ws of this.state.getWebSockets()) {
      const m = ws.deserializeAttachment() || {};
      const pid = m.playerId;
      const me = pid != null ? this.players[pid] : null;
      const myWager = pid != null && wagers[pid] != null ? Number(wagers[pid]) : null;
      try {
        ws.send(
          JSON.stringify({
            type: 'wager_state',
            endsAt: this.game ? this.game.wagerEndsAt || null : null,
            maxWager: this.wagerMaxFor(me),
            locked: locked.filter((id) => id !== pid),
            myWager,
            done: this.phase !== PHASE.WAGER,
          }),
        );
      } catch {
        /* ignore */
      }
    }
  }

  /**
   * @param {WebSocket} ws
   * @param {any} player
   * @param {any} data
   */
  async handleSubmitWager(ws, player, data) {
    if (this.phase !== PHASE.WAGER || !this.game) return;
    if (player.isSpectator) return;
    const now = Date.now();
    if (now - (player.lastWagerAt || 0) < TIMING.ANSWER_RATE_LIMIT_MS) return;
    player.lastWagerAt = now;
    // Lock once per wager round.
    if (this.game.wagers && this.game.wagers[player.id] != null) return;
    const max = Math.max(player.score || 0, WAGER_MIN_FLOOR);
    let amount = Math.floor(Number(data.amount));
    if (!Number.isFinite(amount)) amount = 0;
    amount = Math.max(0, Math.min(amount, max));
    if (!this.game.wagers) this.game.wagers = {};
    this.game.wagers[player.id] = amount;
    await this.state.storage.put('game', this.game);
    await this.persistPlayers();
    this.broadcastWagerState();
    if (this.allConnectedWagered()) {
      await this.leaveWagerPhase();
    }
  }

  allConnectedWagered() {
    const wagers = (this.game && this.game.wagers) || {};
    const connected = this.connectedActivePlayers();
    if (!connected.length) return false;
    return connected.every((p) => wagers[p.id] != null);
  }

  async leaveWagerPhase() {
    if (this.phase !== PHASE.WAGER || !this.game) return;
    await this.cancelTimersOfType('wager_end');
    this.game.wagerResolved = true;
    if (!this.game.wagers) this.game.wagers = {};
    // Anyone who never locked gets 0.
    for (const p of this.playerList()) {
      if (p.isSpectator) continue;
      if (this.game.wagers[p.id] == null) this.game.wagers[p.id] = 0;
    }
    this.game.wagerEndsAt = null;
    await this.state.storage.put('game', this.game);
    this.broadcastWagerState();
    await this.askQuestion();
  }

  /**
   * Rematch: new game, same category + questionCount + seats, no lobby/funnel.
   */
  async rematch() {
    if (!this.category) {
      // Should not happen; fall back to lobby rather than crash.
      await this.resetToLobby();
      return;
    }
    // Keep category + questionCount; clear funnel/wagers/last reveal.
    await this.clearFunnel();
    this.lastReveal = null;
    await this.state.storage.put('lastReveal', null);
    await this.startGame(null);
  }

  async enterGameOver() {
    await this.cancelTimersOfType('question_end');
    await this.cancelTimersOfType('reveal_end');
    await this.cancelTimersOfType('scoreboard_end');
    await this.cancelTimersOfType('countdown_end');
    await this.cancelTimersOfType('funnel_end');
    await this.clearFunnel();
    const standings = this.scoreEntries();
    this.broadcast({ type: 'game_over', finalStandings: standings });
    this.inProgress = false;
    await this.state.storage.put('inProgress', false);
    await this.setPhase(PHASE.GAME_OVER);
    // Best-effort history write — never block or fail game over (D1).
    await this.persistGameHistory(standings);
  }

  /**
   * Insert one finished game into D1 `games`. Errors are swallowed so a
   * D1 outage never blocks the final screen.
   * @param {Array<object>} standings
   */
  async persistGameHistory(standings) {
    const db = this.env && this.env.DB;
    if (!db || !this.code) return;
    try {
      const categoryId =
        (this.game && this.game.categoryId) || this.category || null;
      const payload = JSON.stringify(
        (standings || []).map((e) => ({
          playerId: e.playerId,
          name: e.name,
          score: e.score,
          rank: e.rank,
          streak: e.streak,
          isSpectator: !!e.isSpectator,
        }))
      );
      await db
        .prepare(
          'INSERT INTO games (room_code, category_id, finished_at, standings_json) VALUES (?, ?, ?, ?)'
        )
        .bind(this.code, categoryId, Date.now(), payload)
        .run();
    } catch (err) {
      logCaught('history_insert_fail', err, { code: this.code });
    }
  }

  async resetToLobby() {
    this.category = null;
    await this.clearFunnel();
    this.game = null;
    this.questions = null;
    this.answers = {};
    this.inProgress = false;
    this.lastReveal = null;
    await this.state.storage.put('category', null);
    await this.state.storage.put('funnel', null);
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
    // Re-welcome every live socket so both seats land in the lobby together
    // without tearing down connections (play again must not kick anyone).
    for (const ws of this.state.getWebSockets()) {
      const m = ws.deserializeAttachment() || {};
      if (m.playerId == null) continue;
      this.sendWelcomeWithResume(ws, m.playerId, m.sessionId);
    }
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
    // Funnel picks stay for shortlist history; they no longer block progress.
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
        isSpectator: !!p.isSpectator,
        score: p.isSpectator ? null : p.score,
      },
    });

    if (this.hostId === playerId || sameId(this.hostId, playerId)) {
      // Only connected player seats may inherit host (match webSocketClose).
      const next = this.activePlayerList()
        .filter((pp) => pp.connected)
        .sort((a, b) => a.id - b.id)[0];
      this.hostId = next ? next.id : null;
      await this.state.storage.put('hostId', this.hostId);
      // Full roster so every client drops stale isHost flags.
      this.broadcastState();
    }

    if (this.phase === PHASE.QUESTION) {
      await this.maybeEarlyLock();
    }
    if (this.phase === PHASE.FUNNEL && this.allConnectedFunnelMaxed()) {
      await this.advanceFunnel();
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

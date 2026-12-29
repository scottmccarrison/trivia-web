/**
 * Trivia client bootstrap: overlay router, shared app state, and the
 * full server→client protocol switch. Overlay-only navigation — no
 * full-page menu routes. Game surface (ambient canvas) stays live under
 * every modal.
 */

import { createNet } from './net.js';
import { initLobby } from './lobby.js';
import { initFunnel } from './funnel.js';
import { initCategory } from './category.js';
import { initGame } from './game.js';
import { initScoreboard } from './scoreboard.js';
import {
  initConfetti,
  burstConfetti,
  getMuted,
  toggleMute,
  playWin,
} from './audio.js';
import { FALLBACK_CATEGORIES } from './packs.js';
import { urlPrefix as sharedUrlPrefix, sameId } from '../shared/util.js';
import { REACTION_EMOJI } from '../shared/protocol.js';
import {
  CATEGORY_REQUEST_MAX,
  cleanCategoryRequest,
  isValidCategoryRequest,
} from '../shared/category-request.js';

// ---------------------------------------------------------------------------
// Overlay ids in DOM order
// ---------------------------------------------------------------------------

const OVERLAYS = [
  'home',
  'nickname',
  'lobby',
  'funnel',
  'category',
  'vote',
  'question',
  'reveal',
  'wager',
  'scoreboard',
  'final',
];

/** Player color palette (index into welcome/player color). */
const COLORS = [
  '#4f8cff',
  '#7c5cff',
  '#5dffa0',
  '#ffb020',
  '#ff6b8a',
  '#2dd4bf',
  '#f472b6',
  '#94a3b8',
  '#a3e635',
  '#fb923c',
];

// ---------------------------------------------------------------------------
// Storage helpers (per-room nickname + resumeToken; global mute)
// ---------------------------------------------------------------------------

function nickKey(room) {
  return `trivia:nick:${room}`;
}
function resumeKey(room) {
  return `trivia:resume:${room}`;
}

function cacheName(room, name) {
  try {
    localStorage.setItem(nickKey(room), name);
  } catch {
    /* ignore */
  }
}
function cachedName(room) {
  try {
    return localStorage.getItem(nickKey(room)) || '';
  } catch {
    return '';
  }
}
// Resume tokens must be per-tab (sessionStorage). localStorage is shared
// across tabs on the same origin, so a second tab would resume (steal) the
// first tab's seat — including the host role and kick controls.
function cacheResume(room, token) {
  try {
    if (token) sessionStorage.setItem(resumeKey(room), token);
  } catch {
    /* ignore */
  }
}
function cachedResume(room) {
  try {
    return sessionStorage.getItem(resumeKey(room)) || '';
  } catch {
    return '';
  }
}
function clearResume(room) {
  try {
    sessionStorage.removeItem(resumeKey(room));
  } catch {
    /* ignore */
  }
}

/** room -> timeout id for delayed resume expiry after Leave */
const resumeExpireTimers = new Map();

/**
 * Keep the resume token for a short grace window after Leave so the
 * player can rejoin the same seat from the same tab.
 * @param {string} room
 * @param {number} ms
 */
function scheduleResumeExpire(room, ms = 120000) {
  if (resumeExpireTimers.has(room)) {
    clearTimeout(resumeExpireTimers.get(room));
  }
  resumeExpireTimers.set(
    room,
    setTimeout(() => {
      resumeExpireTimers.delete(room);
      clearResume(room);
    }, ms),
  );
}

/** Cancel a pending resume expiry (player rejoined). */
function cancelResumeExpire(room) {
  const t = resumeExpireTimers.get(room);
  if (t) {
    clearTimeout(t);
    resumeExpireTimers.delete(room);
  }
}

// ---------------------------------------------------------------------------
// Ambient background (live under overlays)
// ---------------------------------------------------------------------------

function startBackground() {
  const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('bg'));
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  function resize() {
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const stars = Array.from({ length: 40 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: 0.6 + Math.random() * 1.8,
    v: 0.05 + Math.random() * 0.2,
  }));

  function frame() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);
    // Subtle vignette gradient
    const g = ctx.createRadialGradient(w / 2, h * 0.3, 10, w / 2, h * 0.5, h);
    g.addColorStop(0, '#141422');
    g.addColorStop(1, '#0b0b0f');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (const s of stars) {
      s.y += s.v;
      if (s.y > h + 4) {
        s.y = -4;
        s.x = Math.random() * w;
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------------------
// App context shared with screen modules
// ---------------------------------------------------------------------------

/** @type {any} */
const app = {
  net: null,
  state: {
    roomCode: '',
    phase: 'home',
    playerId: null,
    sessionId: null,
    isHost: false,
    /** Server-authoritative current host player id. */
    hostId: null,
    isSpectator: false,
    color: 0,
    roster: [],
    you: { score: 0, streak: 0, ready: false, isSpectator: false },
    inProgress: false,
    /** Live 3-round category funnel snapshot (or null). */
    funnel: null,
    voteTally: {},
    myVote: null,
    voteEndsAt: 0,
    voteKind: null,
    voteVotable: false,
    nominations: [],
    myNominations: [],
    selectedCategory: null,
    questionCount: 10,
    prevScores: {},
    lastResult: null,
    /** Question id we already answered (resume lock) (H3). */
    answeredQuestionId: null,
    /** Choice index for answeredQuestionId, if known (H3). */
    myChoiceIndex: null,
    /** Locked final-question wager for this player (or null). */
    myWager: null,
    wagerMax: 500,
  },

  /**
   * True when this client's seat is the room host.
   * Authoritative source: `state.hostId` from the server. Roster `isHost` is a
   * fallback only (and can go stale after a host transfer if only one
   * player_updated fires).
   */
  isSelfHost() {
    const id = this.state.playerId;
    if (id == null) return false;
    if (this.state.hostId != null) {
      return sameId(id, this.state.hostId);
    }
    const me = (this.state.roster || []).find((r) => r && sameId(r.id, id));
    return !!(me && me.isHost);
  },

  /**
   * Map a color index / hex to CSS.
   * @param {number | string} c
   */
  colorToCss(c) {
    if (typeof c === 'string' && c.startsWith('#')) return c;
    const idx = typeof c === 'number' ? c : 0;
    return COLORS[Math.abs(idx) % COLORS.length];
  },

  /** Current share URL with ?room=CODE. */
  shareUrl() {
    const url = new URL(location.href);
    url.searchParams.set('room', app.state.roomCode);
    return url.toString();
  },

  cachedName() {
    return cachedName(app.state.roomCode);
  },

  /**
   * @param {string} name
   */
  cacheName(name) {
    cacheName(app.state.roomCode, name);
  },

  /**
   * Show exactly one overlay; hide the rest.
   * @param {string} name
   */
  showOverlay(name) {
    app.state.phase = name;
    for (const id of OVERLAYS) {
      const el = document.getElementById(`overlay-${id}`);
      if (!el) continue;
      const show = id === name;
      if (show) {
        el.hidden = false;
        el.classList.remove('hidden');
      } else {
        el.hidden = true;
        el.classList.add('hidden');
      }
    }
    mountOverlayStrip(name);
    const roomPill = document.getElementById('chrome-room');
    if (roomPill) {
      if (app.state.roomCode) {
        roomPill.hidden = false;
        roomPill.textContent = app.state.roomCode;
      } else {
        roomPill.hidden = true;
      }
    }
    updateStripNext(name);
  },

  /** @returns {string} */
  activeOverlay() {
    return app.state.phase;
  },

  /**
   * Sticky timer bar.
   * @param {number} frac 0..1 remaining
   * @param {string} label
   */
  setTimerFraction(frac, label) {
    const fill = document.getElementById('timer-bar-fill');
    const lab = document.getElementById('timer-label');
    if (fill) {
      const pct = Math.max(0, Math.min(1, frac)) * 100;
      fill.style.width = `${pct}%`;
      fill.classList.toggle('warn', pct <= 40 && pct > 15);
      fill.classList.toggle('danger', pct <= 15);
    }
    if (lab) lab.textContent = label || '';
  },

  /**
   * @param {string} msg
   */
  toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(app._toastTimer);
    app._toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2200);
  },
  showToast(msg, ms = 2200) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(app._toastTimer);
    app._toastTimer = setTimeout(() => {
      el.hidden = true;
    }, ms);
  },
};

// Screen modules (wired after DOM ready)
const lobby = initLobby(app);

// Request-a-category dialog (opened from the home screen). Kept out of
// OVERLAYS so it stacks over the home screen instead of replacing it.
let reqCatLastFocus = null;
let reqCatOpen = false;

// Screens that show the room code / Live badge / Leave strip above their card
// (all except home, the nickname prompt and the stacked request dialog).
const STRIP_OVERLAYS = new Set([
  'lobby', 'funnel', 'category', 'vote',
  'question', 'reveal', 'wager', 'scoreboard', 'final',
]);

/**
 * Room code, Live badge, Next, Leave and mute live in one strip that is shown
 * at the top of the active in-game screen (so nothing can scroll underneath
 * it). The elements have fixed ids, so move the same nodes into the active
 * screen's strip. A strip is never cloned twice: the first mount moves the
 * one that lives in index.html (inside the template) onto the page, and every
 * later screen reuses that single node.
 * @param {string} name overlay name
 */
function mountOverlayStrip(name) {
  if (!STRIP_OVERLAYS.has(name)) return;
  const body = document.querySelector(`#overlay-${name} > .overlay-body`);
  const tpl = /** @type {HTMLTemplateElement|null} */ (
    document.getElementById('tpl-overlay-strip')
  );
  if (!body || !tpl) return;
  let strip = /** @type {HTMLElement|null} */ (body.querySelector(':scope > .overlay-strip'));
  if (!strip) {
    strip = /** @type {HTMLElement} */ (
      document.querySelector('.overlay > .overlay-body > .overlay-strip') ||
      tpl.content.querySelector('.overlay-strip')
    );
    body.insertBefore(strip, body.firstChild);
  }
  const left = strip.querySelector('#chrome-left');
  const right = strip.querySelector('#chrome-right');
  for (const id of ['chrome-room', 'conn-badge']) {
    const el = strip.querySelector(`#${id}`) || document.getElementById(id);
    if (el && left && el.parentNode !== left) left.appendChild(el);
  }
  // "Leave" on wide screens, "Exit" on phones, without depending on CSS order.
  const leave = strip.querySelector('#btn-leave');
  if (leave) {
    const full = leave.querySelector('.leave-label-full');
    const short = leave.querySelector('.leave-label-short');
    const narrow = window.matchMedia('(max-width: 440px)').matches;
    if (full) full.hidden = narrow;
    if (short) short.hidden = !narrow;
  }
  // Keep the strip's fixed order: mute, Leave, Next (Next outermost, so it
  // never shifts sideways when it appears).
  ['mute-btn', 'btn-leave', 'btn-next-question-chrome'].forEach((id, i) => {
    const el = strip.querySelector(`#${id}`) || document.getElementById(id);
    const at = right ? right.children[i] : null;
    if (el && right && el !== at) right.insertBefore(el, at || null);
  });
}

/**
 * The strip's Next button: on a question it skips to the results, on the
 * results it goes to the scoreboard. On the scoreboard scoreboard.js labels it
 * ("Next question" / "Final standings") and owns the click.
 * @param {string} name overlay name
 */
function updateStripNext(name) {
  const btn = /** @type {HTMLButtonElement|null} */ (
    document.getElementById('btn-next-question-chrome')
  );
  if (!btn) return;
  if (name === 'scoreboard') return;
  const host = app.isSelfHost();
  const show = host && (name === 'question' || name === 'reveal');
  btn.classList.toggle('hidden', !show);
  if (!show) return;
  btn.textContent = name === 'question' ? 'Show results' : 'Scoreboard';
  btn.onclick = () => {
    if (app.net) app.net.sendHostSkipQuestion();
  };
}

/**
 * Normalize a funnel snapshot. Picks are private: keep only `myPicks`
 * for this client. Drop any full playerId → picks map if present.
 * @param {any} snap
 * @returns {any}
 */
function sanitizeFunnel(snap) {
  if (!snap || typeof snap !== 'object') return snap;
  const out = { ...snap };
  delete out.picks;
  if (!Array.isArray(out.myPicks)) out.myPicks = [];
  return out;
}

const funnel = initFunnel(app);
const category = initCategory(app);
const game = initGame(app);
const scoreboard = initScoreboard(app);

// ---------------------------------------------------------------------------
// Protocol: server → client
// ---------------------------------------------------------------------------

/**
 * @param {any} data
 */
function handleMessage(data) {
  switch (data.type) {
    case 'welcome': {
      app.state.sessionId = data.sessionId;
      app.state.playerId = data.playerId;
      app.state.hostId = data.hostId != null ? data.hostId : null;
      app.state.isSpectator = !!data.isSpectator;
      if (typeof data.color !== 'undefined') app.state.color = data.color;
      app.state.phase = data.phase || 'lobby';
      app.state.roster = Array.isArray(data.roster) ? data.roster.slice() : [];
      app.state.inProgress = !!data.inProgress;
      // Host flag comes from OUR roster seat only (never data.isHost alone).
      app.state.isHost = app.isSelfHost();
      {
        const me = app.state.roster.find((r) => r && sameId(r.id, data.playerId));
        if (me && typeof me.isSpectator === 'boolean') {
          app.state.isSpectator = me.isSpectator;
        }
      }
      if (data.you) {
        app.state.you = {
          score: data.you.score == null ? null : Number(data.you.score),
          streak: Number(data.you.streak) || 0,
          ready: !!data.you.ready,
          isSpectator: !!data.you.isSpectator,
          name: data.you.name || app.cachedName(),
        };
      }
      if (data.resumeToken) {
        cacheResume(app.state.roomCode, data.resumeToken);
      }
      if (data.category) app.state.selectedCategory = data.category;
      if (data.funnel) app.state.funnel = sanitizeFunnel(data.funnel);
      if (Number.isFinite(Number(data.questionCount))) {
        app.state.questionCount = Number(data.questionCount);
      }
      if (typeof data.canStart === 'boolean') app.state.canStart = data.canStart;
      if (data.phase === 'wager') {
        showWager(data.wager || {});
        lobby.render();
        break;
      }

      // Rebuild UI from any resume snapshot fields, else route by phase.
      // Lobby after play-again must win over stale question/score fields.
      if (data.phase === 'lobby' || data.phase === 'ready') {
        routePhase('lobby', data);
      } else if (data.phase === 'reveal') {
        if (data.question) game.setQuestionContext(data.question);
        game.showReveal(data.question_result || data);
      } else if (data.question) {
        game.showQuestion(data.question);
      } else if (data.entries || data.scoreboard) {
        scoreboard.showScoreboard({
          entries: data.entries || data.scoreboard,
          results: data.results || {},
          remaining: data.remaining,
        });
      } else if (data.finalStandings) {
        scoreboard.showFinal({ finalStandings: data.finalStandings });
      } else if (data.funnel || data.phase === 'funnel') {
        // Restore funnel overlay after reconnect / resume.
        app.state.funnel = sanitizeFunnel(data.funnel || app.state.funnel);
        funnel.load().then(() => {
          funnel.render();
          app.showOverlay('funnel');
        });
      } else {
        routePhase(app.state.phase, data);
      }
      lobby.render();
      break;
    }

    case 'state': {
      // Phase-specific snapshot; merge common fields then route.
      if (data.phase) app.state.phase = data.phase;
      if (Array.isArray(data.roster)) {
        app.state.roster = data.roster.slice();
        lobby.renderRoster();
      }
      if (data.you) {
        app.state.you = {
          score: data.you.score == null ? null : Number(data.you.score),
          streak: Number(data.you.streak) || 0,
          ready: !!data.you.ready,
          isSpectator: !!data.you.isSpectator,
          name: data.you.name || app.state.you?.name,
        };
        if (typeof data.you.isSpectator === 'boolean') {
          app.state.isSpectator = data.you.isSpectator;
        }
      }
      if (data.hostId !== undefined) app.state.hostId = data.hostId;
      app.state.isHost = app.isSelfHost();
      if (data.category) app.state.selectedCategory = data.category;
      if (data.funnel) app.state.funnel = sanitizeFunnel(data.funnel);
      if (Number.isFinite(Number(data.questionCount))) {
        app.state.questionCount = Number(data.questionCount);
      }
      if (typeof data.canStart === 'boolean') {
        app.state.canStart = data.canStart;
        lobby.refreshControls();
      }
      if (data.question) {
        // Full question snapshot on state resume — unless we are in reveal (C1).
        if (data.phase !== 'reveal') game.showQuestion(data.question);
        else game.setQuestionContext(data.question);
      }
      const sbEntries = data.entries || data.scoreboard;
      // Do not auto-advance to scoreboard from a combined snapshot during reveal (C1).
      if (sbEntries && data.phase !== 'reveal') {
        scoreboard.showScoreboard({
          entries: sbEntries,
          results: data.results || {},
          remaining: data.remaining,
        });
      }
      if (data.finalStandings) {
        scoreboard.showFinal({ finalStandings: data.finalStandings });
      }
      if (data.phase === 'reveal') {
        // Prefer reveal UX; placeholder if question_result is not present (M4).
        game.showReveal(data.question_result || data);
      } else if (data.funnel || data.phase === 'funnel') {
        app.state.funnel = sanitizeFunnel(data.funnel || app.state.funnel);
        funnel.load().then(() => {
          funnel.render();
          app.showOverlay('funnel');
        });
      } else if (!data.question && !sbEntries && !data.finalStandings) {
        routePhase(app.state.phase, data);
      } else if (data.phase === 'countdown' && data.endsAt && !data.question) {
        // Countdown without a question payload still needs a timer.
        game.startTimer(data.endsAt);
      }
      lobby.render();
      break;
    }

    case 'player_joined': {
      const p = data.player;
      if (p && p.id != null) {
        const idx = app.state.roster.findIndex((r) => r && sameId(r.id, p.id));
        if (idx >= 0) app.state.roster[idx] = { ...app.state.roster[idx], ...p };
        else app.state.roster.push(p);
        // Host flag is the roster seat — never inherit from a join notice.
        app.state.isHost = app.isSelfHost();
      }
      lobby.render();
      app.toast(p?.name ? `${p.name} joined` : 'Player joined');
      break;
    }

    case 'player_left': {
      const p = data.player;
      const id = p ? p.id : data.playerId;
      if (id != null) {
        app.state.roster = app.state.roster.filter(
          (r) => !r || String(r.id) !== String(id),
        );
      }
      app.state.isHost = app.isSelfHost();
      lobby.render();
      break;
    }

    case 'player_updated': {
      const p = data.player;
      if (p && p.id != null) {
        const idx = app.state.roster.findIndex(
          (r) => r && String(r.id) === String(p.id),
        );
        if (idx >= 0) app.state.roster[idx] = { ...app.state.roster[idx], ...p };
        else app.state.roster.push(p);
        const isSelf = sameId(p.id, app.state.playerId);
        if (isSelf) {
          app.state.you = {
            ...app.state.you,
            ready: !!p.ready,
            name: p.name || app.state.you?.name,
            score: p.score == null ? null : Number(p.score ?? app.state.you?.score) || 0,
            isSpectator: !!p.isSpectator,
          };
          if (typeof p.isSpectator === 'boolean') {
            app.state.isSpectator = p.isSpectator;
          }
        }
        // ONLY our roster seat decides host controls.
        app.state.isHost = app.isSelfHost();
      }
      lobby.render();
      // Re-render final host controls when standings are visible (H1).
      if (app.activeOverlay() === 'final') {
        const btnPlayAgain = document.getElementById('btn-play-again');
        if (btnPlayAgain) btnPlayAgain.classList.toggle('hidden', !app.isSelfHost());
        const btnRematch = document.getElementById('btn-rematch');
        if (btnRematch) btnRematch.classList.toggle('hidden', !app.isSelfHost());
      }
      if (app.activeOverlay() === 'scoreboard') {
        const host = app.isSelfHost();
        const nextBtn = document.getElementById('btn-next-question');
        const chromeNext = document.getElementById('btn-next-question-chrome');
        const waitEl = document.getElementById('sb-waiting');
        if (nextBtn) nextBtn.classList.toggle('hidden', !host);
        if (chromeNext) chromeNext.classList.toggle('hidden', !host);
        if (waitEl) waitEl.classList.toggle('hidden', host);
      } else if (app.activeOverlay() === 'question' || app.activeOverlay() === 'reveal') {
        updateStripNext(app.activeOverlay());
      }
      break;
    }


    case 'funnel_state': {
      // Standalone funnel snapshot (also nested on welcome/state as `funnel`).
      // Drop the type tag; funnel.js reads app.state.funnel fields directly.
      const snap = sanitizeFunnel({ ...data });
      delete snap.type;
      app.state.funnel = snap;
      funnel.load().then(() => {
        funnel.render();
        app.showOverlay('funnel');
      });
      break;
    }

    case 'category_selected': {
      app.state.selectedCategory = data.categoryId;
      app.toast(`Category: ${category.displayName(data.categoryId)}`);
      // Host override during funnel cancels picks → back to ready-up.
      // R3 winner (by=vote) keeps the winner card until game_started.
      if (app.activeOverlay() === 'funnel') {
        if (data.by === 'host') {
          funnel.stopTick();
          app.state.funnel = null;
          app.showOverlay('lobby');
        } else if (app.state.funnel) {
          funnel.render();
        }
      } else if (app.activeOverlay() === 'category') {
        app.showOverlay('lobby');
      }
      lobby.render();
      break;
    }

    case 'game_started': {
      app.state.selectedCategory = data.categoryId;
      app.state.questionCount = data.questionCount || app.state.questionCount || 10;
      app.state.seed = data.seed;
      app.state.prevScores = {};
      app.state.myWager = null;
      // Funnel is done — leave the overlay and stop the round timer.
      funnel.stopTick();
      app.state.funnel = null;
      const active = app.activeOverlay();
      if (active === 'funnel' || active === 'wager' || active === 'final') {
        // Countdown state arrives next; park on the question shell.
        app.showOverlay('question');
      }
      break;
    }

    case 'question_count': {
      if (Number.isFinite(Number(data.n))) {
        app.state.questionCount = Number(data.n);
        lobby.refreshControls();
      }
      break;
    }

    case 'wager_state': {
      showWager(data);
      break;
    }

    case 'reaction': {
      spawnReaction(data);
      break;
    }

    case 'question': {
      // Payload must NOT include correctIndex; game.js only uses question_result.
      game.showQuestion(data);
      break;
    }

    case 'answer_locked': {
      game.onAnswerLocked(data);
      break;
    }

    case 'question_result': {
      // ONLY place correctIndex / distribution are read.
      game.showReveal(data);
      break;
    }

    case 'scoreboard': {
      scoreboard.showScoreboard(data);
      break;
    }

    case 'game_over': {
      scoreboard.showFinal(data);
      // Confetti for anyone in top 3.
      const standings = data.finalStandings || [];
      const me = standings.find((e) => e.playerId === app.state.playerId);
      const myRank = me ? me.rank || standings.indexOf(me) + 1 : 99;
      if (myRank <= 3) {
        burstConfetti(myRank === 1 ? 120 : 80);
        playWin();
      }
      break;
    }

    case 'kicked': {
      app.toast(data.reason || 'You were kicked');
      app.net?.close();
      app.state.roomCode = '';
      app.showOverlay('home');
      const status = document.getElementById('home-status');
      if (status) status.textContent = data.reason || 'Kicked from room';
      break;
    }

    case 'error': {
      app.toast(data.message || data.code || 'Error');
      const status = document.getElementById('home-status');
      if (status && app.activeOverlay() === 'home') {
        status.textContent = data.message || data.code || 'Error';
      }
      break;
    }

    case 'pong': {
      // Keep-alive ack; no UI.
      break;
    }

    default: {
      // Unknown types ignored for forward compatibility.
      break;
    }
  }
}

/**
 * Map a protocol phase string onto an overlay.
 * Phases: lobby, funnel, category, ready, countdown, question, reveal,
 *         scoreboard, game_over.
 * @param {string} phase
 * @param {any} [data]
 */
function routePhase(phase, data) {
  switch (phase) {
    case 'lobby':
    case 'ready':
      lobby.render();
      app.showOverlay('lobby');
      break;
    case 'funnel':
      // Prefer a payload funnel; else keep whatever is already in state.
      if (data?.funnel) app.state.funnel = sanitizeFunnel(data.funnel);
      if (app.state.funnel) {
        funnel.load().then(() => {
          funnel.render();
          app.showOverlay('funnel');
        });
      } else {
        app.showOverlay('lobby');
      }
      break;
    case 'category':
      category.refresh();
      app.showOverlay('category');
      break;
    case 'countdown':
      // Fall through to question UI; timer will come with the question payload.
      if (data?.question) game.showQuestion(data.question);
      else {
        if (data?.endsAt) game.startTimer(data.endsAt);
        app.showOverlay('question');
      }
      break;
    case 'question':
      if (data?.question) game.showQuestion(data.question);
      else {
        if (data?.endsAt) game.startTimer(data.endsAt);
        app.showOverlay('question');
      }
      break;
    case 'reveal': {
      // Full result if present; keep a prior reveal; else placeholder.
      const hasResult =
        data && (data.correctIndex != null || Array.isArray(data.distribution));
      const revealEl = document.getElementById('reveal-choices');
      const hasPainted = !!(revealEl && revealEl.querySelector('.answer-tile'));
      if (hasResult) {
        game.showReveal(data);
      } else if (hasPainted) {
        app.showOverlay('reveal');
      } else {
        game.showRevealingPlaceholder();
      }
      break;
    }
    case 'scoreboard': {
      const entries = data?.entries || data?.scoreboard;
      if (entries) {
        scoreboard.showScoreboard({
          entries,
          results: data.results || {},
          remaining: data.remaining,
        });
      }
      else app.showOverlay('scoreboard');
      break;
    }
    case 'game_over':
      if (data?.finalStandings) scoreboard.showFinal(data);
      else app.showOverlay('final');
      break;
    case 'wager':
      showWager(data?.wager || {});
      break;
    default:
      app.showOverlay('lobby');
      break;
  }
}

/**
 * Final-question wager overlay.
 * @param {any} msg wager_state payload
 */
function showWager(msg) {
  const max = Number(msg?.maxWager) || 500;
  const myWager = msg?.myWager == null ? null : Number(msg.myWager);
  const locked = Array.isArray(msg?.locked) ? msg.locked : [];
  const isHost = app.isSelfHost();
  const youSpec = !!app.state.isSpectator || !!app.state.you?.isSpectator;

  app.state.wagerMax = max;
  app.state.myWager = myWager;

  const maxEl = document.getElementById('wager-max');
  const input = /** @type {HTMLInputElement|null} */ (
    document.getElementById('wager-input')
  );
  const lockBtn = document.getElementById('btn-lock-wager');
  const nextBtn = document.getElementById('btn-wager-continue');
  const status = document.getElementById('wager-status');
  const progress = document.getElementById('wager-progress');
  const presets = document.querySelectorAll('.wager-preset');

  if (maxEl) maxEl.textContent = `Max: ${max}`;
  if (input) {
    input.max = String(max);
    input.disabled = myWager != null || youSpec;
    if (myWager == null && input.value === '0') input.value = String(Math.min(250, max));
  }
  for (const p of presets) {
    /** @type {HTMLButtonElement} */ (p).disabled = myWager != null || youSpec;
    if (p.dataset.w === 'max') {
      /* max resolves on click */
    }
  }

  if (lockBtn) {
    lockBtn.classList.toggle('hidden', youSpec || myWager != null);
    lockBtn.disabled = myWager != null || youSpec;
  }
  if (nextBtn) {
    // Host Next: gray until all connected players locked, then blue.
    nextBtn.classList.toggle('hidden', !isHost);
    const roster = app.state.roster || [];
    const players = roster.filter((p) => !p.isSpectator && p.connected !== false);
    const lockedIds = new Set(locked.map((id) => String(id)));
    if (myWager != null) lockedIds.add(String(app.state.playerId));
    const allMaxed =
      players.length > 0 &&
      players.every((p) => lockedIds.has(String(p.id)));
    nextBtn.textContent = 'Next';
    nextBtn.disabled = !allMaxed;
    // Same box: only color changes via disabled CSS.
    nextBtn.classList.add('btn-primary');
    nextBtn.onclick = () => {
      if (app.net) app.net.sendHostWagerContinue();
    };
  }
  if (status) {
    if (youSpec) status.textContent = 'Spectating - no wager';
    else if (myWager != null) status.textContent = `Wager locked: ${myWager}`;
    else status.textContent = 'Pick a stake and lock in';
  }
  if (progress) {
    progress.innerHTML = '';
    for (const p of app.state.roster || []) {
      if (p.isSpectator) continue;
      const dot = document.createElement('span');
      const done =
        locked.some((id) => String(id) === String(p.id)) ||
        (myWager != null && String(p.id) === String(app.state.playerId));
      dot.className = 'progress-dot' + (done ? ' is-done' : '');
      dot.title = p.name;
      progress.appendChild(dot);
    }
  }
  app.showOverlay('wager');
}

/**
 * Float-up bubble on the active overlay for a reaction a real player sent.
 * Only called from the server's `reaction` broadcast, so nothing decorative
 * ever appears here.
 * @param {{emoji: string}} msg
 */
function spawnReaction(msg) {
  const emoji = String(msg?.emoji || '');
  if (!REACTION_EMOJI.includes(emoji)) return;
  const overlay = document.querySelector(
    '.overlay:not([hidden]) .card, .overlay:not([hidden]) .game-panel',
  );
  if (!overlay) return;
  const host = /** @type {HTMLElement} */ (overlay);
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';

  const span = document.createElement('span');
  span.className = 'react-float';
  span.setAttribute('aria-hidden', 'true');
  span.textContent = emoji;
  span.style.left = `${16 + Math.random() * 68}%`;
  span.style.bottom = `${18 + Math.random() * 22}%`;
  host.appendChild(span);
  const live = host.querySelectorAll('.react-float');
  if (live.length > 16) live[0].remove();
  setTimeout(() => span.remove(), 2800);
}

function wireReactionBars() {
  document.querySelectorAll('[data-react-bar]').forEach((bar) => {
    if (bar.childElementCount === 0) {
      for (const emoji of REACTION_EMOJI) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'react-btn';
        btn.dataset.emoji = emoji;
        btn.textContent = emoji;
        btn.title = `Send ${emoji}`;
        btn.setAttribute('aria-label', `React with ${emoji}`);
        bar.appendChild(btn);
      }
      bar.classList.add('is-scroll');
    }
    bar.addEventListener('click', (ev) => {
      const t = /** @type {HTMLElement} */ (ev.target);
      const btn = t.closest('.react-btn');
      if (!btn) return;
      const emoji = btn.getAttribute('data-emoji');
      if (!emoji || !app.net) return;
      app.net.sendReaction(emoji);
      // Server echoes the float back to everyone (us included); this is just
      // instant tap feedback in case the rate limit swallows a quick repeat.
      btn.classList.add('is-pressed');
      setTimeout(() => btn.classList.remove('is-pressed'), 180);
    });
  });
}

function wireWagerControls() {
  const input = /** @type {HTMLInputElement|null} */ (
    document.getElementById('wager-input')
  );
  const lockBtn = document.getElementById('btn-lock-wager');
  const presets = document.querySelectorAll('.wager-preset');

  for (const p of presets) {
    p.addEventListener('click', () => {
      if (!input || input.disabled) return;
      const w = p.getAttribute('data-w');
      if (w === 'max') input.value = String(app.state.wagerMax || 500);
      else input.value = String(w || 0);
    });
  }

  if (lockBtn) {
    lockBtn.addEventListener('click', () => {
      if (!app.net || app.state.myWager != null) return;
      const amount = Math.max(0, Math.floor(Number(input?.value) || 0));
      const max = app.state.wagerMax || 500;
      app.net.sendSubmitWager(Math.min(amount, max));
    });
  }
}

// ---------------------------------------------------------------------------
// Connection lifecycle
// ---------------------------------------------------------------------------

/**
 * Sticky chrome connection badge.
 * @param {'live'|'reconnect'|'offline'|null} state
 */
function setConnBadge(state) {
  const el = document.getElementById('conn-badge');
  if (!el) return;
  if (!state) {
    el.hidden = true;
    return;
  }
  el.hidden = false;
  el.dataset.state = state;
  el.textContent =
    state === 'live' ? 'Live' : state === 'reconnect' ? 'Reconnecting…' : 'Offline';
  el.classList.toggle('is-live', state === 'live');
  el.classList.toggle('is-reconnect', state === 'reconnect');
  el.classList.toggle('is-offline', state === 'offline');
}

/**
 * Open the WebSocket for an existing room code.
 * @param {string} room
 * @param {string} [name]
 * @param {{spectate?: boolean}} [opts]
 */
/**
 * Confirm the room exists before opening a WebSocket.
 * GET /api/room/{CODE} without Upgrade: 426 = live room, 404 = missing.
 * @param {string} room
 * @returns {Promise<boolean>}
 */
async function roomExists(room) {
  try {
    const prefix = sharedUrlPrefix();
    const res = await fetch(`${prefix}/api/room/${room}`, { cache: 'no-store' });
    if (res.status === 404) return false;
    if (res.ok) {
      const body = await res.json().catch(() => ({}));
      return body && body.ok !== false;
    }
    return false;
  } catch {
    // Network blip: let the socket try; net.js still fail-fasts.
    return true;
  }
}

function startConnection(room, name, opts = {}) {
  const resumeToken = cachedResume(room);
  const spectate = !!opts.spectate;
  if (app.net) app.net.close();
  app.net = createNet({
    roomCode: room,
    name: name || undefined,
    resumeToken: resumeToken || undefined,
    spectate: spectate || undefined,
    onMessage: handleMessage,
    onOpen: () => {
      setConnBadge('live');
      const status = document.getElementById('home-status');
      if (status) status.textContent = '';
    },
    onClose: () => {
      if (app.state.roomCode) {
        setConnBadge('reconnect');
        app.toast('Reconnecting…');
      }
    },
    onError: () => {
      /* toast via close/reconnect */
    },
    onFatal: (message) => {
      // Bad/unknown room or reconnect gave up (H2): back to home/join.
      setConnBadge(null);
      app.state.roomCode = '';
      if (app.net) {
        app.net.close();
        app.net = null;
      }
      game.stopTimer();
      app.toast(message || 'Room not found');
      const status = document.getElementById('home-status');
      if (status) status.textContent = message || 'Room not found';
      app.state.isHost = false;
  app.state.canStart = false;
      app.state.canStart = false;
      app.showOverlay('home');
    },
  });
  // Identity is sent in hello; also cache the name.
  if (name) cacheName(room, name);
}

/**
 * Join (or host) a room by code. Optionally prompt for nickname first.
 * @param {string} code
 * @param {{skipNickPrompt?: boolean, spectate?: boolean}} [opts]
 */
function joinRoom(code, opts = {}) {
  const room = String(code || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  if (room.length !== 4) {
    const status = document.getElementById('home-status');
    if (status) status.textContent = 'Enter a 4-letter code';
    app.toast('Enter a 4-letter room code');
    return;
  }
  // Reject unknown rooms up front (no "Reconnecting…" loop).
  roomExists(room).then((ok) => {
    if (!ok) {
      const status = document.getElementById('home-status');
      if (status) status.textContent = 'Room not found';
      app.toast('Room not found — check the code');
      app.showOverlay('home');
      return;
    }
    joinRoomAfterProbe(room, opts);
  });
}

/**
 * @param {string} room
 * @param {{skipNickPrompt?: boolean, spectate?: boolean}} [opts]
 */
function joinRoomAfterProbe(room, opts = {}) {
  app.state.roomCode = room;
  // Pending join target for the shared nickname Continue handler.
  app.pendingJoin = { room, spectate: !!opts.spectate };
  cancelResumeExpire(room);

  const spectateToggle = /** @type {HTMLInputElement|null} */ (
    document.getElementById('nick-spectate')
  );
  if (spectateToggle) spectateToggle.checked = !!opts.spectate;

  const stored = cachedName(room);
  if (stored && opts.skipNickPrompt !== false) {
    startConnection(room, stored, { spectate: !!opts.spectate });
    // Stay on current overlay until welcome arrives (lobby).
    return;
  }

  // Nickname prompt for this join attempt (parameterized; no captured go).
  app.showOverlay('nickname');
  const input = /** @type {HTMLInputElement} */ (document.getElementById('nick-input'));
  const status = document.getElementById('nick-status');
  if (status) {
    status.textContent = opts.spectate
      ? `Spectating ${room}`
      : `Joining ${room}`;
  }
  if (input) {
    input.value = '';
    input.focus();
  }
}

/**
 * Wire nickname Continue once; each click uses the current pending room
 * and the live input value (safe across multiple join attempts).
 */
function wireNickname() {
  const btn = document.getElementById('btn-nick-go');
  const input = /** @type {HTMLInputElement} */ (document.getElementById('nick-input'));
  const status = document.getElementById('nick-status');

  const go = () => {
    const room = app.pendingJoin?.room || app.state.roomCode;
    const name = (input?.value || '').trim().slice(0, 16);
    const spectateToggle = /** @type {HTMLInputElement|null} */ (
      document.getElementById('nick-spectate')
    );
    const spectate = !!spectateToggle?.checked;
    if (!name) {
      if (status) status.textContent = 'Name required (1–16 chars)';
      return;
    }
    if (!room) return;
    if (app.pendingJoin) app.pendingJoin.spectate = spectate;
    cacheName(room, name);
    startConnection(room, name, { spectate });
  };

  if (btn) btn.addEventListener('click', go);
  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') go();
    });
  }
}

// ---------------------------------------------------------------------------
// Home + chrome wiring
// ---------------------------------------------------------------------------

function wireHome() {
  const btnHost = document.getElementById('btn-host');
  const btnJoin = document.getElementById('btn-join');
  const btnWatch = document.getElementById('btn-watch');
  const codeInput = /** @type {HTMLInputElement} */ (document.getElementById('join-code'));
  const status = document.getElementById('home-status');

  // Pre-fill from ?room=CODE
  const params = new URLSearchParams(location.search);
  const roomParam = (params.get('room') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  if (codeInput && roomParam) codeInput.value = roomParam;

  if (btnHost) {
    btnHost.addEventListener('click', async () => {
      // Worker requires POST /api/room first, then WS GET /api/room/{CODE}.
      const prefix = sharedUrlPrefix();
      if (status) status.textContent = 'Creating room…';
      try {
        const res = await fetch(`${prefix}/api/room`, { method: 'POST' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const { code } = await res.json();
        if (!code) throw new Error('missing code');
        joinRoom(String(code));
      } catch {
        if (status) status.textContent = 'Could not create room';
      }
    });
  }

  if (btnJoin && codeInput) {
    const goJoin = () => joinRoom(codeInput.value);
    btnJoin.addEventListener('click', goJoin);
    codeInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') goJoin();
    });
  }

  // Watch = join as spectator (no score / streak).
  if (btnWatch && codeInput) {
    const goWatch = () => joinRoom(codeInput.value, { spectate: true });
    btnWatch.addEventListener('click', goWatch);
  }

  // If a room code is in the URL, offer auto-join via the form default.
  if (roomParam && status) {
    status.textContent = `Room ${roomParam} — enter your name to join`;
  }
}

/**
 * Home-screen "request a category" dialog. Same shape as the in-game 🐞
 * report: POST to the worker, which files a GitHub issue. Enter is ignored
 * while the iOS keyboard is composing so it never sends half-typed text.
 */
function wireCategoryRequest() {
  const openBtn = /** @type {HTMLButtonElement|null} */ (document.getElementById('btn-request-category'));
  const dialog = document.getElementById('overlay-category-request');
  const input = /** @type {HTMLInputElement|null} */ (document.getElementById('reqcat-input'));
  const sendBtn = /** @type {HTMLButtonElement|null} */ (document.getElementById('btn-reqcat-send'));
  const cancelBtn = /** @type {HTMLButtonElement|null} */ (document.getElementById('btn-reqcat-cancel'));
  const status = document.getElementById('reqcat-status');
  const homeCard = document.querySelector('#overlay-home .card');
  if (!openBtn || !dialog || !input || !sendBtn) return;
  if (input.maxLength !== CATEGORY_REQUEST_MAX) input.maxLength = CATEGORY_REQUEST_MAX;

  const setStatus = (text) => {
    if (status) status.textContent = text;
  };
  const setHomeInert = (on) => {
    // Keep the screen reader and keyboard tab order inside the dialog.
    for (const el of homeCard ? Array.from(homeCard.children) : []) {
      if (el === openBtn) continue;
      el.inert = on;
    }
  };

  function open() {
    reqCatLastFocus = document.activeElement;
    input.value = '';
    setStatus('');
    sendBtn.disabled = false;
    sendBtn.textContent = 'Send request';
    dialog.hidden = false;
    dialog.classList.remove('hidden');
    openBtn.setAttribute('aria-expanded', 'true');
    setHomeInert(true);
    reqCatOpen = true;
    input.focus();
  }

  function close() {
    dialog.hidden = true;
    dialog.classList.add('hidden');
    openBtn.setAttribute('aria-expanded', 'false');
    setHomeInert(false);
    reqCatOpen = false;
    if (reqCatLastFocus && typeof (/** @type {HTMLElement} */ (reqCatLastFocus).focus) === 'function') {
      /** @type {HTMLElement} */ (reqCatLastFocus).focus();
    }
  }

  async function send() {
    if (sendBtn.disabled) return;
    const category = cleanCategoryRequest(input.value);
    if (!isValidCategoryRequest(category)) {
      setStatus('Type a category name first');
      input.focus();
      return;
    }
    sendBtn.disabled = true;
    sendBtn.textContent = 'Sending…';
    setStatus('');
    try {
      const res = await fetch(`${sharedUrlPrefix()}/api/request-category`, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ category }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(String(body && body.error) || `HTTP ${res.status}`);
      close();
      if (body && body.existing) {
        app.showToast(`${body.existing} is already in the game. Look for it in the category list.`, 3600);
      } else {
        app.showToast('Request sent', 2600);
      }
    } catch {
      sendBtn.disabled = false;
      sendBtn.textContent = 'Send request';
      setStatus('Could not send. Try again.');
    }
  }

  openBtn.addEventListener('click', open);
  sendBtn.addEventListener('click', send);
  if (cancelBtn) cancelBtn.addEventListener('click', close);
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.isComposing) return;
    e.preventDefault();
    send();
  });
  input.addEventListener('input', () => setStatus(''));
  // Backdrop tap closes the dialog. The tap lands on the scroll area that
  // wraps the card, not on the overlay element itself, so test for both.
  dialog.addEventListener('click', (e) => {
    const t = /** @type {HTMLElement} */ (e.target);
    if (t === dialog || t.classList.contains('overlay-body')) close();
  });
  document.addEventListener('keydown', (e) => {
    if (!reqCatOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'Tab') {
      // Simple focus trap between the text box and the two buttons.
      const stops = [input, sendBtn, cancelBtn].filter(Boolean);
      const i = stops.indexOf(document.activeElement);
      const next = e.shiftKey ? (i <= 0 ? stops.length - 1 : i - 1) : (i + 1) % stops.length;
      e.preventDefault();
      /** @type {HTMLElement} */ (stops[next]).focus();
    }
  });
}

function wireChrome() {
  const muteBtn = document.getElementById('mute-btn');
  const applyMuteUi = () => {
    const muted = getMuted();
    if (muteBtn) {
      muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
      muteBtn.title = muted ? 'Unmute' : 'Mute';
    }
  };
  applyMuteUi();
  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      toggleMute();
      applyMuteUi();
    });
  }

  // Always-available Leave: closes WS and clears room state (M3).
  const leaveBtns = [
    document.getElementById('btn-leave'),
    document.getElementById('btn-leave-final'),
  ].filter(Boolean);
  for (const btn of leaveBtns) {
    btn.addEventListener('click', () => leaveRoom());
  }
}

/**
 * Leave the current room: close WS, clear room state, return home (M3).
 */
function leaveRoom() {
  const room = app.state.roomCode;
  if (
    room &&
    !window.confirm(
      'Leave the room? You can rejoin this seat from this tab within 2 minutes.',
    )
  ) {
    return;
  }
  // Clear roomCode first so onClose does not toast "Reconnecting…".
  app.state.roomCode = '';
  setConnBadge(null);
  if (app.net) {
    app.net.close();
    app.net = null;
  }
  game.stopTimer();
  funnel.stopTick();
  // Grace: keep resumeToken for 2 minutes so Join + same code restores the seat.
  if (room) scheduleResumeExpire(room, 120000);
  app.state.phase = 'home';
  app.state.isHost = false;
  app.state.hostId = null;
  app.state.playerId = null;
  app.state.roster = [];
  app.state.funnel = null;
  app.state.myVote = null;
  app.state.nominations = [];
  app.state.myNominations = [];
  app.state.voteVotable = false;
  app.state.voteKind = null;
  app.state.answeredQuestionId = null;
  app.state.myChoiceIndex = null;
  app.showOverlay('home');
  const reqDialog = document.getElementById('overlay-category-request');
  if (reqDialog && !reqDialog.hidden) reqDialog.hidden = true;
  reqCatOpen = false;
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------

function boot() {
  startBackground();
  initConfetti(/** @type {HTMLCanvasElement} */ (document.getElementById('confetti')));
  wireHome();
  wireCategoryRequest();
  window.matchMedia('(max-width: 440px)').addEventListener('change', () => {
    mountOverlayStrip(app.activeOverlay());
  });
  wireNickname();
  wireChrome();
  wireReactionBars();
  wireWagerControls();
  // Shared display-name lookup (used by game/scoreboard category labels).
  app.categoryDisplayName = (id) => category.displayName(id);
  category.load();
  funnel.load();
  app.showOverlay('home');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

// Export for debugging in console (not used by other modules).
export { app, handleMessage, joinRoom, FALLBACK_CATEGORIES };

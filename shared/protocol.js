/**
 * Wire protocol constants + JSDoc typedefs for the trivia multiplayer game.
 * JSON over WebSocket. Client and worker both import this module.
 *
 * Anti-cheat invariant: no outbound message except `question_result` may
 * include a `correct` / `correctIndex` field. Full question objects (with
 * answers) never leave the Durable Object.
 */

// ---------------------------------------------------------------------------
// Client → Server
// ---------------------------------------------------------------------------

export const C2S = {
  HELLO: 'hello',
  SET_NICKNAME: 'set_nickname',
  SET_READY: 'set_ready',
  SET_QUESTION_COUNT: 'set_question_count',
  HOST_PICK_CATEGORY: 'host_pick_category',
  FUNNEL_PICK: 'funnel_pick',
  HOST_FUNNEL_CONTINUE: 'host_funnel_continue',
  HOST_SKIP_FUNNEL: 'host_skip_funnel',
  HOST_START_GAME: 'host_start_game',
  SUBMIT_ANSWER: 'submit_answer',
  SUBMIT_WAGER: 'submit_wager',
  HOST_WAGER_CONTINUE: 'host_wager_continue',
  HOST_SKIP_QUESTION: 'host_skip_question',
  HOST_KICK: 'host_kick',
  HOST_END_GAME: 'host_end_game',
  PLAY_AGAIN: 'play_again',
  HOST_REMATCH: 'host_rematch',
  REACTION: 'reaction',
  PING: 'ping',
};

// ---------------------------------------------------------------------------
// Server → Client
// ---------------------------------------------------------------------------

export const S2C = {
  WELCOME: 'welcome',
  STATE: 'state',
  PLAYER_JOINED: 'player_joined',
  PLAYER_LEFT: 'player_left',
  PLAYER_UPDATED: 'player_updated',
  FUNNEL_STATE: 'funnel_state',
  CATEGORY_SELECTED: 'category_selected',
  GAME_STARTED: 'game_started',
  QUESTION_COUNT: 'question_count',
  QUESTION: 'question',
  ANSWER_LOCKED: 'answer_locked',
  QUESTION_RESULT: 'question_result',
  SCOREBOARD: 'scoreboard',
  WAGER_STATE: 'wager_state',
  REACTION: 'reaction',
  GAME_OVER: 'game_over',
  KICKED: 'kicked',
  ERROR: 'error',
  PONG: 'pong',
};

// ---------------------------------------------------------------------------
// Phases
// ---------------------------------------------------------------------------

export const PHASE = {
  LOBBY: 'lobby',
  FUNNEL: 'funnel',
  READY: 'ready',
  COUNTDOWN: 'countdown',
  WAGER: 'wager',
  QUESTION: 'question',
  REVEAL: 'reveal',
  SCOREBOARD: 'scoreboard',
  GAME_OVER: 'game_over',
};

// ---------------------------------------------------------------------------
// Timing (ms)
// ---------------------------------------------------------------------------

export const TIMING = {
  QUESTION_MS: 20000,
  REVEAL_MS: 2500,
  SCOREBOARD_MS: 2500,
  COUNTDOWN_MS: 3000,
  // Safety timer only: host Next (or all maxed) is the real advance. Long
  // enough that typing a search on a phone is not a countdown race.
  FUNNEL_ROUND_MS: 120000,
  DISCONNECT_HOLD_MS: 120000,
  EMPTY_TTL_MS: 60000,
  IDLE_TTL_MS: 10 * 60 * 1000,
  ANSWER_RATE_LIMIT_MS: 200,
  FUNNEL_PICK_RATE_LIMIT_MS: 300,
  HOST_ACTION_RATE_LIMIT_MS: 250,
  PING_INTERVAL_MS: 15000,
  PONG_TIMEOUT_MS: 10000,
  RECONNECT_MAX_DELAY_MS: 3000,
  WAGER_MS: 30000,
  REACTION_RATE_LIMIT_MS: 1500,
};

export const MAX_CLIENTS = 10;
/** Extra spectator seats beyond the 10 player seats (20 sockets total). */
export const MAX_SPECTATORS = 10;
export const QUESTION_COUNT = 10;
/** Host-selectable game length (questions per game). */
export const QUESTION_COUNT_OPTIONS = [5, 10, 15];
export const DEFAULT_QUESTION_COUNT = 10;
/** Wager floor when a player has no score yet (keeps the final interesting). */
export const WAGER_MIN_FLOOR = 500;
export const REACTION_EMOJI = [
  '👍', '😂', '🔥', '😮', '🎉',
  '😱', '🤯', '💀', '🙌', '😭',
  '✨', '🎲', '👀', '🍕', '❤️', '🏆',
];

/** Max picks per funnel round (index 0 unused; round is 1-based). */
export const FUNNEL_MAX_PICKS = [0, 3, 2, 1];

/**
 * Fallback category ids (UI + worker when assets are unavailable).
 * Runtime prefers `loadCategoryIds(env)` which reads `/data/categories.json`
 * from `env.ASSETS`. `mixed` samples across all other packs and is always allowed.
 *
 * Keep in sync with data/categories.json (84 packs + mixed).
 */
export const CATEGORY_IDS = [
  'us-presidents',
  'us-civil-war',
  'american-revolution',
  'us-constitution',
  'wwii',
  'ww1',
  'cold-war',
  'us-civil-rights',
  'vietnam-war',
  'war-of-1812',
  'us-gilded-age',
  'us-state-capitals',
  'us-states',
  'us-national-parks',
  'us-rivers-mountains',
  'us-cities',
  'us-landmarks',
  'world-capitals',
  'world-countries',
  'countries-flags',
  'countries-currency',
  'countries-geography',
  'world-geography',
  'european-history',
  'ancient-civilizations',
  'world-leaders',
  'modern-history',
  'space',
  'human-body',
  'animals',
  'biology',
  'chemistry',
  'physics',
  'inventions',
  'technology',
  'environment',
  'weather',
  'dinosaurs',
  'medicine',
  'movies',
  'tv',
  'music',
  'video-games',
  'books-literature',
  'comics',
  'cartoons',
  'anime',
  'celebrities',
  'theater-musicals',
  'board-games',
  'pop-culture',
  'sci-fi-fantasy',
  'sports-general',
  'olympics',
  'football',
  'basketball',
  'baseball',
  'soccer',
  'other-sports',
  'golf',
  'tennis',
  'hockey',
  'food-drink',
  'world-cuisines',
  'cooking',
  'drinks-coffee',
  'desserts',
  'wine-beer',
  'art',
  'authors',
  'mythology',
  'philosophy',
  'architecture',
  'photography',
  'poetry',
  'classical-music',
  'general-knowledge',
  'math',
  'computers',
  'vehicles',
  'fashion',
  'languages',
  'true-crime',
  'holidays',
  'mixed',
];

/** Index-only pseudo category that samples across every real pack. */
export const MIXED_ID = 'mixed';

/** Prefix for per-section mixed picks: `mixed:tv-movies` samples that topic. */
export const MIXED_TOPIC_PREFIX = 'mixed:';

/** @param {string} topicId @returns {string} */
export function mixedTopicId(topicId) {
  return MIXED_TOPIC_PREFIX + String(topicId);
}

/** @param {string} id @returns {boolean} */
export function isMixedTopicId(id) {
  return typeof id === 'string' && id.startsWith(MIXED_TOPIC_PREFIX);
}

/** @param {string} id @returns {string|null} topic id or null */
export function topicIdFromMixed(id) {
  if (!isMixedTopicId(id)) return null;
  return id.slice(MIXED_TOPIC_PREFIX.length) || null;
}

/**
 * Load the live category allowlist from static assets.
 * Falls back to the static `CATEGORY_IDS` export when assets are missing.
 *
 * @param {{ ASSETS?: { fetch(req: Request): Promise<Response> } }} [env]
 * @returns {Promise<string[]>} category ids, always including `mixed`
 */
export async function loadCategoryIds(env) {
  try {
    const assets = env && env.ASSETS;
    if (assets && typeof assets.fetch === 'function') {
      const res = await assets.fetch(
        new Request('https://assets.trivia/data/categories.json')
      );
      if (res.ok) {
        const body = await res.json();
        const list = Array.isArray(body) ? body : [];
        const ids = list
          .map((e) => (e && typeof e.id === 'string' ? e.id : null))
          .filter(Boolean);
        if (ids.length) {
          const out = ids.includes(MIXED_ID) ? ids.slice() : [...ids, MIXED_ID];
          // Per-section mixed picks (mixed:tv-movies, etc.) are always legal.
          try {
            const tres = await assets.fetch(
              new Request('https://assets.trivia/data/taxonomy.json')
            );
            if (tres.ok) {
              const tbody = await tres.json();
              const topics = Array.isArray(tbody?.topics) ? tbody.topics : [];
              for (const top of topics) {
                const tid = top && typeof top.id === 'string' ? top.id : '';
                if (!tid) continue;
                const mid = MIXED_TOPIC_PREFIX + tid;
                if (!out.includes(mid)) out.push(mid);
              }
            }
          } catch {
            /* taxonomy optional */
          }
          return out;
        }
      }
    }
  } catch {
    /* fall through to static list */
  }
  return CATEGORY_IDS.slice();
}

// ---------------------------------------------------------------------------
// Typedefs (documentation only - plain JS has no runtime types)
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} Question
 * @property {string} id
 * @property {string} q
 * @property {string[]} choices  length 4
 * @property {number} correct    index 0-3
 */

/**
 * @typedef {Object} Category
 * @property {string} id
 * @property {string} name
 * @property {Question[]} questions
 */

/**
 * @typedef {Object} PublicPlayer
 * @property {number} id
 * @property {string} name
 * @property {number} color
 * @property {boolean} ready
 * @property {boolean} connected
 * @property {boolean} isHost
 * @property {number} [score]
 * @property {boolean} [isSpectator]
 */

/**
 * @typedef {Object} ScoreEntry
 * @property {number} playerId
 * @property {string} name
 * @property {number|null} score  null for spectators (display "—")
 * @property {number|null} rank   null for spectators
 * @property {number} streak
 * @property {boolean} [isSpectator]
 */

/**
 * Client → Server payloads (after `{type}`):
 * - hello: `{name?, joinMode?: 'play'|'spectate'}` (joinMode preferred via
 *   WS query `?spectate=1`; hello can switch mode until the first question)
 * - set_nickname: `{name}`
 * - set_ready: `{ready: boolean}` (lobby only; spectators ignored)
 * - host_pick_category: `{categoryId}` debug/override; locks category and skips funnel
 * - funnel_pick: `{categoryIds: string[]}` replaces this round's picks (max by round)
 * - host_funnel_continue: `{}` host: force next round / resolve R3
 * - host_skip_funnel: `{}` host: abort funnel, use `mixed`, start game
 * - host_start_game: `{}` if category set → start; else enter funnel
 * - submit_answer: `{questionId, choiceIndex}`
 * - host_skip_question: `{}`
 * - host_kick: `{targetId}`
 * - host_end_game: `{}`
 * - play_again: `{}`
 * - ping: `{}`
 *
 * Server → Client payloads (after `{type}`):
 * - welcome: `{sessionId, resumeToken, playerId, isHost, isSpectator, color, phase, roster, category?, you: {id, playerId, name, score, streak, ready, isSpectator}, inProgress}` plus phase snapshot fields (see below)
 * - state: phase-specific snapshot (same phase fields as welcome)
 * Phase snapshot fields (welcome/state only; NEVER `correct`/`correctIndex`):
 * - funnel: `{funnel: FunnelState}` (also sent as standalone `funnel_state`)
 * - countdown: `{endsAt, questionCount}`
 * - question: `{question}` (question payload, no answers)
 * - reveal: no extra fields (resume uses `question` then `question_result` follow-ups)
 * - scoreboard: `{entries}`
 * - game_over: `{finalStandings}`
 * After `welcome`, the server also re-emits live-phase S2C for resume:
 * `funnel_state` (funnel), `question`, then `question_result` (reveal only),
 * `scoreboard`, or `game_over`.
 * - player_joined / player_left / player_updated: `{player: PublicPlayer}`
 * - funnel_state: `{round: 1|2|3, maxPicks: number, categoryIds: string[], myPicks: string[], counts: Object<string,number>, roundOver: boolean, endsAt: number, done: boolean, winner?: string, lockedIds: string[], maxedIds: string[], lockedCount, maxedCount, waitingFor, connectedCount, canAdvance}` — `myPicks` is viewer-only; `counts` is empty until `roundOver`. Host visibility == player visibility (Next/Skip only).
 * - category_selected: `{categoryId, by: 'host'|'vote'}`
 * - game_started: `{categoryId, questionCount: 10}` (shuffle `seed` is server-side only)
 * - question: `{questionId, n, total, q, choices: string[4], endsAt, answeredCount, myChoice: number|null}` (NO correct; myChoice is this player's locked answer 0..3, or null)
 * - answer_locked: `{playerId}`
 * - question_result: `{questionId, correctIndex, distribution: number[4], pointsDelta: Object<string,number>, scoreboard: ScoreEntry[]}`
 * - scoreboard: `{entries: ScoreEntry[]}`
 * - game_over: `{finalStandings: ScoreEntry[]}`
 * - kicked: `{reason}`
 * - error: `{code, message}`
 * - pong: `{}`
 *
 * Spectator mode (`?spectate=1` or hello `join_mode`):
 * - May submit answers (private, no score/streak). Shown in roster/scoreboard
 *   with `isSpectator` and score/rank null ("—").
 * - Cap: MAX_CLIENTS players + MAX_SPECTATORS spectators. Host can kick
 *   spectators. Spectators do not block funnel maxed / ready-up / early-lock
 *   and do not vote in the funnel.
 *
 * History (D1, room-code scoped, no auth):
 * - `GET /api/history/{CODE}?limit=3` → `{games: [{id, categoryId, finishedAt,
 *   winner, top3, standings}]}`
 * - Inserted once on `game_over` (best-effort; never blocks game over).
 *
 * Funnel rounds: R1 all categories (max 3), R2 = R1 shortlist (max 2),
 * R3 = top clamp(players+1,3,6) by R2 count (max 1). Winner → category_selected
 * → game_started automatically.
 */
export const PROTOCOL_DOC = 'see JSDoc block above';

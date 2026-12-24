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
  HOST_PICK_CATEGORY: 'host_pick_category',
  NOMINATE_CATEGORY: 'nominate_category',
  HOST_START_FINAL_VOTE: 'host_start_final_vote',
  HOST_LOCK_VOTE: 'host_lock_vote',
  HOST_START_VOTE: 'host_start_vote',
  CAST_VOTE: 'cast_vote',
  HOST_START_GAME: 'host_start_game',
  SUBMIT_ANSWER: 'submit_answer',
  HOST_SKIP_QUESTION: 'host_skip_question',
  HOST_KICK: 'host_kick',
  HOST_END_GAME: 'host_end_game',
  PLAY_AGAIN: 'play_again',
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
  VOTE_STARTED: 'vote_started',
  VOTE_UPDATE: 'vote_update',
  NOMINEES: 'nominees',
  CATEGORY_SELECTED: 'category_selected',
  GAME_STARTED: 'game_started',
  QUESTION: 'question',
  ANSWER_LOCKED: 'answer_locked',
  QUESTION_RESULT: 'question_result',
  SCOREBOARD: 'scoreboard',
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
  CATEGORY: 'category',
  VOTING: 'voting',
  READY: 'ready',
  COUNTDOWN: 'countdown',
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
  VOTE_MS: 30000,
  DISCONNECT_HOLD_MS: 60000,
  EMPTY_TTL_MS: 60000,
  IDLE_TTL_MS: 10 * 60 * 1000,
  ANSWER_RATE_LIMIT_MS: 200,
};

export const MAX_CLIENTS = 10;
export const QUESTION_COUNT = 10;

/**
 * Known category ids. WS3 provides the JSON packs under
 * /data/categories/<id>.json. `mixed` samples across all other packs.
 */
export const CATEGORY_IDS = [
  'general-knowledge',
  'entertainment',
  'music',
  'science-nature',
  'geography',
  'history',
  'sports',
  'food-drink',
  'pop-culture',
  'animals',
  'mixed',
];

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
 */

/**
 * @typedef {Object} ScoreEntry
 * @property {number} playerId
 * @property {string} name
 * @property {number} score
 * @property {number} rank
 * @property {number} streak
 */

/**
 * Client → Server payloads (after `{type}`):
 * - hello: `{name?}`
 * - set_nickname: `{name}`
 * - set_ready: `{ready: boolean}`
 * - host_pick_category: `{categoryId}`
 * - nominate_category: `{categoryId}` toggle on/off, max 2 per player (mixed allowed)
 * - host_start_final_vote: `{}` host only; votable set = unique current nominees
 * - host_lock_vote: `{}` host only; end final vote early
 * - host_start_vote: `{categoryIds?}` legacy full-catalog vote
 * - cast_vote: `{categoryId}` one vote per player (recast replaces)
 * - host_start_game: `{}`
 * - submit_answer: `{questionId, choiceIndex}`
 * - host_skip_question: `{}`
 * - host_kick: `{targetId}`
 * - host_end_game: `{}`
 * - play_again: `{}`
 * - ping: `{}`
 *
 * Server → Client payloads (after `{type}`):
 * - welcome: `{sessionId, resumeToken, playerId, isHost, color, phase, roster, category?, you: {id, playerId, name, score, streak, ready}, inProgress}` plus phase snapshot fields (see below)
 * - state: phase-specific snapshot (same phase fields as welcome)
 * Phase snapshot fields (welcome/state only; NEVER `correct`/`correctIndex`):
 * - lobby/ready (and every snapshot): `{nominations, myNominations, votable}`
 * - voting: `{categoryIds, tally, endsAt, voteKind, myVote}`
 * - countdown: `{endsAt, questionCount}`
 * - question: `{question}` (question payload, no answers)
 * - reveal: no extra fields (resume uses `question` then `question_result` follow-ups)
 * - scoreboard: `{entries}`
 * - game_over: `{finalStandings}`
 * After `welcome`, the server also re-emits live-phase S2C for resume:
 * `question`, then `question_result` (reveal only), `scoreboard`, or `game_over`.
 * - player_joined / player_left / player_updated: `{player: PublicPlayer}`
 * - vote_started: `{categoryIds, endsAt, kind: 'final'|'catalog'}`
 * - vote_update: `{tally: Object<string,number>, endsAt}`
 * - nominees: `{nominations: {categoryId, count}[], myNominations: string[], votable: boolean}`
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
 */
export const PROTOCOL_DOC = 'see JSDoc block above';

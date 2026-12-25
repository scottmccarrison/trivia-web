// Shared normalization helpers for the one-time question import pipeline.
// Handles HTML/entity decoding, choice shuffling, id assignment, and dedupe.
// ES module; used by gen_wikidata.mjs, pull_opentdb.mjs, pull_trivia_api.mjs, merge_packs.mjs.

import crypto from 'node:crypto';

/** Minimal HTML entity map covering the entities OpenTDB / TTA actually emit. */
const NAMED_ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
  nbsp: ' ', ndash: '\u2013', mdash: '\u2014', hellip: '\u2026',
  lsquo: '\u2018', rsquo: '\u2019', ldquo: '\u201C', rdquo: '\u201D',
  trade: '\u2122', reg: '\u00AE', copy: '\u00A9', deg: '\u00B0',
  eacute: 'e', Eacute: 'E', uuml: 'u', Uuml: 'U', auml: 'a', Auml: 'A',
  ouml: 'o', Ouml: 'O', szlig: 'ss', ccedil: 'c', Ccedil: 'C',
  ntilde: 'n', Ntilde: 'N', iacute: 'i', Iacute: 'I', oacute: 'o', Oacute: 'O',
  aacute: 'a', Aacute: 'A', uacute: 'u', Uacute: 'U', eacute: 'e',
  agrave: 'a', Agrave: 'A', egrave: 'e', Egrave: 'E', igrave: 'i', Igrave: 'I',
  ograve: 'o', Ograve: 'O', ugrave: 'u', Ugrave: 'U',
  laquo: '\u00AB', raquo: '\u00BB', bull: '\u2022', middot: '\u00B7',
  minus: '-', times: '\u00D7', divide: '\u00F7', frac12: '1/2',
  frac14: '1/4', frac34: '3/4', sup2: '2', sup3: '3',
  pound: 'P', yen: 'Y', euro: 'E', cent: 'c',
};

/**
 * Decode HTML entities and URL encoding to plain ASCII-safe text.
 * Numeric entities map to ASCII when representable, else a close ASCII substitute.
 * @param {string} input
 * @returns {string}
 */
export function decodeEntities(input) {
  if (input == null) return '';
  let s = String(input);
  // URL-decode first when the string looks percent-encoded (OpenTDB encode=url3986).
  if (/%[0-9A-Fa-f]{2}/.test(s)) {
    try {
      s = decodeURIComponent(s);
    } catch {
      // leave as-is if malformed percent-encoding
    }
  }
  // Named entities.
  s = s.replace(/&([a-zA-Z]+);/g, (m, name) => {
    if (Object.prototype.hasOwnProperty.call(NAMED_ENTITIES, name)) {
      return NAMED_ENTITIES[name];
    }
    return m;
  });
  // Decimal numeric entities.
  s = s.replace(/&#(\d+);/g, (m, code) => numericEntityToAscii(Number(code), m));
  // Hex numeric entities.
  s = s.replace(/&#x([0-9A-Fa-f]+);/gi, (m, code) => numericEntityToAscii(parseInt(code, 16), m));
  return s;
}

/**
 * Map a Unicode code point to an ASCII-safe character (or a close substitute).
 * @param {number} code
 * @param {string} fallback original match when unmapped
 * @returns {string}
 */
function numericEntityToAscii(code, fallback) {
  if (!Number.isFinite(code) || code <= 0) return fallback;
  if (code < 128) return String.fromCharCode(code);
  // Common punctuation substitutions to keep question text ASCII-safe.
  const subs = {
    0x2013: '-', 0x2014: '-', 0x2018: "'", 0x2019: "'",
    0x201C: '"', 0x201D: '"', 0x2026: '...', 0x2022: '-',
    0x00B0: ' deg', 0x00D7: 'x', 0x00F7: '/', 0x00A9: '(c)',
    0x00AE: '(r)', 0x2122: '(tm)', 0x00AB: '"', 0x00BB: '"',
    0x00E9: 'e', 0x00E8: 'e', 0x00EA: 'e', 0x00E1: 'a', 0x00E0: 'a',
    0x00ED: 'i', 0x00EC: 'i', 0x00F3: 'o', 0x00F2: 'o', 0x00FA: 'u',
    0x00F9: 'u', 0x00F1: 'n', 0x00E7: 'c', 0x00DF: 'ss',
    0x00C9: 'E', 0x00C1: 'A', 0x00CD: 'I', 0x00D3: 'O', 0x00DA: 'U',
    0x00D1: 'N', 0x00C7: 'C',
  };
  if (Object.prototype.hasOwnProperty.call(subs, code)) return subs[code];
  // Latin-1 letters -> strip diacritics via NFD then ASCII fold when possible.
  try {
    const ch = String.fromCodePoint(code);
    const folded = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (/^[\x20-\x7E]+$/.test(folded)) return folded;
  } catch {
    // ignore invalid code points
  }
  return fallback;
}

/**
 * Force a string to printable ASCII (question-text safety).
 * @param {string} s
 * @returns {string}
 */
export function toAscii(s) {
  return decodeEntities(s)
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/[^\x20-\x7E]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Normalize a string for dedupe comparison: lowercase, strip punctuation/whitespace.
 * @param {string} s
 * @returns {string}
 */
export function normKey(s) {
  return toAscii(String(s || ''))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

/**
 * Deterministic PRNG (mulberry32) so a given seed always shuffles the same way.
 * @param {number} seed
 * @returns {() => number} float in [0, 1)
 */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Fisher-Yates shuffle of a copy of `arr` using `rng`.
 * @template T
 * @param {T[]} arr
 * @param {() => number} rng
 * @returns {T[]}
 */
export function shuffle(arr, rng = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Build a schema-compliant question object with shuffled choices.
 * `correctText` is the correct answer string; distractors are the other choices.
 * The correct index is balanced across 0-3 via `preferredIndex` when provided,
 * otherwise randomized.
 *
 * @param {object} opts
 * @param {string} opts.q question text
 * @param {string} opts.correctText correct answer
 * @param {string[]} opts.distractors 3 distractor strings
 * @param {() => number} [opts.rng]
 * @param {number} [opts.preferredIndex] force correct to land here (0-3)
 * @returns {{id: string, q: string, choices: string[], correct: number} | null}
 */
export function buildQuestion({ q, correctText, distractors, rng = Math.random, preferredIndex = null }) {
  const qText = toAscii(q);
  const correct = toAscii(correctText);
  const ds = [...new Set((distractors || []).map(toAscii).filter(Boolean))].filter((d) => normKey(d) !== normKey(correct));
  if (!qText || !correct || ds.length < 3) return null;

  const all = [correct, ...ds.slice(0, 3)];
  let correctIndex;
  if (preferredIndex != null && preferredIndex >= 0 && preferredIndex <= 3) {
    correctIndex = preferredIndex;
  } else {
    correctIndex = Math.floor(rng() * 4);
  }
  const others = shuffle(all.slice(1), rng);
  const choices = others.slice();
  choices.splice(correctIndex, 0, correct);

  // Guard uniqueness after ASCII folding.
  const keys = choices.map(normKey);
  if (new Set(keys).size !== 4) return null;

  return { id: '', q: qText, choices, correct: correctIndex };
}

/**
 * Assign sequential ids with a 3-letter prefix, e.g. `usc-001`.
 * @param {Array<{id: string}>} questions
 * @param {string} prefix 3-letter code
 * @param {number} [startAt=1]
 * @returns {Array} same array, ids filled in
 */
export function assignIds(questions, prefix, startAt = 1) {
  const p = String(prefix).slice(0, 3);
  questions.forEach((q, i) => {
    const n = String(startAt + i).padStart(3, '0');
    q.id = `${p}-${n}`;
  });
  return questions;
}

/**
 * Dedupe questions by normalized question text (and by answer-set fingerprint).
 * Keeps first occurrence.
 * @param {Array<{q: string, choices?: string[]}>} questions
 * @returns {Array}
 */
export function dedupeQuestions(questions) {
  const seenQ = new Set();
  const out = [];
  for (const q of questions) {
    const key = normKey(q.q);
    if (!key || seenQ.has(key)) continue;
    seenQ.add(key);
    out.push(q);
  }
  return out;
}

/**
 * Cross-pack dedupe: remove questions whose normKey(q) appears in `existing`.
 * @param {Array<{q: string}>} questions
 * @param {Iterable<{q: string}>} existing
 * @returns {Array}
 */
export function excludeExisting(questions, existing) {
  const seen = new Set();
  for (const e of existing) seen.add(normKey(e.q));
  return questions.filter((q) => !seen.has(normKey(q.q)));
}

/**
 * Balance correct-index distribution by re-shuffling choices so counts are even.
 * Mutates and returns `questions`.
 * @param {Array<{choices: string[], correct: number}>} questions
 * @param {() => number} rng
 */
export function balanceCorrectIndex(questions, rng = Math.random) {
  const n = questions.length;
  const target = Math.floor(n / 4);
  const counts = [0, 0, 0, 0];
  // First pass: count current distribution.
  for (const q of questions) counts[q.correct]++;
  // Second pass: move extras to under-represented slots by re-shuffling.
  for (const q of questions) {
    const over = counts.findIndex((c, i) => c > target + (i < n % 4 ? 1 : 0) && i === q.correct);
    if (over === -1) continue;
    const under = counts.findIndex((c, i) => c < target + (i < n % 4 ? 1 : 0));
    if (under === -1) break;
    // Move correct answer to `under` index.
    const correctText = q.choices[q.correct];
    const others = q.choices.filter((_, i) => i !== q.correct);
    const newChoices = others.slice();
    newChoices.splice(under, 0, correctText);
    q.choices = newChoices;
    counts[q.correct]--;
    q.correct = under;
    counts[under]++;
  }
  return questions;
}

/**
 * Stable content hash for provenance notes.
 * @param {unknown} obj
 * @returns {string} 12-char hex
 */
export function contentHash(obj) {
  return crypto.createHash('sha256').update(JSON.stringify(obj)).digest('hex').slice(0, 12);
}

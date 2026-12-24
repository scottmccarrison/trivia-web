/**
 * Shared sanitizers for nicknames and other free-text player input.
 * Used by both the worker (Room DO) and the browser client.
 */

export const MAX_NAME_LEN = 16;
export const MIN_NAME_LEN = 1;

/**
 * Sanitize a nickname to 1-16 printable characters.
 * Strips control chars, trims, collapses internal whitespace.
 * Returns `fallback` when the result would be empty.
 *
 * @param {unknown} raw
 * @param {string} [fallback='anon']
 * @returns {string}
 */
export function sanitizeNickname(raw, fallback = 'anon') {
  if (typeof raw !== 'string') return fallback;
  let s = raw.replace(/[\u0000-\u001f\u007f]/g, '');
  s = s.replace(/\s+/g, ' ').trim();
  if (s.length < MIN_NAME_LEN) return fallback;
  return s.slice(0, MAX_NAME_LEN);
}

/**
 * Clamp a client-supplied choice index into 0..3, or return -1 if invalid.
 * @param {unknown} n
 * @returns {number}
 */
export function sanitizeChoiceIndex(n) {
  const v = Number(n);
  if (!Number.isInteger(v) || v < 0 || v > 3) return -1;
  return v;
}

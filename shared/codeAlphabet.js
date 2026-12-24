/**
 * Room-code alphabet: 24 letters, no I and no O (avoids 1/0 lookalikes).
 * Reimplemented in plain JS from worms/shared/codeAlphabet.ts - do not import from worms.
 */
export const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ';

/** Length of a room code. */
export const CODE_LENGTH = 4;

/**
 * True if `code` is a well-formed room code (exact alphabet, exact length).
 * Use before Durable Object idFromName / WS upgrade.
 * @param {unknown} code
 * @returns {boolean}
 */
export function isValidRoomCode(code) {
  if (typeof code !== 'string' || code.length !== CODE_LENGTH) return false;
  for (let i = 0; i < code.length; i++) {
    if (CODE_ALPHABET.indexOf(code[i]) === -1) return false;
  }
  return true;
}

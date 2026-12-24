/**
 * Room code generation. 4 chars from CODE_ALPHABET (no I, no O).
 * Collision retry lives in the create-room handler (index.js).
 */
import { CODE_ALPHABET, CODE_LENGTH, isValidRoomCode } from '../../shared/codeAlphabet.js';

export { CODE_ALPHABET, CODE_LENGTH, isValidRoomCode };

/**
 * Generate a random 4-letter room code from CODE_ALPHABET.
 * @returns {string}
 */
export function generateRoomCode() {
  const buf = crypto.getRandomValues(new Uint8Array(CODE_LENGTH));
  let s = '';
  for (let i = 0; i < CODE_LENGTH; i++) {
    s += CODE_ALPHABET[buf[i] % CODE_ALPHABET.length];
  }
  return s;
}

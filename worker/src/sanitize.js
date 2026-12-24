/**
 * Worker-side sanitize re-exports. Keeps worker imports local while the
 * canonical implementation lives in shared/ for the browser client.
 */
export {
  sanitizeNickname,
  sanitizeChoiceIndex,
  MAX_NAME_LEN,
  MIN_NAME_LEN,
} from '../../shared/sanitize.js';

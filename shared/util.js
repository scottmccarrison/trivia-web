/**
 * Shared client/worker helpers that must not drift between copies.
 */

/**
 * Deployment path prefix from the current page (e.g. `/trivia`).
 * Matches the worker `PATH_PREFIX`. Empty when served at the site root.
 * @param {string} [pathname]
 * @returns {string}
 */
export function urlPrefix(pathname) {
  const p =
    pathname ||
    (typeof location !== 'undefined' ? location.pathname : '');
  const m = p.match(/^\/[^/]+/);
  return m ? m[0] : '';
}

/**
 * True when two player ids refer to the same seat (string-safe).
 * @param {unknown} a
 * @param {unknown} b
 * @returns {boolean}
 */
export function sameId(a, b) {
  if (a == null || b == null) return false;
  return String(a) === String(b);
}

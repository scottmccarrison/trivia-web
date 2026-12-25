/**
 * Answer scoring (server-authoritative). Shared so unit tests and the
 * worker cannot drift.
 *
 * speed = 1000 * (0.5 + 0.5 * (remainingMs / questionMs))
 * streakBonus = min(200, 50 * streak)  // streak BEFORE this question
 * points = round(speed) + streakBonus
 * wrong/timeout: 0
 *
 * @param {number} remainingMs
 * @param {number} questionMs
 * @param {number} streakBefore
 * @returns {number}
 */
export function scoreForAnswer(remainingMs, questionMs, streakBefore) {
  const clamped = Math.max(0, Math.min(remainingMs, questionMs));
  const speed = 1000 * (0.5 + 0.5 * (clamped / questionMs));
  const streakBonus = Math.min(200, 50 * Math.max(0, streakBefore));
  return Math.round(speed) + streakBonus;
}

/**
 * Deterministic PRNG (mulberry32) for question shuffle / mixed sampling.
 * @param {number} a
 * @returns {() => number}
 */
export function mulberry32(a) {
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Fisher-Yates shuffle using the provided rng.
 * @template T
 * @param {T[]} arr
 * @param {() => number} rng
 * @returns {T[]}
 */
export function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

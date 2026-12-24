/**
 * Category pack loader. Tries /data/categories.json, falls back to the
 * canonical 11 category ids when the fetch fails (offline / missing file).
 *
 * Expected shape: [{id, name, questionCount}]
 */

/** Canonical category ids used by the trivia worker. */
export const FALLBACK_CATEGORIES = [
  { id: 'general-knowledge', name: 'General Knowledge', questionCount: 40 },
  { id: 'entertainment', name: 'Entertainment', questionCount: 40 },
  { id: 'music', name: 'Music', questionCount: 40 },
  { id: 'science-nature', name: 'Science & Nature', questionCount: 40 },
  { id: 'geography', name: 'Geography', questionCount: 40 },
  { id: 'history', name: 'History', questionCount: 40 },
  { id: 'sports', name: 'Sports', questionCount: 40 },
  { id: 'food-drink', name: 'Food & Drink', questionCount: 40 },
  { id: 'pop-culture', name: 'Pop Culture', questionCount: 40 },
  { id: 'animals', name: 'Animals', questionCount: 40 },
  { id: 'mixed', name: 'Mixed', questionCount: 60 },
];

/** @type {{id: string, name: string, questionCount: number}[] | null} */
let cache = null;

/**
 * Path prefix when served under a subpath (e.g. /trivia).
 * Same pattern as net.js urlPrefix().
 * @returns {string}
 */
function urlPrefix() {
  const m = location.pathname.match(/^\/[^/]+/);
  return m ? m[0] : '';
}

/**
 * Load categories, preferring the remote pack.
 * @param {string} [url]
 * @returns {Promise<{id: string, name: string, questionCount: number}[]>}
 */
export async function loadCategories(url) {
  if (cache) return cache;
  // Honour PATH_PREFIX so /data resolves under /trivia (etc).
  const fetchUrl = url || `${urlPrefix()}/data/categories.json`;
  try {
    const resp = await fetch(fetchUrl, { cache: 'no-cache' });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const body = await resp.json();
    if (!Array.isArray(body) || body.length === 0) throw new Error('empty pack');
    const cleaned = body
      .filter((c) => c && typeof c.id === 'string' && typeof c.name === 'string')
      .map((c) => ({
        id: c.id,
        name: c.name,
        questionCount: Number.isFinite(c.questionCount) ? c.questionCount : 40,
      }));
    if (cleaned.length === 0) throw new Error('no valid categories');
    cache = cleaned;
    return cache;
  } catch (e) {
    console.warn('categories fetch failed, using fallback list', e);
    cache = FALLBACK_CATEGORIES.slice();
    return cache;
  }
}

/**
 * Resolve a category id to display metadata.
 * @param {string} id
 * @param {{id: string, name: string}[]} [list]
 */
export function categoryName(id, list) {
  const src = list || cache || FALLBACK_CATEGORIES;
  const hit = src.find((c) => c.id === id);
  return hit ? hit.name : id;
}

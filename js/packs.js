import { urlPrefix as sharedUrlPrefix } from '../shared/util.js';
/**
 * Category pack loader. Tries /data/categories.json, falls back to the
 * bundled full pack list when the fetch fails (offline / missing file).
 *
 * Expected shape: [{id, name, questionCount}]
 */

/** Canonical category ids used by the trivia worker. */
export const FALLBACK_CATEGORIES = [
  { id: "us-presidents", name: "US Presidents", questionCount: 80 },
  { id: "us-civil-war", name: "US Civil War", questionCount: 40 },
  { id: "american-revolution", name: "American Revolution", questionCount: 40 },
  { id: "us-constitution", name: "US Constitution", questionCount: 40 },
  { id: "wwii", name: "World War II", questionCount: 61 },
  { id: "ww1", name: "World War I", questionCount: 49 },
  { id: "cold-war", name: "Cold War", questionCount: 40 },
  { id: "us-civil-rights", name: "US Civil Rights", questionCount: 40 },
  { id: "vietnam-war", name: "Vietnam War", questionCount: 40 },
  { id: "war-of-1812", name: "War of 1812", questionCount: 40 },
  { id: "us-gilded-age", name: "US Gilded Age", questionCount: 40 },
  { id: "us-state-capitals", name: "US State Capitals", questionCount: 62 },
  { id: "us-states", name: "US States", questionCount: 80 },
  { id: "us-national-parks", name: "US National Parks", questionCount: 41 },
  { id: "us-rivers-mountains", name: "US Rivers & Mountains", questionCount: 40 },
  { id: "us-cities", name: "US Cities", questionCount: 63 },
  { id: "us-landmarks", name: "US Landmarks", questionCount: 48 },
  { id: "world-capitals", name: "World Capitals", questionCount: 59 },
  { id: "world-countries", name: "World Countries", questionCount: 80 },
  { id: "countries-flags", name: "Countries & Flags", questionCount: 42 },
  { id: "countries-currency", name: "Countries & Currency", questionCount: 59 },
  { id: "countries-geography", name: "Countries & Geography", questionCount: 61 },
  { id: "world-geography", name: "World Geography", questionCount: 59 },
  { id: "european-history", name: "European History", questionCount: 40 },
  { id: "ancient-civilizations", name: "Ancient Civilizations", questionCount: 57 },
  { id: "world-leaders", name: "World Leaders", questionCount: 40 },
  { id: "modern-history", name: "Modern History", questionCount: 40 },
  { id: "space", name: "Space", questionCount: 40 },
  { id: "human-body", name: "Human Body", questionCount: 40 },
  { id: "animals", name: "Animals", questionCount: 40 },
  { id: "biology", name: "Biology", questionCount: 40 },
  { id: "chemistry", name: "Chemistry", questionCount: 80 },
  { id: "physics", name: "Physics", questionCount: 40 },
  { id: "inventions", name: "Inventions", questionCount: 40 },
  { id: "technology", name: "Technology", questionCount: 40 },
  { id: "environment", name: "Environment", questionCount: 40 },
  { id: "weather", name: "Weather", questionCount: 40 },
  { id: "dinosaurs", name: "Dinosaurs", questionCount: 40 },
  { id: "medicine", name: "Medicine", questionCount: 40 },
  { id: "movies", name: "Movies", questionCount: 80 },
  { id: "tv", name: "TV", questionCount: 80 },
  { id: "music", name: "Music", questionCount: 80 },
  { id: "video-games", name: "Video Games", questionCount: 80 },
  { id: "books-literature", name: "Books & Literature", questionCount: 74 },
  { id: "comics", name: "Comics", questionCount: 66 },
  { id: "cartoons", name: "Cartoons", questionCount: 77 },
  { id: "anime", name: "Anime", questionCount: 40 },
  { id: "celebrities", name: "Celebrities", questionCount: 40 },
  { id: "theater-musicals", name: "Theater & Musicals", questionCount: 40 },
  { id: "board-games", name: "Board Games", questionCount: 40 },
  { id: "pop-culture", name: "Pop Culture", questionCount: 50 },
  { id: "sci-fi-fantasy", name: "Sci-Fi & Fantasy", questionCount: 40 },
  { id: "sports-general", name: "Sports General", questionCount: 80 },
  { id: "olympics", name: "Olympics", questionCount: 40 },
  { id: "football", name: "Football (NFL)", questionCount: 40 },
  { id: "basketball", name: "Basketball", questionCount: 40 },
  { id: "baseball", name: "Baseball", questionCount: 40 },
  { id: "soccer", name: "Soccer", questionCount: 40 },
  { id: "other-sports", name: "Other Sports", questionCount: 40 },
  { id: "golf", name: "Golf", questionCount: 40 },
  { id: "tennis", name: "Tennis", questionCount: 40 },
  { id: "hockey", name: "Hockey", questionCount: 40 },
  { id: "food-drink", name: "Food & Drink", questionCount: 40 },
  { id: "world-cuisines", name: "World Cuisines", questionCount: 40 },
  { id: "cooking", name: "Cooking", questionCount: 25 },
  { id: "drinks-coffee", name: "Drinks & Coffee", questionCount: 25 },
  { id: "desserts", name: "Desserts", questionCount: 25 },
  { id: "wine-beer", name: "Wine & Beer", questionCount: 25 },
  { id: "art", name: "Art", questionCount: 25 },
  { id: "authors", name: "Authors", questionCount: 25 },
  { id: "mythology", name: "Mythology", questionCount: 25 },
  { id: "philosophy", name: "Philosophy", questionCount: 25 },
  { id: "architecture", name: "Architecture", questionCount: 25 },
  { id: "photography", name: "Photography", questionCount: 25 },
  { id: "poetry", name: "Poetry", questionCount: 25 },
  { id: "classical-music", name: "Classical Music", questionCount: 25 },
  { id: "general-knowledge", name: "General Knowledge", questionCount: 25 },
  { id: "math", name: "Math", questionCount: 25 },
  { id: "computers", name: "Computers", questionCount: 25 },
  { id: "vehicles", name: "Vehicles", questionCount: 25 },
  { id: "fashion", name: "Fashion", questionCount: 25 },
  { id: "languages", name: "Languages", questionCount: 25 },
  { id: "true-crime", name: "True Crime (Family-Friendly)", questionCount: 25 },
  { id: "holidays", name: "Holidays", questionCount: 25 },
  { id: "mixed", name: "Mixed", questionCount: 25 },
];

/** @type {{id: string, name: string, questionCount: number}[] | null} */
let cache = null;
let topicsCache = null;

/**
 * Path prefix when served under a subpath (e.g. /trivia).
 * Same pattern as net.js urlPrefix().
 * @returns {string}
 */
function urlPrefix() {
  return sharedUrlPrefix();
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
        topic: typeof c.topic === 'string' ? c.topic : '',
        difficulty: typeof c.difficulty === 'string' ? c.difficulty : '',
        audience: typeof c.audience === 'string' ? c.audience : '',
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
 * Load topic groups for the funnel UI (optional; empty on failure).
 * @returns {Promise<{id:string,name:string,packs:string[]}[]>}
 */
export async function loadTopics() {
  try {
    const resp = await fetch(`${urlPrefix()}/data/taxonomy.json`, { cache: 'no-cache' });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const body = await resp.json();
    const topics = Array.isArray(body?.topics) ? body.topics : [];
    topicsCache = topics
      .filter((t) => t && typeof t.id === 'string' && Array.isArray(t.packs))
      .map((t) => ({ id: t.id, name: t.name || t.id, packs: t.packs }));
    return topicsCache;
  } catch {
    return [];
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
  if (hit) return hit.name;
  if (typeof id === 'string' && id.startsWith('mixed:')) {
    const topicId = id.slice('mixed:'.length);
    const topics = topicsCache || [];
    const th = topics.find((x) => x && x.id === topicId);
    return th ? `Mixed ${th.name}` : 'Mixed';
  }
  if (id === 'mixed') return 'Mixed';
  return id;
}

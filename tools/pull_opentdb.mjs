// Pull multiple-choice questions from Open Trivia DB (https://opentdb.com), CC BY-SA 4.0.
// Rate limit: 1 request / 5 seconds. Writes raw JSON to tools/raw/opentdb/.
// Run: node tools/pull_opentdb.mjs
//
// Handles response_code 4 (token empty) by resetting the session token,
// and response_code 5 (rate limited) with a longer backoff.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { decodeEntities, toAscii, normKey } from './normalize.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, 'raw', 'opentdb');
fs.mkdirSync(OUT_DIR, { recursive: true });

const UA = 'TriviaWebQuestionImport/1.0 (https://github.com/scottmccarrison/trivia-web; one-time content import)';
const BASE = 'https://opentdb.com/api.php';
const TOKEN_URL = 'https://opentdb.com/api_token.php?command=request';
const RESET_URL = 'https://opentdb.com/api_token.php?command=reset&token=';

/** OpenTDB category id -> our pack id. */
const CATEGORY_MAP = [
  { opentdb: 9, pack: 'general-knowledge', name: 'General Knowledge' },
  { opentdb: 10, pack: 'books-literature', name: 'Books & Literature' },
  { opentdb: 11, pack: 'movies', name: 'Movies' },
  { opentdb: 12, pack: 'music', name: 'Music' },
  { opentdb: 14, pack: 'tv', name: 'TV' },
  { opentdb: 15, pack: 'video-games', name: 'Video Games' },
  { opentdb: 17, pack: 'science-nature', name: 'Science & Nature' },
  { opentdb: 18, pack: 'computers', name: 'Computers' },
  { opentdb: 19, pack: 'math', name: 'Math' },
  { opentdb: 20, pack: 'mythology', name: 'Mythology' },
  { opentdb: 21, pack: 'sports', name: 'Sports' },
  { opentdb: 22, pack: 'geography', name: 'Geography' },
  { opentdb: 23, pack: 'history', name: 'History' },
  { opentdb: 24, pack: 'politics', name: 'Politics' },
  { opentdb: 25, pack: 'art', name: 'Art' },
  { opentdb: 26, pack: 'celebrities', name: 'Celebrities' },
  { opentdb: 27, pack: 'animals', name: 'Animals' },
  { opentdb: 28, pack: 'vehicles', name: 'Vehicles' },
  { opentdb: 29, pack: 'comics', name: 'Comics' },
  { opentdb: 31, pack: 'anime', name: 'Anime' },
  { opentdb: 32, pack: 'cartoons', name: 'Cartoons' },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const REQUEST_GAP_MS = 5200; // stay under the 1 req / 5 s limit

/**
 * Fetch JSON with a proper User-Agent.
 * @param {string} url
 */
async function getJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

/** Request a fresh OpenTDB session token. */
async function requestToken() {
  const j = await getJson(TOKEN_URL);
  if (j.response_code !== 0 || !j.token) {
    throw new Error(`token request failed: ${JSON.stringify(j).slice(0, 200)}`);
  }
  return j.token;
}

/** Reset a drained token. */
async function resetToken(token) {
  const j = await getJson(RESET_URL + token);
  return j.token || token;
}

/**
 * Normalize one OpenTDB result row into our question shape (id assigned later).
 * @param {Record<string, string>} row
 * @returns {{q: string, choices: string[], correct: number, difficulty: string} | null}
 */
function normalizeRow(row) {
  const q = toAscii(decodeEntities(row.question));
  const correctText = toAscii(decodeEntities(row.correct_answer));
  const incorrect = (row.incorrect_answers || []).map((a) => toAscii(decodeEntities(a)));
  if (!q || !correctText || incorrect.length !== 3) return null;

  // Shuffle: OpenTDB sends correct separately; put it at a varied index.
  const all = [correctText, ...incorrect];
  const correctIndex = Math.floor(Math.random() * 4);
  const others = incorrect.slice();
  // Deterministic-ish: use text hash for a stable-ish index if Math.random is fine here.
  const choices = others.slice();
  choices.splice(correctIndex, 0, correctText);

  const keys = choices.map(normKey);
  if (new Set(keys).size !== 4) return null;

  return {
    q,
    choices,
    correct: correctIndex,
    difficulty: row.difficulty || 'unknown',
  };
}

/**
 * Pull up to `target` unique questions for one OpenTDB category.
 * @param {{opentdb: number, pack: string, name: string}} cat
 * @param {string} token
 * @returns {Promise<{questions: Array, token: string, fetched: number}>}
 */
async function pullCategory(cat, token) {
  const collected = [];
  const seen = new Set();
  let fetched = 0;
  const MAX_REQUESTS = 3; // up to 150 raw rows per category

  for (let attempt = 0; attempt < MAX_REQUESTS && collected.length < 60; attempt++) {
    const url = `${BASE}?amount=50&category=${cat.opentdb}&type=multiple&encode=url3986&token=${token}`;
    let j;
    try {
      j = await getJson(url);
    } catch (e) {
      console.warn(`    fetch error (${e.message}); sleeping 15s`);
      await sleep(15000);
      continue;
    }
    fetched++;

    if (j.response_code === 5) {
      console.warn('    rate limited (code 5); sleeping 15s');
      await sleep(15000);
      continue;
    }
    if (j.response_code === 4) {
      console.warn('    token empty (code 4); resetting token');
      token = await resetToken(token);
      await sleep(REQUEST_GAP_MS);
      continue;
    }
    if (j.response_code === 1) {
      console.warn('    no results (code 1)');
      break;
    }
    if (j.response_code === 2) {
      console.warn('    invalid category (code 2)');
      break;
    }
    if (j.response_code !== 0 || !Array.isArray(j.results)) {
      console.warn(`    unexpected response_code ${j.response_code}`);
      break;
    }

    for (const row of j.results) {
      const nq = normalizeRow(row);
      if (!nq) continue;
      const key = normKey(nq.q);
      if (seen.has(key)) continue;
      seen.add(key);
      collected.push(nq);
    }
    await sleep(REQUEST_GAP_MS);
  }

  return { questions: collected, token, fetched };
}

async function main() {
  console.log('OpenTDB puller starting (1 req / 5s, ~2 min for all categories)...');
  let token = await requestToken();
  console.log(`  session token acquired (${token.slice(0, 6)}...)`);

  const summary = [];
  for (const cat of CATEGORY_MAP) {
    console.log(`  [${cat.opentdb}] ${cat.pack}...`);
    const { questions, token: t2, fetched } = await pullCategory(cat, token);
    token = t2;
    console.log(`    ${questions.length} unique questions (${fetched} requests)`);
    const out = {
      id: cat.pack,
      name: cat.name,
      source: 'opentdb',
      opentdbCategoryId: cat.opentdb,
      pulledAt: new Date().toISOString(),
      questions,
    };
    fs.writeFileSync(path.join(OUT_DIR, `${cat.pack}.json`), JSON.stringify(out, null, 2) + '\n');
    summary.push({ pack: cat.pack, n: questions.length });
    // Extra gap between categories to be polite.
    await sleep(REQUEST_GAP_MS);
  }

  console.log('OpenTDB pull complete:');
  for (const s of summary) console.log(`    ${s.pack}: ${s.n}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

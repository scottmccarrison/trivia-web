// Pull questions from The Trivia API (https://the-trivia-api.com), CC BY-NC 4.0.
// No API key needed for text MC. Writes raw JSON to tools/raw/tta/.
// Run: node tools/pull_trivia_api.mjs
//
// Family-friendly filter: skips questions whose tags include sexual/violent/extreme
// markers. Dedupes by normalized question text.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { toAscii, normKey, decodeEntities } from './normalize.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, 'raw', 'tta');
fs.mkdirSync(OUT_DIR, { recursive: true });

const UA = 'TriviaWebQuestionImport/1.0 (https://github.com/scottmccarrison/trivia-web; one-time content import)';
const BASE = 'https://the-trivia-api.com/v2/questions';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const REQUEST_GAP_MS = 1500; // be polite; TTA asks for fair use

/** TTA category -> our pack id. */
const CATEGORY_MAP = [
  { tta: 'general_knowledge', pack: 'general-knowledge', name: 'General Knowledge' },
  { tta: 'music', pack: 'music', name: 'Music' },
  { tta: 'sport_and_leisure', pack: 'sports', name: 'Sports' },
  { tta: 'film_and_tv', pack: 'movies', name: 'Movies' },
  { tta: 'arts_and_literature', pack: 'books-literature', name: 'Books & Literature' },
  { tta: 'history', pack: 'history', name: 'History' },
  { tta: 'society_and_culture', pack: 'pop-culture', name: 'Pop Culture' },
  { tta: 'geography', pack: 'geography', name: 'Geography' },
  { tta: 'food_and_drink', pack: 'food-drink', name: 'Food & Drink' },
  { tta: 'science', pack: 'science-nature', name: 'Science & Nature' },
];

/** Tag substrings that mark content as not family-friendly. */
const BLOCKED_TAG_PATTERNS = [
  /sex/i, /porn/i, /nude/i, /erotic/i,
  /rape/i, /torture/i, /gore/i, /massacre/i,
  /nazi/i, /holocaust/i, /genocide/i,
  /drug/i, /cocaine/i, /heroin/i,
];

/**
 * True when TTA tags look safe for a family-friendly party game.
 * @param {string[]} tags
 */
function isFamilyFriendly(tags) {
  if (!Array.isArray(tags)) return true;
  return !tags.some((t) => BLOCKED_TAG_PATTERNS.some((re) => re.test(String(t))));
}

/**
 * Normalize a TTA question row into our schema shape (id assigned later).
 * TTA returns: { question, correctAnswer, incorrectAnswers, category, difficulty, tags, type }
 * @param {Record<string, unknown>} row
 * @returns {{q: string, choices: string[], correct: number, difficulty: string} | null}
 */
function normalizeRow(row) {
  const q = toAscii(decodeEntities(row.question));
  const correctText = toAscii(decodeEntities(row.correctAnswer));
  const incorrect = (row.incorrectAnswers || []).map((a) => toAscii(decodeEntities(a)));
  if (!q || !correctText || incorrect.length !== 3) return null;
  if (!isFamilyFriendly(row.tags)) return null;

  const correctIndex = Math.floor(Math.random() * 4);
  const choices = incorrect.slice();
  choices.splice(correctIndex, 0, correctText);
  const keys = choices.map(normKey);
  if (new Set(keys).size !== 4) return null;

  return {
    q,
    choices,
    correct: correctIndex,
    difficulty: String(row.difficulty || 'unknown'),
  };
}

/**
 * Pull questions for one TTA category across difficulties.
 * @param {{tta: string, pack: string, name: string}} cat
 */
async function pullCategory(cat) {
  const collected = [];
  const seen = new Set();
  const difficulties = ['easy', 'medium', 'hard'];

  for (const diff of difficulties) {
    const url = `${BASE}?categories=${cat.tta}&limit=50&difficulty=${diff}`;
    let j;
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
      if (!res.ok) {
        console.warn(`    HTTP ${res.status} for ${cat.tta}/${diff}`);
        await sleep(REQUEST_GAP_MS);
        continue;
      }
      j = await res.json();
    } catch (e) {
      console.warn(`    fetch error ${e.message}`);
      await sleep(REQUEST_GAP_MS);
      continue;
    }
    if (!Array.isArray(j)) {
      console.warn(`    unexpected payload for ${cat.tta}/${diff}`);
      await sleep(REQUEST_GAP_MS);
      continue;
    }
    for (const row of j) {
      const nq = normalizeRow(row);
      if (!nq) continue;
      const key = normKey(nq.q);
      if (seen.has(key)) continue;
      seen.add(key);
      collected.push(nq);
    }
    await sleep(REQUEST_GAP_MS);
  }
  return collected;
}

async function main() {
  console.log('The Trivia API puller starting...');
  const summary = [];
  for (const cat of CATEGORY_MAP) {
    console.log(`  ${cat.pack} (${cat.tta})...`);
    const questions = await pullCategory(cat);
    console.log(`    ${questions.length} unique questions`);
    const out = {
      id: cat.pack,
      name: cat.name,
      source: 'tta',
      ttaCategory: cat.tta,
      pulledAt: new Date().toISOString(),
      questions,
    };
    fs.writeFileSync(path.join(OUT_DIR, `${cat.pack}.json`), JSON.stringify(out, null, 2) + '\n');
    summary.push({ pack: cat.pack, n: questions.length });
    await sleep(REQUEST_GAP_MS);
  }
  console.log('The Trivia API pull complete:');
  for (const s of summary) console.log(`    ${s.pack}: ${s.n}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

#!/usr/bin/env node
// Validates bundled trivia question packs under data/.
// ES module (root package.json has "type": "module"). Run: node scripts/validate-packs.js
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const INDEX_FILE = path.join(DATA_DIR, 'categories.json');
const CATEGORY_DIR = path.join(DATA_DIR, 'categories');

const EXPECTED_IDS = [
  'general-knowledge',
  'entertainment',
  'music',
  'science-nature',
  'geography',
  'history',
  'sports',
  'food-drink',
  'pop-culture',
  'animals',
];
// Index-only entry: runtime sampling, no question file allowed.
const MIXED_ID = 'mixed';
const QUESTIONS_PER_PACK = 25;
const MIN_INDEX_USES = 3;

const errors = [];
const warnings = [];

const err = (msg) => errors.push(msg);
const warn = (msg) => warnings.push(msg);

function readJson(file, label) {
  let raw;
  try {
    raw = fs.readFileSync(file, 'utf8');
  } catch (e) {
    err(`${label}: cannot read ${path.relative(ROOT, file)} (${e.code || e.message})`);
    return null;
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    err(`${label}: invalid JSON in ${path.relative(ROOT, file)}: ${e.message}`);
    return null;
  }
}

const norm = (s) => s.trim().replace(/\s+/g, ' ').toLowerCase();

function validateQuestion(q, idx, label, seenIds, seenQ) {
  const where = `${label} question[${idx}]${q && q.id ? ` (${q.id})` : ''}`;
  if (!q || typeof q !== 'object' || Array.isArray(q)) {
    err(`${where}: not an object`);
    return;
  }
  if (typeof q.id !== 'string' || q.id.trim() === '') {
    err(`${where}: missing or empty "id"`);
  } else if (seenIds.has(q.id)) {
    err(`${where}: duplicate question id "${q.id}"`);
  } else {
    seenIds.add(q.id);
  }

  if (typeof q.q !== 'string' || q.q.trim() === '') {
    err(`${where}: missing or empty "q"`);
  } else {
    const key = norm(q.q);
    if (seenQ.has(key)) {
      err(`${where}: duplicate question text (also at ${seenQ.get(key)})`);
    } else {
      seenQ.set(key, q.id || `index ${idx}`);
    }
  }

  if (!Array.isArray(q.choices)) {
    err(`${where}: "choices" must be an array`);
  } else {
    if (q.choices.length !== 4) {
      err(`${where}: must have exactly 4 choices (has ${q.choices.length})`);
    }
    q.choices.forEach((c, i) => {
      if (typeof c !== 'string' || c.trim() === '') {
        err(`${where}: choices[${i}] is empty or not a string`);
      }
    });
    const normChoices = q.choices.filter((c) => typeof c === 'string').map(norm);
    if (new Set(normChoices).size !== normChoices.length) {
      err(`${where}: choices are not unique (case/whitespace-insensitive)`);
    }
  }

  if (!Number.isInteger(q.correct)) {
    err(`${where}: "correct" must be an integer`);
  } else if (q.correct < 0 || q.correct > 3) {
    err(`${where}: "correct" must be 0..3 (is ${q.correct})`);
  } else if (Array.isArray(q.choices) && q.choices[q.correct] === undefined) {
    err(`${where}: "correct" index ${q.correct} has no choice`);
  }
}

function validateCategoryFile(id, name, indexEntry) {
  const file = path.join(CATEGORY_DIR, `${id}.json`);
  const label = `[${id}]`;
  if (!fs.existsSync(file)) {
    err(`${label}: missing category file ${path.relative(ROOT, file)}`);
    return;
  }
  const pack = readJson(file, label);
  if (!pack) return;

  if (pack.id !== id) err(`${label}: file id "${pack.id}" does not match index id "${id}"`);
  if (pack.name !== name) err(`${label}: file name "${pack.name}" does not match index name "${name}"`);
  if (!Array.isArray(pack.questions)) {
    err(`${label}: "questions" must be an array`);
    return;
  }
  if (pack.questions.length !== QUESTIONS_PER_PACK) {
    err(`${label}: expected exactly ${QUESTIONS_PER_PACK} questions, found ${pack.questions.length}`);
  }
  if (indexEntry.questionCount !== pack.questions.length) {
    err(`${label}: index questionCount ${indexEntry.questionCount} != actual ${pack.questions.length}`);
  }

  const seenIds = new Set();
  const seenQ = new Map();
  pack.questions.forEach((q, i) => validateQuestion(q, i, label, seenIds, seenQ));

  const dist = [0, 0, 0, 0];
  pack.questions.forEach((q) => {
    if (q && Number.isInteger(q.correct) && q.correct >= 0 && q.correct <= 3) dist[q.correct]++;
  });
  dist.forEach((count, i) => {
    if (count < MIN_INDEX_USES) {
      warn(`${label}: correct index ${i} used only ${count} time(s) (< ${MIN_INDEX_USES}); distribution [${dist.join(', ')}]`);
    }
  });
}

function main() {
  const index = readJson(INDEX_FILE, 'index');
  if (index !== null) {
    if (!Array.isArray(index)) {
      err('index: data/categories.json must be an array');
    } else {
      const ids = index.map((e) => e && e.id);
      const seen = new Set();
      index.forEach((entry, i) => {
        if (!entry || typeof entry.id !== 'string' || typeof entry.name !== 'string' ||
            !Number.isInteger(entry.questionCount)) {
          err(`index[${i}]: must have string "id", string "name", integer "questionCount"`);
          return;
        }
        if (seen.has(entry.id)) err(`index: duplicate id "${entry.id}"`);
        seen.add(entry.id);
      });

      for (const id of EXPECTED_IDS) {
        if (!ids.includes(id)) err(`index: missing expected category "${id}"`);
      }

      const mixedEntries = index.filter((e) => e && e.id === MIXED_ID);
      if (mixedEntries.length > 1) err('index: "mixed" listed more than once');
      if (mixedEntries.length === 1 && fs.existsSync(path.join(CATEGORY_DIR, `${MIXED_ID}.json`))) {
        err(`[${MIXED_ID}]: must not have a question file; mixed is runtime sampling`);
      }

      for (const entry of index) {
        if (!entry || typeof entry.id !== 'string') continue;
        if (entry.id === MIXED_ID) continue;
        if (!EXPECTED_IDS.includes(entry.id)) {
          err(`index: unexpected category "${entry.id}"`);
          continue;
        }
        validateCategoryFile(entry.id, entry.name, entry);
      }
    }
  }

  // Category files without index entries.
  if (fs.existsSync(CATEGORY_DIR)) {
    for (const f of fs.readdirSync(CATEGORY_DIR)) {
      if (!f.endsWith('.json')) continue;
      const id = f.slice(0, -'.json'.length);
      if (!EXPECTED_IDS.includes(id)) err(`category file ${f} is not an expected category`);
    }
  } else {
    err(`missing directory ${path.relative(ROOT, CATEGORY_DIR)}`);
  }

  for (const w of warnings) console.warn(`WARN: ${w}`);
  for (const e of errors) console.error(`ERROR: ${e}`);

  if (errors.length > 0) {
    console.error(`FAILED: ${errors.length} error(s), ${warnings.length} warning(s)`);
    process.exit(1);
  }
  const total = EXPECTED_IDS.length * QUESTIONS_PER_PACK;
  console.log(`OK: ${EXPECTED_IDS.length} packs, ${total} questions validated (${warnings.length} warning(s))`);
  process.exit(0);
}

main();

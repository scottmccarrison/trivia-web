#!/usr/bin/env node
// Validates bundled trivia question packs under data/.
// ES module (root package.json has "type": "module"). Run: node scripts/validate-packs.js
//
// Pack size policy: 25-80 questions per pack (env overridable).
// Every non-`mixed` index entry must have a category file; every category file
// must have an index entry. `mixed` is index-only.
// data/taxonomy.json must list every pack and every pack must have a topic.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const INDEX_FILE = path.join(DATA_DIR, 'categories.json');
const CATEGORY_DIR = path.join(DATA_DIR, 'categories');
const TAXONOMY_FILE = path.join(DATA_DIR, 'taxonomy.json');

// Index-only entry: runtime sampling, no question file allowed.
const MIXED_ID = 'mixed';
const MIN_QUESTIONS_PER_PACK = Number(process.env.MIN_QUESTIONS_PER_PACK || 25);
const MAX_QUESTIONS_PER_PACK = Number(process.env.MAX_QUESTIONS_PER_PACK || 80);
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

// Meta stems: vibes, "would this work", "one of the best/famous/themes".
const META_Q_RE =
  /^(Would|Is this|Does this|Could this|Should this)\b|good for (family|kids|teens|YA|trivia|a |mixed|middle)|work for (family|kids|teens|YA|trivia|a |mixed)|^What is (one |a |the )?(of the )?(theme|themes|good message|message|messages|famous|best|fun|reason|strength|strengths|takeaway|vibe|vibes|part|parts|common|nice|cool|great|sweetest|iconic|memorable)|^What is one of the|^What (do kids|do people|do fans|do girls|do boys|do parents) (love|like|enjoy)|\bvibe\b/i;

// "How do audiences feel about the show" type — not story facts.
const META_Q_RE_BONUS =
  /\b(show|series|books?) (is|are|has|have) (great|good|best|famous|loved)|\bfor (kids|families|parents|trivia|a party)\b|\bbest (part|thing|reason)s?\b/i;
const META_ANSWER_RE =
  /learning (feelings|friendship|kindness)|warmth (and|&) fun|big emotions|family (play|games and adventures)|\bfor kids\b|heart points?|lesson[s]? about/i;

// Junk distractors that no one would seriously choose (exact phrases).
const BAD_DISTRACTOR_SET = new Set([
  'a robot', 'a car', 'a book', 'a storm', 'gore', 'taxes', 'traffic',
  'silence', 'greed', 'meanness', 'fear', 'quitting', 'hiding', 'fighting',
  'be mean', 'quit early', 'ignore friends', 'stay home only',
  'never trust anyone',
]);
const BAD_DISTRACTOR_RE =
  /^(Only (chores|homework|laundry|video games|chess|cards|knitting|strangers|bosses|coaches)|Learning tax codes|How to (cheat|quit|hide|drive|invest|build rockets))$/i;


const STOPWORDS = new Set('the a an of and or to in on for is are was were do does did what who whom which that this with from by as at it its his her their my your our be been being have has had can could will would should may might must not no yes all any some one two three four five six seven eight nine ten name called again famous usual main big first last'.split(' '));

function contentWords(s) {
  return (String(s).toLowerCase().match(/[a-zA-Z']+/g) || []).filter((w) => w.length > 2 && !STOPWORDS.has(w));
}

function answerInStem(stem, ok, choices) {
  const s = String(stem || '');
  const a = String(ok || '');
  if (!a || a.length < 3) return false;
  const sw = new Set(contentWords(s));
  const aw = contentWords(a);
  // Words shared by every choice are category labels (Amendment, District, Lake).
  let shared = new Set();
  if (Array.isArray(choices) && choices.length) {
    shared = new Set(contentWords(choices[0]));
    for (const c of choices.slice(1)) {
      const cw = new Set(contentWords(c));
      shared = new Set([...shared].filter((w) => cw.has(w)));
    }
  }
  const uniqueAw = aw.filter((w) => !shared.has(w));
  if (a.length > 3 && s.toLowerCase().includes(a.toLowerCase())) return true;
  if (uniqueAw.length && uniqueAw.every((w) => sw.has(w))) return true;
  return false;
}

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
    // Empirical check: the stem must ask for a fact, not a vibe/meta opinion.
    if (META_Q_RE.test(q.q.trim()) || META_Q_RE_BONUS.test(q.q.trim())) {
      err(`${where}: meta/non-factual question (ask for a specific fact)`);
    }
    if (META_ANSWER_RE.test(q.q.trim())) {
      err(`${where}: question asks about the show/pack itself, not story facts`);
    }
    if (Array.isArray(q.choices) && Number.isInteger(q.correct) && q.choices[q.correct] && answerInStem(q.q, q.choices[q.correct], q.choices)) {
      err(`${where}: answer appears in the question stem`);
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
    // Distractors must be plausible answers, not joke/vibe filler.
    for (let i = 0; i < q.choices.length; i++) {
      const c = q.choices[i];
      if (typeof c !== 'string') continue;
      if (i === q.correct) continue;
      const cn = norm(c);
      if (BAD_DISTRACTOR_SET.has(cn) || BAD_DISTRACTOR_RE.test(c.trim())) {
        err(`${where}: choices[${i}] is an implausible distractor ("${c}")`);
      }
    }
    const correctText = typeof q.choices[q.correct] === 'string' ? q.choices[q.correct] : '';
    if (META_ANSWER_RE.test(correctText)) {
      err(`${where}: correct answer is meta/opinion, not a concrete fact`);
    }
  }

  // Factcheck notes (optional but recommended on franchise packs).
  if (q.confidence != null) {
    const c = String(q.confidence);
    if (!['high', 'medium', 'low'].includes(c)) {
      err(`${where}: confidence must be high|medium|low (got "${c}")`);
    }
  }
  if (q.source != null && (typeof q.source !== 'string' || !q.source.trim())) {
    err(`${where}: source must be a non-empty string when present`);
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
  const n = pack.questions.length;
  if (n < MIN_QUESTIONS_PER_PACK || n > MAX_QUESTIONS_PER_PACK) {
    err(`${label}: expected ${MIN_QUESTIONS_PER_PACK}-${MAX_QUESTIONS_PER_PACK} questions, found ${n}`);
  }
  if (indexEntry.questionCount !== n) {
    err(`${label}: index questionCount ${indexEntry.questionCount} != actual ${n}`);
  }

  const seenIds = new Set();
  const seenQ = new Map();
  pack.questions.forEach((q, i) => validateQuestion(q, i, label, seenIds, seenQ));

  const dist = [0, 0, 0, 0];
  pack.questions.forEach((q) => {
    if (q && Number.isInteger(q.correct) && q.correct >= 0 && q.correct <= 3) dist[q.correct]++;
  });
  dist.forEach((count, i) => {
    if (count < MIN_INDEX_USES && n >= MIN_INDEX_USES * 2) {
      warn(`${label}: correct index ${i} used only ${count} time(s) (< ${MIN_INDEX_USES}); distribution [${dist.join(', ')}]`);
    }
  });
}

function validateTaxonomy(index) {
  const taxonomy = readJson(TAXONOMY_FILE, 'taxonomy');
  if (!taxonomy) return;
  if (!taxonomy.topics || !Array.isArray(taxonomy.topics)) {
    err('taxonomy: data/taxonomy.json must have a "topics" array');
    return;
  }

  const packToTopic = new Map();
  const taxonomyPacks = new Set();
  const topicIds = new Set();

  for (const topic of taxonomy.topics) {
    if (!topic || typeof topic.id !== 'string' || typeof topic.name !== 'string' || !Array.isArray(topic.packs)) {
      err('taxonomy: each topic needs string "id", string "name", array "packs"');
      continue;
    }
    if (topicIds.has(topic.id)) err(`taxonomy: duplicate topic id "${topic.id}"`);
    topicIds.add(topic.id);
    for (const packId of topic.packs) {
      if (typeof packId !== 'string' || !packId) {
        err(`taxonomy: topic "${topic.id}" has an empty pack id`);
        continue;
      }
      if (taxonomyPacks.has(packId)) {
        err(`taxonomy: pack "${packId}" listed under more than one topic`);
      }
      taxonomyPacks.add(packId);
      packToTopic.set(packId, topic.id);
    }
  }

  const indexIds = new Set();
  for (const entry of index) {
    if (!entry || typeof entry.id !== 'string') continue;
    if (entry.id === MIXED_ID) continue;
    indexIds.add(entry.id);
    if (typeof entry.topic !== 'string' || !entry.topic) {
      err(`index[${entry.id}]: missing required "topic"`);
    } else if (!topicIds.has(entry.topic)) {
      err(`index[${entry.id}]: topic "${entry.topic}" is not in taxonomy.json`);
    } else if (packToTopic.get(entry.id) && packToTopic.get(entry.id) !== entry.topic) {
      err(`index[${entry.id}]: topic "${entry.topic}" != taxonomy topic "${packToTopic.get(entry.id)}"`);
    }
    if (!taxonomyPacks.has(entry.id)) {
      err(`taxonomy: pack "${entry.id}" is in categories.json but missing from taxonomy.json`);
    }
  }

  for (const packId of taxonomyPacks) {
    if (!indexIds.has(packId)) {
      err(`taxonomy: pack "${packId}" is listed in taxonomy.json but missing from categories.json`);
    }
    if (!fs.existsSync(path.join(CATEGORY_DIR, `${packId}.json`))) {
      err(`taxonomy: pack "${packId}" has no data/categories/${packId}.json file`);
    }
  }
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
        if (typeof entry.topic !== 'string' || !entry.topic) {
          err(`index[${i}] (${entry.id}): must have non-empty string "topic"`);
        }
        if (seen.has(entry.id)) err(`index: duplicate id "${entry.id}"`);
        seen.add(entry.id);
      });

      const mixedEntries = index.filter((e) => e && e.id === MIXED_ID);
      if (mixedEntries.length > 1) err('index: "mixed" listed more than once');
      if (mixedEntries.length === 1 && fs.existsSync(path.join(CATEGORY_DIR, `${MIXED_ID}.json`))) {
        err(`[${MIXED_ID}]: must not have a question file; mixed is runtime sampling`);
      }
      if (mixedEntries.length === 0) err('index: missing "mixed" entry');

      for (const entry of index) {
        if (!entry || typeof entry.id !== 'string') continue;
        if (entry.id === MIXED_ID) continue;
        validateCategoryFile(entry.id, entry.name, entry);
      }

      validateTaxonomy(index);
    }
  }

  // Category files without index entries.
  if (fs.existsSync(CATEGORY_DIR)) {
    const indexIds = new Set((index || []).map((e) => e && e.id).filter(Boolean));
    for (const f of fs.readdirSync(CATEGORY_DIR)) {
      if (!f.endsWith('.json')) continue;
      const id = f.slice(0, -'.json'.length);
      if (id === MIXED_ID) {
        err(`category file ${f} must not exist; mixed is runtime sampling`);
        continue;
      }
      if (!indexIds.has(id)) err(`category file ${f} is not listed in categories.json`);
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
  const packCount = (index || []).filter((e) => e && e.id !== MIXED_ID).length;
  const total = (index || [])
    .filter((e) => e && e.id !== MIXED_ID)
    .reduce((n, e) => n + (e.questionCount || 0), 0);
  console.log(`OK: ${packCount} packs, ${total} questions validated (${warnings.length} warning(s))`);
  process.exit(0);
}

main();

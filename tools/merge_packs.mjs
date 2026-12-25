// Merge raw source questions into the topic-organized pack bank.
// Writes data/categories/*.json, data/categories.json, data/taxonomy.json,
// and data/PROVENANCE.md.
//
// Public schema stays strict (no `source` field). categories.json entries gain
// an optional `topic` string. Question ids are 3-letter prefix + zero-padded number.
//
// Run AFTER gen_wikidata.mjs, gen_wikidata_topics.mjs (and optional pulls):
//   node tools/merge_packs.mjs

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  dedupeQuestions, excludeExisting, assignIds, normKey,
  mulberry32, shuffle, toAscii,
} from './normalize.mjs';
import { PACKS, TOPICS, buildTaxonomy } from './pack_defs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const CATEGORY_DIR = path.join(DATA_DIR, 'categories');
const INDEX_FILE = path.join(DATA_DIR, 'categories.json');
const TAXONOMY_FILE = path.join(DATA_DIR, 'taxonomy.json');
const RAW_DIRS = {
  wikidata: path.join(__dirname, 'raw', 'wikidata'),
  opentdb: path.join(__dirname, 'raw', 'opentdb'),
  tta: path.join(__dirname, 'raw', 'tta'),
};

const rng = mulberry32(20261224);

const MIN_PACK = 25;
const MAX_PACK = 80;
const TARGET_FILL = 40;

/** Family-friendly filter: drop obviously adult/violent-graphic items. */
const BLOCK_RE = /\b(porn|sexual|nude|nsfw|erotic|orgasm|rape|molest)\b/i;

/**
 * Load raw questions from one source directory for a given stem.
 * @param {string} source key of RAW_DIRS
 * @param {string} stem filename without .json
 * @returns {Array} normalized question objects (no ids)
 */
function loadRaw(source, stem) {
  const file = path.join(RAW_DIRS[source], `${stem}.json`);
  if (!fs.existsSync(file)) return [];
  try {
    const j = JSON.parse(fs.readFileSync(file, 'utf8'));
    return Array.isArray(j.questions) ? j.questions : [];
  } catch {
    return [];
  }
}

/**
 * Load an existing authored pack from the pre-wipe snapshot, or return null.
 * @param {string} packId
 * @param {Map<string, Array>} snapshot
 */
function loadExisting(packId, snapshot) {
  return snapshot?.get(packId) || null;
}

function isFamilyFriendly(q) {
  return !BLOCK_RE.test(String(q.q || '')) &&
    !(q.choices || []).some((c) => BLOCK_RE.test(String(c)));
}

/**
 * Keyword match: `any` if provided, `all` must all match, `none` must not match.
 * Empty `any` means "take all from this file".
 */
function matchesKeywords(text, rule) {
  const t = text.toLowerCase();
  const { any, all, none } = rule;
  if (none && none.some((k) => t.includes(k.toLowerCase()))) return false;
  if (all && !all.every((k) => t.includes(k.toLowerCase()))) return false;
  if (!any || any.length === 0) return true;
  return any.some((k) => t.includes(k.toLowerCase()));
}

/** Global used-question keys (normKey of q text). */
const usedGlobal = new Set();

function claim(q) {
  const key = normKey(q.q);
  if (!key || usedGlobal.has(key)) return false;
  usedGlobal.add(key);
  return true;
}

function rebalance(questions) {
  if (questions.length < 8) return questions;
  const n = questions.length;
  const target = Math.floor(n / 4);
  const rem = n % 4;
  const cap = (i) => target + (i < rem ? 1 : 0);
  const counts = [0, 0, 0, 0];
  for (const q of questions) counts[q.correct]++;
  for (const q of questions) {
    if (counts[q.correct] <= cap(q.correct)) continue;
    const under = counts.findIndex((c, i) => c < cap(i));
    if (under === -1) break;
    const correctText = q.choices[q.correct];
    const others = q.choices.filter((_, i) => i !== q.correct);
    const newChoices = others.slice();
    newChoices.splice(under, 0, correctText);
    counts[q.correct]--;
    q.correct = under;
    counts[under]++;
  }
  return questions;
}

/**
 * Build the first-pass question list for one pack (without overflow fill).
 * Questions are claimed globally only when kept in the final selection.
 * @param {object} pack
 * @param {Map<string, Array>} snapshot authored packs captured before wipe
 * @returns {{questions: Array, counts: object}}
 */
function collectPack(pack, snapshot) {
  const counts = {
    authored: 0, wikidata: 0, opentdb: 0, tta: 0, fill: 0, keptNew: 0,
  };
  const collected = [];

  const tryAdd = (q, src) => {
    if (!isFamilyFriendly(q)) return false;
    if (!q.q || q.q === '[object Object]') return false;
    if (!Array.isArray(q.choices) || q.choices.length !== 4) return false;
    const key = normKey(q.q);
    if (!key || usedGlobal.has(key)) return false;
    if (collected.some((x) => normKey(x.q) === key)) return false;
    collected.push({ ...q, _src: src });
    counts[src]++;
    return true;
  };

  // 1) Authored seeds. Prefer keyword-matched items from `existingFrom` so a
  // broad authored pack (e.g. history) can feed many themed packs.
  const harvestExisting = (stem) => {
    const authored = loadExisting(stem, snapshot) || [];
    const rules = pack.opentdb || [];
    for (const q of authored) {
      const text = `${q.q} ${(q.choices || []).join(' ')}`;
      // `existing: true` keeps unmatched authored questions in the home pack.
      const matched = pack.existing || rules.some((rule) => matchesKeywords(text, rule));
      if (!matched) continue;
      tryAdd(q, 'authored');
    }
  };
  if (pack.existing) harvestExisting(pack.id);
  for (const stem of pack.existingFrom || []) harvestExisting(stem);

  // 2) Dedicated Wikidata raw files.
  for (const stem of pack.wikidata || []) {
    for (const q of loadRaw('wikidata', stem)) tryAdd(q, 'wikidata');
  }

  // 3) OpenTDB keyword rules.
  for (const rule of pack.opentdb || []) {
    for (const q of loadRaw('opentdb', rule.file)) {
      const text = `${q.q} ${(q.choices || []).join(' ')}`;
      if (!matchesKeywords(text, rule)) continue;
      tryAdd(q, 'opentdb');
    }
  }

  // 4) TTA (thin).
  for (const rule of pack.tta || []) {
    for (const q of loadRaw('tta', rule.file)) {
      const text = `${q.q} ${(q.choices || []).join(' ')}`;
      if (rule.any && rule.any.length && !matchesKeywords(text, rule)) continue;
      tryAdd(q, 'tta');
    }
  }

  // Interleave sources so packs are not 100% one voice.
  const order = ['authored', 'wikidata', 'opentdb', 'tta'];
  const buckets = order.map((s) => collected.filter((q) => q._src === s));
  const interleaved = [];
  const maxLen = Math.max(0, ...buckets.map((b) => b.length));
  for (let i = 0; i < maxLen; i++) {
    for (const b of buckets) if (b[i]) interleaved.push(b[i]);
  }
  const kept = interleaved.slice(0, MAX_PACK);
  // Claim only what we keep.
  for (const q of kept) usedGlobal.add(normKey(q.q));
  return { questions: kept, counts };
}

/**
 * Overflow pool: leftover OpenTDB/TTA questions keyed by source stem.
 */
function buildOverflow() {
  const pools = new Map();
  for (const source of ['opentdb', 'tta', 'wikidata']) {
    const dir = RAW_DIRS[source];
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.json')) continue;
      const stem = f.slice(0, -'.json'.length);
      const qs = loadRaw(source, stem)
        .filter(isFamilyFriendly)
        .filter((q) => q.q && q.q !== '[object Object]' && Array.isArray(q.choices) && q.choices.length === 4);
      pools.set(`${source}:${stem}`, qs);
    }
  }
  return pools;
}

/**
 * Fill a pack up to TARGET_FILL using its fillFrom stems, then any pool.
 * @param {Array} questions
 * @param {object} pack
 * @param {Map<string, Array>} pools
 */
function overflowFill(questions, pack, pools) {
  const stems = (pack.fillFrom || []).map((s) => `opentdb:${s}`)
    .concat((pack.fillFrom || []).map((s) => `tta:${s}`));
  const ordered = stems.concat([...pools.keys()]);
  for (const key of ordered) {
    if (questions.length >= TARGET_FILL) break;
    const pool = pools.get(key);
    if (!pool) continue;
    for (const q of pool) {
      if (questions.length >= TARGET_FILL) break;
      if (!claim(q)) continue;
      questions.push({ ...q, _src: 'fill' });
    }
  }
  return questions;
}

function maxIdNumber(questions, prefix) {
  let max = 0;
  const re = new RegExp(`^${prefix}-(\\d+)$`);
  for (const q of questions) {
    const m = String(q.id || '').match(re);
    if (m) max = Math.max(max, Number(m[1]));
  }
  return max;
}

function writeProvenance(results) {
  const today = new Date().toISOString().slice(0, 10);
  const lines = [
    '# Question provenance',
    '',
    'Bulk import generated on ' + today + '.',
    'Public pack JSON stays strict (no `source` field); this file records where each',
    'question came from so license obligations can be met.',
    '',
    '## Licenses',
    '',
    '| Source | License | Notes |',
    '|--------|---------|-------|',
    '| Wikidata | CC0 1.0 | Facts are CC0; question wording is original. |',
    '| Open Trivia DB (https://opentdb.com) | CC BY-SA 4.0 | Must credit OpenTDB; share-alike applies to derivative question text. |',
    '| The Trivia API (https://the-trivia-api.com) | CC BY-NC 4.0 | Non-commercial; fine for this free personal site. |',
    '| Hand-authored / original generated | original for this game | Written for this game; not from Jeopardy dumps. |',
    '',
    'Question wording for Wikidata packs is original. OpenTDB question text is used',
    'under CC BY-SA 4.0 and is attributed here.',
    '',
    '## Per-pack sources',
    '',
    '| Pack | Topic | Authored | Wikidata | OpenTDB | Trivia API | Fill | Total |',
    '|------|-------|---------:|---------:|--------:|-----------:|-----:|------:|',
  ];
  for (const r of results) {
    lines.push(
      `| ${r.id} | ${r.topic} | ${r.counts.authored} | ${r.counts.wikidata} | ${r.counts.opentdb} | ${r.counts.tta} | ${r.counts.fill} | ${r.questions.length} |`,
    );
  }
  lines.push('');
  lines.push('Raw pull snapshots live under `tools/raw/` (not shipped to the site).');
  lines.push('');
  fs.writeFileSync(path.join(DATA_DIR, 'PROVENANCE.md'), lines.join('\n'));
}

function main() {
  if (!fs.existsSync(CATEGORY_DIR)) fs.mkdirSync(CATEGORY_DIR, { recursive: true });

  // Snapshot authored packs before wipe so harvest can read them.
  const authoredSnapshot = new Map();
  for (const f of fs.readdirSync(CATEGORY_DIR)) {
    if (!f.endsWith('.json')) continue;
    const id = f.slice(0, -'.json'.length);
    try {
      const j = JSON.parse(fs.readFileSync(path.join(CATEGORY_DIR, f), 'utf8'));
      if (Array.isArray(j.questions)) authoredSnapshot.set(id, j.questions);
    } catch {
      /* skip */
    }
  }
  // Wipe old pack files so stale ids do not linger. Keep directory.
  for (const f of fs.readdirSync(CATEGORY_DIR)) {
    if (f.endsWith('.json')) fs.unlinkSync(path.join(CATEGORY_DIR, f));
  }

  const pools = buildOverflow();
  const results = [];
  const index = [];

  for (const pack of PACKS) {
    const { questions, counts } = collectPack(pack, authoredSnapshot);
    overflowFill(questions, pack, pools);
    counts.fill = questions.filter((q) => q._src === 'fill').length;
    counts.keptNew = questions.length - counts.authored;

    const publicQs = questions.map((q) => ({
      id: '',
      q: toAscii(q.q),
      choices: (q.choices || []).map((c) => toAscii(c)),
      correct: q.correct,
    }));
    assignIds(publicQs, pack.prefix, 1);
    rebalance(publicQs);

    const publicPack = {
      id: pack.id,
      name: pack.name,
      questions: publicQs,
    };
    const file = path.join(CATEGORY_DIR, `${pack.id}.json`);
    fs.writeFileSync(file, JSON.stringify(publicPack, null, 2) + '\n');
    index.push({
      id: pack.id,
      name: pack.name,
      questionCount: publicQs.length,
      topic: pack.topic,
    });
    results.push({
      id: pack.id,
      name: pack.name,
      topic: pack.topic,
      questions: publicQs,
      counts,
    });
    const flag = publicQs.length < MIN_PACK ? ' THIN' : '';
    console.log(`OK ${pack.id} [${pack.topic}]: ${publicQs.length} q${flag}`);
  }

  // `mixed` is index-only (runtime sampling); keep it last.
  index.push({
    id: 'mixed',
    name: 'Mixed',
    questionCount: 25,
    topic: 'lifestyle-misc',
  });

  fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 2) + '\n');
  fs.writeFileSync(TAXONOMY_FILE, JSON.stringify(buildTaxonomy(), null, 2) + '\n');
  writeProvenance(results);

  const totalQ = results.reduce((n, r) => n + r.questions.length, 0);
  const thin = results.filter((r) => r.questions.length < MIN_PACK);
  console.log(`\nWrote ${results.length} packs, ${totalQ} questions + taxonomy.`);
  if (thin.length) {
    console.log('Thin packs (< ' + MIN_PACK + '):');
    for (const r of thin) console.log(`  ${r.id}: ${r.questions.length}`);
  }
}

main();

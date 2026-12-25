// Generate themed MCQ packs from Wikidata SPARQL (CC0 facts, original wording).
// Writes raw question JSON to tools/raw/wikidata/. Run: node tools/gen_wikidata.mjs
//
// Packs:
//   us-capitals     - "What is the capital of <State>?"
//   world-capitals  - "What is the capital of <Country>?"
//   us-presidents   - order / party / years-in-office facts
//   world-countries - inverse: "Which country is <Capital> the capital of?"

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildQuestion, assignIds, dedupeQuestions, shuffle, mulberry32, toAscii,
} from './normalize.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, 'raw', 'wikidata');
fs.mkdirSync(OUT_DIR, { recursive: true });

// Wikidata UA policy: descriptive User-Agent with contact URL.
const UA = 'TriviaWebQuestionImport/1.0 (https://github.com/scottmccarrison/trivia-web; one-time content generation)';
const ENDPOINT = 'https://query.wikidata.org/sparql';

const rng = mulberry32(20261224); // deterministic shuffles for this one-time pull

/**
 * Run a SPARQL SELECT and return the bound result rows.
 * @param {string} query
 * @returns {Promise<Array<Record<string, {value: string}>>>}
 */
async function sparql(query) {
  const url = `${ENDPOINT}?query=${encodeURIComponent(query)}`;
  const res = await fetch(url, {
    headers: {
      Accept: 'application/sparql-results+json',
      'User-Agent': UA,
    },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`SPARQL HTTP ${res.status}: ${body.slice(0, 300)}`);
  }
  const json = await res.json();
  return json.results?.bindings ?? [];
}

/**
 * Extract the plain string value of a binding or return `fallback`.
 */
function val(row, key, fallback = '') {
  return row[key]?.value ?? fallback;
}

// ---------------------------------------------------------------------------
// 1. US state capitals
// ---------------------------------------------------------------------------

async function genUsCapitals() {
  const rows = await sparql(`
    SELECT ?stateLabel ?capitalLabel WHERE {
      ?state wdt:P31 wd:Q35657 .       # instance of U.S. state
      ?state wdt:P36 ?capital .
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY ?stateLabel
  `);
  const pairs = rows
    .map((r) => ({ place: val(r, 'stateLabel'), answer: val(r, 'capitalLabel') }))
    .filter((p) => p.place && p.answer && !p.place.startsWith('Q') && !p.answer.startsWith('Q'));
  // Dedupe by state name (DC etc. excluded by P31 = Q35657).
  const byState = new Map();
  for (const p of pairs) if (!byState.has(p.place)) byState.set(p.place, p);
  const list = [...byState.values()];
  const allCapitals = list.map((p) => p.answer);

  const questions = [];
  for (const item of list) {
    const distractors = shuffle(
      allCapitals.filter((c) => c !== item.answer),
      rng,
    ).slice(0, 3);
    const q = buildQuestion({
      q: `What is the capital of ${item.place}?`,
      correctText: item.answer,
      distractors,
      rng,
    });
    if (q) questions.push(q);
  }
  return {
    id: 'us-capitals',
    name: 'US Capitals',
    prefix: 'usc',
    source: 'wikidata',
    questions: dedupeQuestions(questions),
  };
}

// ---------------------------------------------------------------------------
// 2. World capitals (well-known sovereign states)
// ---------------------------------------------------------------------------

/** Countries to exclude from world-capital questions (too obscure / contested). */
const SKIP_COUNTRIES = new Set([
  'Vatican City', 'San Marino', 'Andorra', 'Liechtenstein', 'Monaco',
  'Marshall Islands', 'Micronesia', 'Nauru', 'Palau', 'Tuvalu', 'Kiribati',
  'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines',
  'Antigua and Barbuda', 'Dominica', 'Grenada', 'Comoros', 'Sao Tome and Principe',
  'Seychelles', 'Maldives', 'Brunei', 'East Timor', 'Timor-Leste',
]);

async function genWorldCapitals() {
  const rows = await sparql(`
    SELECT ?countryLabel ?capitalLabel ?population WHERE {
      ?country wdt:P31 wd:Q3624078 .    # sovereign state
      ?country wdt:P36 ?capital .
      OPTIONAL { ?country wdt:P1082 ?population. }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY DESC(?population)
  `);
  const byCountry = new Map();
  for (const r of rows) {
    const place = val(r, 'countryLabel');
    const answer = val(r, 'capitalLabel');
    if (!place || !answer || place.startsWith('Q') || answer.startsWith('Q')) continue;
    if (SKIP_COUNTRIES.has(place)) continue;
    if (byCountry.has(place)) continue;
    const pop = Number(val(r, 'population', '0'));
    byCountry.set(place, { place, answer, pop: Number.isFinite(pop) ? pop : 0 });
  }
  // Prefer populous / well-known countries; keep at least 60 candidates.
  let list = [...byCountry.values()].filter((p) => p.pop >= 2_000_000);
  if (list.length < 60) {
    list = [...byCountry.values()].sort((a, b) => b.pop - a.pop).slice(0, 80);
  } else {
    list = list.sort((a, b) => b.pop - a.pop).slice(0, 120);
  }
  const allCapitals = list.map((p) => p.answer);

  const questions = [];
  for (const item of list) {
    const distractors = shuffle(
      allCapitals.filter((c) => c !== item.answer),
      rng,
    ).slice(0, 3);
    const q = buildQuestion({
      q: `What is the capital of ${item.place}?`,
      correctText: item.answer,
      distractors,
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 60) break;
  }
  return {
    id: 'world-capitals',
    name: 'World Capitals',
    prefix: 'wcp',
    source: 'wikidata',
    questions: dedupeQuestions(questions),
  };
}

// ---------------------------------------------------------------------------
// 3. World countries (capital -> country inverse)
// ---------------------------------------------------------------------------

async function genWorldCountries(worldCapitalsPack) {
  // Reuse the well-filtered capital pairs from world-capitals generation.
  const rows = await sparql(`
    SELECT ?countryLabel ?capitalLabel ?population WHERE {
      ?country wdt:P31 wd:Q3624078 .
      ?country wdt:P36 ?capital .
      OPTIONAL { ?country wdt:P1082 ?population. }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY DESC(?population)
  `);
  const byCountry = new Map();
  for (const r of rows) {
    const place = val(r, 'countryLabel');
    const answer = val(r, 'capitalLabel');
    if (!place || !answer || place.startsWith('Q') || answer.startsWith('Q')) continue;
    if (SKIP_COUNTRIES.has(place) || byCountry.has(place)) continue;
    const pop = Number(val(r, 'population', '0'));
    byCountry.set(place, { place, answer, pop: Number.isFinite(pop) ? pop : 0 });
  }
  const list = [...byCountry.values()]
    .sort((a, b) => b.pop - a.pop)
    .slice(0, 120);
  const allCountries = list.map((p) => p.place);

  const questions = [];
  for (const item of list) {
    const distractors = shuffle(
      allCountries.filter((c) => c !== item.place),
      rng,
    ).slice(0, 3);
    const q = buildQuestion({
      q: `Which country is ${item.answer} the capital of?`,
      correctText: item.place,
      distractors,
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 55) break;
  }
  // Cross-dedupe against world-capitals question text (different wording, but keep unique ids).
  return {
    id: 'world-countries',
    name: 'World Countries',
    prefix: 'wct',
    source: 'wikidata',
    questions: dedupeQuestions(questions),
  };
}

// ---------------------------------------------------------------------------
// 4. US presidents
// ---------------------------------------------------------------------------

async function genUsPresidents() {
  const rows = await sparql(`
    SELECT ?presLabel ?ordinal ?partyLabel ?start ?end WHERE {
      ?pres p:P39 ?stmt .
      ?stmt ps:P39 wd:Q11696 .          # held office: President of the United States
      OPTIONAL { ?stmt pq:P1545 ?ordinal. }
      OPTIONAL { ?stmt pq:P580 ?start. }
      OPTIONAL { ?stmt pq:P582 ?end. }
      OPTIONAL { ?pres wdt:P102 ?party. }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY ?ordinal ?start
  `);

  // Collapse multiple position-held rows per person.
  const byPerson = new Map();
  for (const r of rows) {
    const name = val(r, 'presLabel');
    if (!name || name.startsWith('Q')) continue;
    const rec = byPerson.get(name) || {
      name,
      ordinal: val(r, 'ordinal'),
      party: val(r, 'partyLabel'),
      start: val(r, 'start', '').slice(0, 4),
      end: val(r, 'end', '').slice(0, 4),
    };
    if (!rec.ordinal && val(r, 'ordinal')) rec.ordinal = val(r, 'ordinal');
    if (!rec.party && val(r, 'partyLabel')) rec.party = val(r, 'partyLabel');
    if (!rec.start && val(r, 'start')) rec.start = val(r, 'start').slice(0, 4);
    // Sitting presidents have no end; keep empty.
    if (val(r, 'end') && val(r, 'end').slice(0, 4) !== '9999') {
      const end = val(r, 'end').slice(0, 4);
      if (!rec.end || end > rec.end) rec.end = end;
    }
    byPerson.set(name, rec);
  }
  const people = [...byPerson.values()].filter((p) => p.ordinal && Number(p.ordinal) <= 50);
  people.sort((a, b) => Number(a.ordinal) - Number(b.ordinal));

  const names = people.map((p) => p.name);
  const parties = [...new Set(people.map((p) => p.party).filter(Boolean))];
  const questions = [];

  // (a) "Who was the Nth president of the United States?"
  for (const p of people) {
    const n = Number(p.ordinal);
    if (!n || n < 1 || n > 46) continue;
    const distractors = shuffle(names.filter((x) => x !== p.name), rng).slice(0, 3);
    const q = buildQuestion({
      q: `Who was the ${ordinalWord(n)} president of the United States?`,
      correctText: p.name,
      distractors,
      rng,
    });
    if (q) questions.push(q);
  }

  // (b) "Which political party did <president> belong to?"
  for (const p of people) {
    if (!p.party || parties.length < 4) continue;
    const distractors = shuffle(parties.filter((x) => x !== p.party), rng).slice(0, 3);
    if (distractors.length < 3) continue;
    const q = buildQuestion({
      q: `Which political party did ${p.name} belong to while president?`,
      correctText: p.party,
      distractors,
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 85) break;
  }

  // (c) "Which US president first took office in <year>?"
  for (const p of people) {
    if (!p.start || p.start === '1789') {
      // Washington's start is noisy; skip edge cases without a clean year.
      if (!p.start) continue;
    }
    const year = p.start;
    const sameYear = people.filter((x) => x.start === year);
    if (sameYear.length !== 1) continue;
    const distractors = shuffle(names.filter((x) => x !== p.name), rng).slice(0, 3);
    const q = buildQuestion({
      q: `Which US president first took office in ${year}?`,
      correctText: p.name,
      distractors,
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 95) break;
  }

  // (d) "Who was president when <year> began?" — use mid-term years for uniqueness.
  for (const p of people) {
    if (!p.start) continue;
    const startY = Number(p.start);
    const endY = p.end ? Number(p.end) : 2026;
    if (!Number.isFinite(startY) || !Number.isFinite(endY) || endY <= startY) continue;
    const mid = Math.floor((startY + endY) / 2);
    const holding = people.filter((x) => {
      const s = Number(x.start);
      const e = x.end ? Number(x.end) : 2026;
      return mid >= s && mid < e;
    });
    if (holding.length !== 1 || holding[0].name !== p.name) continue;
    const distractors = shuffle(names.filter((x) => x !== p.name), rng).slice(0, 3);
    const q = buildQuestion({
      q: `Who was the US president in the middle of the ${mid}s?`,
      correctText: p.name,
      distractors,
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 100) break;
  }

  return {
    id: 'us-presidents',
    name: 'US Presidents',
    prefix: 'usp',
    source: 'wikidata',
    questions: dedupeQuestions(questions).slice(0, 60),
  };
}

/** 1 -> "1st", 2 -> "2nd", etc. */
function ordinalWord(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

// ---------------------------------------------------------------------------

async function main() {
  console.log('Wikidata generator starting...');
  const packs = [];

  console.log('  us-capitals...');
  const usCap = await genUsCapitals();
  assignIds(usCap.questions, usCap.prefix);
  packs.push(usCap);
  console.log(`    ${usCap.questions.length} questions`);

  console.log('  world-capitals...');
  const worldCap = await genWorldCapitals();
  assignIds(worldCap.questions, worldCap.prefix);
  packs.push(worldCap);
  console.log(`    ${worldCap.questions.length} questions`);

  console.log('  world-countries...');
  const worldCty = await genWorldCountries(worldCap);
  assignIds(worldCty.questions, worldCty.prefix);
  packs.push(worldCty);
  console.log(`    ${worldCty.questions.length} questions`);

  console.log('  us-presidents...');
  const presidents = await genUsPresidents();
  assignIds(presidents.questions, presidents.prefix);
  packs.push(presidents);
  console.log(`    ${presidents.questions.length} questions`);

  for (const p of packs) {
    const out = {
      id: p.id,
      name: p.name,
      source: p.source,
      pulledAt: new Date().toISOString(),
      questions: p.questions,
    };
    const file = path.join(OUT_DIR, `${p.id}.json`);
    fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
    console.log(`  wrote ${path.relative(process.cwd(), file)} (${p.questions.length} q)`);
  }
  console.log('Wikidata generator done.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

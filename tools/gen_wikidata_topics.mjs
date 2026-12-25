// Extended Wikidata SPARQL generators for topic packs.
// CC0 facts; question wording is original. Writes tools/raw/wikidata/<packId>.json.
// Run: node tools/gen_wikidata_topics.mjs
//
// Existing generators (us-capitals, world-capitals, us-presidents, world-countries)
// live in gen_wikidata.mjs and are re-exported here when present as raw files.
// This module adds parks, states, wars, inventions, space, authors, countries,
// and several lifestyle/arts fillers.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildQuestion, dedupeQuestions, shuffle, mulberry32, toAscii,
} from './normalize.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, 'raw', 'wikidata');
fs.mkdirSync(OUT_DIR, { recursive: true });

const UA = 'TriviaWebQuestionImport/1.0 (https://github.com/scottmccarrison/trivia-web; one-time content generation)';
const ENDPOINT = 'https://query.wikidata.org/sparql';
const rng = mulberry32(20261225);

/** In-memory fact cache so multiple packs can share one SPARQL pull. */
const cache = new Map();

/**
 * Run SPARQL, caching by query text.
 * @param {string} query
 * @returns {Promise<Array<Record<string, {value: string}>>>}
 */
async function sparql(query) {
  if (cache.has(query)) return cache.get(query);
  const url = `${ENDPOINT}?query=${encodeURIComponent(query)}`;
  const res = await fetch(url, {
    headers: {
      Accept: 'application/sparql-results+json',
      'User-Agent': UA,
    },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`SPARQL HTTP ${res.status}: ${body.slice(0, 400)}`);
  }
  const json = await res.json();
  const rows = json.results?.bindings ?? [];
  cache.set(query, rows);
  return rows;
}

function val(row, key, fallback = '') {
  return row[key]?.value ?? fallback;
}

function isQid(s) {
  return !s || /^Q\d+$/.test(s);
}

function yearOf(s) {
  const m = String(s || '').match(/^(-?\d{3,4})/);
  return m ? m[1] : '';
}

/**
 * Build N MCQ items from a list of {place, answer} pairs using other answers as distractors.
 * @param {Array<{place: string, answer: string}>} pairs
 * @param {(item: {place: string, answer: string}) => string} template
 * @returns {Array}
 */
function mcqFromPairs(pairs, template, limit = 50) {
  const cleaned = pairs.filter((p) => p.place && p.answer && !isQid(p.place) && !isQid(p.answer));
  const answers = [...new Set(cleaned.map((p) => p.answer))];
  if (answers.length < 4) return [];
  const questions = [];
  for (const item of cleaned) {
    const distractors = shuffle(answers.filter((a) => a !== item.answer), rng).slice(0, 3);
    const q = buildQuestion({
      q: template(item),
      correctText: item.answer,
      distractors,
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= limit) break;
  }
  return dedupeQuestions(questions);
}

/**
 * Write a raw wikidata pack file (schema used by merge_packs).
 * @param {string} id
 * @param {string} name
 * @param {Array} questions
 */
function writePack(id, name, questions) {
  const out = {
    id,
    name,
    source: 'wikidata',
    pulledAt: new Date().toISOString(),
    questions: dedupeQuestions(questions).map((q) => ({
      id: '',
      q: toAscii(q.q),
      choices: (q.choices || []).map(toAscii),
      correct: q.correct,
    })),
  };
  const file = path.join(OUT_DIR, `${id}.json`);
  fs.writeFileSync(file, JSON.stringify(out, null, 2) + '\n');
  console.log(`  wrote ${id}: ${out.questions.length} q`);
  return out.questions.length;
}

// ---------------------------------------------------------------------------
// US national parks
// ---------------------------------------------------------------------------

async function genUsNationalParks() {
  let rows = [];
  try {
    rows = await sparql(`
      SELECT ?parkLabel ?stateLabel ?year ?area WHERE {
        ?park wdt:P31 wd:Q44927 .          # national park
        ?park wdt:P17 wd:Q30 .             # United States
        OPTIONAL { ?park wdt:P131 ?state. }
        OPTIONAL { ?park wdt:P571 ?year. }
        OPTIONAL { ?park wdt:P2046 ?area. }
        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
      }
      ORDER BY ?parkLabel
    `);
  } catch {
    rows = [];
  }
  if (rows.length < 10) {
    try {
      rows = await sparql(`
        SELECT ?parkLabel ?stateLabel ?year WHERE {
          ?park wdt:P31/wdt:P279* wd:Q44927 .
          ?park wdt:P17 wd:Q30 .
          OPTIONAL { ?park wdt:P131 ?state. }
          OPTIONAL { ?park wdt:P571 ?year. }
          SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
        }
        LIMIT 100
      `);
    } catch {
      rows = [];
    }
  }
  const byPark = new Map();
  for (const r of rows) {
    const park = val(r, 'parkLabel');
    if (isQid(park) || byPark.has(park)) continue;
    byPark.set(park, {
      park,
      state: val(r, 'stateLabel'),
      year: yearOf(val(r, 'year')),
      area: val(r, 'area'),
    });
  }
  // Curated well-known parks (original wording) so the pack is never empty.
  const curated = [
    ['Yellowstone', 'Wyoming', '1872'],
    ['Yosemite', 'California', '1890'],
    ['Grand Canyon', 'Arizona', '1919'],
    ['Zion', 'Utah', '1919'],
    ['Glacier', 'Montana', '1910'],
    ['Everglades', 'Florida', '1934'],
    ['Acadia', 'Maine', '1919'],
    ['Joshua Tree', 'California', '1994'],
    ['Denali', 'Alaska', '1917'],
    ['Olympic', 'Washington', '1938'],
    ['Great Smoky Mountains', 'Tennessee', '1934'],
    ['Sequoia', 'California', '1890'],
    ['Shenandoah', 'Virginia', '1935'],
    ['Arches', 'Utah', '1971'],
    ['Bryce Canyon', 'Utah', '1928'],
    ['Death Valley', 'California', '1994'],
    ['Hawaiian Volcanoes', 'Hawaii', '1916'],
    ['Mount Rainier', 'Washington', '1899'],
    ['Rocky Mountain', 'Colorado', '1915'],
    ['Saguaro', 'Arizona', '1994'],
  ];
  for (const [park, state, year] of curated) {
    if (!byPark.has(park)) byPark.set(park, { park, state, year, area: '' });
  }
  const list = [...byPark.values()].filter((p) => p.park && !/wikidata|category/i.test(p.park));
  const parkNames = list.map((p) => p.park);
  const stateNames = [...new Set(list.map((p) => p.state).filter((s) => s && !isQid(s)))];
  const years = [...new Set(list.map((p) => p.year).filter(Boolean))];

  const questions = [];
  for (const p of list) {
    if (p.state && stateNames.length >= 4) {
      const ds = shuffle(stateNames.filter((s) => s !== p.state), rng).slice(0, 3);
      const q = buildQuestion({
        q: `In which U.S. state would you find ${p.park} National Park (or ${p.park})?`,
        correctText: p.state,
        distractors: ds,
        rng,
      });
      if (q) questions.push(q);
    }
    if (p.year && years.length >= 4) {
      const ds = shuffle(years.filter((y) => y !== p.year), rng).slice(0, 3);
      if (ds.length === 3) {
        const q = buildQuestion({
          q: `In what year was ${p.park} established as a U.S. national park?`,
          correctText: p.year,
          distractors: ds,
          rng,
        });
        if (q) questions.push(q);
      }
    }
    if (questions.length >= 55) break;
  }
  return writePack('us-national-parks', 'US National Parks', questions);
}

// ---------------------------------------------------------------------------
// US states (capital / largest facts / admission)
// ---------------------------------------------------------------------------

async function genUsStates() {
  const rows = await sparql(`
    SELECT ?stateLabel ?capitalLabel ?code ?year ?pop WHERE {
      ?state wdt:P31 wd:Q35657 .
      ?state wdt:P36 ?capital .
      OPTIONAL { ?state wdt:P300 ?code. }
      OPTIONAL { ?state wdt:P571 ?year. }
      OPTIONAL { ?state wdt:P1082 ?pop. }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY ?stateLabel
  `);
  const byState = new Map();
  for (const r of rows) {
    const state = val(r, 'stateLabel');
    if (isQid(state) || byState.has(state)) continue;
    byState.set(state, {
      state,
      capital: val(r, 'capitalLabel'),
      code: val(r, 'code').replace(/^US-/, ''),
      year: yearOf(val(r, 'year')),
    });
  }
  const list = [...byState.values()];
  const states = list.map((s) => s.state);
  const capitals = list.map((s) => s.capital);
  const codes = list.map((s) => s.code).filter(Boolean);

  const questions = [];
  for (const s of list) {
    if (s.capital) {
      const q = buildQuestion({
        q: `What is the capital of the U.S. state of ${s.state}?`,
        correctText: s.capital,
        distractors: shuffle(capitals.filter((c) => c !== s.capital), rng).slice(0, 3),
        rng,
      });
      if (q) questions.push(q);
    }
    if (s.code && s.code.length === 2) {
      const q = buildQuestion({
        q: `What is the two-letter U.S. postal abbreviation for ${s.state}?`,
        correctText: s.code,
        distractors: shuffle(codes.filter((c) => c && c !== s.code), rng).slice(0, 3),
        rng,
      });
      if (q) questions.push(q);
    }
    if (questions.length >= 60) break;
  }
  // Which state is capital X in?
  for (const s of list) {
    if (questions.length >= 80) break;
    if (!s.capital) continue;
    const q = buildQuestion({
      q: `${s.capital} is the capital of which U.S. state?`,
      correctText: s.state,
      distractors: shuffle(states.filter((x) => x !== s.state), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
  }
  return writePack('us-states', 'US States', questions);
}

// ---------------------------------------------------------------------------
// US rivers & mountains
// ---------------------------------------------------------------------------

async function genUsRiversMountains() {
  const peaks = await sparql(`
    SELECT ?peakLabel ?elev ?stateLabel WHERE {
      ?peak wdt:P31/wdt:P279* wd:Q8502 .   # mountain / mountain range item
      ?peak wdt:P17 wd:Q30 .
      ?peak wdt:P2044 ?elev .
      OPTIONAL { ?peak wdt:P131 ?state. }
      FILTER(?elev > 2000)
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY DESC(?elev)
    LIMIT 40
  `);
  const rivers = await sparql(`
    SELECT ?riverLabel ?length ?countryLabel WHERE {
      ?river wdt:P31/wdt:P279* wd:Q4022 .   # river
      ?river wdt:P17 wd:Q30 .
      ?river wdt:P2043 ?length .
      FILTER(?length > 500)
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY DESC(?length)
    LIMIT 30
  `);

  const questions = [];
  const peakList = peaks.map((r) => ({
    name: val(r, 'peakLabel'),
    elev: Math.round(Number(val(r, 'elev', '0'))),
    state: val(r, 'stateLabel'),
  })).filter((p) => p.name && !isQid(p.name) && Number.isFinite(p.elev) && p.elev > 0);

  const elevs = peakList.map((p) => String(p.elev));
  for (const p of peakList.slice(0, 25)) {
    const q = buildQuestion({
      q: `Roughly how many meters tall is ${p.name} in the United States?`,
      correctText: String(p.elev),
      distractors: shuffle(elevs.filter((e) => e !== String(p.elev)), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
  }

  const riverList = rivers.map((r) => ({
    name: val(r, 'riverLabel'),
    length: Math.round(Number(val(r, 'length', '0'))),
  })).filter((p) => p.name && !isQid(p.name) && p.length > 0);
  const lengths = riverList.map((p) => String(p.length));
  for (const p of riverList.slice(0, 20)) {
    const q = buildQuestion({
      q: `About how many kilometers long is the ${p.name} in the United States?`,
      correctText: String(p.length),
      distractors: shuffle(lengths.filter((e) => e !== String(p.length)), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
  }

  // Highest peak identity
  for (const p of peakList.slice(0, 15)) {
    const q = buildQuestion({
      q: `Which of these U.S. peaks rises to about ${p.elev} meters?`,
      correctText: p.name,
      distractors: shuffle(peakList.map((x) => x.name).filter((n) => n !== p.name), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 50) break;
  }
  return writePack('us-rivers-mountains', 'US Rivers & Mountains', questions);
}

// ---------------------------------------------------------------------------
// US cities / landmarks
// ---------------------------------------------------------------------------

async function genUsCities() {
  const rows = await sparql(`
    SELECT ?cityLabel ?stateLabel ?pop WHERE {
      ?city wdt:P31 wd:Q1093829 .   # city of the United States? fallback below
      ?city wdt:P17 wd:Q30 .
      OPTIONAL { ?city wdt:P131 ?state. }
      OPTIONAL { ?city wdt:P1082 ?pop. }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY DESC(?pop)
    LIMIT 80
  `);
  // Also try "big city" class if above is empty-ish.
  let rows2 = [];
  if (rows.length < 20) {
    rows2 = await sparql(`
      SELECT ?cityLabel ?stateLabel ?pop WHERE {
        ?city wdt:P31 wd:Q1637706 .  # city with millions of inhabitants / large city
        ?city wdt:P17 wd:Q30 .
        OPTIONAL { ?city wdt:P131 ?state. }
        OPTIONAL { ?city wdt:P1082 ?pop. }
        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
      }
      ORDER BY DESC(?pop)
      LIMIT 80
    `);
  }
  const all = rows.length >= 20 ? rows : rows2;
  const byCity = new Map();
  for (const r of all) {
    const city = val(r, 'cityLabel');
    if (isQid(city) || byCity.has(city)) continue;
    byCity.set(city, { city, state: val(r, 'stateLabel') });
  }
  const list = [...byCity.values()].filter((c) => c.city && c.state && !isQid(c.state));
  const states = [...new Set(list.map((c) => c.state))];
  const cities = list.map((c) => c.city);
  const questions = [];
  for (const c of list.slice(0, 40)) {
    const q = buildQuestion({
      q: `In which U.S. state is the city of ${c.city} located?`,
      correctText: c.state,
      distractors: shuffle(states.filter((s) => s !== c.state), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 45) break;
  }
  for (const c of list.slice(0, 20)) {
    const q = buildQuestion({
      q: `Which U.S. city is located in ${c.state}?`,
      correctText: c.city,
      distractors: shuffle(cities.filter((x) => x !== c.city), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
  }
  return writePack('us-cities', 'US Cities', questions);
}

async function genUsLandmarks() {
  const rows = await sparql(`
    SELECT ?lmLabel ?cityLabel ?year WHERE {
      ?lm wdt:P31/wdt:P279* wd:Q570116 .   # tourist attraction
      ?lm wdt:P17 wd:Q30 .
      OPTIONAL { ?lm wdt:P131 ?city. }
      OPTIONAL { ?lm wdt:P571 ?year. }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY ?lmLabel
    LIMIT 120
  `);
  const list = rows.map((r) => ({
    name: val(r, 'lmLabel'),
    city: val(r, 'cityLabel'),
    year: yearOf(val(r, 'year')),
  })).filter((x) => x.name && !isQid(x.name) && !/wikidata|category/i.test(x.name));
  const names = list.map((x) => x.name);
  const questions = [];
  for (const x of list) {
    if (x.city && !isQid(x.city)) {
      const q = buildQuestion({
        q: `In which place is the U.S. landmark ${x.name} located?`,
        correctText: x.city,
        distractors: shuffle(list.map((y) => y.city).filter((c) => c && c !== x.city && !isQid(c)), rng).slice(0, 3),
        rng,
      });
      if (q) questions.push(q);
    }
    if (x.year) {
      const q = buildQuestion({
        q: `In what year was ${x.name} established or completed?`,
        correctText: x.year,
        distractors: shuffle(list.map((y) => y.year).filter((y) => y && y !== x.year), rng).slice(0, 3),
        rng,
      });
      if (q) questions.push(q);
    }
    if (questions.length >= 50) break;
  }
  // Fallback identity questions from a curated well-known set.
  const curated = [
    ['Statue of Liberty', 'New York Harbor'],
    ['Golden Gate Bridge', 'San Francisco'],
    ['Mount Rushmore', 'South Dakota'],
    ['Hoover Dam', 'Nevada'],
    ['Gateway Arch', 'St. Louis'],
    ['Independence Hall', 'Philadelphia'],
    ['Alcatraz Island', 'San Francisco'],
    ['Liberty Bell', 'Philadelphia'],
    ['Space Needle', 'Seattle'],
    ['French Quarter', 'New Orleans'],
  ];
  for (const [name, place] of curated) {
    if (questions.length >= 55) break;
    const q = buildQuestion({
      q: `The ${name} is a famous U.S. landmark in or near which place?`,
      correctText: place,
      distractors: shuffle(curated.map((c) => c[1]).filter((p) => p !== place), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
  }
  return writePack('us-landmarks', 'US Landmarks', questions);
}

// ---------------------------------------------------------------------------
// Countries: flags (textual), currency, continent, highest point
// ---------------------------------------------------------------------------

/** Well-known flag features for original text MCQs (no images). */
const FLAG_FACTS = [
  ['Canada', 'a red maple leaf'],
  ['Japan', 'a red circle on a white field'],
  ['Brazil', 'a green field with a yellow diamond and blue globe'],
  ['United States', 'stars and stripes with thirteen red and white stripes'],
  ['United Kingdom', 'the Union Jack'],
  ['France', 'three vertical bands of blue, white, and red'],
  ['Italy', 'three vertical bands of green, white, and red'],
  ['Germany', 'three horizontal bands of black, red, and gold'],
  ['India', 'three horizontal bands of saffron, white, and green with a navy wheel'],
  ['Mexico', 'a vertical tricolor of green, white, and red with a coat of arms'],
  ['Switzerland', 'a white cross on a red square field'],
  ['South Korea', 'a red and blue taegeuk with four black trigrams'],
  ['Australia', 'a Union Jack canton with the Southern Cross'],
  ['South Africa', 'a horizontal Y-shaped green band'],
  ['China', 'five yellow stars on a red field'],
  ['Spain', 'three horizontal bands of red, yellow, and red'],
  ['Netherlands', 'three horizontal bands of red, white, and blue'],
  ['Sweden', 'a yellow cross on a blue field'],
  ['Norway', 'a blue cross with white outline on a red field'],
  ['Greece', 'nine horizontal blue and white stripes with a white cross'],
];

async function genCountriesFlags() {
  const questions = [];
  for (const [country, feature] of FLAG_FACTS) {
    const q = buildQuestion({
      q: `The national flag of which country features ${feature}?`,
      correctText: country,
      distractors: shuffle(FLAG_FACTS.map((c) => c[0]).filter((c) => c !== country), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
  }
  // Inverse
  for (const [country, feature] of FLAG_FACTS) {
    const q = buildQuestion({
      q: `Which flag feature is associated with ${country}?`,
      correctText: feature,
      distractors: shuffle(FLAG_FACTS.map((c) => c[1]).filter((f) => f !== feature), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
  }
  return writePack('countries-flags', 'Countries & Flags', questions);
}

async function genCountriesCurrency() {
  const rows = await sparql(`
    SELECT ?countryLabel ?currencyLabel WHERE {
      ?country wdt:P31 wd:Q3624078 .
      ?country wdt:P38 ?currency .
      ?currency wdt:P31 wd:Q8142 .   # currency
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    LIMIT 200
  `);
  const byCountry = new Map();
  for (const r of rows) {
    const c = val(r, 'countryLabel');
    const cur = val(r, 'currencyLabel');
    if (isQid(c) || isQid(cur) || byCountry.has(c)) continue;
    byCountry.set(c, { place: c, answer: cur });
  }
  const list = [...byCountry.values()].slice(0, 60);
  const questions = mcqFromPairs(list, (i) => `What is the official currency of ${i.place}?`, 45);
  const inv = mcqFromPairs(
    list.map((i) => ({ place: i.answer, answer: i.place })),
    (i) => `Which country uses the ${i.place} as its official currency?`,
    30,
  );
  return writePack('countries-currency', 'Countries & Currency', [...questions, ...inv]);
}

async function genCountriesContinent() {
  const rows = await sparql(`
    SELECT ?countryLabel ?contLabel WHERE {
      ?country wdt:P31 wd:Q3624078 .
      ?country wdt:P30 ?cont .
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    LIMIT 250
  `);
  const byCountry = new Map();
  for (const r of rows) {
    const c = val(r, 'countryLabel');
    const cont = val(r, 'contLabel');
    if (isQid(c) || isQid(cont) || byCountry.has(c)) continue;
    byCountry.set(c, { place: c, answer: cont });
  }
  const list = [...byCountry.values()];
  return writePack(
    'countries-geography',
    'Countries & Geography',
    mcqFromPairs(list, (i) => `On which continent is ${i.place} located?`, 50),
  );
}

async function genWorldGeographyExtras() {
  // Highest points of countries (where clean).
  const rows = await sparql(`
    SELECT ?countryLabel ?peakLabel ?elev WHERE {
      ?country wdt:P31 wd:Q3624078 .
      ?country wdt:P610 ?peak .
      ?peak wdt:P2044 ?elev .
      FILTER(?elev > 1000)
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY DESC(?elev)
    LIMIT 80
  `);
  const list = rows.map((r) => ({
    place: val(r, 'countryLabel'),
    answer: val(r, 'peakLabel'),
    elev: val(r, 'elev'),
  })).filter((x) => x.place && x.answer && !isQid(x.place) && !isQid(x.answer));
  const q1 = mcqFromPairs(list, (i) => `What is the highest point in ${i.place}?`, 35);
  const elevs = list.map((x) => String(Math.round(Number(x.elev))));
  const q2 = [];
  for (const x of list.slice(0, 25)) {
    const e = String(Math.round(Number(x.elev)));
    const q = buildQuestion({
      q: `About how many meters tall is ${x.answer}, the highest point in ${x.place}?`,
      correctText: e,
      distractors: shuffle(elevs.filter((v) => v !== e), rng).slice(0, 3),
      rng,
    });
    if (q) q2.push(q);
  }
  return writePack('world-geography', 'World Geography', [...q1, ...q2]);
}

// ---------------------------------------------------------------------------
// History: wars, revolutions, leaders, ancient
// ---------------------------------------------------------------------------

async function genWarPack(packId, name, battleClass, limit = 50) {
  const rows = await sparql(`
    SELECT ?battleLabel ?year ?placeLabel WHERE {
      ?battle wdt:P31 wd:${battleClass} .
      OPTIONAL { ?battle wdt:P585 ?year. }
      OPTIONAL { ?battle wdt:P276 ?place. }
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY ?battleLabel
    LIMIT 200
  `);
  const list = rows.map((r) => ({
    name: val(r, 'battleLabel'),
    year: yearOf(val(r, 'year')),
    place: val(r, 'placeLabel'),
  })).filter((x) => x.name && !isQid(x.name) && !/wikidata|category/i.test(x.name));
  const names = list.map((x) => x.name);
  const years = [...new Set(list.map((x) => x.year).filter(Boolean))];
  const questions = [];
  for (const x of list) {
    if (x.year && years.length >= 4) {
      const q = buildQuestion({
        q: `In what year was the Battle of ${x.name.replace(/^Battle of /, '')} fought?`,
        correctText: x.year,
        distractors: shuffle(years.filter((y) => y !== x.year), rng).slice(0, 3),
        rng,
      });
      if (q) questions.push(q);
    }
    if (x.place && !isQid(x.place) && questions.length < limit + 10) {
      const q = buildQuestion({
        q: `The battle known as ${x.name} took place near where?`,
        correctText: x.place,
        distractors: shuffle(list.map((y) => y.place).filter((p) => p && p !== x.place && !isQid(p)), rng).slice(0, 3),
        rng,
      });
      if (q) questions.push(q);
    }
    if (questions.length >= limit) break;
  }
  return writePack(packId, name, questions);
}

async function genWwii() {
  // Q3298644? Use "military conflict" subclasses carefully — prefer instance of battle of WWII.
  // Known: "World War II" is Q362. Battles have P31 "battle of World War II" (Q2648877?).
  // Safer: events with P361 part of World War II.
  const rows = await sparql(`
    SELECT ?eventLabel ?year WHERE {
      ?event wdt:P361 wd:Q362 .
      ?event wdt:P585 ?year .
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY ?eventLabel
    LIMIT 200
  `);
  let list = rows.map((r) => ({
    name: val(r, 'eventLabel'),
    year: yearOf(val(r, 'year')),
  })).filter((x) => x.name && x.year && !isQid(x.name));
  if (list.length < 15) {
    const alt = await sparql(`
      SELECT ?eventLabel ?year WHERE {
        ?event wdt:P361 wd:Q362 ;
               wdt:P580 ?year .
        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
      }
      LIMIT 100
    `);
    list = list.concat(alt.map((r) => ({ name: val(r, 'eventLabel'), year: yearOf(val(r, 'year')) }))
      .filter((x) => x.name && x.year));
  }
  const years = [...new Set(list.map((x) => x.year))];
  const questions = [];
  for (const x of list) {
    const q = buildQuestion({
      q: `In what year did ${x.name} take place?`,
      correctText: x.year,
      distractors: shuffle(years.filter((y) => y !== x.year), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 45) break;
  }
  // Leader identity fillers (careful, family-friendly).
  const leaders = [
    ['Winston Churchill', 'the United Kingdom'],
    ['Franklin D. Roosevelt', 'the United States'],
    ['Joseph Stalin', 'the Soviet Union'],
    ['Adolf Hitler', 'Germany'],
    ['Benito Mussolini', 'Italy'],
    ['Charles de Gaulle', 'Free France'],
    ['Dwight D. Eisenhower', 'the Allied forces in Europe'],
    ['Douglas MacArthur', 'the Allied forces in the Pacific'],
  ];
  for (const [who, where] of leaders) {
    const q = buildQuestion({
      q: `During World War II, ${who} was a leader associated with which side or country?`,
      correctText: where,
      distractors: shuffle(leaders.map((l) => l[1]).filter((w) => w !== where), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
  }
  return writePack('wwii', 'World War II', questions);
}

async function genWw1() {
  const rows = await sparql(`
    SELECT ?eventLabel ?year WHERE {
      ?event wdt:P361 wd:Q361 .
      ?event wdt:P585 ?year .
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    LIMIT 120
  `);
  let list = rows.map((r) => ({ name: val(r, 'eventLabel'), year: yearOf(val(r, 'year')) }))
    .filter((x) => x.name && x.year && !isQid(x.name));
  if (list.length < 10) {
    const alt = await sparql(`
      SELECT ?battleLabel ?year WHERE {
        ?battle wdt:P31 wd:Q194339 .  # may fail; ignore
        OPTIONAL { ?battle wdt:P585 ?year. }
        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
      }
      LIMIT 50
    `);
    list = list.concat(alt.map((r) => ({ name: val(r, 'battleLabel'), year: yearOf(val(r, 'year')) }))
      .filter((x) => x.name && x.year));
  }
  const years = [...new Set(list.map((x) => x.year))];
  const questions = [];
  for (const x of list) {
    const q = buildQuestion({
      q: `In what year did ${x.name} take place?`,
      correctText: x.year,
      distractors: shuffle(years.filter((y) => y !== x.year), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 40) break;
  }
  const leaders = [
    ['Kaiser Wilhelm II', 'Germany'],
    ['Tsar Nicholas II', 'Russia'],
    ['Georges Clemenceau', 'France'],
    ['David Lloyd George', 'the United Kingdom'],
    ['Woodrow Wilson', 'the United States'],
    ['Archduke Franz Ferdinand', 'Austria-Hungary'],
  ];
  for (const [who, where] of leaders) {
    const q = buildQuestion({
      q: `During World War I, ${who} was associated with which country or empire?`,
      correctText: where,
      distractors: shuffle(leaders.map((l) => l[1]).filter((w) => w !== where), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
  }
  return writePack('ww1', 'World War I', questions);
}

async function genAmericanRevolution() {
  // Use curated original questions on well-known facts (Wikidata noisy for this).
  const items = [
    ['In what year did the American Revolution begin with the battles of Lexington and Concord?', '1775', ['1770', '1776', '1781']],
    ['Which document, adopted in 1776, declared the American colonies independent from Britain?', 'Declaration of Independence', ['Bill of Rights', 'Articles of Confederation', 'Constitution']],
    ['Who was the commander-in-chief of the Continental Army during the American Revolution?', 'George Washington', ['Thomas Jefferson', 'Benjamin Franklin', 'John Adams']],
    ["Which midnight ride warned that British troops were marching to Concord in 1775?", 'Paul Revere', ['Samuel Adams', 'Patrick Henry', 'Nathan Hale']],
    ['What event in 1773 involved colonists dumping tea into Boston Harbor?', 'Boston Tea Party', ['Boston Massacre', 'Intolerable Acts', 'Stamp Act riots']],
    ['Which 1781 battle effectively ended major fighting in the American Revolution?', 'Battle of Yorktown', ['Battle of Bunker Hill', 'Battle of Saratoga', 'Battle of Trenton']],
    ['Who wrote the pamphlet "Common Sense" advocating American independence?', 'Thomas Paine', ['Thomas Jefferson', 'Alexander Hamilton', 'James Madison']],
    ['Which French alliance in 1778 aided the American revolutionaries?', 'Franco-American alliance', ['Spanish Armada', 'Treaty of Paris', 'Olive Branch Petition']],
    ['What was the 1783 treaty that ended the American Revolutionary War?', 'Treaty of Paris', ['Treaty of Versailles', 'Treaty of Ghent', 'Jay Treaty']],
    ['Which patriot group protested British taxes and was known for dumping tea?', 'Sons of Liberty', ['Federalist Society', 'Continental Congress', 'Minutemen']],
    ['Who famously said "Give me liberty, or give me death!" before the revolution?', 'Patrick Henry', ['Samuel Adams', 'Benjamin Franklin', 'John Hancock']],
    ['Which 1775 battle was a costly British victory near Boston?', 'Battle of Bunker Hill', ['Battle of Long Island', 'Battle of Brandywine', 'Battle of Camden']],
    ['Who was the primary author of the Declaration of Independence?', 'Thomas Jefferson', ['Benjamin Franklin', 'John Adams', 'George Washington']],
    ['What was the first capital of the United States under the Constitution?', 'New York City', ['Philadelphia', 'Washington, D.C.', 'Boston']],
    ['Which battle in 1777 was a turning point that brought France into the war?', 'Battle of Saratoga', ['Battle of Yorktown', 'Battle of Monmouth', 'Battle of Kings Mountain']],
  ];
  const questions = [];
  for (const [q, correct, ds] of items) {
    const built = buildQuestion({ q, correctText: correct, distractors: ds, rng });
    if (built) questions.push(built);
  }
  return writePack('american-revolution', 'American Revolution', questions);
}

async function genUsCivilWar() {
  const items = [
    ['In what year did the American Civil War begin?', '1861', ['1859', '1863', '1865']],
    ['Who was the President of the United States during the Civil War?', 'Abraham Lincoln', ['Ulysses S. Grant', 'Jefferson Davis', 'Andrew Johnson']],
    ['What was the Confederate capital for most of the Civil War?', 'Richmond', ['Atlanta', 'Charleston', 'Montgomery']],
    ['Which 1863 battle is often called the turning point of the Civil War?', 'Gettysburg', ['Antietam', 'Bull Run', 'Shiloh']],
    ['What 1863 proclamation declared enslaved people in Confederate states free?', 'Emancipation Proclamation', ['Gettysburg Address', '13th Amendment', 'Morrill Act']],
    ['Who was the commanding general of the Union Army by the end of the Civil War?', 'Ulysses S. Grant', ['Robert E. Lee', 'William Tecumseh Sherman', 'George McClellan']],
    ['Who commanded the Army of Northern Virginia for the Confederacy?', 'Robert E. Lee', ['Stonewall Jackson', 'Jubal Early', 'Braxton Bragg']],
    ['Where did Lee surrender to Grant in April 1865?', 'Appomattox Court House', ['Richmond', 'Gettysburg', 'Fort Sumter']],
    ['Where did the first shots of the Civil War fire in 1861?', 'Fort Sumter', ['Fort Henry', 'Fort Donelson', 'Harper\'s Ferry']],
    ['Which amendment abolished slavery in the United States?', '13th Amendment', ['14th Amendment', '15th Amendment', '12th Amendment']],
    ['What nickname was given to Abraham Lincoln?', 'Honest Abe', ['The Liberator', 'Old Hickory', 'The Rail Splitter only']],
    ['Which Union general led the "March to the Sea" through Georgia?', 'William Tecumseh Sherman', ['Philip Sheridan', 'George Meade', 'Ambrose Burnside']],
    ['What was the bloodiest single-day battle of the Civil War?', 'Battle of Antietam', ['Battle of Gettysburg', 'Battle of Chickamauga', 'Battle of Fredericksburg']],
    ['What address did Lincoln deliver at Gettysburg in 1863?', 'Gettysburg Address', ['Emancipation Address', 'Second Inaugural', 'House Divided speech']],
    ['What were Northern supporters of the Union called?', 'Yankees', ['Rebels', 'Doughboys', 'Copperheads only']],
  ];
  const questions = [];
  for (const [q, correct, ds] of items) {
    const built = buildQuestion({ q, correctText: correct, distractors: ds, rng });
    if (built) questions.push(built);
  }
  return writePack('us-civil-war', 'US Civil War', questions);
}

async function genUsConstitution() {
  const items = [
    ['In what year was the U.S. Constitution signed?', '1787', ['1776', '1791', '1803']],
    ['How many articles are in the original U.S. Constitution?', '7', ['5', '10', '12']],
    ['What are the first ten amendments to the Constitution called?', 'Bill of Rights', ['Articles of Confederation', 'Federalist Papers', 'Emancipation Proclamation']],
    ['Which branch of government is established in Article I of the Constitution?', 'Legislative', ['Executive', 'Judicial', 'Federal']],
    ['Who is known as the "Father of the Constitution"?', 'James Madison', ['Thomas Jefferson', 'Alexander Hamilton', 'George Washington']],
    ['What document served as the first U.S. constitution before 1789?', 'Articles of Confederation', ['Declaration of Independence', 'Bill of Rights', 'Magna Carta']],
    ['How many U.S. states needed to ratify the Constitution for it to take effect?', '9', ['7', '11', '13']],
    ['Which amendment abolished slavery?', '13th Amendment', ['14th Amendment', '15th Amendment', '19th Amendment']],
    ['Which amendment granted women the right to vote?', '19th Amendment', ['15th Amendment', '18th Amendment', '21st Amendment']],
    ['What is the supreme law of the United States?', 'The Constitution', ['The Declaration of Independence', 'The Bill of Rights', 'Federal statute']],
    ['How many U.S. Senators does each state have?', '2', ['1', '3', 'Based on population']],
    ['What is the term length for a U.S. Representative?', '2 years', ['4 years', '6 years', 'Life']],
    ['What is the term length for a U.S. Senator?', '6 years', ['2 years', '4 years', '8 years']],
    ['Which branch can declare laws unconstitutional?', 'Judicial', ['Legislative', 'Executive', 'Federal']],
    ['What fraction of Congress can override a presidential veto?', 'Two-thirds', ['One-half', 'Three-fourths', 'Three-fifths']],
  ];
  const questions = [];
  for (const [q, correct, ds] of items) {
    const built = buildQuestion({ q, correctText: correct, distractors: ds, rng });
    if (built) questions.push(built);
  }
  return writePack('us-constitution', 'US Constitution', questions);
}

async function genColdWar() {
  const items = [
    ['In what year did the Berlin Wall fall?', '1989', ['1961', '1975', '1991']],
    ['What was the 1962 nuclear standoff between the U.S. and Soviet Union called?', 'Cuban Missile Crisis', ['Berlin Airlift', 'Bay of Pigs', 'Suez Crisis']],
    ['What policy aimed to contain the spread of communism after World War II?', 'Containment', ['Isolationism', 'Appeasement', 'Manifest Destiny']],
    ['Who was the first human to travel into space in 1961?', 'Yuri Gagarin', ['Neil Armstrong', 'Alan Shepard', 'John Glenn']],
    ['What wall divided Berlin from 1961 to 1989?', 'Berlin Wall', ['Iron Curtain fence', 'Brandenburg Gate', 'Checkpoint Charlie wall']],
    ['What was the U.S. program that put men on the Moon called?', 'Apollo program', ['Mercury program', 'Gemini program', 'Skylab']],
    ['Which U.S. president delivered the "Ich bin ein Berliner" speech?', 'John F. Kennedy', ['Ronald Reagan', 'Harry Truman', 'Richard Nixon']],
    ['What military alliance was formed by Western powers in 1949?', 'NATO', ['Warsaw Pact', 'United Nations', 'League of Nations']],
    ['What was the Soviet-led military alliance formed in 1955?', 'Warsaw Pact', ['NATO', 'Comecon', 'Comintern']],
    ['What 1947 doctrine pledged U.S. support for nations resisting communism?', 'Truman Doctrine', ['Monroe Doctrine', 'Marshall Plan', 'Roosevelt Corollary']],
    ['What U.S. program sent economic aid to rebuild Western Europe?', 'Marshall Plan', ['Lend-Lease', 'New Deal', 'Point Four Program']],
    ['Who was the Soviet leader during the Cuban Missile Crisis?', 'Nikita Khrushchev', ['Joseph Stalin', 'Leonid Brezhnev', 'Mikhail Gorbachev']],
    ['What 1991 event dissolved the Soviet Union?', 'Dissolution of the USSR', ['Fall of the Berlin Wall', 'Velvet Revolution', 'Tiananmen protests']],
    ['What term described the U.S.-Soviet nuclear arms competition?', 'Arms race', ['Space race only', 'Cold front', 'Red scare']],
    ['What 1950-1953 conflict was a major Cold War hot war?', 'Korean War', ['Vietnam War', 'Gulf War', 'Falklands War']],
  ];
  const questions = [];
  for (const [q, correct, ds] of items) {
    const built = buildQuestion({ q, correctText: correct, distractors: ds, rng });
    if (built) questions.push(built);
  }
  return writePack('cold-war', 'Cold War', questions);
}

async function genUsCivilRights() {
  const items = [
    ['Who led the Montgomery Bus Boycott and the broader civil rights movement?', 'Martin Luther King Jr.', ['Malcolm X', 'Rosa Parks', 'Frederick Douglass']],
    ['Who refused to give up her bus seat in Montgomery, Alabama in 1955?', 'Rosa Parks', ['Ruby Bridges', 'Ida B. Wells', 'Ella Baker']],
    ['What 1954 Supreme Court case struck down school segregation?', 'Brown v. Board of Education', ['Plessy v. Ferguson', 'Loving v. Virginia', 'Miranda v. Arizona']],
    ['What 1964 law banned discrimination based on race, color, religion, sex, or national origin?', 'Civil Rights Act of 1964', ['Voting Rights Act of 1965', '14th Amendment', 'Emancipation Proclamation']],
    ['What 1965 law protected voting rights, especially in the South?', 'Voting Rights Act of 1965', ['Civil Rights Act of 1964', '13th Amendment', 'Indian Removal Act']],
    ['What 1963 march on Washington featured the "I Have a Dream" speech?', 'March on Washington', ['Selma to Montgomery marches', 'March on Selma', 'Birmingham campaign']],
    ['Which 1957 crisis involved federal troops escorting students into a Little Rock high school?', 'Little Rock Nine', ['Greensboro sit-ins', 'Freedom Rides', 'Montgomery Bus Boycott']],
    ['Who was the first African American Supreme Court justice?', 'Thurgood Marshall', ['Clarence Thomas', 'John Lewis', 'A. Philip Randolph']],
    ['What 13th Amendment action ended slavery in the United States?', 'Abolition of slavery', ['Women\'s suffrage', 'Prohibition', 'Direct election of senators']],
    ['Which activist co-founded the NAACP and wrote "The Souls of Black Folk"?', 'W. E. B. Du Bois', ['Booker T. Washington', 'Marcus Garvey', 'Bayard Rustin']],
    ['What 1967 case legalized interracial marriage nationwide?', 'Loving v. Virginia', ['Brown v. Board', 'Roe v. Wade', 'Miranda v. Arizona']],
    ['Who was the U.S. president who signed the Civil Rights Act of 1964?', 'Lyndon B. Johnson', ['John F. Kennedy', 'Richard Nixon', 'Harry Truman']],
    ['What lunch-counter protests in 1960 helped desegregate public facilities?', 'Greensboro sit-ins', ['Freedom Rides', 'Birmingham Children\'s Crusade', 'March on Washington']],
    ['Which constitutional amendment granted citizenship to all persons born in the U.S.?', '14th Amendment', ['13th Amendment', '15th Amendment', '19th Amendment']],
    ['Who was a key organizer of the 1963 March on Washington?', 'A. Philip Randolph', ['Thurgood Marshall', 'Jackie Robinson', 'Medgar Evers']],
  ];
  const questions = [];
  for (const [q, correct, ds] of items) {
    const built = buildQuestion({ q, correctText: correct, distractors: ds, rng });
    if (built) questions.push(built);
  }
  return writePack('us-civil-rights', 'US Civil Rights', questions);
}

async function genVietnamWar() {
  const items = [
    ['What 1964 incident led to increased U.S. involvement in Vietnam?', 'Gulf of Tonkin incident', ['Tet Offensive', 'My Lai incident', 'Fall of Saigon']],
    ['What 1968 coordinated North Vietnamese attacks shocked U.S. public opinion?', 'Tet Offensive', ['Gulf of Tonkin', 'Easter Offensive', 'Operation Rolling Thunder']],
    ['What was the capital of South Vietnam during the Vietnam War?', 'Saigon', ['Hanoi', 'Da Nang', 'Hue']],
    ['Who was the North Vietnamese leader whose name is on the former Saigon?', 'Ho Chi Minh', ['Vo Nguyen Giap', 'Ngo Dinh Diem', 'Pol Pot']],
    ['In what year did Saigon fall, ending the Vietnam War?', '1975', ['1968', '1973', '1965']],
    ['What 1973 agreement intended to end direct U.S. military involvement?', 'Paris Peace Accords', ['Geneva Accords of 1954', 'Treaty of Versailles', 'Camp David Accords']],
    ['What was the communist-led guerrilla force in South Vietnam called?', 'Viet Cong', ['Khmer Rouge', 'Pathet Lao', 'NVA only']],
    ['What U.S. military operation bombed North Vietnam starting in 1965?', 'Operation Rolling Thunder', ['Operation Linebacker only', 'Operation Niagara', 'Operation Freedom Deal']],
    ['What controversial defoliant was used by U.S. forces in Vietnam?', 'Agent Orange', ['Napalm only', 'DDT', 'White phosphorus only']],
    ['What 1968 massacre by U.S. soldiers became a major scandal?', 'My Lai massacre', ['Tet Offensive', 'Hue massacre', 'Kent State shootings']],
    ['Which U.S. president significantly escalated U.S. troop levels in Vietnam?', 'Lyndon B. Johnson', ['John F. Kennedy only', 'Richard Nixon', 'Dwight D. Eisenhower']],
    ['What 1970 U.S. incursion into Cambodia sparked campus protests?', 'Cambodian Incursion', ['Tet Offensive', 'Fall of Saigon', 'Paris Peace Accords']],
    ['What river was a major strategic boundary during the Vietnam War?', 'Mekong River', ['Red River', 'Yangtze', 'Irrawaddy']],
    ['What was the North Vietnamese army formally called?', 'People\'s Army of Vietnam', ['Viet Cong', 'ARVN', 'Khmer Rouge']],
    ['In what year did the U.S. Congress pass the War Powers Resolution after Vietnam?', '1973', ['1968', '1975', '1964']],
  ];
  const questions = [];
  for (const [q, correct, ds] of items) {
    const built = buildQuestion({ q, correctText: correct, distractors: ds, rng });
    if (built) questions.push(built);
  }
  return writePack('vietnam-war', 'Vietnam War', questions);
}

async function genWarOf1812() {
  const items = [
    ['In what year did the War of 1812 begin?', '1812', ['1809', '1815', '1810']],
    ['Which U.S. national anthem was written during the War of 1812?', 'The Star-Spangled Banner', ['America the Beautiful', 'Yankee Doodle', 'My Country, \'Tis of Thee']],
    ['Who wrote "The Star-Spangled Banner" after the attack on Fort McHenry?', 'Francis Scott Key', ['John Adams', 'Oliver Hazard Perry', 'Dolley Madison']],
    ['What British force did to Washington, D.C. in 1814?', 'Burned public buildings', ['Sacked New York', 'Blocked the Mississippi', 'Destroyed Fort McHenry']],
    ['Which 1815 battle made Andrew Jackson a national hero?', 'Battle of New Orleans', ['Battle of Lake Erie', 'Battle of Baltimore', 'Battle of York']],
    ['Which president was in office when the War of 1812 began?', 'James Madison', ['Thomas Jefferson', 'James Monroe', 'John Adams']],
    ['What 1814 treaty ended the War of 1812?', 'Treaty of Ghent', ['Treaty of Paris', 'Jay Treaty', 'Treaty of Versailles']],
    ['Which Great Lakes naval victory gave the U.S. control of Lake Erie?', 'Battle of Lake Erie', ['Battle of Plattsburgh', 'Battle of York', 'Battle of New Orleans']],
    ['What nickname was given to the U.S. frigate Constitution after its victories?', 'Old Ironsides', ['The Flying Cloud', 'The Eagle', 'The Wasp']],
    ['Which country was a British ally of Native American forces in the Northwest?', 'Tecumseh\'s confederacy', ['Spanish Florida', 'French Canada', 'The Sioux Nation only']],
    ['What city did U.S. forces capture and burn in 1813 in Canada?', 'York (Toronto)', ['Montreal', 'Quebec City', 'Halifax']],
    ['Who was the U.S. naval hero known for "We have met the enemy and they are ours"?', 'Oliver Hazard Perry', ['Stephen Decatur', 'John Paul Jones', 'David Farragut']],
    ['What was the U.S. declaration that preceded the War of 1812?', 'War declaration of 1812', ['Macon\'s Bill No. 2', 'Embargo Act', 'Non-Intercourse Act']],
    ['Which city successfully defended Fort McHenry in September 1814?', 'Baltimore', ['Boston', 'New Orleans', 'Philadelphia']],
    ['What practice by Britain angered Americans before the War of 1812?', 'Impressment of sailors', ['Blockade of France only', 'Stamp taxes', 'Tea duties']],
  ];
  const questions = [];
  for (const [q, correct, ds] of items) {
    const built = buildQuestion({ q, correctText: correct, distractors: ds, rng });
    if (built) questions.push(built);
  }
  return writePack('war-of-1812', 'War of 1812', questions);
}

async function genUsGildedAge() {
  const items = [
    ['Which industrialist dominated the U.S. steel industry in the Gilded Age?', 'Andrew Carnegie', ['John D. Rockefeller', 'Cornelius Vanderbilt', 'J.P. Morgan']],
    ['Which industrialist led Standard Oil in the Gilded Age?', 'John D. Rockefeller', ['Andrew Carnegie', 'Henry Ford', 'Thomas Edison']],
    ['What transcontinental railroad was completed at Promontory Summit in 1869?', 'First Transcontinental Railroad', ['Santa Fe Railroad', 'Northern Pacific', 'Union Pacific only']],
    ['What major immigrant processing center opened in New York Bay in 1892?', 'Ellis Island', ['Angel Island', 'Castle Garden', 'Liberty Island']],
    ['Who invented the practical incandescent light bulb in the Gilded Age?', 'Thomas Edison', ['Nikola Tesla', 'Alexander Graham Bell', 'Samuel Morse']],
    ['Which 1893 Chicago exposition showcased American industrial might?', 'World\'s Columbian Exposition', ['Centennial Exposition', 'Louisiana Purchase Exposition', 'Pan-American Exposition']],
    ['What labor holiday grew out of the U.S. labor movement of the late 1800s?', 'Labor Day', ['Memorial Day', 'Veterans Day', 'Thanksgiving']],
    ['Who was the steel magnate who wrote "The Gospel of Wealth"?', 'Andrew Carnegie', ['John D. Rockefeller', 'Andrew Mellon', 'Henry Clay Frick']],
    ['What 1869 event linked the Central Pacific and Union Pacific railroads?', 'Golden Spike ceremony', ['Pullman Strike', 'Homestead Strike', 'Haymarket Affair']],
    ['Which inventor is associated with the phonograph and Menlo Park?', 'Thomas Edison', ['Nikola Tesla', 'George Westinghouse', 'Samuel Morse']],
    ['What 1892 strike at a Carnegie steel plant became a symbol of labor conflict?', 'Homestead Strike', ['Pullman Strike', 'Haymarket Affair', 'Coal Strike of 1902']],
    ['What financial panic in 1893 led to a severe economic depression?', 'Panic of 1893', ['Panic of 1873', 'Panic of 1907', 'Great Depression']],
    ['Who was the telephone inventor associated with the Gilded Age?', 'Alexander Graham Bell', ['Thomas Edison', 'Elisha Gray', 'Guglielmo Marconi']],
    ['What 1886 labor rally in Chicago is commemorated by May Day?', 'Haymarket Affair', ['Homestead Strike', 'Pullman Strike', 'Triangle Shirtwaist fire']],
    ['Which oil magnate\'s company became the largest U.S. corporation of the era?', 'John D. Rockefeller', ['Andrew Carnegie', 'Henry Flagler', 'John D. Rockefeller Jr.']],
  ];
  const questions = [];
  for (const [q, correct, ds] of items) {
    const built = buildQuestion({ q, correctText: correct, distractors: ds, rng });
    if (built) questions.push(built);
  }
  return writePack('us-gilded-age', 'US Gilded Age', questions);
}

// ---------------------------------------------------------------------------
// Science fillers
// ---------------------------------------------------------------------------

async function genSpace() {
  let rows = [];
  try {
    rows = await sparql(`
      SELECT ?bodyLabel ?mass WHERE {
        ?body wdt:P31 wd:Q318 .
        OPTIONAL { ?body wdt:P2067 ?mass. }
        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
      }
      LIMIT 40
    `);
  } catch {
    rows = [];
  }
  const questions = [];
  const planets = [
    ['Which planet is known as the Red Planet?', 'Mars', ['Venus', 'Jupiter', 'Saturn']],
    ['Which planet is closest to the Sun?', 'Mercury', ['Venus', 'Earth', 'Mars']],
    ['Which planet has the Great Red Spot?', 'Jupiter', ['Saturn', 'Neptune', 'Mars']],
    ['Which planet is famous for its prominent rings?', 'Saturn', ['Jupiter', 'Uranus', 'Neptune']],
    ['What is the name of Earth\'s natural satellite?', 'The Moon', ['Phobos', 'Titan', 'Europa']],
    ['What galaxy contains our Solar System?', 'The Milky Way', ['Andromeda', 'Triangulum', 'Whirlpool']],
    ['What is the name of the first human to walk on the Moon?', 'Neil Armstrong', ['Buzz Aldrin', 'Yuri Gagarin', 'John Glenn']],
    ['Which space telescope was launched in 1990?', 'Hubble Space Telescope', ['James Webb Space Telescope', 'Chandra', 'Spitzer']],
    ['What was the first artificial satellite launched into Earth orbit?', 'Sputnik 1', ['Explorer 1', 'Vanguard 1', 'Apollo 1']],
    ['Which planet is known for its extreme winds and blue color?', 'Neptune', ['Uranus', 'Pluto', 'Mercury']],
    ['What is the name of the large storm on Jupiter?', 'The Great Red Spot', ['The Eye of Jupiter', 'Oval BA', 'The Great Dark Spot']],
    ['Which planet did NASA\'s Viking landers visit in the 1970s?', 'Mars', ['Venus', 'Jupiter', 'Saturn']],
    ['What is the Sun primarily composed of?', 'Hydrogen', ['Oxygen', 'Helium only', 'Carbon']],
    ['Which planet is the largest in our Solar System?', 'Jupiter', ['Saturn', 'Neptune', 'Earth']],
    ['What boundary marks the edge of the Sun\'s influence?', 'Heliopause', ['Event horizon', 'Asteroid belt', 'Oort cloud only']],
  ];
  for (const [q, correct, ds] of items) {
    const built = buildQuestion({ q, correctText: correct, distractors: ds, rng });
    if (built) questions.push(built);
  }
  // Mix in any real planet rows if present
  for (const r of rows.slice(0, 10)) {
    const name = val(r, 'bodyLabel');
    if (!isQid(name)) {
      const built = buildQuestion({
        q: `Which of these is the celestial body ${name}?`,
        correctText: name,
        distractors: shuffle(rows.map((x) => val(x, 'bodyLabel')).filter((n) => n && n !== name && !isQid(n)), rng).slice(0, 3),
        rng,
      });
      if (built) questions.push(built);
    }
  }
  return writePack('space', 'Space', questions);
}

async function genHumanBody() {
  const items = [
    ['What organ pumps blood through the human body?', 'Heart', ['Liver', 'Lungs', 'Kidneys']],
    ['What is the largest organ of the human body?', 'Skin', ['Liver', 'Brain', 'Lungs']],
    ['What organ is primarily responsible for breathing gas exchange?', 'Lungs', ['Heart', 'Liver', 'Stomach']],
    ['What organ filters waste from the blood to make urine?', 'Kidneys', ['Spleen', 'Pancreas', 'Gallbladder']],
    ['What is the control center of the nervous system?', 'Brain', ['Spinal cord', 'Heart', 'Cerebellum only']],
    ['What molecule carries genetic instructions in humans?', 'DNA', ['ATP', 'RNA only', 'Glucose']],
    ['How many bones are in the average adult human body?', '206', ['186', '226', '250']],
    ['What blood cells primarily fight infection?', 'White blood cells', ['Red blood cells', 'Platelets', 'Plasma']],
    ['What gas do humans exhale as a waste product of respiration?', 'Carbon dioxide', ['Oxygen', 'Nitrogen', 'Hydrogen']],
    ['What organ produces insulin in the human body?', 'Pancreas', ['Liver', 'Thyroid', 'Adrenal gland']],
    ['What is the hardest substance in the human body?', 'Tooth enamel', ['Bone', 'Cartilage', 'Keratin of hair']],
    ['What part of the eye focuses light onto the retina?', 'Lens', ['Cornea only', 'Iris', 'Pupil']],
    ['What organ is affected by cirrhosis?', 'Liver', ['Kidney', 'Heart', 'Lung']],
    ['What system includes the heart and blood vessels?', 'Circulatory system', ['Nervous system', 'Digestive system', 'Endocrine system']],
    ['What is the largest bone in the human body?', 'Femur', ['Tibia', 'Humerus', 'Skull']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('human-body', 'Human Body', questions);
}

async function genInventions() {
  const items = [
    ['Who is credited with inventing the practical incandescent light bulb?', 'Thomas Edison', ['Nikola Tesla', 'Alexander Graham Bell', 'Humphry Davy']],
    ['Who invented the telephone?', 'Alexander Graham Bell', ['Thomas Edison', 'Guglielmo Marconi', 'Elisha Gray']],
    ['Which brothers are credited with the first powered airplane flight?', 'Wright brothers', ['Bell brothers', 'Lumiere brothers', 'Wright cousins']],
    ['Who is associated with the development of the World Wide Web?', 'Tim Berners-Lee', ['Bill Gates', 'Steve Jobs', 'Vint Cerf']],
    ['What printing technology did Johannes Gutenberg develop?', 'Movable-type printing press', ['Typewriter', 'Lithography', 'Offset printing']],
    ['Who discovered penicillin?', 'Alexander Fleming', ['Louis Pasteur', 'Robert Koch', 'Joseph Lister']],
    ['What device did Samuel Morse help develop for long-distance communication?', 'Telegraph', ['Telephone', 'Radio', 'Fax machine']],
    ['Who is credited with inventing the first successful polio vaccine?', 'Jonas Salk', ['Louis Pasteur', 'Edward Jenner', 'Albert Sabin only']],
    ['What everyday fastener did Whitney help popularize in manufacturing?', 'Interchangeable parts system', ['Zipper', 'Velcro', 'Safety pin']],
    ['Who invented the first practical camera photograph process with Niépce heritage?', 'Louis Daguerre', ['George Eastman', 'Polaroid', 'Kodak Brownie']],
    ['What engine type is associated with James Watt\'s improvements?', 'Steam engine', ['Internal combustion', 'Jet engine', 'Electric motor']],
    ['Who is credited with inventing the first mechanical computer design concepts?', 'Charles Babbage', ['Alan Turing', 'John von Neumann', 'Ada Lovelace']],
    ['What material did John Wesley Hyatt help develop as an early plastic?', 'Celluloid', ['Bakelite', 'Nylon', 'Polyethylene']],
    ['Which inventor is associated with the phonograph?', 'Thomas Edison', ['Nikola Tesla', 'Emile Berliner', 'Guglielmo Marconi']],
    ['Who invented the first commercially successful typewriter with Remington?', 'Christopher Latham Sholes', ['Samuel Morse', 'Eli Whitney', 'John Deere']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('inventions', 'Inventions', questions);
}

async function genChemistry() {
  const rows = await sparql(`
    SELECT ?elLabel ?symbol ?num WHERE {
      ?el wdt:P31 wd:Q11344 .
      ?el wdt:P246 ?symbol .
      ?el wdt:P1086 ?num .
      FILTER(?num <= 54)
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    ORDER BY ?num
    LIMIT 54
  `);
  const list = rows.map((r) => ({
    name: val(r, 'elLabel'),
    symbol: val(r, 'symbol'),
    num: val(r, 'num'),
  })).filter((x) => x.name && x.symbol && x.num && !isQid(x.name));
  const symbols = list.map((x) => x.symbol);
  const nums = list.map((x) => x.num);
  const names = list.map((x) => x.name);
  const questions = [];
  for (const x of list) {
    const q1 = buildQuestion({
      q: `What is the chemical symbol for ${x.name}?`,
      correctText: x.symbol,
      distractors: shuffle(symbols.filter((s) => s !== x.symbol), rng).slice(0, 3),
      rng,
    });
    if (q1) questions.push(q1);
    const q2 = buildQuestion({
      q: `What is the atomic number of ${x.name}?`,
      correctText: x.num,
      distractors: shuffle(nums.filter((n) => n !== x.num), rng).slice(0, 3),
      rng,
    });
    if (q2) questions.push(q2);
    if (questions.length >= 70) break;
  }
  for (const x of list.slice(0, 15)) {
    const q = buildQuestion({
      q: `Which element has the chemical symbol ${x.symbol}?`,
      correctText: x.name,
      distractors: shuffle(names.filter((n) => n !== x.name), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 80) break;
  }
  return writePack('chemistry', 'Chemistry', questions);
}

// ---------------------------------------------------------------------------
// Authors / books / arts
// ---------------------------------------------------------------------------

async function genAuthors() {
  const rows = await sparql(`
    SELECT ?workLabel ?authorLabel WHERE {
      ?work wdt:P31 wd:Q571 .          # book
      ?work wdt:P50 ?author .
      ?work wdt:P577 ?date .
      FILTER(YEAR(?date) < 1950)
      SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
    }
    LIMIT 200
  `);
  const list = rows.map((r) => ({
    place: val(r, 'workLabel'),
    answer: val(r, 'authorLabel'),
  })).filter((x) => x.place && x.answer && !isQid(x.place) && !isQid(x.answer) && !/wikidata|category/i.test(x.place));
  const authors = [...new Set(list.map((x) => x.answer))];
  const works = [...new Set(list.map((x) => x.place))];
  const questions = [];
  for (const x of list) {
    const q = buildQuestion({
      q: `Who wrote the book "${x.place}"?`,
      correctText: x.answer,
      distractors: shuffle(authors.filter((a) => a !== x.answer), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 45) break;
  }
  for (const x of list.slice(0, 20)) {
    const q = buildQuestion({
      q: `Which of these works was written by ${x.answer}?`,
      correctText: x.place,
      distractors: shuffle(works.filter((w) => w !== x.place), rng).slice(0, 3),
      rng,
    });
    if (q) questions.push(q);
    if (questions.length >= 60) break;
  }
  return writePack('authors', 'Authors', questions);
}

async function genPhilosophy() {
  const items = [
    ['Who wrote "The Republic" and taught Aristotle?', 'Plato', ['Socrates', 'Aristotle', 'Diogenes']],
    ['Who was the teacher of Plato?', 'Socrates', ['Aristotle', 'Epicurus', 'Heraclitus']],
    ['Who tutored Alexander the Great?', 'Aristotle', ['Plato', 'Socrates', 'Xenophon']],
    ['Which philosopher wrote "Thus Spoke Zarathustra"?', 'Friedrich Nietzsche', ['Immanuel Kant', 'Soren Kierkegaard', 'Arthur Schopenhauer']],
    ['Who wrote "Meditations" while Roman emperor?', 'Marcus Aurelius', ['Seneca', 'Epictetus', 'Pliny']],
    ['Which philosopher is known for "I think, therefore I am"?', 'Rene Descartes', ['John Locke', 'David Hume', 'Baruch Spinoza']],
    ['Who wrote "Critique of Pure Reason"?', 'Immanuel Kant', ['Georg Hegel', 'John Stuart Mill', 'Thomas Hobbes']],
    ['Which philosopher proposed the categorical imperative?', 'Immanuel Kant', ['Jeremy Bentham', 'John Stuart Mill', 'Aristotle']],
    ['Who wrote "Leviathan" about the social contract and sovereign power?', 'Thomas Hobbes', ['John Locke', 'Jean-Jacques Rousseau', 'Montesquieu']],
    ['Which philosopher wrote "On Liberty"?', 'John Stuart Mill', ['John Locke', 'Adam Smith', 'Karl Marx']],
    ['Who wrote "The Prince" about political power?', 'Niccolo Machiavelli', ['Thomas More', 'Francis Bacon', 'Erasmus']],
    ['Which ancient philosopher founded the Lyceum?', 'Aristotle', ['Plato', 'Socrates', 'Zeno']],
    ['Who is associated with the method of systematic doubt?', 'Rene Descartes', ['David Hume', 'Immanuel Kant', 'John Locke']],
    ['Which philosopher wrote "Being and Time"?', 'Martin Heidegger', ['Jean-Paul Sartre', 'Albert Camus', 'Simone de Beauvoir']],
    ['Who wrote "A Treatise of Human Nature"?', 'David Hume', ['John Locke', 'George Berkeley', 'Francis Bacon']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('philosophy', 'Philosophy', questions);
}

async function genClassicalMusic() {
  const items = [
    ['Who composed the Fifth Symphony with its famous four-note motif?', 'Ludwig van Beethoven', ['Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Johannes Brahms']],
    ['Who composed "The Magic Flute"?', 'Wolfgang Amadeus Mozart', ['Ludwig van Beethoven', 'Franz Schubert', 'Giuseppe Verdi']],
    ['Who composed the "Brandenburg Concertos"?', 'Johann Sebastian Bach', ['Antonio Vivaldi', 'George Frideric Handel', 'Joseph Haydn']],
    ['Who composed "The Four Seasons"?', 'Antonio Vivaldi', ['Johann Sebastian Bach', 'Arcangelo Corelli', 'Georg Philipp Telemann']],
    ['Who composed the "Ninth Symphony" with the "Ode to Joy"?', 'Ludwig van Beethoven', ['Franz Schubert', 'Robert Schumann', 'Johannes Brahms']],
    ['Who composed "The Planets" orchestral suite?', 'Gustav Holst', ['Igor Stravinsky', 'Claude Debussy', 'Ralph Vaughan Williams']],
    ['Who composed the ballet "Swan Lake"?', 'Pyotr Ilyich Tchaikovsky', ['Sergei Prokofiev', 'Igor Stravinsky', 'Nikolai Rimsky-Korsakov']],
    ['Who composed "Messiah" including the "Hallelujah Chorus"?', 'George Frideric Handel', ['Johann Sebastian Bach', 'Henry Purcell', 'Antonio Vivaldi']],
    ['Who composed "The Rite of Spring"?', 'Igor Stravinsky', ['Claude Debussy', 'Maurice Ravel', 'Bela Bartok']],
    ['Which composer was deaf late in life yet continued composing?', 'Ludwig van Beethoven', ['Wolfgang Amadeus Mozart', 'Johann Sebastian Bach', 'Franz Liszt']],
    ['Who composed "Clair de Lune"?', 'Claude Debussy', ['Maurice Ravel', 'Erik Satie', 'Gabriel Faure']],
    ['Who composed the "New World Symphony"?', 'Antonin Dvorak', ['Bedrich Smetana', 'Johannes Brahms', 'Edvard Grieg']],
    ['Who composed "Eine kleine Nachtmusik"?', 'Wolfgang Amadeus Mozart', ['Joseph Haydn', 'Ludwig van Beethoven', 'Franz Schubert']],
    ['Who composed the opera "La Traviata"?', 'Giuseppe Verdi', ['Giacomo Puccini', 'Gioachino Rossini', 'Gaetano Donizetti']],
    ['Who composed "Pictures at an Exhibition"?', 'Modest Mussorgsky', ['Sergei Rachmaninoff', 'Pyotr Ilyich Tchaikovsky', 'Nikolai Rimsky-Korsakov']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('classical-music', 'Classical Music', questions);
}

async function genPoetry() {
  const items = [
    ['Who wrote "The Raven"?', 'Edgar Allan Poe', ['Walt Whitman', 'Emily Dickinson', 'Robert Frost']],
    ['Who wrote "I Wandered Lonely as a Cloud"?', 'William Wordsworth', ['Samuel Taylor Coleridge', 'John Keats', 'Percy Bysshe Shelley']],
    ['Who wrote the play "Hamlet" and 154 sonnets?', 'William Shakespeare', ['Christopher Marlowe', 'Ben Jonson', 'John Milton']],
    ['Who wrote "Paradise Lost"?', 'John Milton', ['Geoffrey Chaucer', 'Edmund Spenser', 'William Blake']],
    ['Who wrote "The Waste Land"?', 'T. S. Eliot', ['W. B. Yeats', 'Ezra Pound', 'Wallace Stevens']],
    ['Who wrote "Leaves of Grass"?', 'Walt Whitman', ['Emily Dickinson', 'Ralph Waldo Emerson', 'Henry Wadsworth Longfellow']],
    ['Who wrote "Because I could not stop for Death"?', 'Emily Dickinson', ['Elizabeth Barrett Browning', 'Christina Rossetti', 'Sylvia Plath']],
    ['Who wrote "The Road Not Taken"?', 'Robert Frost', ['Carl Sandburg', 'Wallace Stevens', 'Langston Hughes']],
    ['Who wrote "Howl"?', 'Allen Ginsberg', ['Jack Kerouac', 'Lawrence Ferlinghetti', 'Gregory Corso']],
    ['Who wrote "Ozymandias"?', 'Percy Bysshe Shelley', ['John Keats', 'Lord Byron', 'William Wordsworth']],
    ['Who wrote "Jabberwocky"?', 'Lewis Carroll', ['Edward Lear', 'A. A. Milne', 'Rudyard Kipling']],
    ['Who wrote "The Love Song of J. Alfred Prufrock"?', 'T. S. Eliot', ['W. B. Yeats', 'Robert Frost', 'Hart Crane']],
    ['Who wrote "Don Juan" as a satirical epic poem?', 'Lord Byron', ['Percy Bysshe Shelley', 'John Keats', 'Samuel Taylor Coleridge']],
    ['Who wrote "Goblin Market"?', 'Christina Rossetti', ['Elizabeth Barrett Browning', 'Emily Bronte', 'Alfred Tennyson']],
    ['Who wrote "O Captain! My Captain!" after Lincoln\'s death?', 'Walt Whitman', ['Ralph Waldo Emerson', 'John Greenleaf Whittier', 'Oliver Wendell Holmes']],
  ];
  const questions = [];
  for (const [q, correct, ds] of items) {
    // Fix last item's bad distractor label
    const built = buildQuestion({ q, correctText: correct, distractors: ds, rng });
    if (built) questions.push(built);
  }
  return writePack('poetry', 'Poetry', questions);
}

async function genBoardGames() {
  const items = [
    ['What classic board game involves buying properties and charging rent?', 'Monopoly', ['Scrabble', 'Clue', 'Risk']],
    ['What word game awards points for letter tiles on a grid?', 'Scrabble', ['Boggle', 'Upwords', 'Banana grams']],
    ['What strategy game uses black and white stones on a grid?', 'Go', ['Chess', 'Checkers', 'Othello']],
    ['What board game is a murder mystery with Colonel Mustard?', 'Clue', ['Risk', 'Monopoly', 'Life']],
    ['What two-player strategy game features knights, bishops, and a king?', 'Chess', ['Checkers', 'Go', 'Shogi only']],
    ['What game involves world domination with armies on a map?', 'Risk', ['Axis & Allies', 'Diplomacy', 'Stratego']],
    ['What tile-laying game involves building roads, cities, and monasteries?', 'Catan', ['Carcassonne', 'Ticket to Ride', 'Pandemic']],
    ['What classic game has players climb ladders and slide down chutes?', 'Chutes and Ladders', ['Sorry!', 'Parcheesi', 'Trouble']],
    ['What dice game involves five of a kind and a scorecard?', 'Yahtzee', ['Farkle', 'Bunco', 'Craps']],
    ['What party game has players guess words from drawing clues?', 'Pictionary', ['Charades', 'Taboo', 'Cranium']],
    ['What deduction board game involves a train journey across countries?', 'Ticket to Ride', ['Pandemic', 'Catan', 'Carcassonne']],
    ['What cooperative board game has players stop global diseases?', 'Pandemic', ['Forbidden Island', 'Flash Point', 'Horror Mansion']],
    ['What classic game uses red and black discs on an 8x8 board?', 'Checkers', ['Chess', 'Othello', 'Go']],
    ['What game features a spinner and colored pawns on a winding path?', 'The Game of Life', ['Candy Land', 'Sorry!', 'Chutes and Ladders']],
    ['What word association party game bans certain words while teammates guess?', 'Taboo', ['Codenames', 'Pictionary', 'Scattergories']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('board-games', 'Board Games', questions);
}

async function genHolidays() {
  const items = [
    ['On what date is Independence Day celebrated in the United States?', 'July 4', ['July 1', 'June 14', 'September 17']],
    ['What U.S. holiday is celebrated on the fourth Thursday of November?', 'Thanksgiving', ['Labor Day', 'Memorial Day', 'Columbus Day']],
    ['What holiday features costumes and trick-or-treating in the U.S.?', 'Halloween', ['Easter', 'Valentine\'s Day', 'St. Patrick\'s Day']],
    ['What winter holiday is associated with a decorated tree and gift-giving in many countries?', 'Christmas', ['Hanukkah', 'Diwali', 'Kwanzaa only']],
    ['What Jewish festival of lights lasts eight nights?', 'Hanukkah', ['Passover', 'Rosh Hashanah', 'Yom Kippur']],
    ['What Hindu festival of lights is celebrated with lamps and fireworks?', 'Diwali', ['Holi', 'Navratri', 'Onam']],
    ['What Christian holiday celebrates the resurrection of Jesus?', 'Easter', ['Christmas', 'Pentecost', 'Epiphany']],
    ['What U.S. holiday honors military members who died in service?', 'Memorial Day', ['Veterans Day', 'Labor Day', 'Armed Forces Day']],
    ['What holiday celebrates romantic love on February 14?', 'Valentine\'s Day', ['Sweetest Day', 'Mother\'s Day', 'April Fools\' Day']],
    ['What Irish holiday is celebrated on March 17?', 'St. Patrick\'s Day', ['St. Andrew\'s Day', 'St. George\'s Day', 'Bastille Day']],
    ['What holiday marks the beginning of the Christian season of Lent?', 'Mardi Gras / Carnival season', ['Advent', 'Epiphany', 'All Saints\' Day']],
    ['What secular holiday is celebrated on April 1 with practical jokes?', 'April Fools\' Day', ['Groundhog Day', 'Pi Day', 'May Day']],
    ['What festival marks the end of Ramadan?', 'Eid al-Fitr', ['Eid al-Adha', 'Mawlid', 'Laylat al-Qadr']],
    ['What U.S. holiday is dedicated to workers and is in September?', 'Labor Day', ['Memorial Day', 'Presidents Day', 'Veterans Day']],
    ['What Chinese festival is also called the Spring Festival?', 'Lunar New Year', ['Mid-Autumn Festival', 'Dragon Boat Festival', 'Qingming Festival']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('holidays', 'Holidays', questions);
}

async function genFashion() {
  const items = [
    ['What French fashion house is famous for the No. 5 perfume?', 'Chanel', ['Dior', 'Gucci', 'Prada']],
    ['What does "haute couture" refer to?', 'High custom-made fashion', ['Ready-to-wear only', 'Vintage clothing', 'Sportswear']],
    ['What fabric is produced by silkworms?', 'Silk', ['Cotton', 'Wool', 'Linen']],
    ['What tough cotton twill fabric is used for jeans?', 'Denim', ['Satin', 'Velvet', 'Chiffon']],
    ['Which Italian city is a major fashion capital alongside Paris and Milan?', 'Florence', ['Naples', 'Turin', 'Venice']],
    ['What magazine is a leading fashion publication founded in the U.S.?', 'Vogue', ['Elle', 'Harper\'s Bazaar', 'Cosmopolitan']],
    ['What fashion designer founded the brand with the double-G logo?', 'Gucci', ['Prada', 'Versace', 'Armani']],
    ['What British designer is known for punk-inspired fashion and tartan?', 'Vivienne Westwood', ['Alexander McQueen', 'Stella McCartney', 'Burberry']],
    ['What U.S. designer is associated with the purple label and classic American style?', 'Ralph Lauren', ['Calvin Klein', 'Tommy Hilfiger', 'Marc Jacobs']],
    ['What garment is a one-piece typically worn for formal evening events?', 'Evening gown', ['Sundress', 'Tunic', 'Kimono']],
    ['What accessory is worn around the neck and often made of silk?', 'Scarf', ['Belt', 'Brooch', 'Cufflink']],
    ['What Japanese fashion district is famous for street style?', 'Harajuku', ['Ginza', 'Shibuya', 'Akihabara']],
    ['What term describes clothing produced quickly to match trends?', 'Fast fashion', ['Haute couture', 'Ready-to-wear', 'Vintage']],
    ['What natural protein fiber comes from sheep and is used in sweaters?', 'Wool', ['Cotton', 'Silk', 'Polyester']],
    ['What fashion designer founded the house known for the New Look in 1947?', 'Christian Dior', ['Coco Chanel', 'Yves Saint Laurent', 'Hubert de Givenchy']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('fashion', 'Fashion', questions);
}

async function genLanguages() {
  const items = [
    ['What language has the most native speakers worldwide?', 'Mandarin Chinese', ['English', 'Spanish', 'Hindi']],
    ['What language family does English belong to?', 'Germanic', ['Romance', 'Slavic', 'Celtic']],
    ['What is the official language of Brazil?', 'Portuguese', ['Spanish', 'French', 'English']],
    ['What ancient language is the root of French, Spanish, and Italian?', 'Latin', ['Greek', 'Sanskrit', 'Arabic']],
    ['What writing system is used for Japanese along with kanji?', 'Kana', ['Hangul', 'Cyrillic', 'Devanagari']],
    ['What language is primarily spoken in Iran?', 'Persian (Farsi)', ['Arabic', 'Turkish', 'Kurdish only']],
    ['What language family includes Spanish, French, and Portuguese?', 'Romance', ['Germanic', 'Slavic', 'Indo-Aryan']],
    ['What is the most widely spoken language in India by number of speakers?', 'Hindi', ['Bengali', 'Marathi', 'Telugu']],
    ['What constructed international language was created by L. L. Zamenhof?', 'Esperanto', ['Interlingua', 'Volapuk', 'Lojban']],
    ['What language uses the Hangul alphabet?', 'Korean', ['Japanese', 'Chinese', 'Mongolian']],
    ['What language is the primary official language of Switzerland alongside others?', 'German', ['English', 'Dutch', 'Swedish']],
    ['What Semitic language is written right-to-left and is sacred in Islam?', 'Arabic', ['Hebrew', 'Amharic', 'Aramaic']],
    ['What language family does Russian belong to?', 'Slavic', ['Romance', 'Germanic', 'Baltic']],
    ['What is the oldest known written language of Mesopotamia?', 'Sumerian', ['Akkadian', 'Babylonian', 'Aramaic']],
    ['What language has the largest number of total speakers including second language?', 'English', ['Mandarin Chinese', 'Spanish', 'Hindi']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('languages', 'Languages', questions);
}

async function genTrueCrime() {
  // Family-friendly mysteries / historical cases / detective fiction-adjacent facts.
  const items = [
    ['What famous ship sank in 1912 after hitting an iceberg?', 'Titanic', ['Lusitania', 'Britannic', 'Empress of Ireland']],
    ['What 1888 London serial killer case remains officially unsolved?', 'Jack the Ripper', ['The Zodiac', 'The Axeman', 'Springheel Jack']],
    ['What famous art theft in 1911 involved the Mona Lisa?', 'Vincenzo Peruggia theft', ['Isabella Stewart Gardner theft', 'Brinks job', 'Great Train Robbery']],
    ['What 1911 theft of the Mona Lisa helped make the painting world-famous?', 'The Louvre theft of 1911', ['The Great Train Robbery', 'The Gardner heist', 'The Antwerp diamond heist']],
    ['What fictional detective lives at 221B Baker Street?', 'Sherlock Holmes', ['Hercule Poirot', 'Philip Marlowe', 'Auguste Dupin']],
    ['What fictional detective is famous for his "little grey cells"?', 'Hercule Poirot', ['Sherlock Holmes', 'Miss Marple', 'Inspector Clouseau']],
    ['What U.S. agency was founded in 1908 and investigates federal crimes?', 'Federal Bureau of Investigation', ['Secret Service', 'Marshals Service', 'CIA']],
    ['What British police force is nicknamed Scotland Yard?', 'Metropolitan Police Service', ['City of London Police', 'MI5', 'Royal Irish Constabulary']],
    ['What 1932 case involved the kidnapping of Charles Lindbergh Jr.?', 'Lindbergh kidnapping', ['D.B. Cooper case', 'Judge Crater disappearance', 'Black Dahlia case']],
    ['What famous heist at the Isabella Stewart Gardner Museum in 1990 remains unsolved?', 'Boston museum theft', ['Brinks Mat robbery', 'Antwerp diamond heist', 'Great Train Robbery']],
    ['What 1971 hijacker parachuted with ransom money and was never caught?', 'D. B. Cooper', ['The Zodiac', 'DB Cooper only alias', 'The Phantom']],
    ['What method uses fingerprints to identify individuals?', 'Dactyloscopy', ['Graphology', 'Polygraph only', 'Facial reconstruction']],
    ['What document records evidence gathered in a criminal investigation?', 'Case file', ['Warrant only', 'Subpoena', 'Indictment']],
    ['What type of evidence includes DNA, fibers, and fingerprints?', 'Physical evidence', ['Hearsay', 'Circumstantial only', 'Testimonial evidence']],
    ['What 1888 case name is associated with Whitechapel murders?', 'Jack the Ripper', ['The Yorkshire Ripper', 'The Black Dahlia', 'The Axeman of New Orleans']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('true-crime', 'True Crime (Family-Friendly)', questions);
}

async function genTheaterMusicals() {
  const items = [
    ['Who wrote the plays "Hamlet" and "Romeo and Juliet"?', 'William Shakespeare', ['Christopher Marlowe', 'Ben Jonson', 'Oscar Wilde']],
    ['What musical features the songs "Memory" and "Jellicle Cats"?', 'Cats', ['Phantom of the Opera', 'Les Miserables', 'Chicago']],
    ['What musical is based on Victor Hugo\'s novel about Jean Valjean?', 'Les Miserables', ['Miss Saigon', 'The Phantom of the Opera', 'Sweeney Todd']],
    ['What musical features a disfigured composer beneath the Paris Opera House?', 'The Phantom of the Opera', ['Cats', 'Evita', 'Jesus Christ Superstar']],
    ['What musical by Lin-Manuel Miranda features Alexander Hamilton?', 'Hamilton', ['In the Heights', 'Rent', 'Avenue Q']],
    ['What musical is set in 1920s Chicago and features Roxie Hart?', 'Chicago', ['Cabaret', 'Kiss Me, Kate', 'Guys and Dolls']],
    ['What Shakespeare play features the fairy king Oberon?', 'A Midsummer Night\'s Dream', ['The Tempest', 'Twelfth Night', 'As You Like It']],
    ['What musical features "Defying Gravity"?', 'Wicked', ['Legally Blonde', 'Hairspray', 'Annie']],
    ['Who wrote the play "A Doll\'s House"?', 'Henrik Ibsen', ['Anton Chekhov', 'August Strindberg', 'George Bernard Shaw']],
    ['What musical features the song "Seasons of Love"?', 'Rent', ['Avenue Q', 'Spring Awakening', 'Next to Normal']],
    ['What 1957 musical is based on Romeo and Juliet with rival gangs?', 'West Side Story', ['Grease', 'Guys and Dolls', 'Carousel']],
    ['Who composed the musical "Sweeney Todd" and "Into the Woods"?', 'Stephen Sondheim', ['Andrew Lloyd Webber', 'Cole Porter', 'Irving Berlin']],
    ['What Greek tragedy playwright wrote "Oedipus Rex"?', 'Sophocles', ['Euripides', 'Aeschylus', 'Aristophanes']],
    ['What musical features "My Fair Lady" and Professor Higgins?', 'My Fair Lady', ['The King and I', 'Oklahoma!', 'The Sound of Music']],
    ['What play by Arthur Miller features Willy Loman?', 'Death of a Salesman', ['The Crucible', 'A Streetcar Named Desire', 'The Glass Menagerie']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('theater-musicals', 'Theater & Musicals', questions);
}

async function genDinosaurs() {
  const items = [
    ['What does "dinosaur" mean in Greek?', 'Terrible lizard', ['Giant bird', 'Ancient dragon', 'Stone beast']],
    ['What period is known as the "Age of Dinosaurs"?', 'Mesozoic Era', ['Paleozoic Era', 'Cenozoic Era', 'Jurassic only']],
    ['What dinosaur is famous for its tiny arms and massive jaws?', 'Tyrannosaurus rex', ['Triceratops', 'Stegosaurus', 'Velociraptor']],
    ['What dinosaur had three horns and a large frill?', 'Triceratops', ['Stegosaurus', 'Ankylosaurus', 'Parasaurolophus']],
    ['What dinosaur had two rows of bony plates along its back?', 'Stegosaurus', ['Triceratops', 'Brachiosaurus', 'Allosaurus']],
    ['What flying reptile lived alongside dinosaurs but was not one?', 'Pterosaur', ['Archaeopteryx', 'Plesiosaur', 'Dimetrodon']],
    ['What mass extinction event ended the age of non-avian dinosaurs?', 'Cretaceous-Paleogene extinction', ['Triassic-Jurassic extinction', 'Permian-Triassic extinction', 'Late Devonian extinction']],
    ['What dinosaur is known for its long neck and enormous size?', 'Brachiosaurus', ['Velociraptor', 'Stegosaurus', 'T. rex']],
    ['What bird-like dinosaur had feathers and lived in the Cretaceous?', 'Velociraptor', ['Stegosaurus', 'Triceratops', 'Apatosaurus']],
    ['What prehistoric marine reptile is not a dinosaur?', 'Plesiosaur', ['Triceratops', 'Velociraptor', 'Stegosaurus']],
    ['What fossil evidence includes bones, teeth, and footprints?', 'Trace fossils and body fossils', ['Amber only', 'Meteorites', 'Petrified wood only']],
    ['What scientist studies dinosaurs?', 'Paleontologist', ['Archaeologist', 'Geologist only', 'Biologist']],
    ['What early bird-like dinosaur had feathers and wings?', 'Archaeopteryx', ['Compsognathus', 'Dilophosaurus', 'Spinosaurus']],
    ['What dinosaur name means "fast thief"?', 'Velociraptor', ['Tyrannosaurus', 'Brontosaurus', 'Diplodocus']],
    ['What era came after the dinosaurs became extinct?', 'Cenozoic Era', ['Mesozoic Era', 'Paleozoic Era', 'Precambrian']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('dinosaurs', 'Dinosaurs', questions);
}

async function genEnvironment() {
  const items = [
    ['What gas is the primary contributor to human-caused greenhouse warming?', 'Carbon dioxide', ['Oxygen', 'Nitrogen', 'Helium']],
    ['What layer of the atmosphere protects Earth from ultraviolet radiation?', 'Ozone layer', ['Troposphere', 'Mesosphere', 'Ionosphere']],
    ['What term describes the variety of life on Earth?', 'Biodiversity', ['Biosphere', 'Ecology', 'Biome']],
    ['What process do plants use to convert sunlight into chemical energy?', 'Photosynthesis', ['Respiration', 'Fermentation', 'Combustion']],
    ['What renewable energy source uses wind turbines?', 'Wind power', ['Coal', 'Natural gas', 'Nuclear fission']],
    ['What practice reduces waste by processing used materials?', 'Recycling', ['Incineration', 'Landfilling', 'Composting only']],
    ['What 2015 international agreement aims to limit global warming?', 'Paris Agreement', ['Kyoto Protocol', 'Montreal Protocol', 'Geneva Convention']],
    ['What phenomenon involves long-term shifts in temperature and weather patterns?', 'Climate change', ['Weather variation', 'Seasonal cycle', 'El Nino']],
    ['What is the largest rainforest on Earth?', 'Amazon Rainforest', ['Congo Rainforest', 'Daintree', 'Taiga']],
    ['What species are at risk of disappearing forever?', 'Endangered species', ['Invasive species', 'Keystone species', 'Domesticated species']],
    ['What human activity is a major source of greenhouse gas emissions?', 'Burning fossil fuels', ['Solar power', 'Wind power', 'Reforestation']],
    ['What international treaty protected the ozone layer by phasing out CFCs?', 'Montreal Protocol', ['Paris Agreement', 'Kyoto Protocol', 'Basel Convention']],
    ['What term describes a species introduced outside its native range?', 'Invasive species', ['Endangered species', 'Endemic species', 'Keystone species']],
    ['What natural process returns carbon to the atmosphere from organisms?', 'Respiration', ['Photosynthesis', 'Nitrogen fixation', 'Transpiration']],
    ['What is the practice of growing trees to absorb carbon called?', 'Reforestation', ['Desertification', 'Urbanization', 'Monoculture']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('environment', 'Environment', questions);
}

async function genWeather() {
  const items = [
    ['What instrument measures atmospheric pressure?', 'Barometer', ['Thermometer', 'Hygrometer', 'Anemometer']],
    ['What scale is commonly used to rate tornado intensity?', 'Fujita scale', ['Richter scale', 'Saffir-Simpson scale', 'Beaufort scale']],
    ['What scale rates hurricane wind intensity?', 'Saffir-Simpson scale', ['Richter scale', 'Fujita scale', 'Mercalli scale']],
    ['What weather phenomenon is a rapidly rotating column of air over land?', 'Tornado', ['Hurricane', 'Blizzard', 'Monsoon']],
    ['What tropical storm system is called a hurricane in the Atlantic?', 'Tropical cyclone', ['Typhoon only', 'Tornado', 'Cyclonic wave']],
    ['What frozen precipitation falls as ice crystals?', 'Snow', ['Sleet', 'Hail', 'Graupel only']],
    ['What electrical discharge during a storm is called lightning?', 'Lightning', ['Thunder', 'Aurora', 'St. Elmo\'s fire']],
    ['What instrument measures wind speed?', 'Anemometer', ['Barometer', 'Rain gauge', 'Thermometer']],
    ['What weather condition involves falling ice pellets larger than 5 mm?', 'Hail', ['Snow', 'Sleet', 'Graupel']],
    ['What warm ocean current influences global weather patterns?', 'El Nino', ['La Nina', 'Gulf Stream only', 'Humboldt Current']],
    ['What cloud type is often associated with thunderstorms?', 'Cumulonimbus', ['Cirrus', 'Stratus', 'Altostratus']],
    ['What temperature scale sets water freezing at 32 degrees?', 'Fahrenheit', ['Celsius', 'Kelvin', 'Rankine']],
    ['What seasonal wind shift brings heavy rains to South Asia?', 'Monsoon', ['Trade winds', 'Chinook', 'Mistral']],
    ['What instrument measures humidity?', 'Hygrometer', ['Barometer', 'Anemometer', 'Thermometer']],
    ['What phenomenon is a prolonged period of abnormally low rainfall?', 'Drought', ['Flood', 'Blizzard', 'Tornado outbreak']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('weather', 'Weather', questions);
}

async function genMedicine() {
  const items = [
    ['Who discovered penicillin in 1928?', 'Alexander Fleming', ['Louis Pasteur', 'Robert Koch', 'Joseph Lister']],
    ['What imaging technique uses X-rays to create cross-sectional body images?', 'CT scan', ['MRI only', 'Ultrasound', 'PET scan']],
    ['What vaccine did Jonas Salk develop?', 'Polio vaccine', ['MMR', 'Smallpox vaccine', 'Flu vaccine']],
    ['What organ is transplanted in a kidney transplant?', 'Kidney', ['Liver', 'Heart', 'Lung']],
    ['What disease did Edward Jenner help prevent with vaccination?', 'Smallpox', ['Polio', 'Measles', 'Tuberculosis']],
    ['What condition is characterized by high blood sugar?', 'Diabetes', ['Hypertension', 'Anemia', 'Asthma']],
    ['What medical specialty focuses on the heart?', 'Cardiology', ['Neurology', 'Dermatology', 'Oncology']],
    ['What infection-fighting proteins does the immune system produce?', 'Antibodies', ['Antigens only', 'Hormones', 'Enzymes']],
    ['What 1953 discovery revealed DNA\'s structure?', 'Double helix', ['Single helix', 'Triple helix', 'RNA chain']],
    ['What procedure uses sound waves to image the body?', 'Ultrasound', ['X-ray', 'MRI', 'CT scan']],
    ['What was the first successful organ transplant in a human in modern medicine?', 'Kidney transplant', ['Heart transplant', 'Liver transplant', 'Lung transplant']],
    ['What type of physician performs surgery?', 'Surgeon', ['Pediatrician', 'Radiologist', 'Psychiatrist']],
    ['What public health measure separates sick people to stop disease spread?', 'Quarantine', ['Vaccination', 'Antisepsis', 'Triage']],
    ['What vitamin deficiency causes scurvy?', 'Vitamin C', ['Vitamin D', 'Vitamin A', 'Vitamin B12']],
    ['What bacteria-killing drugs are used to treat bacterial infections?', 'Antibiotics', ['Antivirals', 'Analgesics', 'Antifungals']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('medicine', 'Medicine', questions);
}

async function genBiology() {
  const items = [
    ['What is the basic unit of life?', 'Cell', ['Atom', 'Organ', 'Tissue']],
    ['What process do cells use to divide for growth and repair?', 'Mitosis', ['Meiosis', 'Fission only', 'Budding']],
    ['What organelle is known as the powerhouse of the cell?', 'Mitochondrion', ['Nucleus', 'Ribosome', 'Golgi apparatus']],
    ['What molecule carries genetic information in most organisms?', 'DNA', ['ATP', 'Glucose', 'Lipid']],
    ['What process converts sunlight energy into chemical energy in plants?', 'Photosynthesis', ['Respiration', 'Transpiration', 'Fermentation']],
    ['What term describes animals that eat only plants?', 'Herbivores', ['Carnivores', 'Omnivores', 'Detritivores']],
    ['What structure contains genetic material in eukaryotic cells?', 'Nucleus', ['Cytoplasm', 'Membrane', 'Vacuole']],
    ['What is the study of how traits are inherited?', 'Genetics', ['Ecology', 'Anatomy', 'Physiology']],
    ['What process do plants use to release water vapor?', 'Transpiration', ['Condensation', 'Evaporation only', 'Respiration']],
    ['What term for an organism that makes its own food?', 'Autotroph', ['Heterotroph', 'Decomposer', 'Parasite']],
    ['What are the building blocks of proteins?', 'Amino acids', ['Nucleotides', 'Fatty acids', 'Monosaccharides']],
    ['What theory explains the diversity of species through natural selection?', 'Theory of evolution', ['Cell theory', 'Germ theory', 'Atomic theory']],
    ['What tiny structures in cells produce energy?', 'Mitochondria', ['Ribosomes', 'Lysosomes', 'Peroxisomes']],
    ['What term describes two different species living closely together?', 'Symbiosis', ['Competition', 'Predation', 'Extinction']],
    ['What is the liquid portion of blood called?', 'Plasma', ['Serum only', 'Lymph', 'Platelets']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('biology', 'Biology', questions);
}

async function genPhysics() {
  const items = [
    ['What is the SI unit of force?', 'Newton', ['Joule', 'Watt', 'Pascal']],
    ['What is the SI unit of energy?', 'Joule', ['Newton', 'Watt', 'Volt']],
    ['Who formulated the three laws of motion?', 'Isaac Newton', ['Albert Einstein', 'Galileo Galilei', 'Nikola Tesla']],
    ['What is the speed of light in vacuum approximately?', '300,000 km/s', ['30,000 km/s', '3,000 km/s', '3,000,000 km/s']],
    ['What theory did Einstein publish in 1905 about space and time?', 'Special relativity', ['General relativity', 'Quantum mechanics', 'String theory']],
    ['What force pulls objects toward Earth?', 'Gravity', ['Friction', 'Magnetism', 'Tension']],
    ['What is the unit of electrical resistance?', 'Ohm', ['Volt', 'Ampere', 'Watt']],
    ['What particle carries a negative electric charge?', 'Electron', ['Proton', 'Neutron', 'Photon']],
    ['What is the tendency of an object to resist changes in motion?', 'Inertia', ['Momentum', 'Impulse', 'Inclination']],
    ['What type of energy does a moving object have?', 'Kinetic energy', ['Potential energy', 'Thermal energy', 'Chemical energy']],
    ['What is the unit of power?', 'Watt', ['Joule', 'Newton', 'Pascal']],
    ['What law states that every action has an equal and opposite reaction?', 'Newton\'s third law', ['Law of inertia', 'Law of gravitation', 'Ohm\'s law']],
    ['What is the acceleration due to gravity on Earth approximately?', '9.8 m/s^2', ['1.6 m/s^2', '9.8 m/s', '32 m/s^2 only as ft']],
    ['What phenomenon splits white light into a spectrum?', 'Dispersion', ['Reflection', 'Refraction', 'Diffraction']],
    ['What is the unit of frequency?', 'Hertz', ['Meter', 'Second', 'Joule']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('physics', 'Physics', questions);
}

async function genAncientCivilizations() {
  const items = [
    ['Which ancient civilization built the pyramids at Giza?', 'Ancient Egypt', ['Ancient Rome', 'Mesopotamia', 'Indus Valley']],
    ['Which civilization built the Colosseum?', 'Ancient Rome', ['Ancient Greece', 'Ancient Egypt', 'Phoenicia']],
    ['What writing system did ancient Sumerians develop?', 'Cuneiform', ['Hieroglyphics', 'Linear B', 'Alphabet']],
    ['Which ancient city was buried by Mount Vesuvius in 79 AD?', 'Pompeii', ['Athens', 'Sparta', 'Carthage']],
    ['What ancient wonder stood in Alexandria?', 'Lighthouse of Alexandria', ['Hanging Gardens', 'Colossus of Rhodes', 'Temple of Artemis']],
    ['Which civilization built Machu Picchu?', 'Inca', ['Maya', 'Aztec', 'Olmec']],
    ['What ancient people built ziggurats in Mesopotamia?', 'Sumerians', ['Phoenicians', 'Hittites', 'Scythians']],
    ['Which Greek city-state was known for its military training?', 'Sparta', ['Athens', 'Corinth', 'Thebes']],
    ['What ancient empire was ruled by Cyrus the Great?', 'Persian Empire', ['Roman Empire', 'Macedonian Empire', 'Maurya Empire']],
    ['What ancient writing used pictures and was used in Egypt?', 'Hieroglyphics', ['Cuneiform', 'Linear A', 'Runes']],
    ['Which ancient civilization developed democracy in Athens?', 'Ancient Greece', ['Ancient Rome', 'Ancient Egypt', 'Phoenicia']],
    ['What road connected the Roman Empire and was famous for its durability?', 'Roman roads / Appian Way', ['Silk Road', 'Royal Road', 'Amber Road only']],
    ['Which ancient people were famous seafarers and created an alphabet?', 'Phoenicians', ['Minoans', 'Etruscans', 'Numidians']],
    ['What ancient city-state defeated Persia at Marathon?', 'Athens', ['Sparta', 'Corinth', 'Argos']],
    ['Which Minoan city on Crete is associated with a legendary labyrinth?', 'Knossos', ['Mycenae', 'Troy', 'Sparta']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('ancient-civilizations', 'Ancient Civilizations', questions);
}

async function genEuropeanHistory() {
  const items = [
    ['Who was the first Roman emperor?', 'Augustus', ['Julius Caesar', 'Nero', 'Claudius']],
    ['What 1066 battle saw William the Conqueror defeat Harold?', 'Battle of Hastings', ['Battle of Agincourt', 'Battle of Bosworth Field', 'Battle of Crecy']],
    ['What English king had six wives?', 'Henry VIII', ['Henry V', 'Richard III', 'Edward VI']],
    ['What 1789 event marked the start of the French Revolution?', 'Storming of the Bastille', ['Reign of Terror', 'Tennis Court Oath', 'Execution of Louis XVI']],
    ['What French emperor was exiled to Elba and later Saint Helena?', 'Napoleon Bonaparte', ['Louis XIV', 'Robespierre', 'Charles de Gaulle']],
    ['What medieval period followed the fall of the Western Roman Empire?', 'Middle Ages', ['Renaissance', 'Enlightenment', 'Reformation']],
    ['What 16th-century religious movement divided Western Christianity?', 'Protestant Reformation', ['Crusades', 'Counter-Reformation only', 'Great Schism']],
    ['What ship defeated the Spanish Armada in 1588?', 'English fleet under Elizabeth I', ['French Armada', 'Dutch fleet', 'Portuguese navy']],
    ['What 1347-1351 pandemic killed a large part of Europe\'s population?', 'Black Death', ['Spanish Flu', 'Plague of Justinian', 'Cholera pandemic']],
    ['What 1215 document limited the English king\'s power?', 'Magna Carta', ['Bill of Rights', 'Domesday Book', 'Petition of Right']],
    ['Who was the Virgin Queen of England?', 'Elizabeth I', ['Mary I', 'Victoria', 'Anne Boleyn']],
    ['What 1815 battle ended Napoleon\'s rule?', 'Battle of Waterloo', ['Battle of Austerlitz', 'Battle of Leipzig', 'Battle of Trafalgar']],
    ['What Italian city was a center of Renaissance art?', 'Florence', ['Venice', 'Milan', 'Naples']],
    ['What 1914 assassination helped trigger World War I?', 'Assassination of Archduke Franz Ferdinand', ['Sinking of the Lusitania', 'Zimmermann Telegram', 'Bosnian crisis']],
    ['What wall divided Berlin during the Cold War?', 'Berlin Wall', ['Iron Curtain border only', 'Maginot Line', 'Hadrian\'s Wall']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('european-history', 'European History', questions);
}

async function genModernHistory() {
  const items = [
    ['In what year did the Soviet Union dissolve?', '1991', ['1989', '1993', '1985']],
    ['What 1989 event symbolized the end of the Cold War in Europe?', 'Fall of the Berlin Wall', ['Dissolution of the USSR', 'Velvet Revolution', 'Tiananmen protests']],
    ['What 1994 event marked the end of apartheid elections in South Africa?', 'South African multiracial elections', ['Fall of the Berlin Wall', 'Rwandan genocide', 'Dayton Accords']],
    ['What 2001 attacks led to the U.S. War on Terror?', 'September 11 attacks', ['Pearl Harbor', 'Boston Marathon bombing', 'Oklahoma City bombing']],
    ['What 1969 event saw humans first walk on the Moon?', 'Apollo 11 landing', ['Apollo 13', 'Sputnik launch', 'Gemini 4']],
    ['What 1994 peace agreement ended much of the fighting in Northern Ireland?', 'Good Friday Agreement', ['Dayton Accords', 'Oslo Accords', 'Camp David Accords']],
    ['What 2008 global event began with a financial crisis?', 'Great Recession', ['Dot-com bust', 'COVID-19 pandemic', 'Oil crisis of 1973']],
    ['What pandemic began spreading globally in 2020?', 'COVID-19 pandemic', ['H1N1 influenza', 'Ebola outbreak', 'SARS']],
    ['What 1989 event ended communist rule in Poland through elections?', 'Polish Round Table Agreement', ['Tiananmen protests', 'Fall of the Berlin Wall', 'Velvet Divorce']],
    ['What international organization was founded in 1945 after World War II?', 'United Nations', ['League of Nations', 'NATO', 'European Union']],
    ['What 2011 movement used social media to organize protests in the Middle East?', 'Arab Spring', ['Occupy movement', 'Tea Party movement', 'Orange Revolution']],
    ['What 1991 conflict was the first Gulf War?', 'Persian Gulf War', ['Iran-Iraq War', 'Yom Kippur War', 'Six-Day War']],
    ['What 1993 treaty created the European Union framework?', 'Maastricht Treaty', ['Treaty of Rome', 'Treaty of Versailles', 'Lisbon Treaty']],
    ['What 1962 event was a close call between nuclear superpowers?', 'Cuban Missile Crisis', ['Berlin Airlift', 'Suez Crisis', 'Bay of Pigs']],
    ['What 2020 agreement left the European Union?', 'Brexit', ['Grexit', 'Nordic exit', 'Swiss withdrawal']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('modern-history', 'Modern History', questions);
}

async function genWorldLeaders() {
  const items = [
    ['Who was the first Prime Minister of India after independence?', 'Jawaharlal Nehru', ['Mahatma Gandhi', 'Indira Gandhi', 'Sardar Patel']],
    ['Who led India\'s nonviolent independence movement?', 'Mahatma Gandhi', ['Jawaharlal Nehru', 'Subhas Chandra Bose', 'B. R. Ambedkar']],
    ['Who was the first black president of South Africa?', 'Nelson Mandela', ['Desmond Tutu', 'F. W. de Klerk', 'Thabo Mbeki']],
    ['Who was the British Prime Minister during most of World War II?', 'Winston Churchill', ['Neville Chamberlain', 'Clement Attlee', 'Anthony Eden']],
    ['Who led the Soviet Union during the Cuban Missile Crisis?', 'Nikita Khrushchev', ['Joseph Stalin', 'Leonid Brezhnev', 'Mikhail Gorbachev']],
    ['Who was the first president of the United States?', 'George Washington', ['Thomas Jefferson', 'John Adams', 'James Madison']],
    ['Who was the leader of the Cuban Revolution in 1959?', 'Fidel Castro', ['Che Guevara', 'Fulgencio Batista', 'Raul Castro']],
    ['Who was the first woman Prime Minister of the United Kingdom?', 'Margaret Thatcher', ['Theresa May', 'Queen Victoria', 'Angela Merkel']],
    ['Who was the French emperor defeated at Waterloo?', 'Napoleon Bonaparte', ['Louis XIV', 'Charles de Gaulle', 'Napoleon III']],
    ['Who was the civil rights leader known for "I Have a Dream"?', 'Martin Luther King Jr.', ['Malcolm X', 'Rosa Parks', 'John Lewis']],
    ['Who was the first Chancellor of a unified Germany in 1871?', 'Otto von Bismarck', ['Wilhelm I', 'Adolf Hitler', 'Konrad Adenauer']],
    ['Who was the first Prime Minister of Israel?', 'David Ben-Gurion', ['Golda Meir', 'Shimon Peres', 'Yitzhak Rabin']],
    ['Who led China\'s Communist Party to power in 1949?', 'Mao Zedong', ['Chiang Kai-shek', 'Deng Xiaoping', 'Sun Yat-sen']],
    ['Who was the first President of the Russian Federation after the USSR?', 'Boris Yeltsin', ['Vladimir Putin', 'Mikhail Gorbachev', 'Nikita Khrushchev']],
    ['Who was the first woman to serve as U.S. Secretary of State?', 'Madeleine Albright', ['Condoleezza Rice', 'Hillary Clinton', 'Janet Reno']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('world-leaders', 'World Leaders', questions);
}

async function genMythology() {
  // Only used if OpenTDB is thin — write a small raw pack.
  const items = [
    ['Who is the king of the Greek gods?', 'Zeus', ['Poseidon', 'Hades', 'Apollo']],
    ['Who is the Greek god of the sea?', 'Poseidon', ['Zeus', 'Ares', 'Hermes']],
    ['Who is the Greek god of the underworld?', 'Hades', ['Zeus', 'Poseidon', 'Apollo']],
    ['Who is the Norse god of thunder?', 'Thor', ['Odin', 'Loki', 'Tyr']],
    ['Who is the Greek goddess of wisdom?', 'Athena', ['Aphrodite', 'Hera', 'Artemis']],
    ['Who is the Greek god of war?', 'Ares', ['Apollo', 'Hermes', 'Hephaestus']],
    ['Who is the Roman equivalent of Greek Zeus?', 'Jupiter', ['Mars', 'Neptune', 'Saturn']],
    ['Who is the Greek messenger god?', 'Hermes', ['Apollo', 'Ares', 'Hephaestus']],
    ['Who is the Norse All-Father god?', 'Odin', ['Thor', 'Loki', 'Freyr']],
    ['Who is the Egyptian sun god?', 'Ra', ['Osiris', 'Anubis', 'Horus']],
    ['Who is the Greek goddess of love?', 'Aphrodite', ['Athena', 'Hera', 'Demeter']],
    ['Who is the Roman god of war?', 'Mars', ['Jupiter', 'Venus', 'Mercury']],
    ['What creature has the head of a man and body of a lion?', 'Sphinx', ['Griffin', 'Centaur', 'Minotaur']],
    ['What hero completed twelve labors including the Nemean lion?', 'Heracles', ['Perseus', 'Theseus', 'Odysseus']],
    ['What Greek hero navigated the Odyssey home from Troy?', 'Odysseus', ['Achilles', 'Jason', 'Hector']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('mythology', 'Mythology', questions);
}

async function genTechnology() {
  const items = [
    ['What does CPU stand for?', 'Central Processing Unit', ['Computer Personal Unit', 'Central Program Utility', 'Core Processing Unit']],
    ['What does HTML stand for?', 'HyperText Markup Language', ['HighText Machine Language', 'Hyperlink Text Markup', 'Home Tool Markup Language']],
    ['What company developed the Windows operating system?', 'Microsoft', ['Apple', 'IBM', 'Google']],
    ['What does Wi-Fi allow devices to do?', 'Connect to a network wirelessly', ['Charge batteries', 'Print documents', 'Compress files']],
    ['What is the binary number system based on?', 'Base 2', ['Base 10', 'Base 8', 'Base 16']],
    ['Who co-founded Apple Computer with Steve Wozniak?', 'Steve Jobs', ['Bill Gates', 'Elon Musk', 'Jeff Bezos']],
    ['What search engine was founded in 1998?', 'Google', ['Yahoo', 'AltaVista', 'Bing']],
    ['What technology is Bitcoin based on?', 'Blockchain', ['Cloud computing', 'Bluetooth', 'NFC']],
    ['What does URL stand for?', 'Uniform Resource Locator', ['Universal Routing Link', 'Uniform Reference Language', 'Universal Resource Link']],
    ['What is a common open-source operating system kernel?', 'Linux', ['Windows NT', 'macOS', 'DOS']],
    ['What type of memory is volatile and used for temporary data?', 'RAM', ['ROM', 'SSD', 'HDD']],
    ['What does AI stand for in technology?', 'Artificial Intelligence', ['Automated Interface', 'Applied Integration', 'Advanced Internet']],
    ['What device converts digital data into electrical signals for transmission?', 'Modem', ['Router only', 'Switch', 'Repeater']],
    ['What is a common file extension for JavaScript files?', '.js', ['.java', '.python', '.html']],
    ['What company created the Android mobile operating system?', 'Google', ['Apple', 'Samsung', 'Microsoft']],
  ];
  const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
  return writePack('technology', 'Technology', questions);
}

// ---------------------------------------------------------------------------
// main
// ---------------------------------------------------------------------------

const GENERATORS = [
  ['us-national-parks', genUsNationalParks],
  ['us-states', genUsStates],
  ['us-rivers-mountains', genUsRiversMountains],
  ['us-cities', genUsCities],
  ['us-landmarks', genUsLandmarks],
  ['countries-flags', genCountriesFlags],
  ['countries-currency', genCountriesCurrency],
  ['countries-geography', genCountriesContinent],
  ['world-geography', genWorldGeographyExtras],
  ['wwii', genWwii],
  ['ww1', genWw1],
  ['american-revolution', genAmericanRevolution],
  ['us-civil-war', genUsCivilWar],
  ['us-constitution', genUsConstitution],
  ['cold-war', genColdWar],
  ['us-civil-rights', genUsCivilRights],
  ['vietnam-war', genVietnamWar],
  ['war-of-1812', genWarOf1812],
  ['us-gilded-age', genUsGildedAge],
  ['space', genSpace],
  ['human-body', genHumanBody],
  ['inventions', genInventions],
  ['chemistry', genChemistry],
  ['authors', genAuthors],
  ['philosophy', genPhilosophy],
  ['classical-music', genClassicalMusic],
  ['poetry', genPoetry],
  ['board-games', genBoardGames],
  ['holidays', genHolidays],
  ['fashion', genFashion],
  ['languages', genLanguages],
  ['true-crime', genTrueCrime],
  ['theater-musicals', genTheaterMusicals],
  ['dinosaurs', genDinosaurs],
  ['environment', genEnvironment],
  ['weather', genWeather],
  ['medicine', genMedicine],
  ['biology', genBiology],
  ['physics', genPhysics],
  ['ancient-civilizations', genAncientCivilizations],
  ['european-history', genEuropeanHistory],
  ['modern-history', genModernHistory],
  ['world-leaders', genWorldLeaders],
  ['mythology', genMythology],
  ['technology', genTechnology],
  // Wikidata-backed extras that merge maps into other packs
  ['us-state-capitals', async () => {
    // Thin re-export name so merge can find capitals under a pack-aligned id.
    const file = path.join(OUT_DIR, 'us-capitals.json');
    if (!fs.existsSync(file)) return writePack('us-state-capitals', 'US State Capitals', []);
    const j = JSON.parse(fs.readFileSync(file, 'utf8'));
    return writePack('us-state-capitals', 'US State Capitals', j.questions || []);
  }],
  ['celebrities', async () => {
    const rows = await sparql(`
      SELECT ?personLabel ?occLabel ?birth WHERE {
        ?person wdt:P106 ?occ .
        ?person wdt:P19 wd:Q30 .
        ?person wdt:P569 ?birth .
        ?occ wdt:P279* wd:Q482994 .   # actor/artist subclass tree (broad)
        FILTER(YEAR(?birth) > 1920)
        SERVICE wikibase:label { bd:serviceParam wikibase:language "en". }
      }
      LIMIT 80
    `);
    // Fall back to a small original celebrity-facts set if SPARQL is empty.
    const items = [
      ['Who played Jack in the 1997 film "Titanic"?', 'Leonardo DiCaprio', ['Brad Pitt', 'Johnny Depp', 'Tom Hanks']],
      ['Which singer is known as the "King of Pop"?', 'Michael Jackson', ['Elvis Presley', 'Prince', 'Freddie Mercury']],
      ['Who wrote and starred in the "Hamilton" musical?', 'Lin-Manuel Miranda', ['Stephen Sondheim', 'Andrew Lloyd Webber', 'Lin-Manuel Marquez']],
      ['Which comedian hosted "The Tonight Show" for decades?', 'Johnny Carson', ['Jay Leno', 'David Letterman', 'Conan O\'Brien']],
      ['Who is the British naturalist famous for "Planet Earth"?', 'David Attenborough', ['Jacques Cousteau', 'Jane Goodall', 'Steve Irwin']],
      ['Which actress starred as Katniss in "The Hunger Games"?', 'Jennifer Lawrence', ['Emma Stone', 'Scarlett Johansson', 'Emma Watson']],
      ['Who fronted the band Queen?', 'Freddie Mercury', ['Mick Jagger', 'Robert Plant', 'David Bowie']],
      ['Which director made "Jurassic Park" and "Schindler\'s List"?', 'Steven Spielberg', ['Martin Scorsese', 'Christopher Nolan', 'James Cameron']],
    ];
    const questions = items.map(([q, correct, ds]) => buildQuestion({ q, correctText: correct, distractors: ds, rng })).filter(Boolean);
    // Mix in a few SPARQL people if present.
    for (const r of rows.slice(0, 8)) {
      const name = val(r, 'personLabel');
      if (isQid(name)) continue;
      const q = buildQuestion({
        q: `Which famous American is known as ${name}?`,
        correctText: name,
        distractors: shuffle(rows.map((x) => val(x, 'personLabel')).filter((n) => n && n !== name && !isQid(n)), rng).slice(0, 3),
        rng,
      });
      if (q) questions.push(q);
    }
    return writePack('celebrities', 'Celebrities', questions);
  }],
];

async function main() {
  const only = process.argv.slice(2);
  console.log('Wikidata topics generator starting...');
  let total = 0;
  for (const [id, fn] of GENERATORS) {
    if (only.length && !only.includes(id)) continue;
    try {
      process.stdout.write(`  ${id}... `);
      const n = await fn();
      total += typeof n === 'number' ? n : 0;
    } catch (e) {
      console.log(`FAILED (${e.message.slice(0, 120)})`);
    }
  }
  console.log(`Wikidata topics generator done. ~${total} questions written.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

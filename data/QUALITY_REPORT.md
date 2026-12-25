# Quality pass report (feat/quality-pass)

Dedupe + schema/fact cleanup on the bundled question bank. Policy: drop junk
rather than ship volume. Surgical text/key fixes only; no mass rewrites.

Validator: `MIN_QUESTIONS_PER_PACK=20 node scripts/validate-packs.js`
(thin packs allowed down to 20 on this branch).

## Totals

| Metric | Count |
|--------|------:|
| Questions before | 3798 |
| Dropped (net) | 123 |
| Answer-key fixes | 34 |
| Text/choice fixes | 22 |
| Questions after | 3675 |

## Per-topic

| Topic | Dropped | Fixed (keys+text) | Left |
|-------|--------:|------------------:|-----:|
| us-history | 57 | 6 | 453 |
| us-geography | 28 | 4 | 306 |
| world | 1 | 17 | 536 |
| science-nature | 17 | 3 | 503 |
| entertainment | 12 | 25 | 865 |
| sports | 5 | 0 | 435 |
| food-drink | 3 | 1 | 177 |
| arts-letters | 0 | 0 | 200 |
| lifestyle-misc | 0 | 0 | 200 |

Notes:
- us-geography drop count is net (us-landmarks removed 40 stubs, restored 12
  verifiable ones with corrected keys → 28 net drops; pack left at 20).
- entertainment fixed count is mostly franchise answer keys (hp/sw/sh).

## Dedupe

Exact normalized question-text duplicates across packs (keep first / topical pack):

| Kept | Dropped | Fact |
|------|---------|------|
| philosophy/phi-014 | food-drink/fod-036 | Thus Spoke Zarathustra |
| philosophy/phi-013 | food-drink/fod-039 | Critique of Pure Reason |
| poetry/pot-006 | world-cuisines/wcu-013 | Leaves of Grass |

Near-dupes with high token overlap were almost all intentional distractors
(amendment numbers, rival names). No further deletions.

## Schema / unanswerable

- 22 year-in-name stubs dropped (`In what year did 1945 Greven… take place?`).
- No empty `q`, wrong `choices` length, or out-of-range `correct` remained.
- Duplicate/identical choices: none hard-failing; near-identical choices kept
  only where they are normal trivia distractors (e.g. 13th/14th Amendments).

## Encoding / typos (fixed)

Braslia→Brasília, Bogot→Bogotá, Yaound→Yaoundé, Lom→Lomé, Drer→Dürer,
Nrnberg→Nürnberg, Exupry→Saint-Exupéry (dropped from medicine as off-topic),
krna→króna, zoty→złoty, Sholder→Shoulder, "NOT apart of"→"NOT a part of".

## Franchise packs (hp / sw / sh) — light answer-key review

Original authored; **23/90 keys were wrong** (systematic off-by-index). Fixed:

- Harry Potter 6 (Diagon Alley, Dumbledore, Marauder's Map, Gringotts,
  House-elf, Hogwarts Express)
- Star Wars 11 (Yoda, Death Star, Boba Fett, Shmi, Coruscant, Sith, Padmé,
  green saber, Hoth, A New Hope, Cloud City)
- Superheroes 6 (Themyscira, Daily Bugle, Lasso of Truth, Lois Lane,
  Xavier Institute, Atlantis)

## Spot-check samples (5 per major topic)

| Topic | Fixed | Dropped | Notes |
|-------|------:|--------:|-------|
| us-history | 6 | 57 | ww1-002 Browning faith, ww1-006 Somme date, ww2-004/006/009/013 keys; rest is off-topic fill (chinchillas in war-of-1812, Rome/WWII in civil-war, etc.) |
| geography | 4 | 28 | unp-006/008/009/015 keys (AZ, UT, Zion 1919, Acadia 1919); us-landmarks stubs dropped |
| science | 3 | 17 | Dürer/Nürnberg text; art/weather/physics-computing off-topic dropped |
| entertainment | 25 | 12 | vid-012 Bill≠Zoey key; franchise keys; TV/games questions removed from movies |
| franchise | 23 | 0 | see above |

## Thin packs (min 20 on this branch)

| Pack | Count | Note |
|------|------:|------|
| us-landmarks | 20 | Was 48 Wikidata stubs; kept famous + verifiable only |
| us-civil-war | 24 | Off-topic fill removed |

All other packs are 25–80.

## PROVENANCE

OpenTDB / fill items were dropped (movies TV questions, physics computing,
history off-topic dumps, year-in-name Wikidata stubs). Per-pack source columns
in `PROVENANCE.md` describe the bulk import as of 2026-12-25 and are **pre-pass**;
`questionCount` in `categories.json` is the post-pass truth. See the quality-pass
note appended to PROVENANCE.md.

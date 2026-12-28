# QA Report — dork-diaries (retry)

File: `trivia-web/data/categories/dork-diaries.json`
Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5573 questions validated** (only warning is from the-big-bang-theory, out of scope). dork-diaries: clean.

## Per-pack summary

| pack | reviewed | edited | deleted | added |
|---|---|---|---|---|
| dork-diaries | 38 | 37 (25 full replacements, 12 fixes/rewrites) | 0 | 0 (bad questions replaced in place, ids preserved) |

## State found

The original pack was largely unusable: 11 questions had **wrong `correct` indices** (e.g. dd-002 keyed "Maps only", dd-005 keyed "A pilot", dd-036 keyed "Maxwell Diaries" instead of the real first-book title), most choices were joke fillers ("Space monsters", "Pirates", "A dragon", "Nope", "Only sons"), and ~15 questions were vague pseudo-questions ("What is the name of the band / music energy?", "What is the name of the crush storyline style?") with no verifiable answer. Giveaway layout was pervasive (correct answer always the longest, only detailed option).

## Material changes

| qid | issue | change |
|---|---|---|
| dd-001 | minor style | kept fact (author Rachel Renée Russell), reworded q, distractors now all real children's authors |
| dd-002 | wrong key + joke fillers | rewritten: diary-format question, correct index fixed to 2 |
| dd-003 | ok but loose distractors | rewritten q, distractors now all series characters |
| dd-004 | joke fillers ("Only pets") | rewritten with parallel character-pair choices |
| dd-005 | wrong key + joke fillers | rewritten: Brandon Roberts as Nikki's crush/school-paper photographer |
| dd-006 | joke fillers (Flying/Boxing) | rewritten: Nikki's talent = drawing/doodling, parallel distractors |
| dd-007 | wrong key + giveaway | rewritten: books look like a handwritten diary with doodles |
| dd-008 | joke choice ("Nikki Maxwell is the star") | replaced: Nikki's age at series start (14; 6 = Brianna's age distractor) |
| dd-009 | wrong key + joke fillers | replaced: scholarship tied to dad's extermination contract (verified via book 1 excerpt) |
| dd-010 | fact ok, choices fine | kept (Brandon Roberts, correct=2) |
| dd-011 | duplicate of dd-006 | replaced: school-wide art competition vs MacKenzie in book 1 (verified via Simon & Schuster) |
| dd-012 | near-duplicate distractor ("Mackenzie") | choices now all real series characters |
| dd-013 | ambiguous ("WCD Middle" vs full name) | rewritten: school name Westchester Country Day, invented-but-parallel distractors |
| dd-014 | fact ok, phrasing ("bug business") | tightened: dad is a bug exterminator (verified official site) |
| dd-015 | ok | kept Brianna, correct=2, B-name distractors |
| dd-016 | vague "diary brand style", wrong key | replaced: the clique's nickname, the CCPs (avoids Cute/Cool word-order ambiguity across sources) |
| dd-017 | vague "book cover style" | replaced: giant plastic cockroach on Mr. Maxwell's van (verified official site) |
| dd-018 | joke choices ("She is a teacher") | replaced: MacKenzie described as rich, popular queen bee |
| dd-019 | vague "first big event often" | replaced: Brianna's self-nickname "Madame Bri-Bri" (verified official site) |
| dd-020 | meaningless ("band / music energy"), wrong key | replaced: Brandon is the school-newspaper photographer (verified official site + Wikipedia) |
| dd-021 | meaningless ("art show / contest energy") | replaced: activity book presented as "book 3½" = How to Dork Your Diary (verified Wikipedia/official site) |
| dd-022 | vague ("diary's secret worry style"), wrong key | replaced: Brianna's puppet Miss Penelope (verified official site) |
| dd-023 | vague ("series format readers love") | replaced: book 15 takes Nikki to Paris (verified series list) |
| dd-024 | wrong key ("Lazy") + joke choices | replaced: ice-skating book = Not-So-Graceful Ice Princess |
| dd-025 | joke fillers ("The Cooking Club") | replaced: MacKenzie's best friend Jessica (verified Wikipedia/fandom) |
| dd-026 | meaningless ("family minivan / car energy"), wrong key | replaced: the plastic roach is named Max (verified Wikipedia + TV Tropes + fandom) |
| dd-027 | off-point ("book series for middle schoolers") | replaced: compared to Diary of a Wimpy Kid (publisher/marketing framing) |
| dd-028 | joke choices ("Nope", "Only sons") | replaced: illustrator is daughter Nikki Russell (verified Simon & Schuster) |
| dd-029 | vague ("diary date / entry style") | replaced: first published 2009 (verified Wikipedia/S&S) |
| dd-030 | joke fillers ("Armor", "Lab coats") | replaced: 2014 NAACP Image Award for Not-So-Happily Ever After (verified Wikipedia awards table) |
| dd-031 | joke choices ("Space romance", "Cooking love") | replaced: Brandon drums in Nikki's band in Not-So-Talented Pop Star (verified Wikipedia) |
| dd-032 | wrong key ("Pilot jokes") | replaced: title of book 5 = Not-So-Smart Miss Know-It-All |
| dd-033 | joke fillers ("A tiger", "A dragon") | replaced: Not-So-Bratty Little Sister centers on Brianna (2024) |
| dd-034 | joke fillers ("Pirate news") | replaced: Max Crumbly spin-off series (verified official site + Wikipedia) |
| dd-035 | joke fillers ("War", "Lecture") | replaced: the three friends work in the school library (verified Wikipedia) |
| dd-036 | **wrong key** ("Maxwell Diaries") | fixed: first book = Tales from a Not-So-Fabulous Life, correct index 1 |
| dd-037 | vague ("diary she actually writes in") | replaced: entries labeled with days/dates like "Tuesday, September 3" (verified book 1 excerpt) |
| dd-038 | wrong key (Brandon) | replaced: Brianna's best friend Amanda Hollister, MacKenzie's little sister (verified Wikipedia) |

## Verification sources

- dorkdiaries.com official site (Meet the Characters, book list)
- Simon & Schuster publisher page + book 1 excerpt PDF
- Wikipedia "Dork Diaries" (plot, characters, book list, NAACP award, spin-off)
- Dork Diaries fandom wiki + TV Tropes (supporting: roach named Max, Jessica Hunter)

## Could not fully verify

- None material. Two lower-confidence items, both cross-checked to at least two sources: the van roach's name "Max" (Wikipedia + TV Tropes + fandom) and Brandon's exact newspaper role (official site says "reporter and photographer"; Wikipedia says "photographer" — keyed answer says "photographer", which both support).

## Notes

- No deletions/additions: pack stays at 38 questions (within 25–80), all ids dd-001…dd-038 preserved.
- `correct` index distribution now 0:×9, 1:×11, 2:×12, 3:×6 — no positional giveaway; correct answers no longer stand out by length or specificity.

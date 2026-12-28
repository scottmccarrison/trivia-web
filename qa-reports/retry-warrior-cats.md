# Trivia Pack QA — retry-warrior-cats

Pack: `trivia-web/data/categories/warrior-cats.json` (Warrior Cats — Warriors cat-book series)

## Summary
- Questions reviewed: **50** (wrc-001 … wrc-050)
- Edited: **31**
- Deleted: **0**
- Added: **0**
- Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (6 warnings, all from other packs; 0 warnings for warrior-cats)**

All 50 questions are on-theme (Warriors book series). All keyed answers were checked for correctness; no answer was factually wrong, but many questions failed choice-quality / giveaway-layout criteria and were rewritten.

## Facts web-verified (warriorcats.wiki + official warriorcats.com + HarperCollins)
- "Fire alone can save our Clan" is the Into the Wild prophecy received by Spottedleaf (wrc-036) — confirmed.
- Highrock = the tall boulder the ThunderClan leader speaks from in the forest camp (wrc-048) — confirmed.
- Silverpelt = the Milky Way; Thunderpath = a road that monsters travel on (wrc-031, wrc-040) — confirmed via official glossary.
- ShadowClan forest territory described officially as "sparse pines and barren marshes" (wrc-018) — confirmed.
- Six books in The Prophecies Begin: Into the Wild → The Darkest Hour (wrc-043, wrc-050) — confirmed.
- Kittypet/loner/rogue glossary terms; Fourtrees as Gathering place — confirmed.

## Material changes

| pack | qid | issue type | change |
|---|---|---|---|
| warrior-cats | wrc-001 | answer layout | rotated choices; correct index 0→1 (Erin Hunter now at index 1) |
| warrior-cats | wrc-002 | answer layout | reordered choices; correct 1→3 (Clans) |
| warrior-cats | wrc-004 | joke distractors + weak stem | replaced "forest territories" non-question with "What is a domestic cat that lives with Twolegs called?" → A kittypet / A loner / A rogue / An elder |
| warrior-cats | wrc-005 | answer layout | reordered; correct 0→1 |
| warrior-cats | wrc-006 | answer layout | reordered; correct 1→2 |
| warrior-cats | wrc-007 | ambiguous stem | reworded to "Who normally succeeds a Clan leader when they die?" (deputy); distractors made lore-plausible |
| warrior-cats | wrc-008 | giveaway (correct far longer) | rebuilt as 4 parallel duty phrases; correct 3 |
| warrior-cats | wrc-009 | vague stem | reworded "spirits of dead Clan cats who live on in the stars"; choices kept parallel |
| warrior-cats | wrc-010 | joke distractors | rewrote to "How does a young cat's name change when it becomes a warrior?" with 4 parallel naming options |
| warrior-cats | wrc-011 | minor | stem clarified to "kittypet name"; choices reordered, correct 2 |
| warrior-cats | wrc-012 | giveaway (correct longer) | distractors lengthened to "Slate gray / Jet black / Pure white / Ginger orange" |
| warrior-cats | wrc-014 | giveaway (slash answer) | "The Moonstone / Moonpool" → "The Moonstone"; stem scoped to "in the forest"; distractors = real camp/forest places |
| warrior-cats | wrc-015 | ambiguous stem | "often featured" → "How many Clans live in the forest in the first series?"; numeric choices parallel, correct 2 |
| warrior-cats | wrc-016 | joke distractor ("Desert") | rebuilt with 4 real terrain descriptions (moorland / pine forest / riverbanks / broadleaf) |
| warrior-cats | wrc-017 | joke distractors | replaced "Desert hunting/Mountain climbing/City life" with plausible Clan skills |
| warrior-cats | wrc-018 | giveaway + joke distractors | split "Pine forest and a darker reputation" into clean territory question; official "sparse pines and barren marshes" |
| warrior-cats | wrc-019 | giveaway (correct much longer) | distractors rewritten to parallel full phrases; correct 3→1 |
| warrior-cats | wrc-020 | joke distractors + overlap with wrc-007 | rewrote to "What happens when a Clan leader loses their ninth life?" → "The leader dies" |
| warrior-cats | wrc-021 | giveaway + joke distractors | rebuilt: "The Clan's second-in-command" with parallel role distractors |
| warrior-cats | wrc-023 | unclear wording | "first series subtitle" → "What is the first Warriors story arc called?" |
| warrior-cats | wrc-025 | vague stem | "three siblings arc" → names Jayfeather, Lionblaze, Hollyleaf; arc choices unchanged |
| warrior-cats | wrc-027 | giveaway + joke distractors | rewrote code question with 4 parallel rules; answer "Kits must be defended by every Clan" (code rule: defend all kits, even from other Clans) |
| warrior-cats | wrc-028 | duplicate of wrc-019 (Fourtrees/Gathering) | replaced with elder question: "What is a Clan cat that has retired from warrior duties called?" |
| warrior-cats | wrc-029 | vague stem | reworded as "dark afterlife where wicked cats' spirits walk"; distractors = other real in-universe places |
| warrior-cats | wrc-031 | ambiguous distractor ("Monster paths") | replaced with "Silverpaths" (railroads, real term) and "Dirt tracks" |
| warrior-cats | wrc-032 | giveaway (correct longer) | rebuilt as 4 parallel camp-object descriptions |
| warrior-cats | wrc-034 | answer layout | reordered suffixes; correct 0→1 |
| warrior-cats | wrc-035 | answer layout | reordered suffixes; correct 0→2 |
| warrior-cats | wrc-036 | joke distractors | rewrote as "Which prophecy is central to the first Warriors series?" with "Four will become two" (genuine TNP prophecy) as tempting distractor |
| warrior-cats | wrc-038 | giveaway ("Nine lives" longer) | numeric choices only: Seven / One / Nine / Three |
| warrior-cats | wrc-039 | joke distractor ("The Cat Bible") | replaced with "The forest law / The clans' truce / StarClan's decree" |
| warrior-cats | wrc-047 | minor | stem "human town" → "human town or settlement"; distractor order fixed (correct now index 3) |
| warrior-cats | wrc-048 | vague stem | scoped to "In ThunderClan's forest camp…" |
| warrior-cats | multiple | answer-position distribution | rebalanced `correct` indexes across the pack: was [27,8,6,9] → now [13,14,13,10] (no giveaway of "answer is almost always A") |

## Questions left unchanged (verified correct and parallel)
wrc-003, 013, 022, 024, 026, 030, 033, 037, 040, 041, 042, 043, 044, 045, 046, 049, 050 — all factually right, four plausible parallel choices, on-theme.

## Unverified / notes
- Nothing material left unverified. Two deliberate judgment calls:
  - wrc-009 keeps "The Tribe" as a distractor (real in-universe "Tribe of Rushing Water" association) — short and parallel, judged acceptable.
  - wrc-029 uses "Sun-drown-place" as a distractor; it is a real but thematically distinct in-universe place, so it is plausible without being a second correct answer.

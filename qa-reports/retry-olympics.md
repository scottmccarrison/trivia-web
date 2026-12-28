# Trivia Pack QA — olympics (retry)

Pack: `trivia-web/data/categories/olympics.json` (25 questions)
Date: 2026-12-29

## Summary

| Metric | Count |
|---|---|
| Questions reviewed | 25 (all) |
| Questions edited | 20 |
| Questions kept as-is | 5 (oly-001, 008, 009, 011, 013) |
| Deleted | 0 |
| Added | 0 |
| Unverified | 0 |

Note: a previous review pass was interrupted; the file was still in a largely
pre-fix state (giveaway-length answers and joke fillers present throughout), so
every question was reviewed from scratch.

Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions
validated**. No errors and **no warnings for `olympics`** (the 4 remaining
warnings in the run are from `space`, `tennis`, `ted-lasso`, `the-big-bang-theory`
— other packs, out of scope). Correct-index distribution rebalanced to
`[7, 5, 6, 7]`; no choice-length giveaway remains (checked programmatically:
correct answer ≤ 1.35× the longest distractor in all 25 questions).

## Material changes

| Pack | qid | Issue type | What changed |
|---|---|---|---|
| olympics | oly-001 | style | Stem reworded to "How many interlaced rings make up the Olympic symbol?" Choices were already parallel; kept. |
| olympics | oly-002 | giveaway length | Correct answer "Blue, yellow, black, green, and red" was ~4× longer than distractors. Reframed to "Which of these colors does not appear among the five Olympic rings?" with 4 single-word colors (Orange). |
| olympics | oly-003 | style | "Summer Olympics" → "Summer Olympic Games"; choices made parallel (year intervals). Answer unchanged (every four years). |
| olympics | oly-004 | factually wrong + giveaway | Keyed answer "Every four years, offset from the Summer Games" is wrong — since 1994 the Winter Games are held in the same even year as the Summer Games. Replaced with "Which town hosted the first Olympic Winter Games in 1924?" → Chamonix (verified, olympics.com). Distractors: St. Moritz, Garmisch-Partenkirchen, Oslo. |
| olympics | oly-005 | style/parallel | Stem reworded; "Rome" → "Italy" (country, parallel with other choices). Answer Greece unchanged. |
| olympics | oly-006 | joke fillers + giveaway | Distractors were "Just Do It", "To Infinity and Beyond", "Win Forever" and the correct answer was much longer. Rewritten as "How is the motto 'Citius, Altius, Fortius' traditionally translated into English?" with four parallel three-word phrases → "Faster, Higher, Stronger". |
| olympics | oly-007 | joke fillers + giveaway | Distractors were "A lighthouse", "A campfire", "A candle". Replaced with "Where is the Olympic flame traditionally lit before each Games?" → Olympia, Greece (verified against the Nov 2025 Milano Cortina flame-lighting coverage). Distractors: Athens, Lausanne, Rome. |
| olympics | oly-008 | style | "What city hosted" → "Which city hosted … Summer Olympic Games". Answer London unchanged. |
| olympics | oly-009 | style | "What city hosted" → "Which city hosted". Stem already time-stable ("held in 2021"). Answer Tokyo unchanged. |
| olympics | oly-010 | giveaway length | Correct answer "Rio de Janeiro" was 2× the distractors. Reframed to "Which country hosted the 2016 Summer Olympic Games?" → Brazil; distractors Spain, Japan, Argentina (Spain and Japan were actual 2016 bid cities). |
| olympics | oly-011 | style | "What city hosted" → "Which city hosted". Answer Beijing unchanged. |
| olympics | oly-012 | ambiguity | "What sport is NOT typically a Summer Olympic sport?" — "typically" was a hedge (ice hockey was on the Summer programme in 1920). Reworded to "Which of these sports is contested at the Winter Games rather than the Summer Games?" |
| olympics | oly-013 | style | Stem reworded to "Which Winter Olympic sport is played with skates and a puck?" Choices unchanged. |
| olympics | oly-014 | parallel + style | "Hockey" → "Ice hockey" (parallel specificity); stem expanded to mention granite stones. Answer Curling unchanged. |
| olympics | oly-015 | giveaway length | "About 26.2 miles (42.195 km)" was far longer than "100 meters"/"1 mile"/"10 kilometers". Rewritten as "What is the official distance of the Olympic marathon?" with four parallel kilometre figures → 42.195 km. |
| olympics | oly-016 | off-theme + trivial | "What race is 100 meters?" → "A sprint" was generic athletics, barely Olympic. Replaced with "In which year did the women's 100 m first become an Olympic event?" → 1928 (Amsterdam; verified via Olympedia/Olympics.com). Distractors 1900, 1936, 1952. |
| olympics | oly-017 | off-theme + giveaway | "What is a relay race?" was generic, and the keyed answer was much longer than the distractors. Replaced with "Which country won the men's 4 x 100 m relay gold medal at the Tokyo 2020 Olympics?" → Italy (verified; Great Britain originally 2nd and later DQ'd, so the distractors Jamaica/Great Britain/United States are genuinely tempting). |
| olympics | oly-018 | distractor quality | Swimming/Fencing/Rowing were weakly related to apparatus work. Now "Modern pentathlon, Diving, Fencing, Gymnastics". Answer Gymnastics unchanged. |
| olympics | oly-019 | joke fillers + giveaway | Answer "Rowing, canoe, and kayak events" much longer; distractors Cricket/Baseball/Golf were poor. Replaced with "Over what distance are Olympic rowing races contested?" → 2,000 metres (verified: World Rowing rules & olympics.com). Distractors 1,500 / 4,000 / 5,000 m. |
| olympics | oly-020 | giveaway length | "Housing for athletes during the Games" longer and more detailed than distractors. All four choices rewritten as parallel noun phrases. |
| olympics | oly-021 | time-sensitivity + giveaway | "…(as of recent tallies)" hedge and "Michael Phelps (swimming)" carried a giveaway qualifier. Now "Who has won the most Olympic gold medals in Olympic history?" with four parallel athlete names → Michael Phelps (23 golds, record stands). |
| olympics | oly-022 | distractor quality | Choices "Swimming / Gymnastics / Boxing / Sprint running" were not the same kind of thing as the answer. Now "Which events did Usain Bolt win individual Olympic gold medals in?" with four parallel event pairs → the 100 m and 200 m sprints. "Individual" deliberately excludes the 4×100 m relay, whose 2008 gold was later stripped. |
| olympics | oly-023 | joke fillers + giveaway | Distractors were "A city", "A mascot", "A type of medal". Rewritten with four parallel definitional choices; correct shortened to "A multi-sport event for athletes with disabilities". |
| olympics | oly-024 | time-sensitivity + giveaway | "What city will host the 2028 Summer Olympics?" (future tense) → time-stable "Which city was awarded the 2028 Summer Olympic Games?" → Los Angeles. Distractors changed to San Francisco, Toronto, Madrid (comparable city-name length). |
| olympics | oly-025 | style | "What country hosted" → "Which country hosted". Choices unchanged; answer Greece. |

## Fact checks performed (web-verified)

- Chamonix, France hosted the first Olympic Winter Games in 1924 (recognised retroactively by the IOC in 1926) — olympics.com / IOC.
- The Olympic flame is traditionally lit at Olympia, Greece (Temple of Hera, parabolic mirror) before each Games — olympics.com, CONI, EOC coverage of the Milano Cortina 2026 lighting, Nov 2025.
- The Winter and Summer Games were held in the same year until 1992; separate cycle since 1994 — IOC. This is why the original oly-004 answer was wrong.
- Marcell Jacobs (ITA) won the Tokyo 2020 men's 100 m, ahead of Fred Kerley and Andre De Grasse — olympics.com / World Athletics.
- Italy won the Tokyo 2020 men's 4×100 m relay in 37.50 (Canada and China were promoted after Great Britain's disqualification) — olympics.com / Olympedia / Wikipedia.
- Women's 100 m debuted at the Amsterdam 1928 Olympics, won by Betty Robinson (USA) — Olympedia / olympics.com.
- Olympic rowing is contested over 2,000 metres — World Rowing Rules of Racing; olympics.com sport page.

## Questions I could not confidently verify

None. Every keyed answer in this pack was either already well-established common
knowledge (Olympic rings, host cities 2008–2020, ancient/modern Games in Greece,
Phelps, Bolt, Paralympics, LA 2028) or explicitly web-verified above. One item to
note rather than flag: oly-021 ("most Olympic gold medals") is technically a
"current record holder" question, but the record belongs to a retired athlete
and has stood since 2016, so it was phrased as "in Olympic history" rather than
rewritten.

## Other observations (not actioned, out of scope)

- oly-008/009/010/011 are four consecutive near-identical "Which city hosted
  the <year> Summer Olympics?" stems. They are distinct facts and valid, but the
  pack leans on host-city questions; a future pass could diversify.
- oly-016 and oly-017 both draw on the athletics sprint programme; kept because
  they test different things (event history vs. a specific final result).

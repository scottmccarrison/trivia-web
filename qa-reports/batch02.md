# Trivia Pack QA — Batch 02

Packs: `trivia-web/data/categories/sports-general.json`, `trivia-web/data/categories/us-states.json`

## Summary per pack

| pack | reviewed | edited | deleted | added |
|---|---|---|---|---|
| sports-general.json | 80 | 16 | 0 | 0 |
| us-states.json | 80 | 12 | 0 | 0 |

Validator: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (0 warning(s))**. Both packs remain at 80 questions (within 25–80), all ids preserved, JSON stays 2-space pretty-printed.

Pre-edit automated scans run: exact + near cross-pack duplicate scan (all 161 packs) — **no cross-pack duplicates involving either assigned pack**; within-pack duplicate-choice / artifact / giveaway-length scans. All findings below were manually re-verified question by question; every question in both packs was reviewed for theme fit, answer correctness, and choice quality.

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| sports-general | spo-007 | ambiguity / style | "completing a hole in one stroke under par" misreads as hole-in-one; reworded to "the term for finishing a hole one stroke under par". Answer Birdie correct. |
| sports-general | spo-010 | choice quality + time-sensitivity | "won a record seven" is now shared with Hamilton; "German" qualifier made Senna/Alonso/Clark trivially eliminable (nationality giveaway). Reworded to "has won the most World Championships" (time-stable among Germans) and replaced distractors with German drivers (Vettel, Rosberg, Ralf Schumacher). Correct stays Michael Schumacher. |
| sports-general | spo-024 | style | Awkward wording "pass in all time NFL passing yards"; reworded to "Whose all-time NFL passing yards record did Drew Brees break in 2018?". Answer Peyton Manning correct (Brees passed Manning, Oct 2018). |
| sports-general | spo-029 | ambiguity (two defensible answers) | "Which MLB franchise is the oldest, dating back to 1871?" — Braves (1871) and Cubs (1870 club claim) are both defensible; Reds claim 1869. Replaced with unambiguous question keeping id: "Which two cities did the Braves franchise call home before moving to Atlanta?" — choices are city pairs (Boston and Milwaukee = correct); removes the contested "oldest" claim. |
| sports-general | spo-031 | style | Removed "Which of the following"; reworded to "Which pitcher won the National League Rookie of the Year award for the 2013 season?". Answer Jose Fernández correct. |
| sports-general | spo-043 | choice quality (nationality giveaway) | Question says "Brazilian footballer" but distractors Maradona (Argentine) and Zidane (French) are eliminable on nationality. Replaced with Brazilian footballers Ronaldo / Romario / Zico; "O Rei" = Pele remains unambiguous. |
| sports-general | spo-044 | typo | "World Constructor's Championship" → "World Constructors' Championship". Fact (Mercedes, 3rd in a row 2014–16) correct. |
| sports-general | spo-049 | choice quality | Distractor "John Anderson" is not a notable NASCAR driver (junk option). Replaced with Dale Jarrett (won Daytona 500 in 1996 and 2000 — genuinely tempting). Answer Dale Earnhardt (his only Daytona 500 win, Feb 1998) correct. |
| sports-general | spo-051 | theme fit / style | "Which soccer team won the 2015 Copa America championship?" with country-name choices is mismatched; reworded to "Which country won the 2015 Copa America?". Answer Chile correct. |
| sports-general | spo-055 | choice quality (giveaway layout) | Correct choice "84.39 m" was the only precise number in meters, mixed units. Reworded question slightly and rebuilt parallel all-meter choices: 84.39 m (correct), 92.29 m, 100 m, 115.61 m (curve length — tempting). Correct index moved 1→0. Fact verified: standard 400 m track = 2×84.39 m straights + 2×115.61 m curves (lane-1 measure radius 36.8 m). |
| sports-general | spo-058 | choice quality (giveaway layout, flagged by scan) | Correct choice (54 chars) much longer than distractors (24–31). Rebuilt parallel-length reasons: "To block free views from the street" (correct) vs "To make home runs harder to hit / To display more advertisements / To add rows of extra seating". Fact web-verified (MLB.com, Boston.com, Britannica: original wall built to stop free viewing from Lansdowne Street). |
| sports-general | spo-063 | style | Removed "Which of the following"; reworded to "Which sport is not part of a triathlon?". Answer correct. |
| sports-general | spo-065 | style / clarity | Confusing wording "beat in the semi-final stage to win in the 1966 World Cup final"; reworded to "Which team did England defeat in the semi-final of the 1966 World Cup?". Answer Portugal correct (England beat Portugal 2–1; final vs West Germany is spo-059 — different fact, kept). |
| sports-general | spo-067 | typo | "Paris Saints-Germain" → "Paris Saint-Germain". Answer Sunderland FC correct. |
| sports-general | spo-070 | grammar | "Which of these NHL teams have never moved" → "has never relocated since its inception". Answer St. Louis Blues correct (Devils/Hurricanes/Stars all relocated). |
| sports-general | spo-075 | choice quality (giveaway layout, flagged by scan) + ambiguity | Correct choice "6 (win by two)" was the only choice with detail. Replaced question with unambiguous "In standard tennis scoring, what is the minimum number of games a player must win to take a set?" and parallel choices 4/5/6/7, correct=2 (6; minimum is unambiguous — 7 only occurs in tiebreak sets, short-set formats excluded by "standard tennis scoring"). |
| us-states | ust-001 | answer correctness | `correct` was 0 → "Madison"; capital of Alabama is "Montgomery" at index 1. Fixed correct index 0→1. (Found via full capitals-table cross-check.) |
| us-states | ust-002 | style | "Appalachia region" → "Appalachian region". Claim (West Virginia only state entirely within the Appalachian region) verified correct. |
| us-states | ust-004 | typo / factual distractor | "Braxton County, Virgina" → "Braxton County, West Virginia" (fixes typo and a non-existent location — Braxton County is in WV, so the distractor is now real and plausible). Answer Fairfax County, Virginia correct (Colchester Overpass / Bunny Man Bridge). |
| us-states | ust-005 | data artifact | Choice "Q29445" (leaked Wikidata QID) → "Juneau" (the capital of Alaska, as the question requires). correct=3 kept. |
| us-states | ust-008 | data artifact | Distractor "Q29445" → "Helena". Answer Phoenix correct. |
| us-states | ust-010 | answer correctness | `correct` was 0 → "Oklahoma City"; capital of Arkansas is "Little Rock" at index 2. Fixed 0→2. |
| us-states | ust-011 | answer correctness | `correct` was 3 → "MD"; postal abbreviation for Arkansas is "AR" at index 2. Fixed 3→2. |
| us-states | ust-016 | data artifact | Distractor "Q29445" → "Dover". Answer Hartford correct. |
| us-states | ust-018 | data artifact + answer correctness | Answer slot was "Q29445" with correct=3; capital of Delaware is "Dover" at index 2. Replaced artifact with "Concord", fixed correct index 3→2. |
| us-states | ust-042 | data artifact | Distractor "Q29445" → "Trenton". Answer Annapolis correct. |
| us-states | ust-052 | data artifact | Distractor "Q29445" → "Bismarck". Answer Jefferson City correct. |
| us-states | ust-065 | data artifact (question text) | "Q29445 is the capital of which U.S. state?" → "Juneau is the capital of which U.S. state?". Answer Alaska (index 1) correct. |

## Notes / observations (no change made)

- **us-states reverse pairs**: ust-064…ust-080 ask "X is the capital of which state?" for the same city↔state pairs already tested forward in ust-001…ust-036 (17 inverse pairs). They pass every check in the brief (on-theme, correct after fixes, parallel plausible choices) and are different questions (different answers), so per the brief they were kept. Flagging for the pack owner in case intra-pack fact-pair redundancy is unwanted; replacing the 17 reverse questions with coverage of the states from New Mexico to Wyoming (currently uncovered) would be the natural diversification if desired.
- **Cross-pack duplicates**: scan of all 161 packs found no exact or near-exact duplicate questions involving sports-general or us-states (one near-match was a false positive: "players on the field in baseball" vs "…in a soccer match" in general-knowledge.json — different facts, different packs' own themes).
- Both packs: no joke/absurd outliers, no "all/none of the above", no duplicate choices, no answer embedded in question text (apart from those fixed), all questions end in "?".

## Questions not confidently verified

None left unresolved. Verification details:

- **spo-058 (Fenway Green Monster)** — web-verified via MLB.com (Cut4), Boston.com, Britannica: original 1912 wall was built to prevent non-paying spectators watching from Lansdowne Street.
- **spo-029 (oldest MLB franchise, original wording)** — first web search for the contested "oldest franchise" claims returned HTTP 429; rather than rely on either the Braves-1871 or Cubs-1870 claim, the question was rewritten to the unambiguous Braves city-history fact (Boston 1871–1952 → Milwaukee 1953–1965 → Atlanta 1966–), which is uncontested.
- **spo-055 (84.39 m)** — verified by geometry: standard 400 m track = 2×84.39 m straights + 2×115.61 m curves with lane-1 measure radius 36.8 m → exactly 400.00 m.
- Remaining factual claims (Lakers 32 NBA Finals appearances, 2013 NL ROY José Fernández, Super Bowl III Jan 1969, Seth Rollins 2019 Royal Rumble, Dale Earnhardt 1998 Daytona 500, Porsche 2016 Le Mans, Mazda 787B 1991, Navratilova 9 Wimbledon singles titles, 2018 WC host cities excluding Vladivostok, Brees passing Manning in 2018, England's 1966 semi vs Portugal, 84.39 m straight, capitals/abbreviations in us-states) are high-confidence standard facts; web re-verification was attempted but the search API returned HTTP 429 on follow-up calls, so they were accepted from knowledge rather than re-searched. The entire us-states pack was additionally cross-checked programmatically against a full 50-state capital/abbreviation table (0 mismatches after edits).

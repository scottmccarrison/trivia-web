# QA Report — tennis.json (retry review)

Pack: `trivia-web/data/categories/tennis.json` ("Tennis")
Validator: `node trivia-web/scripts/validate-packs.js` → **OK** (161 packs / 5573 questions; zero errors and zero warnings for `tennis`).

## Counts

| Metric | Value |
|---|---|
| Questions reviewed | 25 pre-existing (all of them) + 7 newly written = 32 final |
| Edited | 25 (every pre-existing question; 14 had material text/choice fixes, all had answer-position rebalance) |
| Deleted | 0 |
| Added | 7 (ten-026 … ten-032) |

Theme fit: all 32 questions are unambiguously about tennis (rules/scoring, Grand Slams, players, records, history). No off-theme items found.

## Issue types found

1. **Answer-position giveaway (whole-pack)** — 17 of 25 questions had the correct answer at index `0` (distribution `[17,3,3,2]`); the validator itself warned about it. Every question's choice order was rebalanced; final distribution `[6,9,10,7]` across indices 0-3, no tennis warnings remain.
2. **Length giveaway** — correct choice noticeably longer/more detailed than distractors in several items; choices rewritten to parallel length and specificity.
3. **Weak/absurd distractors** — numeric or joke-ish fillers replaced with tempting, topically real options.
4. **Near-duplicate questions** — `ten-024` (forehand) and `ten-025` (backhand) were mirror-image definitions; `ten-025` was repurposed to a records question.
5. **Thin coverage** — the pack was 25 pure rules/definition questions with zero player or record content despite the pack brief; 7 questions added to cover Grand Slam history, players and records.

## Material changes

| Pack | QID | Issue type | Change |
|---|---|---|---|
| tennis | all 25 | Giveaway layout (answer index 0 bias) | Choice order rewritten so the keyed answer falls at indices 0/1/2/3 evenly; wording otherwise preserved |
| tennis | ten-001 | Style | "How many players in a singles match?" → "How many players compete in a singles match?" |
| tennis | ten-002 | Style | "How many players in a doubles match?" → "How many players are on court in a doubles match?" |
| tennis | ten-005 | Weak distractor | Distractor "Love" (nonsense in this context) → "Deuce again" |
| tennis | ten-006 | Ambiguity hedge | "How many games are needed to win a standard set?" → "How many games are normally needed to win a standard set?" (covers the two-game-margin/tiebreak caveat) |
| tennis | ten-011 | Length giveaway | Choices rebuilt: "A serve the receiver never touches" no longer the only long option ("A serve that must be replayed" / "A volley struck at the net" / "A double fault on second serve") |
| tennis | ten-012 | Length giveaway | Keyed answer tightened "Two missed serves in a row" → "Two faults in a row" (precise ITF wording, now same length as distractors) |
| tennis | ten-013 | Weak distractors / length giveaway | One-word fillers "A serve / A lob / A slice" → "A serve to start the point / A lob over the opponent / A slice with backspin" |
| tennis | ten-016 | Minor length imbalance | Choices rebalanced; keyed answer "A point that could win the returner the game" now has same-length distractors |
| tennis | ten-018 | Absurd distractors | "About 6 feet / About 1 foot / About 10 feet" → "About 4 feet / About 5 feet / About 2 feet"; question reworded "How high is the tennis net at its centre?" (correct: ~3 ft / 0.914 m at the centre, 3 ft 6 in at the posts) |
| tennis | ten-020 | Ambiguous distractor + style | Distractor "A serve that misses the box and is retaken" (arguably true of a first serve) → "A serve that misses the service box"; question prefixed "In tennis, what is a let?" |
| tennis | ten-022 | Question/answer mismatch | "How many sets do men usually play…?" → "How are men's singles matches played at Grand Slam tournaments?" (matches "Best of five sets") |
| tennis | ten-023 | Question/answer mismatch | Same rewording for women's singles (answer "Best of three sets") |
| tennis | ten-025 | Duplicate content | Was "What is a backhand?" — a mirror duplicate of ten-024 — replaced in place with "Who is the only player to win two calendar Grand Slams in singles?" → Rod Laver (verified) |
| tennis | ten-026 | Added | "Who became the first player to achieve the Golden Slam in 1988?" → Steffi Graf (verified) |
| tennis | ten-027 | Added | "Which Grand Slam was the first to admit professionals, in 1968?" → The French Open (verified) |
| tennis | ten-028 | Added | "Rod Laver completed his second calendar Grand Slam in which year?" → 1969 (verified; distractor 1962 = his first, tempting) |
| tennis | ten-029 | Added | "The Wimbledon Championships are held at which club?" → The All England Club; all four options are real tennis clubs (Queen's, West Side, Kooyong) so no length giveaway |
| tennis | ten-030 | Added | "In tennis slang, what is a set won 6-0 called?" → A bagel (distractors "A breadstick", "A shutout", "A clean sheet" are parallel) |
| tennis | ten-031 | Added | "How many points must a player reach to win a standard tiebreak, with a two-point margin?" → Seven (margin placed in the stem so all four choices are single words) |
| tennis | ten-032 | Added | "Who won the men's singles Olympic title at the London 2012 Games, held at Wimbledon?" → Andy Murray (time-stable, same-category distractors) |

Facts confirmed correct as keyed (no change to the answer itself): singles = 2 players, doubles = 4, 40-40 = deuce, love = zero, point after deuce = advantage, standard set = 6 games, Grand Slam = one of the four majors, French Open = clay, Wimbledon = grass, US + Australian = hard courts, ace, double fault, volley, lob, tiebreak at 6-6, break point = returner can win the game, Australian Open = Melbourne, foot fault, let, calendar Grand Slam = all four majors in one year, men's Slams = best of five, women's Slams = best of three, forehand = dominant side.

## Web-verified

- Rod Laver is the only player (male or female) to win two calendar Grand Slams — 1962 as an amateur and 1969 as a professional — Don Budge did it once (1938). Sources: ATPTour.com bio, International Tennis Hall of Fame, Britannica, Tennis Australia.
- Steffi Graf completed the first (and still only) calendar-year Golden Slam in 1988: Australian Open, French Open, Wimbledon, US Open plus Olympic singles gold in Seoul. Sources: Olympics.com (IOC), WTA, Guinness World Records.
- The 1968 French Open (27 May – 9 June, Roland Garros) was the first Grand Slam tournament of the Open era and the first to admit professionals. Sources: Guinness World Records, Wikipedia, Rolandgarros.com, ATP Tour, WTA.

## Not web-verified (search API returned HTTP 429 mid-run)

Stated from general knowledge rather than a live source; all are standard, stable trivia facts, but a second pair of eyes could confirm:

- Tennis net height ≈ 3 ft (0.914 m) at the centre, 3 ft 6 in (1.07 m) at the posts — ten-018.
- Wimbledon is held at the All England Lawn Tennis and Croquet Club — ten-029.
- Andy Murray beat Roger Federer for the London 2012 Olympic men's singles gold at the All England Club — ten-032.
- "Bagel" = a set won 6-0; "breadstick" = 6-1 — ten-030.
- Standard tiebreak = first to 7 points with a 2-point margin — ten-031.

## Out-of-scope note

`trivia-web/data/categories.json` carried `"questionCount": 25` for the tennis entry, and the validator errors on any mismatch with the file. Because this review raised the pack to 32, **only the tennis entry's `questionCount` field was bumped 25 → 32** (no other pack or field touched) so the validator stays green. If the owning batch process regenerates `categories.json`, that line is the only thing it needs to reproduce.

At the moment of writing, the validator reports one unrelated error in `ted-lasso` (`index questionCount 25 != actual 28`) and warnings for `ted-lasso` / `the-big-bang-theory` — those packs are being edited concurrently by other reviewers and were deliberately left untouched here. The `tennis` pack itself produces no errors and no warnings.

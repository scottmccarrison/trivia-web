# Trivia Pack QA — Batch 27

Reviewed: 2026-12-29. Packs: friends, full-house, general-knowledge, golf, gravity-falls, hockey
(25 questions each, 150 total). All packs kept at 25 questions; no ids changed; schema unchanged.

## Per-pack totals

| pack | reviewed | edited | deleted | added |
|---|---|---|---|---|
| friends.json | 25 | 22 | 0 | 0 |
| full-house.json | 25 | 24 | 0 | 0 |
| general-knowledge.json | 25 | 1 | 0 | 0 |
| golf.json | 25 | 24 | 0 | 0 |
| gravity-falls.json | 25 | 19 | 0 | 0 |
| hockey.json | 25 | 22 | 0 | 0 |

"Edited" includes answer-index fixes, question rewrites, and choice-set rewrites. No questions were
deleted or added (each pack was already at the 25-question floor, so off-theme/duplicate items were
**replaced in place** with new on-theme questions keeping the original id).

Global pass applied to all six packs: correct-answer slots were rebalanced by rotating the choice
arrays (content untouched, ids untouched). The validator previously warned that correct index 0
dominated (`[24,0,0,1]` in golf); every pack now sits at ~6/6/7/6 per slot and the validator runs
with **0 warnings**.

## Material changes

| pack | qid | issue type | what I changed |
|---|---|---|---|
| friends | frd-001 | style | Reworded "main friends are in the group" → "How many friends make up the main group?" |
| friends | frd-002 | choice quality | Replaced weak distractor with "Mark Robinson" (Rachel's coworker Ross was jealous of) |
| friends | frd-004 | giveaway layout | "Paleontologist (dinosaur scientist)" vs 1-word distractors → four parallel science jobs (Archaeologist / Geologist / Marine biologist / Paleontologist) |
| friends | frd-005 | giveaway + absurd distractors | "Cooking and cleaning / chef" + "Farming/Flying" → "What is Monica Geller's profession?" with four real sitcom jobs |
| friends | frd-007 | choice quality | Distractors became other friends' professions (Chef / Advertising executive / Fashion buyer) instead of Doctor/Lawyer |
| friends | frd-008 | giveaway + unanswerable phrasing | "Pizza and sandwiches (he loves food)" → "What food is Joey famously unwilling to share?" with four parallel foods (answer: sandwiches) |
| friends | frd-009 | absurd distractors | Pilot/Judge/Firefighter → plausible NYC jobs incl. her later Bloomingdale's job |
| friends | frd-010 | giveaway layout | Correct choice was 3× longer → four parallel hobbies |
| friends | frd-011 | choice quality | Distractors now all children's-song titles (tempting for Phoebe) instead of Let It Go/Yellow Submarine |
| friends | frd-013 | duplicate of frd-002 | Rewrote to "Who does Ross marry in London?" (Emily) — distractors Julie/Mona/Janice |
| friends | frd-015 | correctness/wording | Ross says "**We** were on a break" → reworded and made all four choices catchphrases |
| friends | frd-016 | **wrong answer index** | `correct` pointed at "Turn!"; Pivot! is index 1 → fixed |
| friends | frd-017 | choice quality | "Cool beans" → "Dy-no-mite!" so all four are real sitcom catchphrases |
| friends | frd-018 | giveaway layout | "The Central Perk manager who loves Rachel" → four parallel roles in the group's world |
| friends | frd-019 | absurd distractors | train/boat/bus → four plausible spots inside Central Perk |
| friends | frd-020 | giveaway layout | "Statistical analysis and data reconfiguration" → four parallel office jobs, answer "Data processing and analysis" |
| friends | frd-023 | **wrong answer + ambiguity** | Marked "Apartment 19" correct, but the girls' apartment is 20 for nearly the whole run → replaced with unambiguous "What pets do Joey and Chandler keep?" (a chick and a duck) |
| friends | frd-024 | off-quality/vague | "What do the friends do together a lot?" with absurd choices → replaced with "What soap opera does Joey act in?" (Days of Our Lives) |
| full-house | fhs-001 | answer in question | "Who is the widowed dad / Danny Tanner?" → "Who is the widowed father of the three Tanner girls?" |
| full-house | fhs-002 | giveaway + off-show distractor | "Alex and Haley" (Modern Family) and two-name options → four orderings of D.J./Stephanie/Michelle |
| full-house | fhs-003 | duplicate of fhs-021 | Rewrote to "What is Uncle Jesse's full name?" (Jesse Katsopolis) |
| full-house | fhs-004 | duplicate of fhs-022, answer index | Rewrote to Danny's best friend who moves in (Joey Gladstone); index corrected |
| full-house | fhs-005 | specificity mismatch | First-name distractor "Rebecca" → four full character names |
| full-house | fhs-006 | giveaway layout | "Rebecca Donaldson (Becky)" → "Who does Uncle Jesse marry?" with four women from the show |
| full-house | fhs-008 | absurd distractors | Farming/Cooking/Sports → "Which pair of twins played Michelle Tanner?" (incl. the real Nicky & Alex actors as a trap) |
| full-house | fhs-009 | choice quality | Catchphrase distractors are now the other Full House catchphrases (You got it, dude! / Cut it out! / Have mercy!) |
| full-house | fhs-010/011/012 | giveaway + absurd distractors | Rewrote Danny/Jesse/Joey job questions with four plausible professions each (the other adults' jobs as traps) |
| full-house | fhs-013 | absurd distractors | tent/boat/space station → "What kind of home do the Tanners live in?" four house types |
| full-house | fhs-014 | off-theme/vague | "What is one classic family show idea?" (a war / a space adventure) → "What instrument does Uncle Jesse famously play?" (electric guitar) |
| full-house | fhs-015 | giveaway + absurd distractors | "D.J.'s pets" → four plausible relations; answer "Jesse and Becky's twin sons" |
| full-house | fhs-016 | giveaway layout | Long correct choice → four parallel family roles |
| full-house | fhs-017 | absurd distractors | "Only poetry / Only silence / Only sports" → four plausible entertainer skills |
| full-house | fhs-018 | absurd distractors | War drama/Horror/Sports show → Late-night talk show / Family sitcom / Prime-time soap opera / Game show |
| full-house | fhs-019 | duplicate of fhs-001 | Rewrote to "What was the name of Danny's late wife?" (Pamela) |
| full-house | fhs-020 | duplicate of fhs-010 | Rewrote to D.J.'s boyfriend she later marries in Fuller House (Steve Hale) |
| full-house | fhs-021 | duplicate of fhs-003 | Rewrote to "What is the name of Jesse's band?" (Jesse and the Rippers) |
| full-house | fhs-022 | duplicate of fhs-004 | Rewrote to the family dog Comet |
| full-house | fhs-024 | duplicate of fhs-007 | Rewrote to "What morning show does Danny Tanner host?" (Wake Up, San Francisco) |
| full-house | fhs-025 | **ambiguity** | "youngest Tanner" is arguably Nicky/Alex → "youngest of the three Tanner daughters"; joke distractor "Pammy" replaced with Kimmy |
| general-knowledge | gkn-001 | **wrong answer index** | "Closest to the Sun" pointed at Earth; Mercury is correct → index fixed |
| golf | glf-002/003/004 | giveaway layout | Correct choices were wordy ("One stroke under par on a hole") → all four choices now the same short form (One/Two/Three under/over par, Even par) |
| golf | glf-005 | weak distractors | "The tee / The hole number" → four plausible definitions |
| golf | glf-006 | choice quality | Distractors were unrelated score terms → four comparable hole outcomes |
| golf | glf-007 | **ambiguity** | "What is the tee?" (peg vs teeing area) → "Where does a golfer play the first stroke of each hole?" |
| golf | glf-008 | absurd distractors | fence/tree → four hazard types |
| golf | glf-009/010/011/012 | giveaway layout | Definition choices made parallel and of equal length |
| golf | glf-013/014 | choice quality | Club-purpose questions rebuilt so all four choices are club actions |
| golf | glf-015 | **munged question** | "What is a birdie putt / what does 'under par' mean?" → "What does it mean to finish a hole under par?" |
| golf | glf-016 | awkward phrasing | "What tournament is often called the 'Masters'?" → "Which major championship is played each year at Augusta National?" |
| golf | glf-019 | giveaway layout | Scramble answer was much longer → four parallel format descriptions (scramble / stroke play / foursomes / worst-ball) |
| golf | glf-020/024/025 | giveaway layout | mulligan / playoff / caddie choices rewritten to equal length, golf-plausible |
| golf | glf-021/022 | giveaway layout + precision | Slice & hook: right/left answers now matched in wording and length, handedness kept explicit |
| golf | glf-023 | weak distractors | "The trophy only / The bunker" → four things found on a hole (incl. flagstick trap) |
| gravity-falls | grv-001 | answer in question | "What town is Gravity Falls set in?" → "In which US state is the town of Gravity Falls located?" (answer no longer echoes the title) |
| gravity-falls | grv-003 | giveaway + absurd distractors | pilot/chef/teacher → "What is Grunkle Stan's relation to Dipper and Mabel?" four family relations |
| gravity-falls | grv-004 | absurd distractors | stadium/school/hospital → four plausible in-world buildings |
| gravity-falls | grv-006 | absurd distractors | bake bread/build cars → four plausible summer goals |
| gravity-falls | grv-007/008 | absurd distractors | mayor/coach/principal → in-world jobs (Greasy's Diner waitress, librarian, deputy) |
| gravity-falls | grv-009 | absurd distractors | Homework/Recipes only/Car logs → four plausible journal contents |
| gravity-falls | grv-010 | duplicate of grv-004 | Rewrote to Lil' Gideon's attraction, The Tent of Telepathy |
| gravity-falls | grv-011 | absurd/punny distractors | Tax/Zip/Dress codes → four plausible end-credit contents |
| gravity-falls | grv-012 | off-theme | "Where is Oregon?" (Mars/Australia/Egypt) → "How long do Dipper and Mabel stay in Gravity Falls at the start?" |
| gravity-falls | grv-013 | vague/off-quality | "What do Dipper and Mabel learn?" (To cheat / To hide) → "Who is the child psychic who rivals the Mystery Shack?" (Gideon Gleeful) |
| gravity-falls | grv-014 | vague + absurd distractors | Math/Cooking/Sports → "What does Dipper wear on his head?" |
| gravity-falls | grv-015 | duplicate of grv-003/004 | Rewrote to Mabel's pig Waddles |
| gravity-falls | grv-021 | giveaway layout | "A triangle / eye in a triangle" → four parallel shapes |
| gravity-falls | grv-024 | **unverifiable / ambiguous** | "What does Soos love besides the Mystery Shack?" — "Video games" is not a clearly established canon fact → replaced with "What is the name of the merman Mabel falls for?" (Mermando) |
| gravity-falls | grv-025 | specificity mismatch | "North" → "Northwest" (Pacifica's family) so all four are in-world surnames |
| hockey | hck-002 | wording | Clarified to "How many points is a single goal worth on the scoreboard?" to avoid confusion with standings points |
| hockey | hck-006 | giveaway layout | Long correct definition → four parallel "When…" answers |
| hockey | hck-007 | giveaway layout | "Where a player sits after taking a penalty" → four places in the arena |
| hockey | hck-008/009 | weak distractors + near-duplicate pair | Slap shot and wrist shot kept (distinct terms) but distractors rebuilt as four real shot types |
| hockey | hck-010 | absurd distractors | cake/parade/medal → four plausible celebrations |
| hockey | hck-011 | off-pack distractors | NBA/FIFA/Super Bowl trophies → "Which trophy is awarded to the NHL playoff champion?" with four NHL trophies (Presidents' / Hart / Conn Smythe) |
| hockey | hck-012 | giveaway layout | Four parallel descriptions of on-ice events |
| hockey | hck-013 | wording + giveaway | "When is icing called?" mismatched its answers → "What is icing?" with four parallel gerund answers |
| hockey | hck-014/015/016 | weak distractors | hat trick/fight/goal filler replaced with real hockey situations |
| hockey | hck-017 | choice quality | "A fan line" replaced; four parallel line-marking functions |
| hockey | hck-021 | **imprecise + off-pack distractors** | "What is overtime called in the NHL playoffs?" with "Penalty kicks / Extra innings" → "How is overtime decided in the NHL playoffs?" (full 20-minute sudden-death periods, no shootout) |
| hockey | hck-022 | joke distractor | "Mittens / Nothing / Braces" → four plausible hand coverings |
| hockey | hck-023 | absurd distractors | faceoffs only / scoring goals → four plausible goalie actions |
| hockey | hck-024 | giveaway layout + absurd distractors | "A hat trick / A goal" → four parallel statements about what happens next |
| hockey | hck-025 | **ambiguity (theme)** | "What surface is hockey played on?" — field hockey is played on grass/turf, so two choices were defensible → replaced with "How long is the ice surface in a standard NHL rink?" (200 feet) |

## Facts verified via web search

- Full House: family dog **Comet**; Danny Tanner's show **Wake Up, San Francisco** (he was a
  sportscaster before co-hosting); Jesse & Becky's twins **Nicky and Alex**; Danny's late wife **Pam**;
  D.J. marries **Steve Hale** in *Fuller House*; Michelle played by **Mary-Kate and Ashley Olsen**;
  twins Nicky/Alex played by **Blake and Dylan Tuomy-Wilhoit** (used as a distractor).
  (fullhouse.fandom.com, Wikipedia "List of Full House and Fuller House characters")
- Gravity Falls: Dipper's real name **Mason** (revealed in *Journal 3*); Mabel's pig **Waddles**;
  **Mermando** the merman ("The Deep End"); Gideon Gleeful / **Tent of Telepathy**; in-world character
  and location lists. (Wikipedia "Dipper Pines", gravityfalls.fandom.com, episode script)
- Everything else (Friends canon, golf rules/terms, NHL rules and rink dimensions, general
  knowledge) checked against established knowledge; no time-sensitive "current/latest" questions
  existed in these six packs.

## Could not confidently verify

- **grv-024 (original)**: "What does Soos love besides the Mystery Shack?" keyed to "Video games" —
  could not confirm this as an unambiguous, documented character trait (he is into fixing things and
  is shown with .GIFfany/"Soos and the Real Girl", but "loves video games" is not a clean canon fact).
  Searched Gravity Falls wiki/character listings without a supporting statement, so I **replaced the
  question** rather than guess.
- **frd-023 (original)**: apartment numbering was inconsistent across the show's run (5 → 20 in the
  renumbering), and the keyed answer "Apartment 19" was wrong for the bulk of the series. Rather
  than argue a defensible phrasing, I **replaced** it with an unambiguous on-theme question.
- **hck-021 (original)**: "What is overtime called in the NHL playoffs? → Sudden death" is defensible
  but vague; verified the substance (playoff OT = full 20-minute sudden-death periods, no shootout)
  and rewrote the question around that fact.

## Validation

`node trivia-web/scripts/validate-packs.js` → `OK: 161 packs, 5566 questions validated (0 warning(s))`
(exit 0). Extra self-check across the six packs: 25 questions each, no duplicate ids, no duplicate
question text, every question ends in `?`, exactly 4 distinct choices, `correct` in range.

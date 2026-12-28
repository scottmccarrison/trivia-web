# Trivia Pack QA — ninjago.json (retry)

File: `/home/work/.openclaw/workspace/trivia-web/data/categories/ninjago.json`

## Summary

- **Questions reviewed:** 25 (all, ngj-001 … ngj-025)
- **Questions edited (material changes):** 25
- **Deleted:** 0
- **Added:** 0 (ids preserved, count unchanged at 25)
- **Validator:** `node scripts/validate-packs.js` → `OK: 161 packs, 5566 questions validated (5 warning(s))`, exit 0. All 5 warnings are from other packs (space, tennis, ted-lasso, the-big-bang-theory). **Zero errors/warnings for ninjago.**

Note: no earlier partial fixes were evident — the file as found was unedited original content (every question cycled `correct` 0,1,2,3,0,1,… and the keyed answer was wrong in several places).

## Per-question changes

| qid | Issue type | What I changed |
|---|---|---|
| ngj-001 | Trivial/answer-in-pack-name question ("What toy world are the heroes from?" → "LEGO Ninjago") | Rewrote to "In which year did the Ninjago animated TV series first debut?" → 2011 (pilots aired Jan 14, 2011, Cartoon Network) |
| ngj-002 | **Wrong keyed answer** (correct=1 → "Zane" for "wise ninja master") + vague | Rewrote to "Who is the wise old sensei who trains the original four ninja?" → Sensei Wu; distractors Garmadon/Pythor/Chen |
| ngj-003 | Giveaway choice ("Kai / the team leads together often") + slash stem | Rewrote to "Which ninja wears red and is the Master of Fire?" → Kai |
| ngj-004 | Giveaway/hedged answer "Lloyd Garmadon"; slash stem "green ninja / chosen one arc" | "Who is revealed to be the legendary Green Ninja?" → Lloyd (parallel 1-word distractors) |
| ngj-005 | Joke distractor ("Sensei Wu" offered as answer to "Wu's brother") | "Who is Sensei Wu's evil brother and Lloyd's father?" → Lord Garmadon; distractors Pythor/Nadakhan/The Overlord |
| ngj-006 | Joke fillers ("Only guns", "Only books", "Only cars") + giveaway correct | "What is the ninja's spinning tornado fighting technique called?" → Spinjitzu; distractors Airjitzu/Kendo/Ninjutsu |
| ngj-007 | OK factually; kept intent, tightened wording | "Which ninja is the Master of Ice?" → Zane |
| ngj-008 | OK factually; kept intent, tightened wording | "Which ninja is the Master of Lightning?" → Jay |
| ngj-009 | OK factually; kept intent, tightened wording | "Which ninja is the Master of Earth?" → Cole |
| ngj-010 | Joke fillers ("Sleeping","Cooking","Farming") + giveaway correct | "What drink is Sensei Wu famously fond of?" → Tea (cf. the "Wu's Teas" shorts) |
| ngj-011 | Joke fillers ("A plant","A cake","A song") | "What does Zane learn about his own nature?" → That he is a nindroid |
| ngj-012 | Joke fillers ("A coach","A judge","A pilot") | "Who is Kai's younger sister and the Master of Water?" → Nya; distractors Misako/Skylor/P.I.X.A.L. |
| ngj-013 | Joke fillers ("Only weather","Only plants","Only socks") + giveaway correct | "In Ninjago, what are the Serpentine?" → A race of snake people; parallel in-universe distractors |
| ngj-014 | Joke fillers ("To sleep","To hide","To quit") + vague stem | "What giant serpent is unleashed in the first season of the show?" → The Great Devourer |
| ngj-015 | Correct answer derivable from pack name ("heroes of Ninjago" → "Ninja") | "What is the name of the ninja team's flying ship?" → Destiny's Bounty; distractors The Black Bounty/Misfortune's Keep/The Land Bounty |
| ngj-016 | **Wrong keyed answer** (correct=3 → "Master Lloyd" for "wise old master"); duplicate of ngj-002; pun distractors | "What is the ninja team's mountain home called?" → The Monastery of Spinjitzu |
| ngj-017 | **Wrong keyed answer** (correct=0 → "Earth" for Kai's element); stale/duplicative of ngj-003 | "Who is the dark entity that repeatedly tries to conquer Ninjago?" → The Overlord |
| ngj-018 | **Wrong keyed answer** (correct=1 → "Lightning" for Cole's element); duplicated ngj-009 | "Which villain is the last of the Anacondrai?" → Pythor |
| ngj-019 | **Wrong keyed answer** (correct=2 → "Fire" for Jay's element); duplicated ngj-008 | "Which weapon is one of the four Golden Weapons of Spinjitzu?" → The Sword of Fire |
| ngj-020 | **Wrong keyed answer** (correct=3 → "Earth" for Zane's element); duplicated ngj-007 | "What is the dragon formed when the four ninja's elemental dragons merge?" → The Ultra Dragon |
| ngj-021 | **Wrong keyed answer** (correct=0 → "Ice" for Nya's element) | "What masked identity did Nya take before she became the water ninja?" → Samurai X |
| ngj-022 | **Wrong keyed answer** (correct=1 → "Jay" for green ninja); duplicated ngj-004 | "Where was the young Lloyd sent to school?" → Darkley's School for Bad Boys (choices lengthened for parallelism) |
| ngj-023 | **Wrong keyed answer** (correct=2 → "Kryptor", a non-existent character); ambiguous "father / uncle figure" | "In which season are the ninja pulled into a video game world?" → Prime Empire |
| ngj-024 | Joke fillers ("Only planes","Only horses","Only boats") + vague stem | "Who is the wish-granting pirate villain of the Skybound season?" → Nadakhan |
| ngj-025 | Giveaway correct ("The monastery / Destiny's Bounty ship" — long, two answers) + joke distractors | "Who is said to have created the land of Ninjago?" → The First Spinjitzu Master |

### Structural fixes applied pack-wide

- **Key distribution:** the original cycled `correct` 0,1,2,3,0,1,… predictably (a layout giveaway). New distribution: index 0 ×5, 1 ×6, 2 ×6, 3 ×8 — no pattern, and all four indices used ≥3 times (validator-clean).
- **Giveaway layout:** every rewritten item now has four choices of the same kind and comparable length/specificity (no long hedged correct answers, no "X, or Y and Z especially").
- **Duplicates removed:** the original asked the same fact twice in three places (green ninja ×2, wise master ×2, and four redundant "which element is X" items). All 25 now test distinct facts.
- **Joke filler removed** throughout ("Only socks", "Only books", "A cake", "Farming", etc.).
- **Stems** rewritten to plain questions ending in `?`; slash-stems ("leader / red ninja", "Wisdom / tea / guidance") eliminated.

## Facts web-verified

Debut year (pilots 2011-01-14, Cartoon Network); Sensei Wu trains Kai/Jay/Cole/Zane; elemental assignments (Fire/Kai, Ice/Zane, Lightning/Jay, Earth/Cole, Water/Nya); Lloyd = Green Ninja, son of Garmadon, attended Darkley's Boarding School for Bad Boys; Nya = Samurai X; Spinjitzu (with Airjitzu as a real distinct technique used as a distractor); Serpentine = snake people; Great Devourer = giant serpent of season 1; Destiny's Bounty = the flying ship (Black Bounty, Misfortune's Keep and Land Bounty are real in-universe names, used as distractors); Overlord = recurring conqueror villain; Pythor = last of the Anacondrai (Skales is a real Serpentine general, used as a distractor); Golden Weapons = Scythe of Quakes, Nunchucks of Lightning, Shurikens of Ice, Sword of Fire, forged by the First Spinjitzu Master, combined by Garmadon into the Mega Weapon; Ultra Dragon = the four ninja's elemental dragons merged; Firstbourne = mother of all dragons (distractor); Zane = nindroid built by Dr. Julien; Nadakhan = wish-granting Djinn, captain of the Sky Pirates in Season 6 *Skybound*; *Prime Empire* (Season 12) = the video-game world; Wu's tea association ("Wu's Teas" shorts); First Spinjitzu Master created Ninjago.

## Not confidently verified

None outstanding. Minor residual notes:
- "The Temple of Airjitzu" (ngj-016 distractor) is used as a plausible-sounding non-answer; Airjitzu itself is canon, so the distractor is topically fair but the exact location name was not independently confirmed. It is a wrong answer either way, so the key is unaffected.
- Exact in-universe naming "Darkley's School for Bad Boys" vs "Darkley's Boarding School for Bad Boys" — both forms appear in sources; used the shorter canonical form, answer unambiguous.

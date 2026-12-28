# QA Report — kung-fu-panda (retry-kung-fu-panda)

File: `trivia-web/data/categories/kung-fu-panda.json`
Validator: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (6 warning(s))** — zero errors and zero warnings attributable to `kung-fu-panda` (was 7 warnings before; the correct-index-distribution warning on this pack is now gone).

## Totals

| Metric | Count |
|---|---|
| Questions reviewed | 37 |
| Questions edited | 35 |
| Deleted | 0 |
| Added | 0 |
| Fact fixes (wrong keyed answer) | 0 — all keyed answers were factually right; problems were wording/distractors/duplication |

All 37 ids preserved, JSON shape and 2-space formatting preserved, still 37 questions (within 25–80). Correct-index distribution rebalanced to [11, 9, 9, 8].

## Material changes

| Pack | qid | Issue type | What changed |
|---|---|---|---|
| kung-fu-panda | kfp-001 | vague wording | "Who is the panda hero?" → names-the-role stem; distractors now all franchise characters (Li Shan, Mr. Ping, Zhen) instead of non-pandas/randoms |
| kung-fu-panda | kfp-002 | joke fillers + giveaway | "Salad/Soap/Rocks" distractors replaced; question converted to a release fact (2008) with parallel year distractors |
| kung-fu-panda | kfp-003 | near-duplicate of kfp-016 | Kept the red-panda/Shifu question, added plausible master distractors (Oogway, Thundering Rhino, Storming Ox) |
| kung-fu-panda | kfp-004 | weak distractors | Crane/Po replaced with parallel animal descriptions (red panda, snow leopard, golden monkey); answer made precise (Galápagos tortoise) |
| kung-fu-panda | kfp-005 | joke fillers + giveaway layout | "To sleep"/"To farm" removed; four parallel career answers incl. tempting "a noodle shop owner" |
| kung-fu-panda | kfp-006 | near-duplicate of kfp-017 | Rewritten to voice-cast question (Angelina Jolie as Tigress) with franchise-actress distractors |
| kung-fu-panda | kfp-008 | unclear stem + joke fillers | "What is the Dragon Warrior idea?" rewritten as "what title does Oogway bestow"; parallel title distractors (Spiritual Leader, Master of Chi) |
| kung-fu-panda | kfp-009 | joke fillers + giveaway | "Jokes/Sleeping/Farming" removed; rewritten as Oogway's voice actor (Randall Duk Kim) with tempting actor distractors |
| kung-fu-panda | kfp-010 | joke fillers + giveaway | "A farm/A boat/A mall" removed; four parallel locations in the franchise |
| kung-fu-panda | kfp-011 | joke fillers | "Who to cook for/Where to sleep/What to farm" removed; four parallel motivations |
| kung-fu-panda | kfp-012 | joke fillers + giveaway | "Quit/Hide/Sleep" removed; now asks what the Dragon Scroll contains (blank, reflective surface) |
| kung-fu-panda | kfp-013 | trivial overlap with kfp-001 | Rewritten to Mr. Ping's wish that Po take over the noodle shop |
| kung-fu-panda | kfp-014 | near-duplicate of kfp-032 | Rewritten to Mr. Ping's voice actor (James Hong) |
| kung-fu-panda | kfp-015 | joke-adjacent fillers | Bread/Sushi/Pizza replaced with parallel menu items |
| kung-fu-panda | kfp-016 | duplicate answer with kfp-003 | Rewritten to Shifu's voice actor (Dustin Hoffman) with other KFP villain-voice actors as distractors |
| kung-fu-panda | kfp-017 | fine but redundant with 006 | Kept (Tigress) now that 006 is a voice-cast question |
| kung-fu-panda | kfp-018 | answer embedded / trivial ("Who is the monkey…?") | Rewritten to Monkey's voice actor (Jackie Chan) |
| kung-fu-panda | kfp-019 | answer embedded / trivial | Rewritten to Viper's voice actress (Lucy Liu) |
| kung-fu-panda | kfp-020 | answer embedded / trivial | Rewritten to Crane's voice actor (David Cross) |
| kung-fu-panda | kfp-021 | answer embedded / trivial | Rewritten to "which is NOT a member of the Furious Five" (Tai Lung) |
| kung-fu-panda | kfp-022 | answer embedded in question stem | Rewritten to Shifu's former student expected to be Dragon Warrior (Tai Lung) |
| kung-fu-panda | kfp-023 | answer embedded ("evil peacock villain") | Rewritten to Shen's cannon plot in KFP 2 |
| kung-fu-panda | kfp-024 | answer embedded ("villain in Kung Fu Panda 3") | Rewritten to "which villain escapes the Spirit Realm"; choices reordered |
| kung-fu-panda | kfp-025 | vague stem + self-referential choice ("The panda village") | Rewritten to Po's origins revealed in KFP 2 (hidden in a radish crate) |
| kung-fu-panda | kfp-026 | fine | Question kept; distractors made parallel (Gongmen/Jade/Juniper Valley) |
| kung-fu-panda | kfp-027 | joke fillers + giveaway ("His love of food and heart / be yourself") | Rewritten to Mr. Ping's secret ingredient (nothing at all) |
| kung-fu-panda | kfp-028 | answer embedded in stem | Rewritten to release/production fact (DreamWorks Animation, 2008) |
| kung-fu-panda | kfp-029 | vague "scene style" stem + joke fillers | Rewritten to Shifu's food-lured training method |
| kung-fu-panda | kfp-030 | answer embedded in stem | Rewritten to where Oogway banishes Kai (Spirit Realm) |
| kung-fu-panda | kfp-032 | duplicate answer with kfp-014 | Rewritten to "what kind of animal is Mr. Ping?" (a goose) |
| kung-fu-panda | kfp-033 | fine | Choices reordered so correct answer isn't always first |
| kung-fu-panda | kfp-034 | answer embedded ("villain in Kung Fu Panda 4") | Rewritten to the shapeshifting sorceress; distractors are real franchise characters (Zhen, Soothsayer, Mei Mei) |
| kung-fu-panda | kfp-035 | answer-position giveaway (correct always index 0) | Reworded and correct index moved to KFP 3 |
| kung-fu-panda | kfp-036 | duplicate answer with kfp-017 (Tigress) | Rewritten to Chameleon's voice actress (Viola Davis) |
| kung-fu-panda | kfp-037 | semi-joke distractors ("The Noodle Slam") | Distractors replaced with plausible parallel move names (Jade Finger Lock, Dragon Palm Strike, Belly Thunder Clap) |
| kung-fu-panda | kfp-007, kfp-031 | no issue found | Left unchanged |

## Fact verification (web-checked)

- 2008 release, DreamWorks Animation, directors/cast (Jack Black, Dustin Hoffman, Angelina Jolie, Ian McShane, Jackie Chan, Seth Rogen, Lucy Liu, David Cross, Randall Duk Kim, James Hong) — IMDb full credits + Wikipedia *Kung Fu Panda* (film).
- KFP 4: Viola Davis as The Chameleon, Awkwafina as Zhen — DreamWorks official site, IMDb, Wikipedia.
- Dragon Scroll = blank/reflective surface; Mr. Ping's secret ingredient = "nothing" — IMDb quotes + film script.
- KFP 2: Lord Shen / Gongmen City / mother hid baby Po in a radish crate — Wikipedia + IMDb plot summaries.
- KFP 3: Kai (J.K. Simmons), chi-stealing yak, banished to / returns from the Spirit Realm, Oogway banished him, Li Shan (Bryan Cranston) — Wikipedia + IMDb + LA Times review.

## Could not confidently verify

- Nothing unresolved. One judgement call: kfp-037 asks for the move Po uses to *defeat* Tai Lung (Wuxi Finger Hold) rather than where it sends him — KFP 1 never names the Spirit Realm on screen, so the wording was kept deliberately neutral to stay unambiguous.

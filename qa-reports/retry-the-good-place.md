# QA Report — retry batch: `the-good-place.json`

**Pack:** `trivia-web/data/categories/the-good-place.json` ("The Good Place")
**Reviewed:** all 25 questions (tgp-001 … tgp-025). A previous review had been interrupted, so every question was re-checked from scratch.

## Counts
| Metric | Count |
|---|---|
| Questions reviewed | 25 |
| Questions edited (text, choices or key) | 25 |
| Questions deleted | 0 (pack floor is 25, so all had to be repaired rather than dropped) |
| Questions added | 0 |
| Wrong answer keys found | 2 (tgp-004, tgp-022) |
| Duplicate/near-duplicate questions found | 6 pairs |
| Off-theme questions | 0 (all were nominally about the show, but ~12 were "vibe" non-facts) |

## What was wrong
The pack was in poor shape. Two answer keys were factually wrong, roughly half the stems were meta/vibe questions with no checkable answer ("What show theme is huge?", "What is the show's tone?", "What is Eleanor's best growth?"), and nearly every question had giveaway layout — the correct choice was a full explanatory sentence while the distractors were one-word joke fillers ("Only water", "Nothing", "Sleep", "War", "Boxing"). Several questions were duplicates of each other (neighborhood name ×2, main character ×2, ethics professor ×2, architect ×3, philanthropist ×2, Jason DJ ×2). The pack had evidently not been reached by the earlier review pass.

## Material changes
| Pack | qid | Issue type | What changed |
|---|---|---|---|
| the-good-place | tgp-001 | giveaway/dup | Kept intent (name of the afterlife destination); rebuilt 4 parallel choices (The Medium/Neutral/Good/High Place), key → 2 |
| the-good-place | tgp-002 | duplicate of tgp-020 | Replaced with casting question: who plays Eleanor Shellstrop → Kristen Bell |
| the-good-place | tgp-003 | joke fillers | Rebuilt: actor playing Chidi → William Jackson Harper (distractors: Manny Jacinto, Marc Evan Jackson, Adam Scott) |
| the-good-place | tgp-004 | **wrong key** (was "Tahani") + dup | Now casting: who plays Michael → Ted Danson (was keyed 3 = Tahani Al-Jamil for "architect and boss") |
| the-good-place | tgp-005 | ambiguous stem ("Who is Jason Mendoza's silly personality?") + joke fillers | Now factual: Jason's cover identity → Jianyu, a monk sworn to silence |
| the-good-place | tgp-006 | giveaway (correct choice 39 chars vs "Boxing") + dup | Now: Tahani's earthly renown → hosting charity galas as a British socialite, 4 parallel career distractors |
| the-good-place | tgp-007 | meta/vibe ("What show theme is huge?") | Replaced: who created the series → Michael Schur |
| the-good-place | tgp-008 | joke fillers ("Only water", "Nothing") | Kept frozen-yogurt fact, rebuilt parallel dessert choices (sorbet/gelato/custard/frozen yogurt) |
| the-good-place | tgp-009 | joke fillers ("A mall", "A school") | Replaced: Eleanor's cause of death → hit by a truck after runaway shopping carts; distractors are the other three humans' real deaths |
| the-good-place | tgp-010 | giveaway ("A chef"/"A demon"/"A human" vs a full sentence) | Kept Janet topic, 4 parallel descriptions |
| the-good-place | tgp-011 | joke fillers ("Running", "Singing") | Kept Chidi's flaw → cannot make decisions; distractors are the other leads' actual flaws |
| the-good-place | tgp-012 | dup of tgp-004/023 + joke fillers | Now: what Michael is revealed to be at the end of season one → a demon designing an experimental torture |
| the-good-place | tgp-013 | vibe question ("What must the characters learn?") | Replaced: the group's self-given nickname → The Soul Squad |
| the-good-place | tgp-014 | meta/vibe ("What is the show's tone?") + joke fillers ("War", "Cooking") | Replaced: original U.S. network → NBC |
| the-good-place | tgp-015 | joke fillers ("A baker", "A child") | Kept Shawn topic, now casting: Marc Evan Jackson, with three real co-stars as distractors |
| the-good-place | tgp-016 | vibe question ("What do they do with big ideas?") | Replaced: afterlife time is called Jeremy Bearimy |
| the-good-place | tgp-017 | vibe question ("What is Eleanor's best growth?") | Replaced: recurring philosophy book → T. M. Scanlon's *What We Owe to Each Other* |
| the-good-place | tgp-018 | joke fillers ("Nothing", "Sleep") | Replaced: who plays Gen the Judge → Maya Rudolph |
| the-good-place | tgp-019 | joke fillers ("In space", "On a farm") | Replaced: who was granted a private Medium Place → Mindy St. Claire |
| the-good-place | tgp-020 | dup of tgp-002 | Replaced: name of Janet's rebound boyfriend → Derek |
| the-good-place | tgp-021 | dup of tgp-001 | Replaced: what IHOP stands for → Interdimensional Hole of Pancakes |
| the-good-place | tgp-022 | **wrong key** (was "Shawn") + dup | Replaced: what Eleanor realises at the end of season one → the neighborhood is the Bad Place |
| the-good-place | tgp-023 | dup of tgp-004/012 | Replaced: number of neighborhood reboots → 802 |
| the-good-place | tgp-024 | dup of tgp-006 | Replaced: how residents leave the Good Place for good → walking through a door when ready |
| the-good-place | tgp-025 | dup of tgp-005 | Replaced: Chidi's finale simile → a wave returning to the ocean |

Answer-key distribution after rewrite: index 0 ×7, 1 ×4, 2 ×6, 3 ×8 (validator warns below 3 per index — clean).

## Verification
All replacement facts were web-verified (search + fetched sources), not guessed:
- Four leads' on-screen deaths (Eleanor = runaway shopping carts then a truck; Chidi = falling air-conditioner unit; Tahani = crushed by her sister Kamilah's gold statue; Jason = suffocated in a safe) — Good Place Wiki "List of Deaths", Gizmodo refresher, TV Tropes character page.
- 802 reboots / "Dance Dance Resolution" — ET Online (Schur interview), Newsweek (Schur interview), Wikipedia season 2.
- Cast: Bell/Harper/Jamil/Carden/Jacinto/Danson, plus Marc Evan Jackson (Shawn), Adam Scott (Trevor), Tiya Sircar (Vicky), Maribeth Monroe (Mindy St. Claire), Jason Mantzoukas (Derek), Maya Rudolph (Gen) — Wikipedia series page + IMDb full credits + A.V. Club.
- Creator Michael Schur, NBC, 2016–2020, 4 seasons / 53 episodes — Wikipedia.
- "Jeremy Bearimy" = how afterlife time works, dot over the i = Tuesdays and July — Vulture, TV Insider, tvquot.es (S3 ep aired 18 Oct 2018).
- Scanlon's *What We Owe to Each Other* as the show's recurring book, S1E6 of the same title — NYT magazine, Vox, Harvard University Press blog.
- "Soul Squad" and IHOP = Interdimensional Hole of Pancakes ("Chidi Sees the Time-Knife", Jan 2019) — AV Club, TV Insider, Under the Radar, Good Place Wiki.
- Frozen yogurt instead of ice cream as the Bad Place clue — Vulture, PopMatters, GQ, Newsweek (Schur).
- Finale "Whenever You're Ready": the door/threshold and Chidi's "wave returns to the ocean" speech — TV Guide, People, Den of Geek, IMDb quotes.
- Tahani as British socialite/philanthropist, Jason introduced as silent monk "Jianyu", Jason's Jacksonville background — Gizmodo refresher.
- Medium Place / Mindy St. Claire granted by the Judge, 1980s-themed — Wikipedia; Doug Forcett played by Michael McKean — EW, Vulture, Rolling Stone.

## Unresolved / low confidence
- None. Every keyed answer is corroborated by at least one fetched source.
- Deliberately avoided as too fuzzy or contested for a quiz key: the exact episode number of "Chidi Sees the Time-Knife" (sources disagree between S3E11 and S3E12), the "521 years since anyone got into the Good Place" figure (sources phrase it variously as "over five centuries"), and "Team Cockroach" vs "Soul Squad" wording (stem was worded so only the group's own nickname is keyed).

## Validator
`node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5573 questions validated (0 warnings)**. No errors or warnings attributable to `the-good-place`.

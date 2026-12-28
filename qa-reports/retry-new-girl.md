# QA Report — retry-new-girl (New Girl pack)

File: `trivia-web/data/categories/new-girl.json`

## Summary
- Questions reviewed: 25 (all; prior review was interrupted partway, so every question was re-checked)
- Questions edited: 6
- Questions deleted: 0
- Questions added: 0
- Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5573 questions validated (0 warning(s))**

## Material changes

| Pack | qid | Issue type | Change |
|---|---|---|---|
| new-girl | ngl-004 | Cross-question giveaway | Removed "and model" from "Who plays Cece, Jess's best friend and model?" — it embedded the answer to ngl-012 ("What is Cece's career?"). Answer (Hannah Simone, idx 0) unchanged. |
| new-girl | ngl-009 | Accuracy of wording | "leaves after the pilot" → "leaves early in season one and returns later" (Coach exits in the first episodes, not strictly after the pilot). Answer (Damon Wayans Jr., idx 3) unchanged. |
| new-girl | ngl-013 | Time/season claim | "from season three onward" → "for much of the series" — Furguson's adoption by Winston is shown around seasons 2–3; the vague-but-safe wording avoids a contestable claim. Answer (cat named Furguson, idx 0) verified correct. |
| new-girl | ngl-015 | Factual imprecision | "What novel series does Nick Miller finally write successfully?" → "What is the title of the hard-boiled detective novel Nick Miller writes?" — Pepperwood Chronicles is a novel (with in-show success), not a "series" he "finally" writes. Answer (The Pepperwood Chronicles, idx 2) verified correct. |
| new-girl | ngl-021 | **Wrong keyed answer / false premise** | The question claimed one actress played both Nadia and Aly Nelson. Verified via Wikipedia character list + IMDb/TMDB cast pages: Nadia was played by **Rebecca Reid**; **Nasim Pedrad** played only Aly Nelson. Rewrote question to "Who plays Aly Nelson, Winston's police partner who becomes his wife?" — keyed answer Nasim Pedrad (idx 0) now correct and unambiguous; same four actress choices retained. |
| new-girl | ngl-025 | Distractor quality | Swapped off-theme distractor "Bonnie Somerville" → "Linda Cardellini" (plays Abby Day, Jess's sister) so all four choices are actresses actually associated with the show. Keyed answer Zooey Deschanel (idx 3, performs "Hey Girl") verified correct. |

## Verified correct (spot-checked via web)
- ngl-007: Schmidt's first name is Winston (revealed S6E21 "San Diego") — confirmed via Deadline/TVLine/Vulture; keyed answer "Winston" correct.
- ngl-016: Winston played pro basketball in the Latvian league before returning to the loft — confirmed via Wikipedia character list.
- ngl-013: Winston's cat is named Furguson (spelled "Furguson" in-show) — confirmed.
- ngl-021 / ngl-020 / ngl-023 / ngl-025 cast facts — confirmed via IMDb/Wikipedia cast listings (Megan Fox as Reagan Lucas, Dermot Mulroney as Russell Schiller, Zooey Deschanel performs "Hey Girl").

## Unverified / open items
None — all 25 questions verified from show knowledge, with web confirmation for the less-certain facts listed above. All 25 are on-theme (New Girl), choices are plausible and parallel in length/specificity, no giveaway layout, no joke fillers.

## Notes
- Duplicate-ish pair kept deliberately: ngl-001 (who plays Jess) and ngl-017 (who is the main character) are distinct enough for a 25-question sitcom pack; ngl-004/ngl-012 overlap removed by editing ngl-004.
- Pack is at the 25-question minimum; no additions needed since nothing was deleted.

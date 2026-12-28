# QA Report — the-office-us (retry)

Pack: `trivia-web/data/categories/the-office-us.json`

## Totals
- Questions reviewed: 50
- Edited: 24 (rewritten q/choices/correct) + all 50 rebalanced for correct-index distribution
- Deleted: 0
- Added: 0 (50 questions, within 25–80)

## Validation
`node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated** (6 warnings, all from other packs; `the-office-us` is clean).

## Material changes

| Pack | qid | Issue type | What changed |
|---|---|---|---|
| the-office-us | ofc-002 | Length giveaway | Distractors changed to other real Dunder Mifflin branch cities (Stamford/Utica/Nashua); correct "Scranton, Pennsylvania" no longer the only choice with a state |
| the-office-us | ofc-010 | Unclear wording | Rewrote to "What title does Michael Scott print on his favorite coffee mug?" (The World's Best Boss) with parallel title distractors |
| the-office-us | ofc-011 | Ambiguous/subjective + giveaway | Rewrote to Kevin's spilled chili; parallel dish distractors |
| the-office-us | ofc-012 | Length giveaway | Rewrote to "Which Dunder Mifflin accountant is known for correcting coworkers with 'actually'?" — Oscar Martinez; distractors are other accountants/coworkers |
| the-office-us | ofc-013 | Giveaway + vague | Rewrote to Stanley's favorite office tradition — Pretzel Day |
| the-office-us | ofc-014 | Weak distractors | Replaced "Dunder Mifflin 2"-type fillers with in-universe paper companies (Prince Family Paper, Schrute Paper Co., Vance Paper Inc.) |
| the-office-us | ofc-017 | Imprecise + giveaway ("banjo / guitar") | Rewrote to single answer "Banjo" with parallel instrument distractors |
| the-office-us | ofc-021 | Length giveaway + "game" misnomer | Rewrote to "What item does Jim famously encase in Jell-O?" — his stapler; parallel item distractors |
| the-office-us | ofc-022 | Trivial/weak distractors ("Food") | Distractors made office-products (Furniture, Copiers, Office software) |
| the-office-us | ofc-023 | Giveaway hedge "(mysterious)" | Reworded to "official job role"; parallel department distractors |
| the-office-us | ofc-025 | Ambiguous (Halpert also valid after marriage) | Reworded to "Pam's maiden name" — Beesly; removed Halpert distractor |
| the-office-us | ofc-028 | Grammar ("Who is HR who") | Reworded to "Which HR representative does Michael Scott famously despise?" |
| the-office-us | ofc-030 | Odd phrasing "Niagara (Falls)" | Reworded "Where do Jim and Pam get married?"; clean parallel choices |
| the-office-us | ofc-031 | Factual wording error (not documentary-style) | Rewrote to "action movie Michael Scott wrote and starred in" — Threat Level Midnight; tempting distractor "Agent Michael Scarn" (his character) |
| the-office-us | ofc-032 | Answer embedded in question ("beach day episode") | Rewrote as lakeside-contests question; distractors are real episode titles |
| the-office-us | ofc-033 | Awkward ("foot injury appliance") | Reworded to "What kitchen appliance does Michael Scott burn his foot on?" |
| the-office-us | ofc-034 | Answer embedded in question | Rewrote to "title of the final episode of The Office (US)?" — Finale; distractors are real episodes |
| the-office-us | ofc-036 | Weak theme anchor (asked about UK original) | Reworded to anchor in US show ("adapted from a British series starring which comedian?") — Ricky Gervais |
| the-office-us | ofc-038 | Giveaway + duplicate ofc-021 (stapler in Jell-O) | Replaced with new question: Dwight's environmental superhero alter ego — Recyclops |
| the-office-us | ofc-039 | Judgmental "biggest rival" | Reworded to "Which national office-supply chain competes with Dunder Mifflin?" — Staples |
| the-office-us | ofc-041 | Unclear "vending machine" premise | Rewrote to "episode where Jim organizes office games while Michael is away" — Office Olympics |
| the-office-us | ofc-044 | Joke filler ("Pam Jr.") | Distractor replaced with Philip (their son — tempting); question clarified "first child, their daughter" |
| the-office-us | ofc-045 | Ambiguous (Holly Flax also corporate) | Reworded to "Michael Scott's corporate boss, with whom he has a turbulent relationship" — Jan Levinson |
| the-office-us | ofc-050 | Time-varying/ambiguous (Robert California also became Sabre CEO — web-verified) | Reworded to "original CEO of Sabre, the company that buys Dunder Mifflin" — Jo Bennett |
| the-office-us | all 50 | Layout giveaway | Correct-index distribution was 31/6/7/6 (index 0 two-thirds of the time); choices re-seeded-shuffled to 13/13/12/12 |

## Verified unchanged (spot-checked, factually right, choices parallel)
ofc-001, 003–009, 015–016, 018–020, 024, 026–027, 029, 035, 037, 040, 042–043, 046–049 (Dunder Mifflin/Scranton, Michael/Dwight/Pam/Angela character facts, The Dundies, Ryan the temp, Nard Dog/Big Tuna, Vance Refrigeration, last names, Darryl the foreman, Toby, David Wallace CFO, Goodbye Michael, Steve Carell, Schrute Farms, the fire drill, dinner party, Angela-Dwight marriage, Sabre buyout, Roy, Erin, etc.).

## Unresolved / not fully verifiable
- None material. Minor note: ofc-036 (British original) is franchise-adjacent rather than strictly US-only, but was reworded to frame it as the US show's origin story, which fits the pack theme.
- Web-verified: Jo Bennett vs Robert California Sabre CEO succession (Wikipedia/Dunderpedia/NBC), confirming the ofc-050 fix.

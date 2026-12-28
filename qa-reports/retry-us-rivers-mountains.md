# QA Report — us-rivers-mountains.json

Pack: `trivia-web/data/categories/us-rivers-mountains.json` ("US Rivers & Mountains")
Reviewed: 37 questions · Edited/rewritten: 37 · Deleted: 0 · Added: 0 (ids urm-001…urm-037 all preserved, count kept at 37 to match `categories.json`)

## Summary of findings

The pack was on-theme but almost every question failed correctness or playability:

1. **Wrong units in all 16 mountain questions.** Stems asked "how many **meters** tall" but the choices were bare numbers in **feet** (e.g. urm-001 "Roughly how many meters tall is Mount Blackburn?" with choices 16390/14025/14048/14094). No U.S. peak is 16,390 m; Mount Blackburn is 16,390 **ft** (verified: Britannica, Wikipedia, SummitPost). urm-033…urm-037 had the same defect ("which of these U.S. peaks rises to about 16390 meters?").
2. **Wrong keyed answers (b).** Roughly half the height questions keyed the wrong index — e.g. urm-001 keyed 14094 for Mount Blackburn (true 16,390 ft), urm-003 keyed 14048 for Mount Belford (14,197–14,203 ft), urm-004 keyed 14018 for Mount Bross (14,178–14,179 ft), urm-005 Kit Carson Peak keyed 14159 (14,165 ft), urm-006 El Diente keyed 14094 (14,159 ft), urm-007 Mount Sill keyed 14048 (14,153 ft, Sierra Nevada), urm-009 Mount Russell keyed 14094 (14,088 ft), urm-011 Missouri Mountain keyed 14043 (14,074 ft), urm-013 Split Mountain keyed 14064 (14,058 ft), urm-015 Mount Lindsey keyed 14048 (14,042 ft).
3. **Unanswerable / giveaway choice sets (c).** Distractors differed by only 20–100 feet (e.g. 14041 / 14064 / 14018 / 14048) — no quiz player could answer, and the "16390" outlier in urm-001, urm-004, urm-016, urm-033 stood out as the only 5-digit choice (giveaway layout).
4. **Unstable facts.** Colorado 14er elevations are currently being re-surveyed under the new NAPGD2022 datum (NGS 2024 "Moving Mountains" study: every 14er's published height shifts by a few feet). Exact-to-the-foot 14er questions are therefore time-sensitive and were rewritten to "about … feet" with distractors ≥1,000 ft away.
5. **River length issues.** urm-020 keyed 3058 km for the St. Lawrence River (true ≈1,197 km / 744 mi) and phrased it "in the United States" although it is mostly Canadian; urm-018 (Missouri 3,726 km) and urm-024 (Red River 2,189 km) rest on disputed figures (USGS 1987: Missouri 2,540 mi; Red River 1,290–1,360 mi across sources) — rewritten to avoid the ambiguity. "…in the United States" was also removed from cross-border rivers (Yukon, Columbia, Souris).
6. **Repetition.** 16 near-identical "how tall is fourteener X" and 16 "how long is river Y" stems; the last five (urm-033…urm-037) were restatements of earlier height questions. Pack was 90% one numeric template.

## Material changes

All 37 questions were rewritten in place (same ids, same JSON shape, 2-space indent). Pattern:

| qid | issue type | what changed |
|---|---|---|
| urm-001 | wrong unit + wrong key + giveaway | Replaced with "Roughly how tall is Denali?" — correct "About 20,300 feet" (true 20,310 ft; NPS), distractors 16,400 / 18,200 / 22,500 ft |
| urm-002 | wrong unit + wrong key | Rewritten: "In which state is Mount Whitney…?" → California (14,505 ft, Sierra Nevada) |
| urm-003 | wrong unit + wrong key | Rewritten: source of the Mississippi → Lake Itasca, Minnesota |
| urm-004 | phrasing/length | "About how many kilometers long is the Mississippi River?" → about 3,700 km (3,734–3,767 km across sources); distractors 2,200 / 2,900 / 4,500 |
| urm-005 | wrong unit + wrong key | Rewritten: which river carved the Grand Canyon → Colorado River |
| urm-006 | wrong unit + wrong key | Rewritten: city at the foot of Pikes Peak → Colorado Springs |
| urm-007 | key ok, choices unusable | Snake River length → about 1,700 km (1,735 km / 1,078 mi), distractors 800 / 1,100 / 2,400 |
| urm-008 | wrong unit + wrong key | Rewritten: Hells Canyon river → Snake River |
| urm-009 | wrong unit + wrong key | Rewritten: Mount Mitchell state → North Carolina (6,684 ft, Blue Ridge) |
| urm-010 | wrong unit + wrong key | Rewritten: Texas–Mexico border river → Rio Grande |
| urm-011 | phrasing (cross-border river) | Columbia River → about 2,000 km (1,243 mi); distractors 1,400 / 2,700 / 3,300 |
| urm-012 | wrong unit + wrong key | Rewritten: Denali's range → Alaska Range |
| urm-013 | ambiguous figure (USGS measures Ohio from Allegheny source) | Ohio River → about 1,600 km (981 mi / 1,579 km); distractors 1,100 / 2,400 / 3,000 |
| urm-014 | wrong unit + wrong key | Rewritten: Mount St. Helens eruption year → 1980 |
| urm-015 | phrasing (cross-border river) | Yukon River → about 3,200 km (1,981 mi / 3,190 km) |
| urm-016 | wrong unit + wrong key | Rewritten: Rio Grande source state → Colorado (San Juan Mountains) |
| urm-017 | key ok, choices unusable | Arkansas River → about 2,360 km (1,469 mi, USGS) |
| urm-018 | disputed length figure | Rewritten: Missouri River is the longest tributary of which river → Mississippi |
| urm-019 | wrong key (St. Lawrence) | Rewritten: Potomac's mouth → Chesapeake Bay |
| urm-020 | key ok, choices unusable | Colorado River → about 2,330 km (1,450 mi, USGS) |
| urm-021 | wrong unit + wrong key | Rewritten: Mount Elbert's range → Sawatch Range |
| urm-022 | wrong key + wrong unit | Tennessee River → about 1,050 km (652 mi / 1,049 km) |
| urm-023 | wrong unit + wrong key | Rewritten: Washington–Oregon border river → Columbia River |
| urm-024 | wrong unit + wrong key | Rewritten: Mount Washington height → about 6,300 feet (6,288 ft, NH) |
| urm-025 | wrong unit + wrong key | Rewritten: Guadalupe Peak's range → Guadalupe Mountains |
| urm-026 | key ok, choices unusable | Canadian River → about 1,450 km (906 mi, USGS; tributary of the Arkansas) |
| urm-027 | — | Rewritten: Mississippi's mouth → Gulf of Mexico |
| urm-028 | key ok | Rewritten: Green River's parent river → Colorado River (removes the disputed Brazos figure) |
| urm-029 | wrong unit + wrong key + giveaway | Rewritten: Mount Blackburn → about 16,400 feet (16,390 ft, verified) |
| urm-030 | — | Rewritten: Hudson River → about 500 km (315 mi / 507 km) |
| urm-031 | — | Rewritten: Continental Divide through Colorado → Rocky Mountains |
| urm-032 | wrong unit + wrong key | Rewritten: Mount Rainier's state → Washington (14,411 ft) |
| urm-033 | wrong unit (16,390 "meters") | Rewritten: river past Philadelphia → Delaware River |
| urm-034 | wrong unit + wrong key | Rewritten: Pikes Peak height → about 14,100 feet (14,115 ft) |
| urm-035 | wrong unit + wrong key | Rewritten: Missouri River formed at Three Forks → Montana |
| urm-036 | wrong unit + wrong key | Rewritten: Guadalupe Peak height → about 8,800 feet (8,749–8,751 ft, USGS) |
| urm-037 | wrong unit + wrong key | Rewritten: Yellowstone River's parent river → Missouri River |

Correct-index distribution after edit: [8, 10, 10, 9] — all four indices used ≥3 times, no validator warnings.

## Verification performed

- Mountain heights: Mount Blackburn (Britannica, Wikipedia, SummitPost), USGS "Highest and Lowest Elevations" and "Elevations of Named Summits Over 14,000 Feet" (Whitney, Elbert, Rainier, Mitchell, Washington, Guadalupe Peak), NPS Denali lesson plan, NGS "Moving Mountains" (2024) + 5280/Colorado 14er elevation tables (used to confirm the original keyed values were wrong, and to justify rounding).
- River lengths: USGS "Largest Rivers in the United States" (OFR 87-242), USGS "Rivers of the World", Britannica (Brazos, Texas), Texas Almanac, Utah History to Go (Green River 730 mi), Milk River Watershed Alliance (729 mi).
- Geographic facts (Itasca, Grand Canyon, Hells Canyon, Three Forks, Rio Grande headwaters, Potomac/Chesapeake, Delaware/Philadelphia, Yellowstone→Missouri, Sawatch Range, Alaska Range) verified against general reference knowledge; no conflicting sources found.

## Unresolved / low-confidence

- Exact 14er elevations are in flux (NAPGD2022 adoption). Mitigated by rounding every height answer to the nearest ~100 ft with distractors ≥1,000 ft away, so the questions stay correct under either datum.
- River-length figures vary slightly between USGS, Wikipedia/Wikidata-derived lists and state sources (Missouri, Red, Brazos, Ohio). Mitigated by phrasing every length as "About … km" with distractors ≥700 km away, and by dropping the two most contested items (Missouri, Red River) as length questions altogether.

## Validator

`node scripts/validate-packs.js` → `OK: 161 packs, 5566 questions validated (6 warning(s))` — all 6 warnings belong to other packs (space, soccer, tennis, ted-lasso, the-big-bang-theory); **us-rivers-mountains is clean**.

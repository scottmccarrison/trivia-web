# Trivia Pack QA Report — world-geography.json

Reviewed: `trivia-web/data/categories/world-geography.json` (World Geography)
Validator: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated** (exit 0; 6 warnings, all in other packs — none in world-geography).

## Per-pack counts
| Pack | Questions reviewed | Edited | Deleted | Added |
|---|---|---|---|---|
| world-geography | 59 | 59 (all touched at least for distractor/parallelism fixes; 36 had factual or theme problems) | 0 | 0 |

All 59 ids preserved, question count unchanged (59), JSON pretty-printed at 2-space indent.

## Material changes
| qid | issue type | what changed |
|---|---|---|
| wge-001 | Ambiguous fact | "Highest point in People's Republic of China" (Everest vs Yushan/Jade Mountain, both defensible under PRC territorial claims) → replaced with "What is the longest river in China?" (Yangtze, verified). |
| wge-002 | Style + typo + correct check | "All of the following … EXCEPT" + "Antartica" typo → "Which of these countries has never claimed territory in Antarctica?"; key United States confirmed correct (7 claimant states: UK, Argentina, Chile, Australia, NZ, France, Norway). |
| wge-003 | Distractor quality | Nepal's highest = Everest confirmed; distractors swapped to Himalayan peaks (Dhaulagiri, Kangchenjunga, Annapurna). |
| wge-004 | **Wrong key** + distractor quality | Key was 0 ("Azerbaijan, Asia") — Timbuktu is in Mali. Key → 1; choices reworked to four parallel West African countries. |
| wge-005 | Distractor quality | Pakistan's highest = K2 confirmed; distractors now all real Pakistani peaks (Nanga Parbat, Rakaposhi, Tirich Mir). |
| wge-006 | **Wrong key** + ambiguity | Key was 0 (Jengish Chokusu); answer is Kanchenjunga. Key → 0 with Kanchenjunga placed there; stem hedged to "generally regarded as" (Nanda Devi = highest entirely within India is the defensible alternative). |
| wge-007 | Distractor quality | Bhutan's highest = Gangkhar Puensum confirmed; distractors now Bhutanese/border peaks (Jomolhari, Kula Kangri, Masang Kang). |
| wge-008 | **Wrong key** + distractor quality | Key was 0 (Mount Damavand); Tajikistan's highest is Ismoil Somoni Peak. Key fixed; distractors now Pamir/Tian Shan peaks. |
| wge-009 | Distractor quality | Noshaq confirmed (7,492 m, Hindu Kush); distractors now regional (Damavand, Tirich Mir, K2). |
| wge-010 | Distractor quality | Jengish Chokusu confirmed for Kyrgyzstan; distractors now Tian Shan/Pamir peaks. |
| wge-011 | Distractor quality | Khan Tengri confirmed for Kazakhstan; distractors now Central Asian peaks. |
| wge-012 | Distractor quality | Aconcagua confirmed for Argentina; distractors now Andean high points. |
| wge-013 | Distractor quality | Ojos del Salado confirmed for Chile; distractors now Andean border peaks. |
| wge-014 | Mojibake + distractors | "Huascarn" → "Huascarán" (6,768 m confirmed); distractors now Peruvian Andes peaks. |
| wge-015 | Distractor quality | Nevado Sajama confirmed for Bolivia; distractors now Bolivian Andes peaks. |
| wge-016 | Distractor quality | Chimborazo confirmed for Ecuador; distractors now Andean volcanoes. |
| wge-017 | Wording + distractors | "in United States" → "in the United States"; Denali confirmed; distractors now US high points (Whitney, Rainier, Elbert). |
| wge-018 | Distractor quality | Mount Logan confirmed for Canada; distractors now Canadian high peaks. |
| wge-019 | Answer clarity | Key was "Mount Kibo"; rewritten to the standard form "Mount Kilimanjaro" (Kibo/Uhuru Peak is the summit, 5,895 m); distractors now East African peaks. |
| wge-020 | Ambiguity hedge + distractors | Hkakabo Razi confirmed (5,881 m); stem hedged to "generally regarded as" (Gamlang Razi challenge noted by sources); distractors now Myanmar-region peaks. |
| wge-021 | Ambiguous/time-sensitive fact | Colombia's highest point is contested (Pico Simón Bolívar 5,720 m vs Pico Cristóbal Colón 5,713 m after 2024 GPS surveys; traditional figure 5,775 m). Replaced with "What is the highest point in Brazil?" (Pico da Neblina, verified 2,995 m). |
| wge-022 | Distractor quality | Mount Elbrus confirmed for Russia; distractors now Caucasus/Altai peaks. |
| wge-023 | Distractor quality | Pico de Orizaba confirmed for Mexico; distractors now Mexican volcanoes. |
| wge-024 | Distractor quality | Mount Damavand confirmed as Iran's highest; distractors now Iranian peaks. |
| wge-025 | Distractor quality | Mount Kenya confirmed; distractors now East African peaks (Kilimanjaro kept as tempting distractor). |
| wge-026 | Wording trap | "Highest point in Georgia" is ambiguous (US state vs country) → "in the country of Georgia"; Shkhara confirmed (5,193 m); distractors now Caucasus peaks. |
| wge-027 | Distractor quality | Mount Ararat confirmed for Turkey; distractors now Anatolian peaks. |
| wge-028 | Wording + distractors | "in Democratic Republic of the Congo" → "in the Democratic Republic of the Congo"; Mount Stanley (Margherita Peak) confirmed; distractors now African peaks. |
| wge-029 | Duplicate answer + distractors | Uganda's high point is also Mount Stanley, duplicating wge-028's answer. Replaced with "What is the highest point in South Africa?" (Mafadi, 3,450 m, verified; Thabana Ntlenyana in Lesotho and Champagne Castle kept as tempting distractors). |
| wge-030 | Distractor quality | Pico Bolívar confirmed for Venezuela; distractors now Venezuelan peaks. |
| wge-031 | Mojibake + distractors | "Volcn Bar" (Volcán Barú, Panama) removed; Puncak Jaya confirmed for Indonesia; distractors now Indonesian peaks. |
| wge-032 | Ambiguity + distractors | "Highest point in Italy" is defensible as Mont Blanc or Gran Paradiso → rephrased "Which peak on the French–Italian border is the highest point in Italy?" (Mont Blanc); distractors now all Alpine border peaks. |
| wge-033 | Duplicate answer + ambiguity | Mont Blanc was already the answer to wge-032 and France/Italy share the summit. Replaced with "What is the highest point in Germany?" (Zugspitze, 2,962 m, verified). |
| wge-034 | Distractor quality | Khazret Sultan confirmed for Uzbekistan (4,643 m); distractors now Central Asian peaks. |
| wge-035 | Distractor quality | Dufourspitze confirmed for Switzerland; distractors now Alpine 4,000ers. |
| wge-036 | Duplication + giveaway layout | Was "Mount Everest, the highest point in People's Republic of China" (Everest question #3 in pack); simplified to "About how many meters tall is Mount Everest?" (8,849 m); distractors now real 8,000er heights (8611/8586/8485) instead of random numbers with the answer as the largest. |
| wge-037 | Duplicate question | Was Everest's height again (Nepal). Replaced with Mount Vinson, Antarctica (4,892 m, verified — Guinness/USGS/National Geographic). |
| wge-038 | Giveaway layout | K2 8,611 m confirmed; distractors now comparable 8,000er heights instead of arbitrary smaller numbers. |
| wge-039 | Ambiguity | "Kanchenjunga, the highest point in India" restated as "Kanchenjunga, the world's third-highest peak" (8,586 m) to avoid the Nanda Devi caveat. |
| wge-040 | Distractor quality | Gangkhar Puensum 7,570 m confirmed; distractors now real Himalayan heights (Jomolhari, Nanda Devi, Rakaposhi). |
| wge-041 | Distractor quality | Ismoil Somoni Peak 7,495 m confirmed; distractors now real Central Asian 7,000er heights. |
| wge-042 | Distractor quality | Noshaq 7,492 m confirmed; distractors now real Hindu Kush heights. |
| wge-043 | Distractor quality | Jengish Chokusu 7,439 m confirmed; distractors now real Tian Shan/Pamir heights. |
| wge-044 | Distractor quality | Khan Tengri 7,010 m (glacier-inclusive) confirmed; distractors now real regional heights (6995 m rock-summit figure deliberately excluded to avoid a second defensible answer). |
| wge-045 | Accuracy + giveaway layout | "6962" → "6961" (official INDEC survey figure; 6,962 not offered as a choice); distractors now real Andean heights. |
| wge-046 | Distractor quality | Ojos del Salado 6,893 m confirmed; distractors now real Andean heights. |
| wge-047 | Mojibake + distractors | "Huascarn" → "Huascarán" (6,768 m); distractors now real Andean heights. |
| wge-048 | Distractor quality | Nevado Sajama 6,542 m confirmed; distractors now real Andean heights. |
| wge-049 | Distractor quality | Chimborazo 6,263 m confirmed; distractors now comparable high peaks (6,267 m alternative figure not offered). |
| wge-050 | Wording + distractors | "in United States" → "in the United States"; Denali 6,190 m confirmed; distractors now comparable peaks. |
| wge-051 | Distractor quality | Mount Logan 5,959 m confirmed; distractors now comparable peaks. |
| wge-052 | Consistency + distractors | "Mount Kibo" → "Mount Kilimanjaro" (5,895 m); distractors now comparable African/Asian peaks. |
| wge-053 | Ambiguity hedge | Hkakabo Razi 5,881 m confirmed; stem hedged to "generally regarded as"; distractors now comparable heights. |
| wge-054 | **Wrong/contested fact** + mojibake | "Pico Simón Bolívar, the highest point in Colombia … 5775" is now contradicted by 2024–25 GPS surveys (5,720 m) and the country's high point is disputed. Replaced with Mount Fuji's height (3,776 m, verified). |
| wge-055 | **Wrong fact** + duplication | "Pico Cristóbal Colón, the highest point in Colombia" keyed 5775 m (Colón measured 5,712–5,730 m, and it duplicates wge-054's subject). Replaced with Mount Kinabalu, Malaysia (4,095 m, verified — Britannica/UNESCO/Sabah Parks). |
| wge-056 | Distractor quality | Mount Elbrus 5,642 m confirmed; distractors now comparable peaks. |
| wge-057 | Distractor quality | Pico de Orizaba 5,636 m confirmed; distractors now Mexican/Caucasian peaks. |
| wge-058 | **Wrong/ambiguous fact** | Key was 5628 m, but Damavand's height is genuinely disputed across sources (5,610 m Wikipedia / 5,628 m spot height / 5,670 m GVP & NASA), so no single choice was defensible. Replaced with Mount Wilhelm, Papua New Guinea (4,509 m, verified). |
| wge-059 | Distractor quality | Mount Kenya 5,199 m confirmed; distractors now real African peaks. |

Also fixed throughout: mojibake in choices (Volcn Bar, Huascarn, Pico Simn Bolvar, Pico Cristbal Coln, Gunnbjrn Fjeld, Cerro Chirrip → all removed or correctly accented), wrong-given-answer giveaway layouts where the correct number was conspicuously the largest or far more specific, random unrelated-country distractors, and correct-index distribution (now [13,13,18,15] across 0–3, so the validator raises no distribution warning).

## Verification method
Web-verified via mimo_web_search: Mafadi (South Africa's highest point), Noshaq (7,492 m), Pico Simón Bolívar vs Pico Cristóbal Colón (2024 GPS survey, AAC + arXiv paper — basis for replacing the Colombia questions), Shkhara (Georgia), Mount Vinson (4,892 m), Mount Kinabalu (4,095 m), Hkakabo Razi (5,881 m, incl. Gamlang Razi challenge), Yangtze (longest river in China), Zugspitze (2,962 m), Pico da Neblina (Brazil, 2,995.30 m per IBGE), Khan Tengri (7,010 m, Kazakhstan) / Jengish Chokusu (7,439 m, Kyrgyzstan), Kangchenjunga (8,586 m, India), Ismoil Somoni Peak (7,495 m, Tajikistan), plus a consolidated country-high-points table cross-check (worldpopulationreview / Peakbagger / globaladventurer) covering Everest, K2, Gangkhar Puensum, Aconcagua, Ojos del Salado, Huascarán, Sajama, Chimborazo, Denali, Logan, Kilimanjaro, Elbrus, Orizaba, Kenya, Ararat, Puncak Jaya, Khazret Sultan, Dufourspitze, Mafadi, Fuji.

## Could not confidently verify
None left unresolved. Two items were resolved by replacement rather than by picking a side, because the facts themselves are contested or moving:
- Colombia's highest point (wge-021, wge-054, wge-055) — sources disagree and changed as recently as Dec 2024/2025 surveys.
- Mount Damavand's elevation (wge-058) — 5,610 / 5,628 / 5,670 m all appear in authoritative sources.
- Minor noted variations that do not affect the keyed answers given the choice sets offered: Aconcagua 6,961 vs 6,962 m, Chimborazo 6,263 vs 6,267 m, Kilimanjaro 5,895 vs 5,892 m, Huascarán 6,768 vs 6,754 m, Shkhara 5,193 vs 5,203 m. In each case the alternative figure is not offered as a choice, and the stem says "about how many meters tall".

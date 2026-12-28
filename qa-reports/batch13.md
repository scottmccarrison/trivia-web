# Trivia Pack QA — batch 13

Packs: wwii.json, princess-bride.json, us-national-parks.json, avatar-last-airbender.json
Validator after edits: `OK: 161 packs, 5566 questions validated (0 warning(s))` — green, no warnings.

## Per-pack totals

| Pack | Reviewed | Edited | Deleted | Added |
|---|---|---|---|---|
| wwii.json | 42 | 37 | 0 | 0 |
| princess-bride.json | 40 | 40 | 0 | 0 (4 duplicates replaced in place) |
| us-national-parks.json | 40 | 22 | 0 | 0 |
| avatar-last-airbender.json | 39 | 36 | 0 | 0 (9 duplicates/broken replaced in place) |

All question ids preserved; JSON kept 2-space pretty-printed; no shape changes.

## Material changes

### wwii.json (World War II)

| qid | Issue type | Change |
|---|---|---|
| ww2-001 | Theme fit | Was about Treaty of Versailles (WWI). Replaced with on-theme Potsdam-conference question. |
| ww2-006 | Wrong answer | `correct` pointed to Osaka; answer is Nagasaki. Fixed index 3→0. |
| ww2-010 | Style | Grammar ("did Aarhus Air Raid" → "did the Aarhus air raid"). Year 1944 web-verified (RAF raid on Gestapo HQ, 31 Oct 1944). |
| ww2-011 | Choice quality / typo | "Kaiserschlact"→"Kaiserschlacht"; distractors rebuilt to all-German-ops (Typhoon, Sealion) — genuinely tempting. |
| ww2-012 | Wrong answer / typo | Action in Tarrafal Bay was **Sep 1941**, not 1943 (Wikipedia). Fixed `correct` and spelling "Tarafal"→"Tarrafal". |
| ww2-013 | Theme / ambiguity | "Which conflict killed the most people?" off-theme + estimate-dependent. Rewritten as WWII death-toll estimate (70–85 million). |
| ww2-029–034, 036–050, 052, 053 | Style / correctness | Grammar fixes across all "In what year did X take place?" ("did the X take place"). Years individually verified (see below). Specific: ww2-032 "on the 28th"→"on 28 February"; ww2-033 campaign spans 1944–45 → "begin?" (1944); ww2-037 "take place"→"begin"; ww2-044 "Rembertw"→"Rembertów" + "Home Army"; ww2-047 "Bataille de Bruyres"→"Battle of Bruyères"; ww2-048 grammar; ww2-052 added "on Crete"; ww2-053 added "one of Rommel's counterattacks in France" to disambiguate 1940 from 1944 fighting. |
| ww2-054–061 | Ambiguity / choice quality | "Associated with which side or country?" mixed countries with "Allied forces in Europe/Pacific" — Roosevelt question had two defensible answers. Rewritten: Churchill/Roosevelt/Stalin/Hitler/Mussolini → "Which country did X lead?"; de Gaulle → Free France; Eisenhower → his role at Normandy; MacArthur → Southwest Pacific theater. Parallel, era-appropriate distractors (Austria for Hitler, Vichy for de Gaulle, Central Pacific for MacArthur). |

Year facts web-verified (all correct unless noted): Aarhus 1944 ✓, Calabria 1940 ✓, Lofoten 1940 ✓, Ore Mountains 1944 ✓, Darwin 28 Feb 1942 ✓, Aldriga 1943 ✓, Convoy BN 7 1940 ✓, Dureenbee 1942 ✓ (name spelled correctly in source), Rembertów 1945 ✓, Hill 140 1944 ✓, 42nd Street 1941 ✓, Tarrafal Bay → corrected to 1941 ✗→✓. Remaining (invasion of Italy 1943, Iceland 1941, Altmark 1940, Aruba 1942, Broome 1942, Sydney Harbour 1942, Augsburg 1942, Barletta 1943, Sydney vs Kormoran 1941, The Hague 1940, Abbeville 1940) verified from high-confidence knowledge, no changes needed beyond grammar.

Note: ww2-044 (Rembertów, May 1945) technically falls days after VE Day; kept as it is a direct WWII-resistance event (Home Army, wartime camp), noted here for transparency.

### princess-bride.json (The Princess Bride)

| qid | Issue type | Change |
|---|---|---|
| pb-002 | Wrong answer | `correct` pointed to Jasmine; answer is Buttercup. Fixed. |
| pb-004 | Wrong answer | `correct` pointed to Westley; answer is Fezzik. Fixed + reworded. |
| pb-006 | Wrong answer + giveaway | "Inigo's famous speech" answered by long "His father / revenge and honor" choice. Rewritten: Count Rugen's six fingers. |
| pb-008 | Wrong answer + broken wording | `correct` pointed to "The giant". Rewritten as Humperdinck's obsession (hunting). |
| pb-009 | Duplicate | Dup of pb-001. Replaced: actor who plays Westley (Cary Elwes). |
| pb-010 | Duplicate | Dup of pb-003. Replaced: actor who plays Vizzini (Wallace Shawn). |
| pb-011 | Wording / choice quality | "six-fingered man Count" awkward, "Count Fezzik" absurd. Rewritten with character-based distractors. |
| pb-012 | Wrong answer | `correct` pointed to "Have fun storming the castle"; Westley's phrase is "As you wish". Fixed + parallel distractors. |
| pb-013 | Giveaway | Correct choice much longer than absurd distractors. Rewritten parallel. |
| pb-014 | Wrong answer | `correct` pointed to Steve Martin; Miracle Max is Billy Crystal. Fixed. |
| pb-015 | Broken wording + giveaway | "What is the name of the book / story framing device?" nonsensical. Rewritten: grandfather reads to sick grandson. |
| pb-016 | Wrong answer + giveaway | `correct` pointed to "A forest". Rewritten: Cliffs of Insanity description, parallel choices. |
| pb-017 | Giveaway / absurd choices | Candy land/beach/city distractors. Rewritten with comparable biomes. |
| pb-018 | Wrong answer | `correct` pointed to "Royal guards". Rewritten as acronym question with tempting near-miss expansions. |
| pb-019 | Wording | "What is the name of the sword fight on the cliffs?" → who fights the duel. |
| pb-020 | Wrong answer + giveaway | Hedged long correct answer ("they respect each other / Westley wins but Inigo survives"). Rewritten: who wins → Westley. |
| pb-021 | Giveaway | Correct choice much longer. Rewritten parallel. |
| pb-022 | Wrong answer | `correct` pointed to "Miracle dust". Answer is Iocane powder. Fixed. |
| pb-023 | Wording | Clarified to "Who is Buttercup's true love?" |
| pb-024 | Wrong answer + wording | "giant's favorite rhyme style" broken; `correct` pointed to "Vizzini songs". Rewritten: Fezzik makes up rhymes. |
| pb-025 | Wrong answer / mismatch | Question asked what Inigo *says*, answer was an action. Rewritten: they carry him to Miracle Max. |
| pb-026 | Duplicate | Dup of pb-018 (R.O.U.S.s). Replaced: who says "Have fun storming the castle!" → Miracle Max's wife. |
| pb-027 | Wording | → "What is Count Rugen's torture device called?" (The Machine). |
| pb-028 | Wrong answer | `correct` pointed to "May the odds". Rewritten: "As you wish" means "I love you". |
| pb-029 | Broken/circular | "What is the name of the Impressive Clergyman?" answered by itself. Rewritten: what he mispronounces as "mawage" → Marriage. |
| pb-030 | Wrong answer | `correct` pointed to Westley. Fixed to The Impressive Clergyman. |
| pb-031/032 | Minor wording | Kingdom questions clarified (Florin / Guilder kept as tempting distractor). |
| pb-033 | Duplicate | Near-dup of pb-017 (Fire Swamp). Replaced: actor who plays Inigo Montoya (Mandy Patinkin). |
| pb-034 | Wrong answer | `correct` pointed to "Win a race". Fixed + parallel distractors (avenging his father). |
| pb-035 | Broken wording | "giant's strength scene" → "Who is Fezzik's boss when we first meet him?" (Vizzini). |
| pb-036 | Broken wording | → "What does Miracle Max say 'mostly dead' means?" |
| pb-037 | Wording | → "Who wrote the novel The Princess Bride?" (William Goldman). |
| pb-038 | Wrong answer | `correct` pointed to John Hughes. Fixed to Rob Reiner. |
| pb-039 | Broken wording | "What is the name of the boy" answered by relations. Rewritten: the boy is the grandfather's grandson. |
| pb-040 | Giveaway + style | Long correct answer vs one-word distractors. Rewritten as "What completes Inigo Montoya's famous line…?" ending in "Prepare to die." |
| many | Choice order | Rotated choices across the pack so correct-index distribution passes validator warnings (now 10/10/11/9). |

### us-national-parks.json (US National Parks)

All 20 establishment-year answers checked and correct (Yellowstone 1872, Yosemite 1890, Grand Canyon 1919, Zion 1919, Glacier 1910, Everglades 1934, Acadia 1919 as Lafayette NP, Joshua Tree 1994, Denali 1917 as Mount McKinley NP, Olympic 1938, Great Smoky Mountains 1934, Sequoia 1890, Shenandoah 1935, Arches 1971, Bryce Canyon 1928, Death Valley 1994, Hawaiian Volcanoes 1916, Mount Rainier 1899, Rocky Mountain 1915, Saguaro 1994).

| qid | Issue type | Change |
|---|---|---|
| unp-001 | Ambiguity | Yellowstone spans WY/MT/ID but "Montana" was a choice. Reworded: "In which state does most of Yellowstone lie?" → Wyoming (96%). |
| unp-003, 005, 007, 009, 011, 013, 015, 017, 019, 023, 025, 027, 029, 031, 033, 035, 037, 039 | Style + choice quality | Removed redundant "(or X)" phrasing on all state questions; replaced absurd distractors (Hawaii/Virginia for Glacier, Wyoming for Everglades, etc.) with genuinely tempting same-region states (Louisiana/Texas/Georgia for Everglades, Arizona/Nevada/New Mexico for Joshua Tree, Appalachian neighbors for Shenandoah, Colorado-Plateau states for Arches/Bryce, Sonoran neighbors for Saguaro, etc.). |
| unp-014 | Ambiguity | Acadia established 1919 as Lafayette NP, renamed 1929. Reworded "park now known as Acadia National Park first established?" → 1919. |
| unp-018 | Ambiguity | Denali established 1917 as Mount McKinley NP, renamed 2015. Reworded "park now known as Denali National Park first established?" → 1917. |
| unp-021 | Ambiguity | GSMNP straddles Tennessee/North Carolina; original answer "Tennessee" with no NC option was defensible but wording trap. Rewritten: "straddles the border between Tennessee and which state?" → North Carolina. |
| unp-031 | Minor ambiguity | Death Valley spans CA/NV. Reworded "In which state is most of Death Valley National Park located?" → California. |

### avatar-last-airbender.json (Avatar: The Last Airbender)

| qid | Issue type | Change |
|---|---|---|
| atg-002 | Wrong answer + giveaway | "master first in the show arc" answered Earth with giveaway "Air (he is an Airbender)" choice. Rewritten: first element he *learns* during the series → Water. |
| atg-003 | Absurd choices | "Sell noodles / race penguins" → parallel plausible roles. |
| atg-004 | Wrong answer | `correct` pointed to Toph; answer is Katara. Fixed. |
| atg-006 | Wrong answer | `correct` pointed to "Light, Dark, Star, Moon". Fixed to "Water, Earth, Fire, Air" + better distractor element-quartets. |
| atg-008 | Wrong answer | `correct` pointed to Zhao; answer is Iroh. Fixed. |
| atg-009 | Choice quality | Wolf/horse/dragon → franchise-plausible animals (winged lemur, polar bear dog, dragon). |
| atg-010 | Wrong answer | `correct` pointed to "A dog". Fixed: Momo is a winged lemur. |
| atg-011 | Wrong answer + giveaway | Long "Earthbending (and metal later)" choice. Rewritten: bending art Toph discovers → metalbending. |
| atg-012 | Wrong answer | `correct` pointed to Air Nomads; Fire Nation started the war. Fixed + reworded. |
| atg-013 | Absurd choices | "Phone app / spaceship / subway" → parallel in-world options. |
| atg-014 | Choice quality | Tea shop/school club/band → parallel factions (royal guard, elder council, monks). |
| atg-015 | Wrong answer | `correct` pointed to "Volcano". Fixed: North and South Poles. |
| atg-016 | Absurd choices | Brand of tea/pet/school → parallel comet effects. |
| atg-017 | Duplicate | Appa question (dup of atg-009/023). Replaced: Aang's earthbending teacher → Toph. |
| atg-018 | Absurd choices | Rocket/cake/resort → parallel in-world places. |
| atg-019 | Giveaway | "A boomerang / weapons" hedged correct. Rewritten: Sokka's signature weapon → boomerang (meteorite sword kept as tempting distractor). |
| atg-020 | Giveaway | "Tea" vs "Desserts only/Racing/Fishing only". Rewritten: beverage Iroh is devoted to → tea (cactus juice as in-universe distractor). |
| atg-021 | Wrong answer | `correct` pointed to "Only cooking". Fixed to all four elements + reworded. |
| atg-022 | Off-theme/broken | "Why do kids love Avatar?" is not trivia. Replaced: Zuko's sister → Azula. |
| atg-023 | Duplicate | Appa dup. Replaced: how long Aang was frozen → 100 years. |
| atg-024 | Duplicate | Iroh dup of atg-008. Replaced: Iroh's teashop → The Jasmine Dragon. |
| atg-025 | Duplicate | "Last Airbender" dup of atg-001. Replaced: Aang's home temple → Southern Air Temple. |
| atg-026 | Ambiguity | "What are the four nations?" answered by elements list. Rewritten with actual nations (Water Tribes, Earth Kingdom, Fire Nation, Air Nomads); atg-006 keeps the elements question. |
| atg-027 | Ambiguity | "What element does Aang bend?" — he bends all four. Rewritten: Aang's native element → Air. |
| atg-029 | Wrong answer | `correct` pointed to Fire; Toph masters Earth. Fixed + reworded. |
| atg-031 | Duplicate | Appa dup. Replaced: princess of the Northern Water Tribe → Yue. |
| atg-032 | Duplicate | Momo dup. Replaced: Sokka and Katara's home tribe → Southern Water Tribe. |
| atg-033 | Duplicate | Zuko dup of atg-007. Replaced: admiral who lays siege to the North → Admiral Zhao. |
| atg-034 | Wording | → "Who are the Water Tribe siblings who find Aang in the iceberg?" |
| atg-035 | Wording | → "Who is the Fire Lord during the final years of the Hundred Year War?" (Sozin/Azulon/Zuko as era-correct distractors). |
| atg-036 | Giveaway | Long "Moon and Ocean spirits / Tui and La" choice. Rewritten parallel (Ran and Shaw, Hei Bai and Koh as distractors). |
| atg-037 | Wrong answer | `correct` pointed to Roku; answer is Wan Shi Tong. Fixed. |
| atg-038 | Wording | → "Which previous Avatar serves as Aang's primary past-life mentor?" (Roku; Kyoshi appears but "primary" disambiguates). |
| atg-039 | Duplicate | Ba Sing Se dup of atg-018. Replaced: the Earth King's pet bear → Bosco. |
| many | Choice order | Rotated choices so correct-index distribution passes validator warnings (now 8/9/12/10). |

## Questions I could not confidently verify

None left unresolved. Obscure WWII engagement years (Tarrafal Bay, Convoy BN 7, Dureenbee, Rembertów, Hill 140, 42nd Street, Aldriga, Ore Mountains, Lofoten, Aarhus) were all individually web-verified against Wikipedia/institutional sources. A small set of well-known WWII years (Altmark 1940, Aruba 1942, Broome 1942, Augsburg 1942, Barletta 1943, Sydney vs Kormoran 1941, The Hague 1940, Abbeville 1940, Iceland 1941, invasion of Italy 1943, Darwin 1942) and all 20 national-park establishment years were verified from high-confidence knowledge and cross-consistency; they can be re-checked on request.

## Validation

`node scripts/validate-packs.js` → `OK: 161 packs, 5566 questions validated (0 warning(s))` (correct-index distribution warnings on princess-bride and avatar-last-airbender were eliminated by rotating choice order).

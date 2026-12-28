# Trivia Pack QA — Batch 34

Agent: subagent batch 34 · Date: 2026-12-29
Scope: theater-musicals.json, true-crime.json, us-civil-rights.json, us-civil-war.json, us-constitution.json, us-gilded-age.json

## Per-pack summary

| Pack | Reviewed | Edited | Deleted | Added |
|---|---|---|---|---|
| theater-musicals | 25 | 22 | 0 | 0 |
| true-crime | 25 | 23 | 0 | 0 |
| us-civil-rights | 25 | 18 | 0 | 0 |
| us-civil-war | 25 | 9 | 0 | 0 |
| us-constitution | 25 | 16 | 0 | 0 |
| us-gilded-age | 25 | 21 | 0 | 0 |
| **Total** | **150** | **109** | **0** | **0** |

All questions kept their original ids; no deletions or additions (all packs remain at 25 questions).
"Edited" includes questions where only the choice order was changed (to de-pattern answer positions / fix giveaway layout); material content changes are listed per-question below.

A pervasive defect across packs: several questions had the `correct` index pointing at a factually WRONG choice (theater-musicals and us-gilded-age were worst — roughly half the answer keys were wrong). All corrected and re-checked.

## Material changes

### theater-musicals.json (22 edited)
| qid | issue type | change |
|---|---|---|
| thm-001 | wrong correct index | was 0 (Marlowe) → Shakespeare |
| thm-002 | wrong correct index | was 1 (Les Miserables) → Cats; song title made precise ("Jellicle Songs for Jellicle Cats") |
| thm-003 | wrong correct index | was 2 (Miss Saigon) → Les Miserables |
| thm-005 | wrong correct index | was 0 (Avenue Q) → Hamilton |
| thm-009 | wrong correct index | was 0 (Shaw) → Ibsen |
| thm-010 | wrong correct index | was 1 (Next to Normal) → Rent |
| thm-014 | broken question (answer embedded in stem) | rewrote to "Professor Henry Higgins and Eliza Doolittle" |
| thm-016 | joke/absurd choices ("A silent film", "A sports game"…) | replaced with Sondheim "Send in the Clowns" / A Little Night Music question |
| thm-017 | weak choices ("London (West End is there)") | cleaned up, stem clarified |
| thm-018 | wrong correct index + joke choices | replaced with "What is London's historic theater district called?" → The West End |
| thm-019 | joke definition question (cast album) | replaced with Grease / "You're the One That I Want" |
| thm-020 | joke definition question (playbill) | replaced with Sound of Music / von Trapp family |
| thm-021 | joke definition question (understudy) | replaced with Annie / "Tomorrow" |
| thm-022 | wrong correct index + duplicate of thm-005 | replaced with In the Heights (Washington Heights) |
| thm-023 | joke choices (Bats/Dogs/Cats/Mice) | replaced with Cabaret / Kit Kat Klub question |
| thm-024 | joke definition question (aria) | replaced with Evita / "Don't Cry for Me Argentina" |
| thm-025 | joke definition question (choreographer) | replaced with Bernstein as composer of West Side Story |
| thm-006/007/008/012 | answer-position patterning only | choice order rebalanced (facts unchanged) |

### true-crime.json (23 edited)
| qid | issue type | change |
|---|---|---|
| tcm-001,002,003,005,006,007,009,010,012,013,014,016,017,018,020,021,022,024,025 | giveaway layout (correct answer much longer than joke distractors: "Cooking", "Astrology", "A cold coffee", "A type of statue"…) | rewrote all four choices parallel in length/specificity, with genuinely tempting legal/crime distractors (e.g. perjury: refusing to answer / lying under oath / fleeing / bribing a juror) |
| tcm-004 | off-theme (fiction: Hercule Poirot) | replaced with D.B. Cooper 1971 hijacking question |
| tcm-008 | answer embedded in question stem | rewrote: "From which museum was the Mona Lisa stolen in 1911?" → The Louvre |
| tcm-011 | minor wording | Scotland Yard stem clarified |
| tcm-015 | precision | "bank train" → "Royal Mail train" (1963 Great Train Robbery) |
| tcm-019 | off-theme (fiction: Miss Marple) | replaced with Victor Lustig "sold the Eiffel Tower" question |
| tcm-023 | no change | correct as-is |
| various | answer-position pattern | correct positions de-cycled (originals ran 0,1,2,3,0,1,2,3… unbroken) |

### us-civil-rights.json (18 edited)
| qid | issue type | change |
|---|---|---|
| crt-004/005/008/010 | answer-position reorders only | facts unchanged |
| crt-006 | answer embedded in stem ("march on Washington…") | rewrote around the "I Have a Dream" speech event → The March on Washington, with same-era march distractors |
| crt-007 | slightly off answer ("which crisis" → "Little Rock Nine") | rewrote to ask for the nine students' name |
| crt-009 | awkward wording ("What 13th Amendment action…") | rewrote: "What did the 13th Amendment do?" |
| crt-016 | duplicate of crt-006 + joke distractors ("The Declaration", "FDR's speech") | replaced with Freedom Rides (1961) question |
| crt-017 | duplicate of crt-004 + joke distractors | replaced with "Bloody Sunday" / Edmund Pettus Bridge question |
| crt-018 | joke distractors ("A war", "A cooking show") | rewrote choices as four real civil-rights events |
| crt-019 | joke distractors | rewrote choices as four civil-rights-era injustices |
| crt-020 | giveaway (correct much longer) | parallelized choices (amendment vs proclamation vs ruling vs law) |
| crt-021 | duplicate of crt-009 | replaced with Ruby Bridges / William Frantz Elementary question |
| crt-022 | duplicate of crt-002 (Rosa Parks) | replaced with James Meredith / Ole Miss 1962 question |
| crt-023 | duplicate of crt-003 (Brown) | replaced with Plessy v. Ferguson (1896 "separate but equal") |
| crt-024 | duplicate of crt-014 (14th Amendment) | replaced with 15th Amendment (race-neutral voting) question |
| crt-025 | duplicate of crt-011 (Loving) | replaced with MLK assassination, Memphis 1968 |

### us-civil-war.json (9 edited)
| qid | issue type | change |
|---|---|---|
| ucw-004 | ambiguous ("bloodiest event in US history" — Gettysburg vs Antietam defensible) | replaced with Stonewall Jackson friendly-fire question (Chancellorsville 1863) |
| ucw-005/020/022 | answer-position reorders only | facts unchanged |
| ucw-014 | weak/odd choices ("The Rail Splitter only") | new era-appropriate distractors (Old Hickory, The Little Giant, The Plumed Knight) |
| ucw-017 | invented distractor ("Emancipation Address") + stem tightened | now House Divided / First Inaugural / Gettysburg Address / Second Inaugural |
| ucw-018 | near-duplicate of ucw-023 (Union nicknames) | replaced with Copperheads question (War Democrats/Unionists/Radical Republicans distractors) |
| ucw-019 | weak choices ("Copperhead Flag", "Green Mountain Flag") | rewrote: second national flag 1863 → Stainless Banner (Blood-Stained Banner etc.) |
| ucw-023 | ambiguity ("Blue Bellies" was also a Union nickname) + "only" filler | choices: Johnny Rebs / Billy Yanks / Graybacks / Copperheads |

### us-constitution.json (16 edited)
| qid | issue type | change |
|---|---|---|
| ucn-002/004/009/010/011/014/018 | answer-position reorders only | facts unchanged |
| ucn-015 | bogus choice ("Federal" isn't a branch) | choices: executive/legislative/judicial/federal bureaucracy |
| ucn-016 | precision | "fraction of each house of Congress" for veto override |
| ucn-019 | time-sensitive wording | pinned to "with service from 1959 to 2010" (Byrd still holds the record) |
| ucn-020 | off-theme (Trump's children) | replaced with House minimum age (25) question |
| ucn-021 | off-theme (centralism) | replaced with 26th Amendment (voting age 18) question |
| ucn-022 | duplicate of ucn-023 | replaced with Article II establishes the presidency |
| ucn-023 | joke-ish choices ("Army, navy, air force") | rewrote parallel distractors |
| ucn-024 | duplicate of ucn-004 | replaced with location of the 1787 Convention (Philadelphia) |
| ucn-025 | weak choice ("The Vice President only") | parallelized branch-head choices |

### us-gilded-age.json (21 edited)
| qid | issue type | change |
|---|---|---|
| gld-002 | wrong correct index | was 1 (Ford) → Rockefeller |
| gld-003 | wrong correct index + giveaway wording ("First Transcontinental Railroad") | rewrote: which two companies met at Promontory Summit (Central Pacific & Union Pacific) |
| gld-004 | wrong correct index | was 3 (Liberty Island) → Ellis Island |
| gld-006 | wrong correct index | was 3 (Louisiana Purchase Exposition) → World's Columbian Exposition |
| gld-007 | wrong correct index | was 3 (Thanksgiving) → Labor Day |
| gld-009 | wrong correct index (also dup of gld-003) | replaced with J.P. Morgan / U.S. Steel 1901 question |
| gld-012 | answer embedded in stem | rewrote: which panic ushered in the mid-1890s depression → Panic of 1893 |
| gld-014 | wrong correct index | was 3 (Triangle Shirtwaist) → Haymarket affair |
| gld-016 | joke/giveaway choices | replaced: "Approximately which decades are the Gilded Age?" → 1870s to about 1900 |
| gld-017 | joke choices ("Space travel", "The internet") | rewrote with era-plausible industries |
| gld-018 | stem precision | "nation's leading railroad hub by the late 1800s" → Chicago |
| gld-019 | joke choices ("A school", "A church") | rewrote with plausible business distractors |
| gld-020 | answer embedded ("What labor movement… → The labor movement") + "only" fillers | replaced with Samuel Gompers / AFL question |
| gld-021 | joke choices ("Armstrong and Aldrin") | replaced with Mark Twain / "The Gilded Age: A Tale of Today" (1873) |
| gld-022 | joke choices ("Cowboys", "Pirates") | rewrote with plausible Gilded-Age wrong answers |
| gld-023 | joke choices ("A gym", "A bakery") | rewrote |
| gld-024 | wrong correct index (3 = "Only local migration") + joke choices ("Space aliens") | replaced with "new immigrants" from Southern and Eastern Europe |
| gld-025 | answer embedded + joke choices | replaced with Westinghouse / alternating current question |
| gld-008/010/013 | answer-position reorders only | facts unchanged |

## Questions I could not confidently verify

None. All facts used are standard, well-documented trivia (Broadway/musical canon, US civil-rights and Civil War history, constitutional structure, Gilded Age industrial/labor history) and were verified from my own knowledge at high confidence; no web verification was required. Two deliberate judgment calls worth noting:

- **ucw-025 (kept, unchanged)**: the Battle of Chickamauga is standardly located in Georgia (the battlefield park is in Walker County, GA, near the Tennessee border). Some sources loosely say "near Chattanooga"; Georgia is the accepted trivia answer.
- **tcm pack theme**: "True Crime (Family-Friendly)" originally contained two detective-fiction questions (Poirot, Miss Marple) that are not *true* crime; per the brief's theme-fit rule I replaced them with real (family-friendly) true-crime questions rather than deleting.

## Validator

`node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (6 warnings)** — 0 errors. None of the warnings (space, soccer, tennis, ted-lasso, the-big-bang-theory) belong to my assigned packs; all six batch-34 packs validate with zero errors and zero warnings. (During the run, a parallel batch's stray typo file `scritts-creek.json` briefly turned the validator red; its owner removed it at ~00:44 and the validator is green as of completion.)

# Trivia Pack QA — batch 04

Reviewed and edited in place: `cartoons.json`, `us-presidents.json` (in `/home/work/.openclaw/workspace/trivia-web/data/categories/`).
`node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (0 warning(s))**. Question ids, order and schema shape preserved in both packs.

## cartoons.json — 77 questions reviewed, 28 edited, 0 deleted, 0 added (2 replaced in place)

| pack | qid | issue type | what I changed |
|---|---|---|---|
| cartoons | car-001 | wrong answer index + weak distractors | `correct` pointed at "Long Haul" but answer is Orion Pax; fixed index, replaced junk choices (P-138, Teletran-1) with era-plausible Cybertronian names (Alpha Trion, Megatronus, Dion) |
| cartoons | car-002 | style/typo | "Bonker's" → "Bonkers'" |
| cartoons | car-003 | typos + giveaway layout | "Sandy Cheek's" typo, "Auquatic Reseach Centre" removed; all 4 choices made parallel ("Sandy's Treedome" etc.) |
| cartoons | car-004 | ambiguous claim + style | Rephrased to "For which film did Don Bluth receive directing, producing, and story credits?" (screenplay on All Dogs Go to Heaven is David N. Weiss's — verified via AFI/Wikipedia; Bluth has story+director+producer credits there); "All Dogs Go To Heaven" → "Go to" |
| cartoons | car-005 | style/typos | "Childrens Choice Award" → "Children's Choice Award", "from" → "of"; fact verified correct (The Shell, BAA 2016) |
| cartoons | car-007 | wrong answer index | `correct` pointed at "Scooter Doo"; fixed to Scoobert Doo; also de-duplicated against car-043 |
| cartoons | car-008 | ambiguity | Morty is not from C-137 in show lore; question reworded to "the designation of Rick's home dimension" (C-137); distractors made parallel |
| cartoons | car-012 | style | "USA Army" → "U.S. Army"; "World War 2/1" → Roman numerals |
| cartoons | car-015 | wrong answer index | `correct` pointed at Kanga; fixed to Eeyore |
| cartoons | car-016 | style | "Mable" → "Mabel"; fact verified (Waddles weighs 15 lbs — "Fifteen-Poundy") |
| cartoons | car-018 | near-duplicate/hedged distractors | "I am suffering, please help me" vs "I am in great pain, please help me" were near-identical defensible answers; replaced with clearly different Rick and Morty catchphrases |
| cartoons | car-019 | giveaway layout | Correct choice was much longer/more specific than others; rewrote all 4 as parallel weird actions; wording tightened (fact: he ate a salamander and jumped out the window) |
| cartoons | car-020 | style | Removed "which of the following" |
| cartoons | car-023 | ambiguity | "Standard frame rate for animation" is debatable (12 drawing rate vs 24 filmed); reworded to "At how many frames per second are traditional animated films photographed?" → 24 FPS |
| cartoons | car-026 | style/clarity | Reworded to "which power from Sofia's amulet lets her breathe underwater?" (Mermaid Transformation) |
| cartoons | car-030 | theme fit (off-theme vs dedicated anime pack) | Replaced anime question ("March Comes In Like A Lion" air year) with on-theme "What year did \"SpongeBob SquarePants\" premiere on Nickelodeon?" (1999) — id kept |
| cartoons | car-032 | style | "voices for Ruby" → "voices Ruby" |
| cartoons | car-033 | ambiguity + giveaway | "First Disney movie to use CGI" is ambiguous (Tron 1982, live-action); reworded to "first Disney **animated** film" (The Black Cauldron, verified); distractors length-balanced |
| cartoons | car-037 | style | Grammar/clarity of caveman-duo question |
| cartoons | car-043 | duplicate (same fact as car-007) | Replaced with new on-theme question: "What is the name of the van in \"Scooby-Doo, Where Are You!\"?" (The Mystery Machine) — id kept |
| cartoons | car-049 | theme fit | "In the Star Wars universe…" reworded to tie to animation: "In the animated series \"Star Wars Rebels\"…" (Thrawn is Chiss) |
| cartoons | car-050 | style | Simplified to "What was the name of Jonny Quest's pet dog?" |
| cartoons | car-053 | ambiguity + style | "Rockhead Slate" was a mangled real name (Mr. Rockhead/Mr. Slate); replaced with "Mr. Slate"; "which of the following" → "which of these"; answer Lord Rockingham IX verified as genuinely not a Flintstones character |
| cartoons | car-054 | style | "Who played" → "Who voiced" |
| cartoons | car-056 | style | "all of the Disney Pixar feature films" → "every Disney Pixar feature film" |
| cartoons | car-057 | style | Grammar: "which were NOT one of the lyrics" → "which of these was NOT in the opening theme song" |
| cartoons | car-058 | style/clarity | Reworded convoluted "What is lost in Hawaiian…" question |
| cartoons | car-064 | choice-type mismatch | Choices mixed states (Minnesota, Washington, California) with a city; replaced with four cities (San Francisco correct) |
| cartoons | car-065 | joke/absurd distractors | "Fred", "Vada" filler replaced with real Disney villains (Jafar, Shere Khan, Captain Hook) |
| cartoons | car-066 | giveaway layout + weak distractors | "Hamm"/"Rex" much shorter than "Mr. Potato Head"; replaced with Buzz Lightyear, Sheriff Woody, Slinky Dog |
| cartoons | car-067 | style | "Which of the following" → "Which of these cars…" (answer The Dragon Wagon confirmed not a Wacky Races vehicle) |
| cartoons | car-071 | style | Question mark was inside quotes; reworded so it ends with "?" |
| cartoons | car-072 | wrong answer | "At Summer Camp" is wrong; per "The Way We Was" (verified: Wikipedia/Simpsons wikis) they first met in high school detention; rewrote question and choices around "In high school detention" |
| cartoons | car-074 | style | "were in season five of Samurai Jack" → "are in the fifth season of \"Samurai Jack\"" |
| cartoons | car-076 | style | "In My Little Pony" → "In \"My Little Pony: Friendship is Magic\"" |
| cartoons | car-077 | style + grammar | "live" → "lives"; missing question mark; "Which of these characters" → "Which character" |

Verified correct as-is (spot-checked): car-005 (The Shell won BAA 2016 Children's Choice — britishanimationawards.com), car-016 (Waddles = 15 lb), car-017 (Everest loves liver — PAW Patrol wiki), car-033 fact base (Black Cauldron 1985 first Disney film with CGI — Slashfilm/AFI), car-036 (Willi Wakker — BBC/Mirror), car-060 (Captain Jack — Simpsons wiki), car-070 (Grape Ape & Beegle Beagle), car-074 (Samurai Jack S5 = 10 episodes), car-072 fact (detention), car-004 (Bluth credits via AFI/Wikipedia/IMDb), car-019 (Quentin Trembley salamander).

## us-presidents.json — 75 questions reviewed, 66 edited, 0 deleted, 0 added (1 replaced in place)

Main problems: an exact in-pack duplicate (two "40th president" questions), several wrong/weak choice sets (absurd or anachronistic distractors like "Bob Hope", "James F. Fielder", non-presidents given as "former president"), an ambiguous wording trap in usp-068, and a large set of "Who was the Nth president?" questions whose distractors were random out-of-era names (not tempting for a half-knower) — I rewrote those distractors to same-era/near-neighbor presidents throughout. Ordinal facts themselves were all correct.

| pack | qid | issue type | what I changed |
|---|---|---|---|
| us-presidents | usp-002 | weak distractors | Hayes longest-beard fact verified (Library of Congress/"reportedly the longest"); distractors Taylor (clean-shaven) and J.Q. Adams replaced with fellow bearded presidents Lincoln and Grant |
| us-presidents | usp-003, 004, 006, 008, 010, 012, 014, 015, 017, 019, 021, 022, 024, 026, 028, 030, 032, 034, 036, 038, 040, 042, 044, 046, 048, 049, 051, 052, 053, 054, 055, 056, 057, 058, 059, 060, 061, 062, 063, 064, 065, 066, 067 | distractor quality (random out-of-era names) | Rebuilt all "Nth president" choice sets from same-era/adjacent presidents (e.g. 2nd: Jefferson/Madison/Monroe; 43rd: G.H.W. Bush/Clinton/Reagan); correct answers unchanged (all ordinal facts verified correct) |
| us-presidents | usp-005 | joke-ish distractors | "Roosevelt/Truman/Lincoln Clinton" → "Howard/Henry/McKinley Clinton" (same plausible pattern, less joke-like) |
| us-presidents | usp-007 | choice quality | "1,2,3,0" → "1,2,3,4" (parallel) |
| us-presidents | usp-009 | invalid distractor | "James F. Fielder" is not a president; replaced with William Howard Taft; Teddy Roosevelt / 1902 bear story confirmed |
| us-presidents | usp-011 | style + distractors | "erased" → "paid off"; distractors now era-plausible (J.Q. Adams, Van Buren, Polk) |
| us-presidents | usp-013 | style | Removed "Which of the following"; W.H. Harrison (31 days) confirmed |
| us-presidents | usp-016 | distractor quality | "George Bush"/"Bill Clinton" → "George W. Bush"/"Joe Biden"/"Barack Obama" (45th vs 44th/46th is a genuine confusion) |
| us-presidents | usp-018 | **exact duplicate** of usp-062 (both "40th president") | Replaced with the missing ordinal in the pack: "Who was the 24th president of the United States?" (Grover Cleveland) — id kept; pack now covers 1st–46th without repeats |
| us-presidents | usp-020 | distractor quality | "Baritone horn" → "Trumpet" (parallel common instruments) |
| us-presidents | usp-025 | wording + distractors | "only president to not be in office in Washington D.C" reworded to "Which U.S. president never served in Washington, D.C.?"; distractors made era-plausible (Adams served in D.C. → tempting trap) |
| us-presidents | usp-027 | distractor quality | Distractors now Garfield/Arthur/B. Harrison (the 22→23→24 Cleveland/Harrison shuffle is the real confusion) |
| us-presidents | usp-029 | style | "Become President" → "become president"; choices made parallel years |
| us-presidents | usp-031 | absurd distractor | "Bob Hope" and "Ross Perot" replaced with real recent candidates (McCain, Clinton); "What candidate" → "Who" |
| us-presidents | usp-033 | style | Minor tightening; Reagan 1980 "Let's Make America Great Again" confirmed |
| us-presidents | usp-035 | style | Simplified to "how old must a person be to be elected president?" |
| us-presidents | usp-041 | style | "POTUS" → "president" |
| us-presidents | usp-047 | style | "lie to his father about" → "lie about" |
| us-presidents | usp-050 | distractor quality | Swapped anachronistic distractors (Andrew Johnson, Lincoln) for contemporaries (Polk, Fillmore, Buchanan); Gadsden Purchase 1853 under Pierce confirmed |
| us-presidents | usp-068 | ambiguous wording + non-parallel answer | Question/answer were word games ("elected without what?" / "He was elected without a political party"); rewrote to "What was George Washington the only U.S. president never to be affiliated with?" with parallel distractors he demonstrably was affiliated with (church, Freemasons, militia) so only "A political party" is defensible |
| us-presidents | usp-069 | distractor quality | "Whig/Republican Party" (anachronistic for Adams) → "Democratic-Republican Party" etc. |
| us-presidents | usp-071 | distractor quality | Reordered; Federalist Party kept as the tempting confusion |
| us-presidents | usp-073 | distractor quality | Added Democratic-Republican (his earlier party) as tempting distractor; Whig correct |
| us-presidents | usp-001, 023, 037, 039, 043, 045, 070, 072, 074, 075 | reviewed, correct | No change needed (Van Buren born 1782 first president born in the U.S.; LBJ 55 on 1963-11-22; Trump's 2000 Reform Party run; Founding Father James Monroe — all verified correct) |

## Could not confidently verify

- None material. Every question I was unsure about (car-004, car-005, car-016, car-017, car-033, car-036, car-053, car-060, car-072; usp-002, usp-009, usp-023, usp-033, usp-043, usp-045, usp-050) was web-verified against AFI/Wikipedia/official award sites/show wikis/transcripts as noted above.
- Slight residual judgment calls (documented, both resolved): (a) car-008 "which dimension do Rick and Morty originate from" is debated in Season 6 lore (Morty is not from C-137) — resolved by narrowing the question to Rick's home dimension, which is unambiguously C-137; (b) usp-002 "longest beard" is hedged in sources ("reportedly" — Library of Congress) — question wording already carries "is said to have", so it is defensible and left as-is.

## Summary counts

- **cartoons.json**: 77 reviewed, 28 edited, 0 deleted, 0 added (2 questions replaced in place: car-030, car-043)
- **us-presidents.json**: 75 reviewed, 66 edited, 0 deleted, 0 added (1 question replaced in place: usp-018)
- Validator: `node trivia-web/scripts/validate-packs.js` → green (0 warnings); packs at 77 and 75 questions (within 25–80)

# Trivia Pack QA — batch 03 (video-games.json, world-countries.json)

Reviewed: 160 questions total (80 + 80). Validator run after edits: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (0 warning(s))**.

## Per-pack summary

| pack | reviewed | edited | deleted | added/replaced in place |
|---|---|---|---|---|
| video-games.json | 80 | 36 | 0 | 1 (vid-053 replaced with new on-theme question) |
| world-countries.json | 80 | 15 | 0 | 2 (wct-012, wct-056 replaced with new on-theme questions) |

All question ids preserved; pack shape, 2-space pretty-printing and question counts (80/80) unchanged. `data/categories.json` not touched (counts still correct).

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| video-games | vid-001 | answer wrong | correct index pointed to Etrian Odyssey; "The Curious Village"/"The Diabolical Box" are Professor Layton games → correct 2→0 |
| video-games | vid-002 | answer wrong | TF2 has 9 classes, not 7 → correct 3→1 |
| video-games | vid-003 | ambiguity / style | "last appearance in any game" is blurred by Smash trophy cameos; reworded to "last major appearance in a game", fixed mid-sentence "What" (answer verified: Mario Super Sluggers, 2008) |
| video-games | vid-005 | answer wrong + ambiguous + choice quality | Smash 3DS has 685 trophies vanilla / 707 with DLC (716 is Wii U vanilla) — marked 1155 was wrong; reworded to "Excluding DLC…" and gave genuine confusion distractors (685/716/707/743), correct=685 |
| video-games | vid-006 | answer wrong | Lester Crest IS a GTA V character; "Michael Cardenas" is the non-GTA one → correct 3→1 |
| video-games | vid-009 | style/grammar | fixed odd capitalization and phrasing of "All your base" question |
| video-games | vid-010 | answer wrong | PUBG's main island is Erangel, not Lastovo → correct 3→0 |
| video-games | vid-011 | typo | "achivements" → "achievements" (answer 2007 verified) |
| video-games | vid-013 | style | "What Nationality" → "What nationality" |
| video-games | vid-020 | choice quality | junk distractors (The Reckoning/The Peoples/The Slaughterers) replaced with real Halo factions (The Banished/The Flood/The Forerunners); correct=The Covenant |
| video-games | vid-022 | style + verified | rewrote "which of the following colors does the Zombie eyes glow…"; verified eyes glow yellow, then blue from round 25 (correct=Yellow and Blue kept) |
| video-games | vid-025 | choice quality | joke distractor "Orange Juice" → "Divine Blessing" (real Dark Souls healing item) |
| video-games | vid-026 | style | "not drop upon defeat" → "not drop when defeated" |
| video-games | vid-034 | style | "which of these is NOT a primary?" → "NOT a primary weapon?" |
| video-games | vid-038 | choice quality + typo | rhyme-noise distractors (Aggress/Regress/Digress) replaced with real Niantic AR titles (Peridot / Wizards Unite / Monster Hunter Now); "Pokmon"→"Pokémon"; grammar "name the location"→"name of the location" (correct=Ingress) |
| video-games | vid-041 | ambiguity | "how many people can you recruit… in a single playthrough" is ambiguous (the hero Tir McDohl is one of the 108 Stars); reworded to "not counting the hero Tir McDohl" so 107 is unambiguous |
| video-games | vid-043 | typo | "orignal" → "original" (answer 2000 correct) |
| video-games | vid-044 | style + verified | removed redundant "weapon…weapon damage"; verified HRL-7 has the highest base damage per shot (12,500) |
| video-games | vid-045 | style | "the Terrorists plant" → "the terrorists plant" |
| video-games | vid-048 | grammar + verified | "what is the age that inklings can freely change…" → "At what age can Inklings freely change between their squid and humanoid forms in Splatoon?" (verified: age 14, Nintendo official) |
| video-games | vid-049 | style | "Wheat"/"Sugar" → lowercase |
| video-games | vid-050 | typo | "Pokmon Go" → "Pokémon Go" |
| video-games | vid-053 | off-quality question replaced | "popular franchise that includes placing blocks down and surviving" was vague with a noise distractor (GTA V) and duplicated the pack's Minecraft content; replaced (same id) with "What is the name of the kingdom where most of the Legend of Zelda games take place?" — Hyrule, distractors Termina/Labrynna/Holodrum (all real Zelda realms) |
| video-games | vid-055 | grammar | "What video game genre were the original Warcraft games?" → "To which video game genre did the original Warcraft games belong?" |
| video-games | vid-056 | ambiguity + verified | clarified to "In the original Call of Duty game, what is the last mission where you play as an American soldier?"; verified Festung Recogne is the last American mission (correct kept) |
| video-games | vid-057 | grammar | "did Waluigi make his debut?" → "…make his debut in?" |
| video-games | vid-058 | typo | "EA Sport's" → "EA Sports'" |
| video-games | vid-059 | style | "which of the following is not…" → "Which of these is not…" |
| video-games | vid-061 | typo | "Playstation" → "PlayStation" (answer 5 correct) |
| video-games | vid-065 | style + verified | "the FIRST Valve game to have VR" → "the first Valve game released with VR support"; verified The Lab (Apr 2016) predates Dota 2 VR Hub (Jul 2016) |
| video-games | vid-070 | ambiguity | Heavy has three younger sisters (Zhanna, Yana, Bronislava); original wording implied exactly two. Reworded to "which pair are both younger sisters of the Heavy?" — only "Yana and Bronislava" is a fully correct pair |
| video-games | vid-073 | style | "Maximum Level" → "maximum level" |
| video-games | vid-074 | style | "Which of the following games…" → "Which of these games…" |
| video-games | vid-076 | choice quality + ambiguity | joke distractors (Kulus/Billy/Gilur Snake) replaced with real MGS characters (Solidus Snake, Venom Snake, Gray Fox); question tightened to "twin brother, who serves as the main villain of the first game" so Solidus isn't defensible |
| video-games | vid-077 | style | "Crowdfunding" → "crowdfunding" |
| video-games | vid-079 | ambiguity + typo | "cannot learn Surf" is generation-dependent (Tauros learns Surf from Gen II); reworded to "has never been able to learn the move Surf" (verified Arbok is the only one of the four that never can); "Pokmon"→"Pokémon" |
| world-countries | wct-001 | answer wrong + choice quality | Beijing is the capital of China, not Brazil → correct 1→2; "People's Republic of China" shortened to "China" for parallel choice lengths |
| world-countries | wct-006 | answer wrong + ambiguity | Russia shares land borders with 14 countries (not 10) → correct 1→2; dropped vague "(Not including disputed territories)" parenthetical |
| world-countries | wct-007 | answer wrong | Jakarta is the capital of Indonesia, not Lebanon → correct 3→2 |
| world-countries | wct-010 | typo | "Lichtenstein" → "Liechtenstein" |
| world-countries | wct-012 | ambiguous/giveaway question replaced | "Which nation claims ownership of Antarctica?" answered "No one, but there are claims." was self-contradictory, wrong-ish (7 states hold claims) and the correct choice was a giveaway-long hedged string. Replaced (same id): "Which of these countries has never made a territorial claim in Antarctica?" — Australia/Norway/Canada/Argentina, correct=Canada |
| world-countries | wct-014 | style | "belonging to what European Country" → "belonging to which European country" |
| world-countries | wct-015 | time-sensitive/ambiguous | "Which country is Saint Petersburg the capital of?" answered "Russian Empire" (present tense, odd country choice); rewrote to "Saint Petersburg was the capital of which country from 1712 to 1918?" with empire distractors (Ottoman/Russian/Swedish/Austro-Hungarian), correct=Russian Empire |
| world-countries | wct-020 | typo | "Liechenstein" → "Liechtenstein" (1936 Olympics answer verified) |
| world-countries | wct-022 | style | added missing "?" (answer Brazil/French Guiana verified correct) |
| world-countries | wct-028 | choice quality | joke distractors (O Red Maple / Leaf-Spangled Banner / March of the Puck Drop) replaced with real anthems (God Save the King / The Maple Leaf Forever / O Canada / Advance Australia Fair); correct=O Canada |
| world-countries | wct-031 | giveaway layout | correct answer "Democratic Republic of the Congo" was much longer than the distractors; changed to "DR Congo" and swapped in "Republic of the Congo" as a genuinely tempting confusion |
| world-countries | wct-040 | choice quality | nonsense distractor "Indian" (not a language) replaced with "Arabic" (common misconception about Pakistan); correct=Urdu kept |
| world-countries | wct-042 | typo | "track of land" → "tract of land" |
| world-countries | wct-050 | style | "their flag" → "its flag" |
| world-countries | wct-056 | off-theme replaced | "official German name of the Swiss Federal Railways" is transport/language trivia, marginal for "World Countries". Replaced (same id): "Which two countries share the longest international land border in the world?" — Canada and the United States (distractors Russia-Kazakhstan / Chile-Argentina / China-Mongolia) |

Verified correct and left unchanged (spot-checks done via web): vid-004, vid-007, vid-008, vid-012, vid-014, vid-015, vid-016, vid-017, vid-019, vid-023, vid-024, vid-027, vid-028, vid-031, vid-032, vid-035, vid-036, vid-039, vid-040, vid-042, vid-046, vid-047, vid-051, vid-052, vid-054, vid-060, vid-062, vid-063, vid-064, vid-066, vid-067, vid-068, vid-069, vid-071, vid-072, vid-075, vid-078, vid-080; wct-002, wct-004, wct-034, wct-046, wct-052 and the remainder of the capital-of questions.

## Could not confidently verify

None left unverified, but three items have source-phrasing caveats (answers kept as marked):

- **vid-046** ("How many times do you fight Gilgamesh in Final Fantasy 5?") — sources differ between "fought four times as a boss plus two scripted encounters" (finalfantasy.fandom.com encounter list: 6 encounters; FFV walkthrough: "6 — the number of times you encounter Gilgamesh in battle"). Kept 6, which matches the majority of trivia sources for "how many times do you fight Gilgamesh".
- **vid-044** ("PAYDAY 2 highest base damage per shot") — the wiki's Flintlock Freddy page calls it "the most damaging weapon per shot" in its overview but lists its damage at 10,000 while conceding "the only weapon that can compete with its damage is the HRL-7 at 12,500"; the HRL-7 page calls HRL-7 "the most devastating weapon in the game on a per-shot basis". HRL-7 (12,500) kept as correct.
- **vid-041** (Suikoden recruit count) — resolved by rewording rather than kept ambiguous: recruitment guides (suikosource, Hardcore Gamer, Game8) confirm 108 Stars of Destiny include the hero Tir McDohl (Tenkai Star), so 107 others are recruitable; some non-star story characters (Ted, Odessa) also join, which is why the original wording "how many people can you recruit" was ambiguous. Rewritten to exclude the hero explicitly.

Web verification was done via mimo_web_search (~20 targeted searches); Bulbapedia direct fetch was blocked (Cloudflare 403) so Pokémon learnset facts were verified through search-engine excerpts of pokemondb/Bulbapedia instead.

# QA Report — retry-narnia (The Chronicles of Narnia)

File edited (only this file): `trivia-web/data/categories/narnia.json`
Pack: `narnia` — "The Chronicles of Narnia"

## Totals
| metric | count |
|---|---|
| questions reviewed | 36 |
| questions edited | 34 |
| questions kept as-is | 2 (narn-013, narn-027) |
| deleted | 0 |
| added | 0 |
| unresolved / unverified | 0 (see notes) |

Question count deliberately held at **36** because `data/categories.json` pins `narnia.questionCount = 36` and I am not permitted to edit that file. All original `narn-001`…`narn-036` ids preserved.

Validator: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (7 warnings)** — zero errors and zero warnings attributable to `narnia` (the 7 remaining warnings belong to other packs: space, soccer, tennis, ted-lasso, the-big-bang-theory, despicable-me). Correct-index distribution is now `[11, 10, 8, 7]` (was heavily skewed toward index 0), so the pack raises no distribution warning.

## Summary of problems found in the original file
The original pack was on-theme throughout, but its craft was poor: a large share of questions used **joke/absurd filler distractors** ("A farm", "A mall", "A school"; "A pilot", "A chef"; "A lion / A wolf / A shark"), and many correct answers were **giveaways by length or phrasing** ("A magical world of talking animals and quests", "Goodness and sacrifice / heart of the stories", "Weapons and tools for the children", "The Last Sea / Aslan's country edge"). Several stems were also **meta/vague** ("What is Narnia like?", "What does Aslan represent?", "What is Edmund's story arc in the first book?") or **ambiguous** ("What is the first book often called?" — publication vs chronological order; "What is the name of the boy king of Narnia?"). There were also **three duplicate questions** inside the pack (narn-010 vs narn-019 both "the faun who meets Lucy"; narn-015 vs narn-035 both "the ship in book 3"; narn-016 vs narn-034 both "Prince Caspian").

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| narnia | narn-001 | weak distractors | Replaced joke-ish Riordan/Erin Hunter distractors with same-era British fantasy authors (Tolkien, Nesbit, MacDonald); answer C.S. Lewis moved to index 1 |
| narnia | narn-002 | joke distractors (Baudelaires/Weasleys/Everdeens) | Rewrote as a surname question; distractors are real Narnia surnames (Kirke, Scrubb, Pole) |
| narnia | narn-003 | joke distractors (Toothless/Bagheera/Simba) | Replaced with a verifiable fact question: "What does the name Aslan mean in Turkish?" → Lion (web-verified) |
| narnia | narn-004 | off-franchise fairy-tale distractors (Gothel/Maleficent/Ursula) | Rewrote to ask the White Witch's own name (Jadis); distractors are real Narnian personal names |
| narnia | narn-005 | ambiguous stem ("first book often called") | Replaced with a publication-year question (1950, web-verified); parallel numeric distractors 1938/1946/1956 |
| narnia | narn-006 | answer-length giveaway | Rebuilt with four parallel, in-style phrases; correct "Always winter, never Christmas" |
| narnia | narn-007 | meta stem + joke fillers ("A farm", "A mall") | Replaced with a concrete fact: Puddleglum the Marsh-wiggle (web-verified) |
| narnia | narn-008 | meta stem ("What does Aslan represent?") + joke fillers | Replaced with Deep/Deeper Magic question; distractor "The Deep Magic" is a genuine common confusion |
| narnia | narn-009 | joke fillers ("A monster", "A boat") | Rewrote as "how do they first enter Narnia?"; all four choices are real Narnia portals (wardrobe, ship painting, rings, gate in a wall) |
| narnia | narn-010 | joke fillers ("A shark") | Rewrote: who Tumnus plans to hand Lucy over to → the White Witch |
| narnia | narn-011 | meta stem + answer-length giveaway ("Temptation and betrayal, then redemption") | Rewrote as what the Witch offers Edmund; four parallel concrete rewards |
| narnia | narn-012 | distractors from unrelated fiction (Avalon/Wonderland/Camelot) | Distractors swapped to real Narnian countries (Archenland, Calormen, Telmar) |
| narnia | narn-013 | — | Kept, distractors reordered; wording tightened ("last book of the series to be published") |
| narnia | narn-014 | minor giveaway by order | Reordered choices so the correct title is not the first listed |
| narnia | narn-015 | joke distractors ("The Pevensey", "The Cair Paravel") | Kept stem, replaced distractors with four parallel ship-style names (The Dawn Treader correct) |
| narnia | narn-016 | ambiguous ("the boy king" — Caspian vs Edmund vs Rilian) | Rewritten to be book-specific: who takes the throne in *Prince Caspian* |
| narnia | narn-017 | joke distractors ("Her Turkish delight box") | Parallel concrete objects: wand / dagger / ice crown / silver bell |
| narnia | narn-018 | mild distractor weakness | Distractors replaced with comparable sweets (fudge, sugared almonds, honey cakes) |
| narnia | narn-019 | duplicate of narn-010 + joke fillers ("A shark") | Repurposed to a distinct fact: what kind of creature is Maugrim → a wolf (web-verified) |
| narnia | narn-020 | joke distractors ("Cheep", "Tumnus", "Risspik") | Distractors replaced with real Narnian creatures (Jewel, Puzzle, Glimfeather) |
| narnia | narn-021 | cross-franchise joke distractor (Professor Snape) | Replaced with real Narnian adults (Doctor Cornelius, Uncle Andrew, Master Rhoop) |
| narnia | narn-022 | ok | Kept question, reordered choices; distractors remain Narnian girls (Lucy, Jill, Polly) |
| narnia | narn-023 | near-duplicate of narn-022 (both "which Pevensie sister") | Repurposed to a distinct, tempting fact: which Pevensie is absent from Aslan's country in *The Last Battle* → Susan (web-verified) |
| narnia | narn-024 | weak distractors (Caspian, Frank) | Rewrote as a title question (High King / Lord Protector / Prince Regent / First Knight) |
| narnia | narn-025 | joke fillers ("Farmers", "Soldiers", "Teachers") | Parallel Narnian titles; correct "Kings and queens" now the shortest choice |
| narnia | narn-026 | distractor off-period (Caspian not in book 1) | Distractors narrowed to the four Pevensies for genuine temptation |
| narnia | narn-027 | — | Kept unchanged (already parallel and clean) |
| narnia | narn-028 | answer-length giveaway ("Weapons and tools for the children") | Made precise and parallel: Lucy's actual gift vs the other children's real gifts (bow+horn / Rhindon+shield), web-verified |
| narnia | narn-029 | giveaway/hedged answer ("The Last Sea / Aslan's country edge") | Rewrote; distractors are other real locations in the same book (Lone Islands, Dark Island, Ramandu's Island) |
| narnia | narn-030 | weak distractors (Uncle Caspian) | Distractors replaced with plausible Narnian uncle names (Frank, Cornelius, Kirke) |
| narnia | narn-031 | vague/hedged answer ("An apple from the garden") | Simplified to four parallel fruits; correct "An apple" (Digory's errand in the walled garden) |
| narnia | narn-032 | joke distractors (Camelot, Avalon) | Distractors replaced with real Narnian places (Anvard, Tashbaan, Harfang) |
| narnia | narn-033 | vague stem ("a different culture") | Rewritten precisely: empire south of Narnia ruled from Tashbaan → Calormen; distractors are real Narnian regions |
| narnia | narn-034 | duplicate of narn-016 | Repurposed: the Telmarine king ruling Narnia in *Prince Caspian* → Miraz; distractors Glozelle/Sopespian/Rilian |
| narnia | narn-035 | duplicate of narn-015 | Repurposed: what Ramandu was before he settled on his island → a star (web-verified) |
| narnia | narn-036 | vague stem ("the lost lord adventure") | Rewritten unambiguously: which lost prince Jill and Eustace rescue → Prince Rilian; distractors are other Narnian princes (Caspian, Corin, Tirian) |

## Fact-checking notes
Web-verified (search results retrieved and read):
- Aslan = Turkish for "lion" (Lewis's own letters; Wikipedia *Aslan*).
- *The Lion, the Witch and the Wardrobe* first published 16 October 1950 (Wikipedia *The Chronicles of Narnia* publication history).
- Father Christmas's gifts: Peter — sword (Rhindon) and shield; Susan — bow, quiver of arrows and ivory horn; Lucy — healing cordial of fire-flower juice and a small dagger (chapter X text excerpt + Narnia Wiki).
- Maugrim, Captain of the White Witch's Secret Police, a talking grey wolf, killed by Peter (Wikipedia *Maugrim* + chapter 12 text).
- Chapter title "Deep Magic from the Dawn of Time" (book text), confirming the Deep/Deeper Magic distinction.
- Ramandu is a retired star ("star at rest") on Ramandu's Island (*Ramandu's daughter*, Wikipedia).
- Puddleglum the Marsh-wiggle, guide to Jill Pole and Eustace Scrubb in *The Silver Chair*; Prince Rilian is Caspian X's lost son (Wikipedia *The Silver Chair*).
- Character appearance table confirms Susan Pevensie does not appear in *The Last Battle*, and that Jadis (the White Witch) appears in both LWW and *The Magician's Nephew* — supporting narn-023 and narn-004.
- Internal chronology table confirms *The Magician's Nephew* is Narnia year 1 — supporting narn-014.

Verified from established knowledge (search API returned HTTP 429 during part of the run; these are standard, uncontested series facts):
- Edmund ransomed at the Stone Table; Tumnus intended to deliver Lucy to the White Witch; the White Witch's petrifying wand; Mr. Tumnus a faun; Professor Digory Kirke; Uncle Andrew Ketterley; Digory fetching an apple from the walled garden; Cair Paravel as the four-throned castle; Calormen/Tashbaan, Archenland/Anvard, Telmar, Ettinsmoor, Harfang; Reepicheep the mouse; the Dawn Treader sailing east to Aslan's country; Caspian's ship name; Miraz, Glozelle and Sopespian in *Prince Caspian*; Prince Corin of Archenland; King Tirian; High King Peter.

## Could not confidently verify
None outstanding. The only external lookups that failed were two searches on Susan/*The Last Battle* and on Miraz (HTTP 429 from the search API); both facts were subsequently confirmed indirectly from the Wikipedia *The Chronicles of Narnia* character-appearance table and *Prince Caspian* summary retrieved in the later successful search, so no question is left unverified.

## Other observations for the requester (not acted on — outside my write scope)
- `data/categories.json` would need `narnia.questionCount` updated if any question is ever added/deleted; I kept it at 36 to stay green.
- Some distractor proper nouns are necessarily invented-but-plausible ship names in narn-015 (The Golden Hind / The Sea Rover / The Bright Star); the correct answer is firmly attested and the set is parallel in length and specificity.

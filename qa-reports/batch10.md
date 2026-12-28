# Trivia Pack QA — batch 10

Packs: hunger-games.json, keepers-of-the-lost-city.json, percy-jackson.json
Dir: /home/work/.openclaw/workspace/trivia-web/data/categories/
Validator after edits: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (0 warning(s))**
No questions added or deleted in any pack (counts kept at 50 each so the index `questionCount` stays valid without touching files outside my assignment). All `id`s preserved; JSON kept pretty-printed with 2-space indent.

## Summary counts

| pack | reviewed | edited | deleted | added |
|---|---|---|---|---|
| hunger-games.json | 50 | 10 | 0 | 0 |
| keepers-of-the-lost-city.json | 50 | 44 | 0 | 0 |
| percy-jackson.json | 50 | 25 | 0 | 0 |

## Material changes

| pack | qid | issue type | what I changed |
|---|---|---|---|
| hunger-games | hgd-002 | clarity | "her sister's place" → "her sister Prim's place" (unambiguous) |
| hunger-games | hgd-004 | choice quality | weak distractor "The Training" → "The Victory Tour" |
| hunger-games | hgd-006 | choice quality | odd distractor "District 1" (not a city) → "The Victor's Village" |
| hunger-games | hgd-008 | choice quality | misspelled distractor "Venelia" → "Venia" (Katniss's real prep-team member; more tempting) |
| hunger-games | hgd-013 | ambiguity | "each Hunger Games" (Quarter Quells had 48) → "normally enter the Hunger Games" |
| hunger-games | hgd-022 | ambiguity | "Who is the president of Panem?" fits both Snow and Coin → "the tyrannical president of Panem during the original trilogy" (Snow) |
| hunger-games | hgd-037 | ambiguity | "event sends the tributes to the Capitol" vs the reaping selects them → "What event selects the one boy and one girl tribute from each district?" |
| hunger-games | hgd-038 | giveaway layout | correct answer was a long full sentence → "What do Katniss and Peeta threaten to do rather than kill each other?" with 4 parallel "To …" choices |
| hunger-games | hgd-043 | ambiguity + choices | "genetically engineered wolf-like creatures" → "wolf-like monsters released in the first Games' arena"; distractors now clearly different creatures; correct "Muttations" moved to index 1 |
| hunger-games | hgd-048 | ambiguity | "the later Hunger Games films" → "Catching Fire and the Mockingjay films" |
| hunger-games | (verified) hgd-031 | fact check (no change needed) | Confirmed against book text/film clip: Katniss sings "Deep in the Meadow" to the dying Rue |
| keepers | kot-001 | correctness | Series is *Keeper of the Lost Cities* (singular "Keeper") — stem fixed |
| keepers | kot-002 | clarity | "the heroine's first name" → "the first name of the series' heroine" |
| keepers | kot-004 | clarity + choices | "What is the magical elven world called?" → "What are the hidden elven cities called?"; non-canonical distractor "Ravenshollow" → "Havenfield" |
| keepers | kot-005 | choice quality | absurd distractors (dragon / invisible / no magic) → parallel elf-themed choices |
| keepers | kot-006 | choice quality | distractors "Ravenhold"/"The Athenaeum" (off-franchise) → real KOTLC places (Everglen, Havenfield, Eternalia) |
| keepers | kot-007 | broken question | "Sophie's elven friend who is a boy?" — all 4 choices fit → rewritten: "Which boy first reveals to Sophie that she is an elf?" → Fitz Vacker (verified: Fitz finds her on a school field trip and tells her she's an elf) |
| keepers | kot-008 | clarity | "the funny, snarky friend" → "famous for his pranks and sarcasm" |
| keepers | kot-009 | style | removed awkward "alchemist / inventor" slash → "the gadget-loving inventor" |
| keepers | kot-010 | clarity | "beautiful Vacker sister friend" → "Fitz's younger sister and Sophie's friend" |
| keepers | kot-011 | clarity | "the villain group" → "the villainous group in the series" |
| keepers | kot-012 | clarity | "the good secret group" → "the secret society that supports Sophie" |
| keepers | kot-013 | choice quality | joke-ish distractor "The King" → parallel "The Senate / The Tribunal / The Crown" |
| keepers | kot-014 | ambiguity + choices | "main ability" (Sophie has five) → "the first magical ability Sophie discovers she has"; distractors Flying/Fire → real abilities Telekinesis/Inflicting/Enhancing |
| keepers | kot-015 | giveaway + choices | absurd distractors (Driving/Cooking/Sports) → "What do students study at Foxfire?" with 4 parallel subjects |
| keepers | kot-016 | off-quality + duplication | "Where do elves live in fancy homes?" (absurd distractors, overlaps kot-004) → replaced with "What is the name of the Ruewen family's estate?" → Havenfield |
| keepers | kot-017 | choice quality | absurd distractors (thirty/five/twenty) → twelve/fifteen/nine/eighteen (verified: publisher copy says "Twelve-year-old Sophie Foster") |
| keepers | kot-018 | answer embedded | "service that arranges matches → The Matchmakers" → "Who arranges marriages between elves?" |
| keepers | kot-020 | correctness | canonical book term restored: "light leaping" (two words, as used in book 1) |
| keepers | kot-021 | giveaway layout | "The Ruewens (Grady and Edaline)" was longer/more detailed → plain "The Ruewens" |
| keepers | kot-023 | style | kept question, distractors already plausible |
| keepers | kot-025 | duplication + inaccuracy | "wind / shadow friend" — Tam is a Shade (shadow only, no wind) and duplicates kot-045 → replaced with "What is the capital city of the elven world called?" → Eternalia (verified) |
| keepers | kot-026 | duplication | "water friend" duplicates kot-046 → replaced with "Who is the fire-wielding girl who befriends Sophie at Foxfire?" → Marella Redek (verified pyrokinetic) |
| keepers | kot-030 | choice quality | absurd distractors ("Humans are pets") → 4 parallel law statements |
| keepers | kot-031 | answer embedded + duplication | "What is a Matchmaker's job?" (answer in stem, duplicates kot-018) → replaced with "What is an elf who can turn invisible called?" → A Vanisher (verified) |
| keepers | kot-032 | choice quality | distractors "Fitz"/"Dex"/"Keefe" (Fitz is in the stem) → Alden/Orem/Benesh/Alvar |
| keepers | kot-038 | choice quality | distractors parallelized (Emma Foster is Sophie's human mother — tempting) |
| keepers | kot-040 | choice quality | weak distractor "Linh Song" → "Juline Dizznee" (Dex's mother, real) |
| keepers | kot-041 | correctness | "Dex and Lex Dizznee" is wrong (Dex is the child) → "Juline and Kesler Dizznee" |
| keepers | kot-042 | **factual error** | 4th book of the series is *Neverseen*, not *Lodestar* (publisher + Wikipedia + author's curriculum guide all agree) — correct index fixed |
| keepers | kot-043 | **factual error** | 5th book is *Lodestar*, not *Nightfall* — fixed |
| keepers | kot-044 | **factual error** | 6th book is *Nightfall*, not *Flashback* — fixed |
| keepers | kot-047 | **factual error** | 7th book is *Flashback*, not *Legacy* — fixed |
| keepers | kot-048 | choice quality | weak distractor "Tam" (not a goblin) → "Bo" (Sophie's ogre bodyguard, real) |
| keepers | kot-050 | **factual error** | a "cognate" is NOT the term for a skilled telepath (that's just "Telepath"); Cognates are *two* telepaths who share a rare bond → question rewritten: "What do elves call two telepaths who share a deep bond that doubles their power?" → Cognates (verified against wiki + book text) |
| keepers | (pack-wide) all | giveaway layout | correct answer sat at index 0 in 31/50 questions → choice order rotated so correct index distribution is 13/13/12/12 |
| percy-jackson | pjo-007 | giveaway layout | "Riptide (Anaklusmos)" longer/more detailed → "Riptide"; choices parallelized to other series weapons |
| percy-jackson | pjo-011 | choice quality | odd distractor "Hera" swapped for "May Castellan"; "Annabeth Chase" (her friend) replaced — now Maria di Angelo / May Castellan / Sally Jackson / Hera |
| percy-jackson | pjo-015 | choice quality | weak "Wind only" → parallel elements Fire/Air/Water/Earth |
| percy-jackson | pjo-016 | giveaway layout | correct answer "Camp Half-Blood orange T-shirts" much longer → "What color are the T-shirts worn at Camp Half-Blood?" → Orange |
| percy-jackson | pjo-020 | giveaway + style | "A half-human, half-god" awkward and longer → 4 parallel definitions |
| percy-jackson | pjo-022 | clarity | "What book series follows with Roman heroes?" → "Which series focuses on Roman demigods?" |
| percy-jackson | pjo-027 | ambiguity | "titan who is a major villain" fits Kronos *and* Atlas → "Which titan leads the uprising against the gods?" → Kronos |
| percy-jackson | pjo-029 | choice quality + ambiguity | joke outlier "The Mississippi" → "The River Acheron"; stem now says "in the series" (in myth the Acheron is also defensible) |
| percy-jackson | pjo-031 | style | "What is Annabeth's mother?" → "Who is Annabeth's godly mother?" |
| percy-jackson | pjo-032 | choice quality | joke distractor "Satyr" → "Chase" |
| percy-jackson | pjo-033 | giveaway + wrong premise | "Dionysus (Mr. D)" longer and "god in disguise" is false → "Which god directs Camp Half-Blood and is known as Mr. D?" → Dionysus |
| percy-jackson | pjo-034 | giveaway layout | "Personal loyalty to friends" longer → "Loyalty to friends", parallel flaws |
| percy-jackson | pjo-036 | giveaway layout | distractors Iron/Steel/Gold vs "Celestial bronze" → real Riordan-verse metals Stygian iron / Imperial gold / Enchanted steel |
| percy-jackson | pjo-037 | giveaway layout | trimmed "A huge serpent-like monster" → "A serpent-like monster" |
| percy-jackson | pjo-039 | ambiguity | "god of war" also defensible for Athena in Greek myth → "the god of war who fights Percy in the first book" → Ares |
| percy-jackson | pjo-043 | giveaway layout | "Rachel Elizabeth Dare" longer than other names → "Rachel Dare" |
| percy-jackson | pjo-044 | correctness + choices | verified Backbiter "works on mortals and immortals both"; stem now "harm both mortals and gods"; distractors parallelized to series weapons |
| percy-jackson | pjo-047 | choice quality | joke distractor "The Golden Fleece tree" → Zeus's oak / Athena's olive / a sacred laurel |
| percy-jackson | (pack-wide) all | giveaway layout | correct answer sat at index 0 in 25/50 questions (and nearly every one after pjo-032) → choice order rotated so distribution is 13/13/12/12 |

## Facts web-verified during this batch

- KOTLC reading/publication order: 1 Keeper of the Lost Cities, 2 Exile, 3 Everblaze, **4 Neverseen**, **5 Lodestar**, **6 Nightfall**, **7 Flashback**, 8 Legacy, 8.5 Unlocked, 9 Stellarlune (publisher site + Wikipedia + author's curriculum guide). The pack had books 4–7 all off by one.
- KOTLC "Cognate" = two Telepaths sharing a deep trust/bond (not "a skilled telepath").
- Sophie Foster is twelve at the start ("Twelve-year-old Sophie Foster" — publisher copy, chapter 1).
- Eternalia is the elven capital; matchmakers arrange elven matches; Sandor is Sophie's goblin bodyguard; Amy Foster is her human sister; Alvar Vacker is Fitz and Biana's older brother; Juline & Kesler Dizznee are Dex's parents; Marella Redek is a pyrokinetic; Tam Song is a Shade (shadow); Vanishing/Vanisher is the invisibility ability.
- Katniss sings "Deep in the Meadow" to the dying Rue (book text + film clip).
- Backbiter is half celestial bronze / half steel and "works on mortals and immortals both" (The Lightning Thief, ch. 22).
- Hunger Games first film directed by Gary Ross; Catching Fire + Mockingjay films by Francis Lawrence; Glimmer (female, D1) and Marvel (male, D1) are the District 1 tributes; District 4 is the fishing/career district.

## Could not confidently verify

None. Every fact I was less than fully certain about was checked via web search and confirmed against primary or authoritative sources (author/publisher pages, book text, franchise wikis). One judgment call worth noting: "light leaping" vs "lightleaping" — I used the book's own spelling ("light leaping", Keeper of the Lost Cities ch. 3) after seeing both forms in fandom.

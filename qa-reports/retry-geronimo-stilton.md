# QA Report — geronimo-stilton.json

## Summary
- Pack: `trivia-web/data/categories/geronimo-stilton.json`
- Questions reviewed: 36
- Edited/rewritten: 36 (all questions had wrong keyed answers and/or giveaway/joke-filler choices)
- Deleted: 0
- Added: 0 (all 36 ids preserved; several duplicate/junk questions replaced in place with new verified on-theme questions)
- Validator: `node scripts/validate-packs.js` → exit 0, no warnings or errors for this pack (index distribution now balanced across 0–3)

## Root cause found
Every question's `correct` index appeared auto-rotated 0,1,2,3,0,1,… and was wrong for nearly every question (e.g. "What kind of animal is Geronimo Stilton?" keyed "A hamster"; "name of Geronimo's sister" keyed "Benjamin"; newspaper keyed "The Whisker Post"). Additionally there were within-pack duplicates (ger-001/004/029 author-character; ger-003/006/022 location; ger-030/031 school) and joke/giveaway choices ("A moon", "Blank pages", "Adults only", hedged long correct answers).

## Verification sources
Scholastic official Geronimo Stilton character pages & teacher guides (scholastic.com), Wikipedia "Geronimo Stilton" and "Geronimo Stilton (TV series)", Papercutz/European Comics time-travel series descriptions. All keyed facts below were confirmed against these.

## Material changes (all in geronimo-stilton.json)

| Pack | qid | Issue type | Change |
|---|---|---|---|
| geronimo-stilton | ger-001 | vague wording, duplicate | Reworded to "mouse journalist who narrates"; choices = 4 Stilton characters, key 0 correct |
| geronimo-stilton | ger-002 | wrong key, joke fillers | Job question; answer "Newspaper editor" (was keyed "Chef" among Pilot/Judge fillers) |
| geronimo-stilton | ger-003 | wrong key, joke fillers | Newspaper name → The Rodent's Gazette (verified); distractors incl. real rival paper The Daily Rat |
| geronimo-stilton | ger-004 | wrong key, joke fillers ("A moon") | Replaced: Gazette is most famous paper on which island → Mouse Island (Scholastic: "most famouse newspaper on Mouse Island") |
| geronimo-stilton | ger-005 | wrong key ("A hamster") | Kept question, fixed key → "A mouse" |
| geronimo-stilton | ger-006 | duplicate of 003 | City of residence → New Mouse City; plausible mouse-town distractors |
| geronimo-stilton | ger-007 | wrong key ("Benjamin") | Sister → Thea Stilton (verified younger sister) |
| geronimo-stilton | ger-008 | OK key, kept | Nephew → Benjamin; parallel first-name choices, rebalanced index |
| geronimo-stilton | ger-009 | wrong key ("Benjamin") | Prank-loving cousin → Trap Stilton (verified) |
| geronimo-stilton | ger-010 | giveaway (correct choice far longer) | Preference question; 4 parallel gerund phrases, answer "Staying home with a book" (verified: hates travel, loves reading) |
| geronimo-stilton | ger-011 | wrong key, giveaway | Rival newspaper published by Sally Ratmousen → The Daily Rat (verified) |
| geronimo-stilton | ger-012 | joke fillers ("Blank pages") | Famous page feature → playful colorful shaped lettering (verified); 4 parallel choices |
| geronimo-stilton | ger-013 | wrong key ("Being a chef") | Thea's job → special correspondent at the Gazette (verified) |
| geronimo-stilton | ger-014 | joke fillers ("Being a villain") | Benjamin described → cheerful, curious young mouse (verified) |
| geronimo-stilton | ger-015 | wrong key, giveaway | Original language → Italian (series created in Italy, 1997) |
| geronimo-stilton | ger-016 | correct already, kept | Author → Elisabetta Dami; reordered choices to balance index |
| geronimo-stilton | ger-017 | wrong key ("Mice") | Replaced: food Geronimo dislikes → bananas (Scholastic official fun fact) |
| geronimo-stilton | ger-018 | ambiguous/unverifiable ("Pandora / various pals") | Replaced with verified fact: private investigator friend → Hercule Poirat (Poirot pun, per Wikipedia) |
| geronimo-stilton | ger-019 | wrong key ("Geronimo Jr.") | Spin-off with Thea and five young mice → Thea Stilton; all 4 choices real series |
| geronimo-stilton | ger-020 | vague "what books teach about friendship" | Replaced: fantasy subseries → Kingdom of Fantasy (all 4 choices real subseries) |
| geronimo-stilton | ger-021 | wrong key ("Chocolate") | Favorite snack → cheese (verified) |
| geronimo-stilton | ger-022 | duplicate of 006 | Replaced: pet fish → Hannibal (Scholastic official); distractors are other real franchise pets (Max, Nibbles, Bitewing) |
| geronimo-stilton | ger-023 | vague/ungrammatical | Replaced: friend who signs Geronimo up for adventures → Bruce Hyena (verified) |
| geronimo-stilton | ger-024 | wrong key ("The Whiskers") | Time-traveling villains → The Pirate Cats (verified, Papercutz); all 4 choices real villain groups |
| geronimo-stilton | ger-025 | duplicate of 012, joke fillers | Replaced: first English book → Lost Treasure of the Emerald Eye (verified Scholastic #1) |
| geronimo-stilton | ger-026 | junk ("Teens only / Adults only") | Replaced: target audience → primary-school children; parallel age-group choices |
| geronimo-stilton | ger-027 | wrong key ("Give him cheese") | Trap best known for → playing jokes and pranks (verified) |
| geronimo-stilton | ger-028 | meaningless ("landmark style") | Replaced: founder of the Gazette → William Shortpaws, Geronimo's grandfather (verified) |
| geronimo-stilton | ger-029 | duplicate of 001 | Replaced: assistant editor → Pinky Pick (verified); distractors real young characters |
| geronimo-stilton | ger-030 | wrong key, unclear title | School where Thea taught the Thea Sisters → Mouseford Academy (verified Scholastic) |
| geronimo-stilton | ger-031 | near-duplicate of 030 | Replaced: number of Thea Sisters → five (Nicky, Colette, Violet, Paulina, Pamela — verified) |
| geronimo-stilton | ger-032 | joke fillers ("Golf only") | Thea's black belt → karate (verified Scholastic); parallel martial-arts choices |
| geronimo-stilton | ger-033 | trivially vague | Replaced: Geronimo's collection hobby → antique cheese rinds (verified) |
| geronimo-stilton | ger-034 | duplicate of 012, joke fillers | Replaced: time-machine scientist → Professor Paws von Volt (verified) |
| geronimo-stilton | ger-035 | duplicate of 008 | Replaced: first English publication year → 2004 (1997 Italian debut kept as tempting distractor) |
| geronimo-stilton | ger-036 | duplicate of 009 | Replaced: animated series Italian debut → 2009 on Rai 2 (verified Wikipedia) |

## Unresolved / notes
- None of the final 36 questions are unverified. Two judgment calls: (1) ger-026 "primary-school children" reflects publisher positioning (Scholastic grades 2–5) rather than a single citable sentence; (2) Benjamin's age varies between books (9) and TV series (12), so age questions were deliberately avoided.
- All ids ger-001…ger-036 preserved; JSON kept at 2-space indent; validator green with no warnings for this pack.

# Trivia Pack QA Report — goosebumps

File: `/home/work/.openclaw/workspace/trivia-web/data/categories/goosebumps.json`
Reviewer: editorial fact-check pass (benign pub-quiz copy-editing), 2026-12-29.

## Summary

| Metric | Count |
|---|---|
| Questions reviewed | 50 |
| Edited (material change) | 43 |
| Kept as-is | 7 (gsb-001, 002 minor grammar, 005, 006, 010, 016, 050) |
| Deleted | 0 |
| Added | 0 |

Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated** — no errors and no warnings for `goosebumps` (the 6 warnings shown are from other packs: space, soccer, tennis, ted-lasso, the-big-bang-theory). IDs preserved, JSON shape and 2-space formatting preserved, question count stays 50.

Fact-checking method: every questionable item was web-verified (Goosebumps Wiki / Wikipedia / rlstine.com / Scholastic / PBS / Internet Archive full texts). The full original-series numbering (#1–#62) was confirmed against the Goosebumps Wiki series table.

## Material changes

| Pack | qid | Issue type | What changed |
|---|---|---|---|
| goosebumps | gsb-003 | Ambiguity / choice quality | "evil dummy's name" was ambiguous (Mr. Wood is also an evil dummy). Reworded to "most famous evil ventriloquist dummy"; distractors now Mr. Wood / Snappy / Wally (all real dummies in Slappy's family — tempting, parallel). |
| goosebumps | gsb-007 | Style | Rephrased from "the camera book where photos predict trouble" to a full factual question; answer kept (Say Cheese and Die!). |
| goosebumps | gsb-008 | Ambiguity | "other popular horror series" — Nightmare Room and Mostly Ghostly are also Stine series. Reworded to "other best-known horror series" (Fear Street, verified launched 1989, best-selling YA series). |
| goosebumps | gsb-009 | Joke filler | Distractors "A musical number" / "A wedding" were absurd. Replaced with parallel ending types (dream reveal / cliffhanger / twist ending / happy reunion). |
| goosebumps | gsb-011 | Style | Rephrased; answer Goosebumps HorrorLand (verified theme-park spin-off). |
| goosebumps | gsb-012 | Giveaway / overlap | Answer "Goosebumps (1995 TV series)" both leaked the year and wasn't parallel. Question rephrased to "Which 1990s TV series was based on R.L. Stine's books?", choices parallel real 90s horror shows. |
| goosebumps | gsb-014 | Style | "the mask book's main character" rephrased to "Who is the main character of The Haunted Mask?" |
| goosebumps | gsb-015 | Wrong Q/A match | "What happens to the kids who play with the monster blood?" keyed "It grows out of control" didn't answer the question. Replaced with verified plot fact: what happens to Evan's dog Trigger after eating Monster Blood → "He grows to giant size" (verified against full text). |
| goosebumps | gsb-017 | Embedded answer | Question contained "swamp werewolf" ≈ title. Reworded to plot-based: boy suspects swamp-dwelling neighbor of being a werewolf → The Werewolf of Fever Swamp. |
| goosebumps | gsb-018 | Embedded answer | "kids visit a ghost beach" verbatim-embedded Ghost Beach. Reworded to verified plot: siblings spend a frightening summer in a New England coastal town (Jerry & Terri Sadler). |
| goosebumps | gsb-019 | Ambiguity / embedded | "book with a carnival of horrors" was ambiguous — "Escape from the Carnival of Horrors" is literally that. Reworded to family vacation → deadly amusement park (One Day at HorrorLand); ambiguous distractor kept but no longer defensible. |
| goosebumps | gsb-020 | Embedded answer | "boy gets a shrunken head" embedded title. Replaced with verified numbering fact: title of the 39th original Goosebumps book → How I Got My Shrunken Head (verified #39). |
| goosebumps | gsb-021 | Embedded answer | "stay out of a basement lab" embedded Stay Out of the Basement. Reworded to verified plot: father's dangerous plant experiments in the basement. |
| goosebumps | gsb-022 | Embedded answer | "cuckoo clock that controls time" embedded title. Reworded to "clock that sends a boy back in time" → The Cuckoo Clock of Doom. |
| goosebumps | gsb-023 | Style | Rephrased to verified plot: magic mirror in an attic → Let's Get Invisible! |
| goosebumps | gsb-024 | Embedded answer | "egg monsters from space" ≈ Egg Monsters from Mars. Reworded to "strange eggs that hatch Martian creatures". |
| goosebumps | gsb-025 | Style | Rephrased: boy taking terrifying piano lessons → Piano Lessons Can Be Murder. |
| goosebumps | gsb-026 | **Factual error** | Keyed answer "The Mummy's Tomb" is **not** a Goosebumps title — the real book is *The Curse of the Mummy's Tomb* (#5). Question also ambiguous with *Return of the Mummy* (#23). Rewritten with verified Egypt/pyramid/archaeologist-uncle detail; choices now include both real mummy books plus plausible fake titles. |
| goosebumps | gsb-027 | **Factual error + ambiguity** | Keyed answer "Camp Nightmare" is **not** a real title — the book is *Welcome to Camp Nightmare* (#9); "Monster Camp"/"Fright Camp" distractors were also invented. Rewritten around verified detail Camp Nightmoon with vanishing campers; all four choices now real Goosebumps camp books (Ghost Camp, Welcome to Camp Nightmare, The Horror at Camp Jellyjam, The Curse of Camp Cold Lake). |
| goosebumps | gsb-028 | Style | Reworded to verified twist: narrator is actually a dog → My Hairiest Adventure (verified Larry Boyd plot). |
| goosebumps | gsb-029 | Factual precision | "kids find a blob" was wrong — verified plot: a boy's horror story about a blob starts coming true (Zackie Beauchamp, magic typewriter). |
| goosebumps | gsb-030 | Embedded answer | "boy is afraid of bees" ≈ Why I'm Afraid of Bees. Reworded to verified plot: boy whose mind is swapped into the body of a bee. |
| goosebumps | gsb-031 | Embedded answer | "scarecrow that walks at midnight" was verbatim title. Reworded to verified plot: farm whose scarecrows come alive after dark. |
| goosebumps | gsb-032 | Style | Reworded to verified plot: clumsy basketball player granted three wishes (Samantha Byrd). |
| goosebumps | gsb-033 | Embedded answer / wrong phrasing | "kids call all creeps" was awkward and embedded Calling All Creeps!; reworded to prank ad in the school newspaper (verified). |
| goosebumps | gsb-034 | **Factual error** | "boy and chick get mixed up" misdescribed Chicken Chicken (verified: siblings Crystal and Cole cursed to turn into chickens). Question rewritten accordingly. |
| goosebumps | gsb-035 | Distractor quality | Removed joke-ish distractor "R.L. Stine" (the author, obviously not the cover illustrator); replaced with Brett Helquist (parallel children's-gothic illustrator). Tim Jacobus verified. |
| goosebumps | gsb-036 | Circular question | "book with a haunted car" → answer "The Haunted Car" verbatim; distractors were unrelated Goosebumps titles. Replaced with verified publication fact: original series count 1992–1997 → 62 books. |
| goosebumps | gsb-037 | Circular question | "book with lawn gnomes that come to life" verbatim-embedded Revenge of the Lawn Gnomes. Replaced with verified fact: last book of the original series → Monster Blood IV (#62). Distractors Werewolf Skin / The Haunted School / I Live in Your Basement! (real late books). |
| goosebumps | gsb-038 | Circular question | "book with Vampire Breath?" → answer Vampire Breath (pure giveaway). Replaced with verified fact: first TV episode (Oct 27, 1995) was The Haunted Mask. |
| goosebumps | gsb-039 | Circular question | "book set on a creepy movie street" → A Shocker on Shock Street near-embedded. Replaced with verified fact: tagline opening "Reader beware, you're in for a scare!" |
| goosebumps | gsb-040 | Circular question | "book with a headless ghost" verbatim-embedded The Headless Ghost. Replaced with verified fact: Jack Black voiced Slappy in the 2015 film (tempting distractors Tim Curry / Mark Hamill / R.L. Stine). |
| goosebumps | gsb-041 | Circular question | "book called Werewolf Skin?" was self-answering. Replaced with verified fact: R.L. = Robert Lawrence. |
| goosebumps | gsb-042 | Circular question | "book set at a camp full of ghosts" was near-verbatim Ghost Camp and overlapped gsb-027. Replaced with verified fact: TV series debuted 1995 (Oct 27, 1995). |
| goosebumps | gsb-043 | Circular question | "book with a phantom in an auditorium" was verbatim Phantom of the Auditorium. Replaced with verified fact: 2018 sequel title Goosebumps 2: Haunted Halloween. |
| goosebumps | gsb-044 | Circular question | "book with trouble under the sea" → Deep Trouble, weak. Replaced with verified fact: Slappy-centered spin-off series → Goosebumps SlappyWorld. Distractors are real Goosebumps series. |
| goosebumps | gsb-045 | Circular question | "book with attacking jack-o'-lanterns" was verbatim Attack of the Jack-O'-Lanterns. Replaced with verified plot question: school play stalked by a real phantom → Phantom of the Auditorium (real distractors: The Haunted School, A Shocker on Shock Street, The Headless Ghost). |
| goosebumps | gsb-046 | Circular question | "book where a boy learns to fly" was near-verbatim How I Learned to Fly. Replaced with verified fact: the 1990s TV series ran four seasons (1995–1998). |
| goosebumps | gsb-047 | Circular question | "book called The Beast from the East?" was self-answering. Replaced with verified fact: Dylan Minnette played Zach Cooper in the 2015 film. |
| goosebumps | gsb-048 | Circular question | "book with the Abominable Snowman of Pasadena?" was self-answering. Replaced with verified fact: the TV series' final episode was adapted from Deep Trouble (Nov 16, 1998). |
| goosebumps | gsb-049 | Circular question | "book called Legend of the Lost Legend?" was self-answering. Replaced with verified author fact: pen name Jovial Bob Stine (rlstine.com, Scholastic, Britannica). |
| goosebumps | gsb-002 | Style | Grammar fix: "What is the first Goosebumps book published?" → "What was the first Goosebumps book published?" Answer Welcome to Dead House (July 1992) verified. |
| goosebumps | gsb-001 | Style | Tense polish only ("Who wrote the original Goosebumps book series?"). |
| goosebumps | gsb-050 | Verified, kept | 2015 first Jack Black film — verified (released Oct 16, 2015). |

Also rebalanced answer positions: originally 15 consecutive questions (gsb-035–049) had the correct answer at index 0 — a layout giveaway. Correct indices are now distributed [14, 13, 12, 11] across positions 0–3.

## Factual errors found and fixed (headline list)

1. **gsb-026** — keyed title "The Mummy's Tomb" does not exist; correct title is *The Curse of the Mummy's Tomb*.
2. **gsb-027** — keyed title "Camp Nightmare" does not exist; correct title is *Welcome to Camp Nightmare* (and distractors "Monster Camp"/"Fright Camp" were not real Goosebumps titles).
3. **gsb-034** — plot of *Chicken Chicken* misdescribed ("boy and chick get mixed up" vs. verified siblings-cursed-to-become-chickens).
4. **gsb-015** — question/answer mismatch on Monster Blood.
5. 14 questions (gsb-036–049) were self-answering/circular ("What is the name of the Goosebumps book called X?" → X) — all rewritten as genuine, verified Goosebumps facts.

## Verified facts used (sources)

- Original series numbering #1–#62 (Welcome to Dead House 1992 → Monster Blood IV 1997): Goosebumps Wiki series table, corroborated by rlstine.com bookshelf.
- TV series: premiered Oct 27, 1995 with two-part "The Haunted Mask" (Wikipedia / Goosebumps Wiki); ran four seasons, ended Nov 16, 1998 with "Deep Trouble" (Goosebumps Wiki).
- 2015 film: released Oct 16, 2015; Jack Black plays R.L. Stine and voices Slappy; Dylan Minnette is Zach Cooper (Wikipedia).
- Goosebumps 2: Haunted Halloween (2018), Slappy voiced by Mick Wingert (Wikipedia).
- Goosebumps SlappyWorld spin-off (Goosebumps Wiki / rlstine.com).
- "Reader beware, you're in for a scare!" tagline; Robert Lawrence Stine; Jovial Bob Stine / Bananas magazine (rlstine.com, Scholastic, PBS, Britannica).
- Plots checked against full texts/summaries: Monster Blood, Welcome to Camp Nightmare, The Curse of the Mummy's Tomb, Ghost Beach, Let's Get Invisible!, The Blob That Ate Everyone, My Hairiest Adventure, Why I'm Afraid of Bees, Chicken Chicken, Be Careful What You Wish For..., The Scarecrow Walks at Midnight (TV ep), Calling All Creeps! (TV ep).

## Could not confidently verify

- **gsb-020 original phrasing** ("book where a boy gets a shrunken head" for *How I Got My Shrunken Head*): fandom wiki fetch was blocked (403/Cloudflare) and web search hit HTTP 429 twice. **Mitigation:** the question was replaced with a numbering fact instead (verified #39 in the series list), so no unverified claim remains in the pack.
- Minor residual confidence notes: *One Day at HorrorLand*'s "family vacation/amusement park" framing and *The Werewolf of Fever Swamp*'s "suspects a neighbor" framing are high-confidence but were only cross-checked from secondary summaries, not primary text. No changes needed.

## Notes for maintainer

- Pack remains 50 questions (within 25–80), all IDs intact, validator fully green for this pack.
- No cross-pack duplication concerns: all questions are Goosebumps-specific; no duplicate stems within the pack (validator confirms).

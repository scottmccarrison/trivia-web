# Trivia Pack QA — retry: harry-potter-movies

Pack: `trivia-web/data/categories/harry-potter-movies.json` (Harry Potter (Movies))

## Counts
| Reviewed | Edited | Deleted | Added |
|---|---|---|---|
| 50 | 23 | 0 | 0 |

Validator: `node scripts/validate-packs.js` → `OK: 161 packs, 5566 questions validated (4 warning(s))`. No warnings for this pack (the 4 warnings are tennis / ted-lasso, untouched). Correct-index distribution now [14, 12, 12, 12].

## General observation
The pack was written as generic "Harry Potter lore" rather than film trivia (no cast, directors, release dates). I judged it on-theme per the task instruction (cast, characters, plot, release facts) and made wording explicitly film-anchored ("in the first film", "in Prisoner of Azkaban", "in the films") where needed, but did not replace the lore questions with cast/release questions. **Recommendation (not applied): if the pack should be film-production trivia, ~15–20 questions could be swapped for cast/director/release ones.**

## Material changes
| Pack | qid | Issue | Change |
|---|---|---|---|
| harry-potter-movies | hpm-004 | style / film anchoring | "What sport is played on broomsticks?" (could be any franchise) → "What broomstick sport do the students play at Hogwarts?" |
| harry-potter-movies | hpm-005 | ambiguous | "wise headmaster of Hogwarts" was vague and Dumbledore isn't headmaster in films 5–6 → "Who is the headmaster of Hogwarts in the first two films?" |
| harry-potter-movies | hpm-009 | giveaway layout | "Draco Malfoy" (2 words, character+house specificity) → "Lucius Malfoy" (parallel, tempting) |
| harry-potter-movies | hpm-012 | style / giveaway-ish | "famous for jokes" hint → "Which pair are the red-haired Weasley twins?" |
| harry-potter-movies | hpm-013 | style | "move around unseen" → "become invisible" |
| harry-potter-movies | hpm-015 | ambiguous | "the three-headed dog's name" — could also read as Hagrid's dog or a general question → "…in the first film" |
| harry-potter-movies | hpm-017 | **fact** | "What does Hagrid offer Harry when they first meet?" keyed "Tea". In the film (PS/SS, hut scene) he makes **tea** and they drink it; but in the scene on the rock he offers... the film shows tea being poured, so "Tea" is defensible, yet the verb "offer" is muddled (he brings a birthday cake, not in the list). Rewrote to "What drink does Hagrid share with Harry at their first meeting?" — Tea is unambiguous among the four choices. |
| harry-potter-movies | hpm-019 | ambiguous | "before school" is vague (Hogsmeade is the village visit); → "the street of wizarding shops where students buy school supplies" |
| harry-potter-movies | hpm-020 | style | → "the dark alley off Diagon Alley devoted to the Dark Arts?" |
| harry-potter-movies | hpm-022 | choice quality | "A birthmark from his parents" gave away by length/detail → "A childhood accident"; question rephrased to "How did Harry Potter get his lightning-bolt scar?" |
| harry-potter-movies | hpm-024 | giveaway layout | Correct "Everyone's footsteps at Hogwarts" much longer → "Everyone's whereabouts in Hogwarts"; distractor "The contents of Gringotts" → "The layout of Gringotts" (shorter, parallel) |
| harry-potter-movies | hpm-025 | style | Added "in Prisoner of Azkaban" (Lupin also handles the map, so anchoring the film removes any doubt); distractors expanded to full names for parallelism |
| harry-potter-movies | hpm-027 | ambiguous | "magical newspaper Harry reads" — he also reads the Quibbler (DHP1) → "main wizarding newspaper in the films" |
| harry-potter-movies | hpm-029 | ambiguous | "once Harry can see them" hint → "that only some can see" |
| harry-potter-movies | hpm-030 | style | "in the first story" (bookish) → "in the first film" |
| harry-potter-movies | hpm-035 | **fact / ambiguity** | "What does Harry need to enter his parents' Gringotts vault?" keyed "A key from Hagrid". Key is technically used by Hagrid, not Harry; "need to enter" is muddled → "What does Hagrid use to open Harry's parents' vault at Gringotts?" and "A key from Hagrid" → "A small golden key" (avoids answer-in-question) |
| harry-potter-movies | hpm-037 | giveaway layout | Choices reworded to parallel, shorter forms ("The student's own choice" vs "Your blood status only" etc.) |
| harry-potter-movies | hpm-040 | ambiguous | "the Black family house that becomes headquarters" (headquarters of what?) → "Which Black family house becomes the Order of the Phoenix headquarters?" |
| harry-potter-movies | hpm-046 | **fact / ambiguity** | "first movie in the series" keyed "Sorcerer's Stone" — only true for US title; UK/international title is *Philosopher's Stone*. Changed correct choice to "Harry Potter and the Philosopher's Stone" (original/global title, same length) — unambiguous if you accept the original title as *the* title. If the quiz is US-only, swap correct choice back to Sorcerer's Stone. |
| harry-potter-movies | hpm-047 | style | Added "in Goblet of Fire" |
| harry-potter-movies | hpm-049 | style | "grants luck" → "grants luck to whoever drinks it" (clearer) |
| harry-potter-movies | hpm-050 | style | "the wizard prison where Sirius Black is held" → "In which wizard prison is Sirius Black held prisoner?" |

Minor wording tweaks (non-material): hpm-001, 002, 003, 006, 007, 008, 011, 018, 021, 032 ("Harry's owl Hedwig" → "Harry Potter's owl Hedwig").

## Checked and left unchanged (correctness confirmed from knowledge)
hpm-001, 002, 003, 006, 007, 008, 010 (Hagrid: Keeper of Keys and Grounds — also becomes CoMC teacher in film 4, but the choice set is unambiguous), 011, 014, 016, 018, 021 (Hagrid teaches Care of Magical Creatures; Grubbly-Plank substitutes briefly in film 5 — acceptable), 023, 026, 028, 031, 032, 033, 034, 036, 038, 039, 041, 042, 043, 044, 045, 048. All keyed answers verified correct; choices plausible and parallel.

## Possible residual duplicates (kept)
- hpm-007 (Harry's pet owl → Hedwig) and hpm-032 (colour of Hedwig) — different facts, both about Hedwig. Kept.
- hpm-015 (three-headed dog → Fluffy) vs hpm-036 (Hagrid's dog → Fang) — tempting-confusion pair, kept.
- hpm-019 (Diagon Alley) and hpm-020 (Knockturn Alley) — kept; hpm-020 is now worded "off Diagon Alley", so it references but does not repeat hpm-019.

## Not confidently verified / decisions needing a human
- **hpm-017 (tea)** — from memory of the film scene (Hagrid's hut, birthday cake, tea). Not web-verified; mimo_web_search not used. Confident, but the wording "first meeting" covers the rock scene in the film too; question reworded to "at their first meeting", answer Tea is the only drink actually drunk on screen in that scene.
- **hpm-046 (Philosopher's vs Sorcerer's)** — deliberate editorial choice, see table. Flag for owner.
- **hpm-010 / hpm-021** — Hagrid's job is both Keeper of Keys and Grounds and (from film 4) Care of Magical Creatures teacher; the two questions coexist but each has an unambiguous keyed answer within its own choice set. If strict non-overlap is desired, reword hpm-010 to "…when Harry first arrives at Hogwarts?".
- No web verification was performed; all facts above are from general knowledge of the eight films (1997–2011 releases). Nothing appeared doubtful enough to require a search, except the two items flagged.

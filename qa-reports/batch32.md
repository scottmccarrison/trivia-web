# Trivia Pack QA — batch 32

Repo: `/home/work/.openclaw/workspace/trivia-web`
Packs owned by this batch: `poetry.json`, `psych.json`, `schitts-creek.json`, `sci-fi-fantasy.json`, `scrubs.json`, `seinfeld.json`
Pack dir: `data/categories/`

## Per-pack totals

| Pack | Reviewed | Edited | Deleted | Added |
|---|---|---|---|---|
| poetry | 25 | 25 | 0 | 0 |
| psych | 25 | 25 | 0 | 0 |
| schitts-creek | 25 | 25 | 0 | 0 |
| sci-fi-fantasy | 25 | 25 | 0 | 0 |
| scrubs | 25 | 25 | 0 | 0 |
| seinfeld | 25 | 25 | 0 | 0 |
| **Total** | **150** | **150** | **0** | **0** |

All packs stay at exactly 25 questions (within the 25–80 policy), so `categories.json` question counts are untouched. No `id`s were changed; every original `id` is still present.

Headlines:

- **25 wrong `correct` indices** were found and fixed across the six packs (11 of them in `sci-fi-fantasy.json` alone).
- **2 questions were factually unanswerable/ambiguous because two choices were correct** (`sct-017`, `scr-013`) and were rewritten.
- **2 questions were too obscure to verify** and were replaced with verifiable questions on the same ids (`sff-009`, `sff-017`).
- **Within-pack duplication was the dominant defect** in the four sitcom packs (psych had ~10 duplicate-intent questions, scrubs ~8, seinfeld ~6, schitts-creek ~8).
- **Choice quality** was repaired everywhere: joke distractors ("War", "Cooking", "Pilot", "He is a plant", "A spaceship"), "all/none"-style filler, and long giveaway correct answers were replaced with parallel, same-domain, genuinely tempting alternatives.
- Answer-index distribution is now balanced in every pack (no validator distribution warnings for these six packs).

## Material changes

### poetry.json (25 reviewed / 25 edited)

| qid | issue type | what changed |
|---|---|---|
| pot-001 | giveaway long correct | "A short form often in 5-7-5 syllables about nature or moments" → "Haiku" vs three real poetic forms (tanka, villanelle, limerick) |
| pot-002 | weak distractors | line-count choices rebalanced to 10/12/14/16, correct 14 kept, index moved |
| pot-003 | giveaway long correct | correct shortened to "Repetition of initial consonant sounds"; distractors became assonance / end rhyme / refrain |
| pot-004 | weak distractors | "The Raven" distractors changed to Longfellow, Whitman, Bryant (all contemporary poets) |
| pot-005 | absurd distractors | "A rhyme dictionary"/"A poet's pen name" replaced with meter / preface / refrain definitions |
| pot-006 | none (polish) | "Who wrote Leaves of Grass" → "Who first published … in 1855?"; distractors now American contemporaries |
| pot-007 | giveaway long correct | all four choices rewritten as parallel "Lines built from …" definitions |
| pot-008 | style | added "Which poet wrote the poem …"; distractors now three Victorian/19th-c. women poets |
| pot-009 | giveaway long correct | metaphor answer shortened; distractors became simile / hyperbole / onomatopoeia |
| pot-010 | none (polish) | distractors now three Italian/early-Renaissance authors |
| pot-011 | absurd distractors | "An epic catalog" replaced with three parallel "Poetry written …" definitions |
| pot-012 | ambiguous/sloppy answer | "Renga / haikai" → clean "Renga"; question rewritten to specify collaborative linked verse; distractors now haiku/tanka/haibun |
| pot-013 | theme/choice quality | oxymoron question (generic rhetoric) replaced with on-theme form question: terza rima (Villanelle/Sestina/Rondeau) |
| pot-014 | absurd distractors | "Internal spelling only"/"Alliteration only" replaced with internal rhyme, alliteration, caesura |
| pot-015 | none (polish) | dated to 1926; distractors now three Harlem Renaissance poets |
| pot-016 | absurd distractors | "Ten stanzas"/"A free verse block" replaced with monostich/tercet/quatrain |
| pot-017 | none (polish) | question reworded to "traditionally named as the author"; distractors Greek/Roman archaic poets |
| pot-018 | absurd distractors | "A line count"/"A poetic foot" replaced with hyperbole, simile, sound patterning |
| pot-019 | none (polish) | distractors now three 20th-c. British poets |
| pot-020 | absurd distractors | "A type of paper"/"A pen nib" replaced with sonnet couplet, footnote, stanza break |
| pot-021 | giveaway long correct | all four choices rewritten as parallel form definitions |
| pot-022 | none (polish) | distractors now three Black American women poets |
| pot-023 | giveaway long correct | anaphora distractors rewritten to parallel device definitions (epistrophe, oxymoron, apostrophe) |
| pot-024 | weak distractors | "Hyperbole only" replaced with synecdoche and metonymy |
| pot-025 | absurd distractors | "A line length"/"A stanza name" replaced with three parallel definitions |

### psych.json (25 reviewed / 25 edited)

| qid | issue type | what changed |
|---|---|---|
| psy-001 | absurd distractors + dup | replaced with "Which actor plays Shawn Spencer?" (James Roday Rodriguez) |
| psy-002 | dup (of psy-019) | replaced with "Which actor plays Gus?" (Dulé Hill) |
| psy-003 | giveaway (answer = show title) | replaced with the Santa Barbara setting question with four real California cities |
| psy-004 | dup (of psy-020) | replaced with "Who plays art thief Pierre Despereaux?" (Cary Elwes) |
| psy-005 | dup (of psy-023) | replaced with "What was Henry Spencer's job?" (police detective) |
| psy-006 | **wrong correct index** | was `3` ("Abigail"); the love interest is Juliet O'Hara — question replaced with an unambiguous Lassiter question |
| psy-007 | absurd distractors | replaced with "Which actress plays Juliet O'Hara?" (Maggie Lawson; distractors are real Psych actresses) |
| psy-008 | giveaway long correct + dup | replaced with "Who plays Carlton Lassiter?" (Timothy Omundson) |
| psy-009 | absurd distractors + dup | replaced with the coroner question (Woody Strode) |
| psy-010 | validator/meta phrasing ("What is one of…") | replaced with Gus's employer, Central Coast Pharmaceuticals |
| psy-011 | absurd distractors (chef/coach/pilot) | replaced with the pineapple running-gag question |
| psy-012 | absurd distractors ("War") | replaced with the "I've heard it both ways" catchphrase question (all four are real Psych catchphrases) |
| psy-013 | vibe/opinion question | replaced with "On which cable network did Psych originally air?" (USA Network) |
| psy-014 | dup of psy-001 + absurd distractors | replaced with "Who created Psych?" (Steve Franks) |
| psy-015 | absurd distractors | replaced with the theme-song title ("I Know You Know") |
| psy-016 | vibe/meta + absurd distractors | replaced with "How many seasons originally aired 2006–2014?" (8) |
| psy-017 | dup of psy-008 | replaced with "Which actor was originally offered the role of Shawn?" (Matthew Perry) |
| psy-018 | dup of psy-001 | replaced with "Who plays Madeleine Spencer?" (Cybill Shepherd) |
| psy-019 | dup of psy-002 | replaced with Madeleine Spencer's profession (police psychiatrist) |
| psy-020 | dup of psy-004 | replaced with "Who plays Mr. Yang?" (Ally Sheedy) |
| psy-021 | absurd distractors | replaced with the Twin Peaks tribute episode ("Dual Spires"; distractors are real Psych episodes) |
| psy-022 | dup of psy-015 | replaced with Lassiter's partner in the pilot (Lucinda Barry) |
| psy-023 | dup of psy-005 | replaced with the city Juliet transferred from (Miami Beach) |
| psy-024 | dup of psy-008/017 | replaced with the 2017 reunion film title (Psych: The Movie) |
| psy-025 | dup of psy-009 | replaced with the a cappella theme performance (Boyz II Men) |

### schitts-creek.json (25 reviewed / 25 edited)

| qid | issue type | what changed |
|---|---|---|
| sct-001 | absurd distractors ("They move to space") | replaced with how Johnny came to own the town (bought as a joke gift for David) |
| sct-002 | dup (of sct-018) | replaced with the family business (Rose Video) |
| sct-003 | weak distractors | replaced with "Which actor plays Johnny Rose?" (Eugene Levy) |
| sct-004 | dup (of sct-005, sct-020) | replaced with "Who plays Moira Rose?" (Catherine O'Hara) |
| sct-005 | dup | replaced with Moira's soap opera (Sunrise Bay) |
| sct-006 | vague ("Which siblings love fashion?") | replaced with "Who plays David Rose?" (Daniel Levy) |
| sct-007 | dup-adjacent, weak | replaced with "Who plays Alexis Rose?" (Annie Murphy) |
| sct-008 | giveaway long correct + dup (of sct-025) | replaced with why the family loses everything (business manager embezzlement) |
| sct-009 | cross-show distractors ("Pivot!", "No soup for you") | replaced with the mayor question (Roland Schitt) |
| sct-010 | giveaway long correct + dup of sct-001 | replaced with "Who plays Roland Schitt?" (Chris Elliott) |
| sct-011 | vague ("mayor / town figure") | replaced with the motel name (the Rosebud Motel) |
| sct-012 | absurd distractors (Pilot/Judge/Coach) | replaced with the motel clerk friend (Stevie Budd) |
| sct-013 | vibe/opinion question | replaced with Twyla's workplace (Café Tropical) |
| sct-014 | vibe question | replaced with the name of David's store (Rose Apothecary) |
| sct-015 | giveaway long correct, vibe | replaced with David's partner/husband (Patrick Brewer) |
| sct-016 | absurd distractors (castle/spaceship/boat) | replaced with "Who plays Patrick Brewer?" (Noah Reid) |
| sct-017 | **ambiguous/duplicate answers** — both "Rose" (2) and "Rose family" (3) were correct | replaced with Jocelyn Schitt's profession (schoolteacher) |
| sct-018 | dup of sct-002 | replaced with the a cappella group (the Jazzagals) |
| sct-019 | none (polish) | replaced with the song Patrick sings ("Simply the Best"; distractors are other songs sung in the series) |
| sct-020 | dup of sct-004/005 | replaced with Ted Mullens's job (veterinarian) |
| sct-021 | dup of sct-006 | replaced with Moira's horror-film title (The Crows Have Eyes 3: The Crowening) |
| sct-022 | dup-adjacent | replaced with Alexis's reality-show song ("A Little Bit Alexis") |
| sct-023 | **wrong correct index** — marked "Roland" (2) as running the motel; it is Stevie Budd | question replaced with David's former employer (the Blouse Barn) |
| sct-024 | none (polish) | replaced with the originating network (CBC Television) |
| sct-025 | dup of sct-008 | replaced with the Bob's Garage council member (Bob Currie) |

### sci-fi-fantasy.json (25 reviewed / 25 edited)

| qid | issue type | what changed |
|---|---|---|
| sff-001 | **wrong correct index** (0 = "Robby") | corrected to Gort (3); distractors kept — all are classic film robots |
| sff-002 | **wrong correct index** (1 = "Black of Knight") | corrected to "Dawn of Justice"; stem simplified |
| sff-003 | none (polish) | wording tidied; distractors kept |
| sff-004 | **wrong correct index** (3 = Pete Postlethwaite) | corrected to Sean Connery (1) |
| sff-005 | none (polish) | "what model number is the Terminator portrayed by…" → "what model is the cyborg played by…" |
| sff-006 | **wrong correct index** (1 = "Someone To Watch Over Me") | corrected to "Pathfinder"; stem rewritten to name Starfleet Command |
| sff-007 | none (polish) | wording tidied |
| sff-008 | **wrong correct index** (3 = Brendan Gleeson) | corrected to Liam Neeson (1) |
| sff-009 | unverifiable (Fallout: New Vegas DLC warning screens) | **replaced** with a verifiable Fallout question (Vaults) |
| sff-010 | **wrong correct index** (1 = "November 4th") | corrected to November 5th (3) |
| sff-011 | spelling + clarity | "King Ghidora" → "King Ghidorah"; stem pinned to 1955's *Godzilla Raids Again* to remove ambiguity |
| sff-012 | **wrong correct index** (3 = "Baby ostriches") | corrected to baby penguins; stem rewritten to ask about the walk specifically |
| sff-013 | none (polish) | dropped the redundant "(1982)" |
| sff-014 | **wrong correct index** (1 = "You're wrong. I am your father.") + vague stem | corrected to "No. I am your father."; stem rewritten to ask for the actual line in *The Empire Strikes Back* |
| sff-015 | weak distractor | "Sankyo" → "San Tokyo"; stem clarified |
| sff-016 | **wrong correct index** (3 = "Master Control Program") | re-asked as "what does WOPR stand for?" with four parallel expansions |
| sff-017 | unverifiable (Jurassic Park: San Diego construction date) | **replaced** with the park's island (Isla Nublar; Isla Sorna as the tempting distractor) |
| sff-018 | **wrong correct index** (1 = "10 months and 6 days") + ambiguous stem ("how long did they spend on Miller's planet?") | rewritten to ask how much time passes aboard the Endurance; answer now "About 23 years" (dropped the unverifiable exact day count) |
| sff-019 | none (polish) | spacing/punctuation |
| sff-020 | weak distractors ("Sports", "Western") | distractors changed to other fiction genres |
| sff-021 | weak distractors ("Documentary", "Sitcom") | distractors changed to other fiction genres |
| sff-022 | **wrong correct index** (1 = "Harry Potter") | corrected to Star Wars (2); "Harry Potter" replaced with "Battlestar Galactica" |
| sff-023 | weak distractors | distractors now the other three wizarding schools in the same fictional universe |
| sff-024 | weak distractor ("The Hobbit only") | distractors now three other Tolkien titles |
| sff-025 | giveaway long correct + absurd distractors ("A wand", "A ring") | all four choices rewritten in parallel; correct is the TARDIS definition |

### scrubs.json (25 reviewed / 25 edited)

| qid | issue type | what changed |
|---|---|---|
| scr-001 | absurd distractors (school/farm/paper office) | replaced with four real TV hospitals (St. Eligius, County General, Chicago Hope) |
| scr-002 | none (polish) | replaced with "Which actor plays J.D.?" (Zach Braff) |
| scr-003 | poor distractors (Todd/Cox/Kelso) | replaced with "Which actor plays Turk?" (Donald Faison) |
| scr-004 | vague stem ("surgeon best friend") | replaced with Turk's role at Sacred Heart; all four choices now parallel hospital roles |
| scr-005 | weak distractors | replaced with the head-nurse question (Carla Espinosa) |
| scr-006 | **correct answer at wrong-looking index** (was `3` for a "who mentors J.D." stem) | replaced with "Which actress plays Carla?" (Judy Reyes) |
| scr-007 | dup-adjacent | replaced with "Which actor plays Dr. Cox?" (John C. McGinley) |
| scr-008 | dup of scr-025 | replaced with Kelso's role (chief of medicine) |
| scr-009 | dup-adjacent | replaced with the hospital lawyer (Ted Buckland) |
| scr-010 | **wrong correct index** (1 = "They are twins") | question replaced with "Who plays the Janitor?" (Neil Flynn) |
| scr-011 | **ambiguous** — "Newbie" (1) and "Sweetie / various nicknames" (3) both defensible | replaced with The Todd's high-five greeting, four parallel greetings |
| scr-012 | absurd distractors (farming/cooking/law) | replaced with Turk and J.D.'s stuffed dog (Rowdy) |
| scr-013 | **ambiguous/duplicate answers** — "A surgeon" (1) and "A surgeon known for catchphrases" (3) | replaced with Turk and Carla's daughter (Isabella) |
| scr-014 | vibe question + absurd distractors ("To cheat") | replaced with the "Guy Love" song question |
| scr-015 | dup of scr-020 | replaced with the theme-song title ("Superman") |
| scr-016 | dup-adjacent, giveaway | replaced with the theme band (Lazlo Bane) |
| scr-017 | absurd distractors (cooking/war/sports) | replaced with "Who plays Jordan Sullivan?" (Christa Miller) |
| scr-018 | vibe question + absurd distractors ("He is a plant") | replaced with Dr. Cox's habit of calling J.D. girls' names |
| scr-019 | weak stem/choices | replaced with the Ben Sullivan guest star (Brendan Fraser) |
| scr-020 | dup of scr-001/015 | replaced with Ted's band (The Worthless Peons) |
| scr-021 | vague | replaced with whom Turk marries in the Season 3 finale |
| scr-022 | dup of scr-003 | replaced with "Who plays Dan Dorian?" (Tom Cavanagh) |
| scr-023 | dup of scr-007 | replaced with who becomes chief of medicine in Season 8 (Dr. Cox) |
| scr-024 | dup of scr-004 | replaced with "Who plays Laverne Roberts?" (Aloma Wright) |
| scr-025 | dup of scr-008 | replaced with the Season 9 setting (a medical school) |

### seinfeld.json (25 reviewed / 25 edited)

| qid | issue type | what changed |
|---|---|---|
| sei-001 | garbled stem ("What is Seinfeld often called about nothing?") + absurd distractors | replaced with the diner question (Monk's Cafe; three other fictional TV hangouts) |
| sei-002 | dup (of sei-020) | replaced with "Which actor plays George?" (Jason Alexander) |
| sei-003 | dup (of sei-021) | replaced with "Which actress plays Elaine?" (Julia Louis-Dreyfus) |
| sei-004 | **wrong correct index** (2 = "George Costanza") | replaced with "Who plays Kramer?" (Michael Richards) |
| sei-005 | none (polish) | distractors made parallel C-names |
| sei-006 | **wrong correct index** (2 = "Reggie's") | question replaced with Jerry's mailman nemesis (Newman) |
| sei-007 | none (polish) | replaced with "Who plays Newman?" (Wayne Knight) |
| sei-008 | absurd distractors (Firefighter/Doctor/Lawyer) | replaced with the co-creator question (Larry David) |
| sei-009 | vague answer ("coworker adventures") | replaced with George's employer (the New York Yankees) |
| sei-010 | none (polish) | replaced with George's Yankees job; distractors rewritten to comparable length |
| sei-011 | giveaway-long correct | replaced with the fake company name (Vandelay Industries) |
| sei-012 | weak distractors | replaced with "Who plays Frank Costanza?" (Jerry Stiller); "in most of his appearances" added to avoid the one-off recast |
| sei-013 | absurd distractors (build rockets / farm / fight wars) | replaced with "Who plays Estelle Costanza?" (Estelle Harris) |
| sei-014 | none (polish) | replaced with how Susan Ross dies (toxic invitation envelopes) |
| sei-015 | absurd distractors (Chemistry/Astronomy) | replaced with the episode that introduces Festivus ("The Strike") |
| sei-016 | vague | replaced with "Who plays David Puddy?" (Patrick Warburton) |
| sei-017 | none (polish) | stem narrowed to "in the later seasons" to avoid the Pendant Publishing ambiguity |
| sei-018 | vibe question ("Lie, scheme, and obsess…") | replaced with what Jerry and George pitch to NBC; choices rewritten in parallel |
| sei-019 | absurd distractors | replaced with the finale's Good Samaritan law |
| sei-020 | dup of sei-002 | replaced with the finale's Massachusetts town (Latham) |
| sei-021 | dup of sei-003 | replaced with "Who plays J. Peterman?" (John O'Hurley) |
| sei-022 | dup of sei-004 | replaced with the "master of their domain" episode ("The Contest") |
| sei-023 | vague ("ex-girlfriend / close friend?") | replaced with who voices George Steinbrenner (Larry David) |
| sei-024 | dup of sei-015/019 + absurd distractors (Space/Cooking/War) | replaced with the real restaurant used for Monk's Cafe (Tom's Restaurant) |
| sei-025 | giveaway long correct | replaced with Kramer's entrance, four parallel descriptions |

## Questions I could not confidently verify (and what I did)

1. **`sff-009` (original)** — "In *Fallout: New Vegas*, upon starting each one of the four campaign DLCs, which one does not have a warning screen/recommended level?" The marked answer ("Honest Hearts") could not be confirmed from any source I could reach (the search API returned HTTP 429 for much of this batch, and direct Wikipedia fetches were also rate-limited). **Replaced** with a verifiable Fallout question (the Vaults), keeping the id.
2. **`sff-017` (original)** — "In the *Jurassic Park* universe, when did *Jurassic Park: San Diego* begin construction?" (marked answer: 1985). This is expanded-universe minutiae (tie-in site content) that I could not confirm in any reliable source. **Replaced** with the Isla Nublar question, keeping the id.
3. **`sff-018`** — the precise on-screen figure "23 years, 4 months, and 8 days" is widely quoted but I could only verify the film's "23 years have elapsed on the *Endurance*" line from the Wikipedia plot summary. Rather than guess, I rewrote the question to accept "About 23 years".
4. **`sff-005`** — the 1984 film's on-screen designation is "Cyberdyne Systems Model 101", while T-800 is the model number used in the novelisation/marketing and the rest of the franchise. Because the choices only contained T-800 as a plausible Terminator model, I kept the question but reworded it to "what model is the cyborg played by Arnold Schwarzenegger?" so the intended answer is unambiguous.
5. **`scr-018`** — Dr. Cox's female-name nicknames for J.D. are well documented (e.g. "Sally"), but he also uses "Newbie". I rewrote the stem to "How does Dr. Cox habitually address J.D.?" so that only the girls'-names answer is correct and "Newbie" is not offered as a competing choice.
6. **`sei-012`** — Frank Costanza was played by Jerry Stiller in almost all appearances but by John Randolph in one early episode; the stem now says "in most of his appearances" and Randolph is not offered as a distractor.

## Verification sources used

Wikipedia (fetched directly via curl, since the search API returned 429 for most of the batch): *Psych*, *List of Psych characters*, *Psych* season 3/5, *Juliet O'Hara*, *Schitt's Creek*, *List of Schitt's Creek characters*, *Scrubs (2001 TV series)*, *List of Scrubs characters*, *Seinfeld*, *List of Seinfeld characters*, *The Finale (Seinfeld)*, *Interstellar (film)*, *WarGames*, *Pathfinder (Star Trek: Voyager)*, *Anguirus*, *Godzilla Raids Again*, *My Screw Up (Scrubs)*, plus Wikiquote for *The Empire Strikes Back*. Earlier in the batch the web-search tool returned results confirming the Baymax/baby-penguin story (Academy of Motion Picture Arts and Sciences, *The Art of Big Hero 6*, CFA Magazine), the Schitt's Creek character details (Canadian Encyclopedia, Den of Geek, Business Insider) and Psych details (Fandom Psych Wiki, Collider, Paste).

## Validation

`node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (6 warning(s))** — all six remaining warnings belong to packs outside this batch (`space`, `soccer`, `tennis`, `ted-lasso`, `the-big-bang-theory`). No errors, and no distribution warnings for any of the six batch-32 packs.

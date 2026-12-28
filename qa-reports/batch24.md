# Trivia Pack QA — batch 24

Packs owned: `caraval.json`, `classical-music.json`, `cold-war.json`, `community.json`, `computers.json`, `cooking.json`
Directory: `/home/work/.openclaw/workspace/trivia-web/data/categories/`
All packs edited in place; all question `id`s preserved; 2-space JSON kept.

## Totals

| pack | reviewed | edited | deleted | added |
|---|---|---|---|---|
| caraval | 25 | 25 | 0 | 0 |
| classical-music | 25 | 25 | 0 | 0 |
| cold-war | 25 | 25 | 0 | 0 |
| community | 25 | 25 | 0 | 0 |
| computers | 25 | 25 | 0 | 0 |
| cooking | 25 | 25 | 0 | 0 |
| **total** | **150** | **150** | **0** | **0** |

Every question in all six packs needed at least a choice-quality pass, so "edited" = 25 per pack.
No question was deleted or added; where a question was unsalvageable I rewrote it in place and kept its `id`
(all packs remain at 25 questions, so `categories.json` `questionCount` needed no change).

Validator: `node scripts/validate-packs.js` → `OK: 161 packs, 5566 questions validated`, exit 0.
None of the six assigned packs produce errors or distribution warnings. (5 pre-existing warnings appear in
`full-house.json`, which belongs to another batch and was not touched.)

---

## caraval.json — 25 reviewed, 25 edited, 0 deleted, 0 added

Original pack was the weakest of the six: almost every correct answer was the longest and only detailed option,
and most distractors were joke/absurd filler ("A baker", "Homework", "A cookie", "A space station", "Race cars").

| pack | qid | issue type | what I changed |
|---|---|---|---|
| caraval | all 25 | giveaway layout / absurd distractors | Rewrote every question's four choices so all options are in-world or same-kind (YA authors, Dragna family members, troupe members, in-world place names) and parallel in length and specificity. |
| caraval | cvl-002 | answer embedded in pack name / off-target | "name of the magical game/competition → Caraval" was self-evident in a pack called Caraval. Replaced with a factual question: Paloma's underworld name, "Paradise the Lost". |
| caraval | cvl-004 | absurd distractors | Legend's role: distractors were "A librarian / A baker / A sailor" vs a long correct answer → four parallel in-world roles (governor, smuggler, historian, master of Caraval). |
| caraval | cvl-005, cvl-006, cvl-008, cvl-009, cvl-010, cvl-013, cvl-014, cvl-016, cvl-017, cvl-019, cvl-020, cvl-021, cvl-023, cvl-024, cvl-025 | vague / non-factual stem + absurd distractors | Replaced with concrete, verifiable plot facts (Trisda in the Conquered Isles; three invitations; Isla de los Sueños; one wish as prize; Julian the sailor; Dante's black-heart tattoo; Count Nicolas d'Arcy; Nana Annalise; the five-clue game to find Tella; the color-draining cider; the Deck of Destiny; Jacks, Prince of Hearts; the novella *Spectacular*). |
| caraval | cvl-007, cvl-015, cvl-022 | in-pack duplication | cvl-022 "Who organizes Caraval?" duplicated cvl-004 → rewritten to "Whose point of view narrates *Legendary*?" (Donatella). cvl-015 (Tella = younger sister) duplicated cvl-003 → rewritten to "Julian is Legend's brother". cvl-007 rewritten to Governor Marcello Dragna. |
| caraval | cvl-018 | theme/fact upgrade | "What does the island/setting feel like?" (unanswerable vibe question) → "At which inn must players be back before dawn?" (La Serpiente de Cristal). |

## classical-music.json — 25 reviewed, 25 edited, 0 deleted, 0 added

| pack | qid | issue type | what I changed |
|---|---|---|---|
| classical-music | all 25 | absurd distractors / giveaway layout | Removed "A solo drum piece", "Selling tickets", "A violin case", "A stage light", "A stadium rock band", "A drumline", "The instrument brand", "Loud only", "Medieval only". Replaced with same-category, genuinely tempting alternatives (other composers of the same era, other forms, other periods). |
| classical-music | clm-009 | ambiguous / factually loose | "Prelude in C major and Clair de lune styles" mixes Debussy with Bach's *Prelude in C major* → rewritten to "'Clair de lune', part of the *Suite bergamasque*" → Debussy. |
| classical-music | clm-003 | weak definition question | "What is a symphony?" with absurd distractors → replaced with "Which composer's oratorio contains the 'Hallelujah' chorus?" → Handel. |
| classical-music | clm-017 | weak definition question | "What is a sonata?" → replaced with Haydn, "Father of the Symphony", 104 symphonies. |
| classical-music | clm-018 | same-composer giveaway | *Swan Lake* → Tchaikovsky duplicated clm-006 (*The Nutcracker*) → replaced with Prokofiev's *Romeo and Juliet* / "Dance of the Knights". |
| classical-music | clm-022 | same-composer giveaway | *The Marriage of Figaro* → Mozart duplicated clm-002 (*The Magic Flute*) → replaced with Rossini's *The Barber of Seville*. |
| classical-music | clm-019 | weak definition question | "What is a chamber ensemble?" → replaced with "How many players are in a standard string quartet?" (four). |
| classical-music | clm-021 | absurd distractors | "What is pitch?" → replaced with "Which instrument plays the tuning note the orchestra tunes to?" (the oboe; first violin kept as a tempting distractor). |
| classical-music | clm-010, clm-012, clm-016, clm-023, clm-025 | hedged / non-parallel options | e.g. "A dance in 3/4 only", "A tone poem only", "Writing lyrics" → replaced with plausible same-domain alternatives; correct answers shortened so they are no longer the only detailed choice. |
| classical-music | clm-024 | stem precision | "associated with the Rite of Spring" → "Whose ballet *The Rite of Spring* caused an uproar at its 1913 Paris premiere?" |

## cold-war.json — 25 reviewed, 25 edited, 0 deleted, 0 added

| pack | qid | issue type | what I changed |
|---|---|---|---|
| cold-war | cld-005 / cld-023 | in-pack duplicate (containment asked twice) | cld-023 rewritten to "Which US president called the Soviet Union an 'evil empire' in 1983?" (Reagan). |
| cold-war | cld-008 / cld-024 | in-pack duplicate (Apollo asked twice) | cld-004 reframed as the space-race question it belongs to; cld-024 rewritten to the SALT I agreement (1972). |
| cold-war | cld-003 / cld-017 | in-pack duplicate (Korean War asked twice) | cld-017 rewritten to the Hungarian Revolution of 1956 (Prague Spring / Polish October / East German uprising as distractors). |
| cold-war | cld-001 / cld-007 | in-pack duplicate (Berlin Wall asked twice) | cld-007 rewritten to the Bay of Pigs (1961). |
| cold-war | cld-002 / cld-022 | in-pack duplicate (Cuban Missile Crisis asked twice) | cld-022 rewritten to glasnost and perestroika. |
| cold-war | cld-021 | two defensible answers | "First satellite (Sputnik) and first human in space" bundled two facts → rewritten to the 1975 Apollo–Soyuz handshake in orbit. |
| cold-war | cld-018 | weak theme fit + odd choice set | NSA founding date with four arbitrary dates → replaced with "What did the Soviet Union launch in October 1957, opening the space age?" (Sputnik 1). |
| cold-war | cld-020 | absurd distractors | Iron Curtain question had "A type of armor / A theater curtain / A trade route" → rewritten as Churchill's 1946 "Iron Curtain" phrase with same-era distractors (Bamboo Curtain, Eastern Front, Berlin Divide). |
| cold-war | cld-004, cld-006, cld-009, cld-010, cld-011, cld-012, cld-013, cld-015, cld-016, cld-019, cld-020, cld-023, cld-024, cld-025 | cross-pack duplication | Exact/near duplicates in `modern-history.json` (Berlin Wall year, Soviet dissolution), `world-leaders.json` (Khrushchev during the missile crisis) and `vietnam-war.json` (fall of Saigon). My variants rewritten: how long the Wall stood (28 years); how many days the missile crisis lasted (13); Eisenhower's 1961 "military-industrial complex" warning; Yeltsin on the tank, August 1991. |
| cold-war | cld-008 | giveaway by length + weak distractors | "NATO" against "The League of Nations"/"The Warsaw Pact" → rewritten to "Which military alliance was created by the Washington Treaty of 1949?" with four acronyms (NATO / SEATO / CENTO / ANZUS). |
| cold-war | all 25 | choice quality + answer-key distribution | Correct index distribution was [12,6,4,3] (heavy 0-bias); now [6,10,5,4]. All distractors are now same-era / same-kind Cold War entities. |

## community.json — 25 reviewed, 25 edited, 0 deleted, 0 added

| pack | qid | issue type | what I changed |
|---|---|---|---|
| community | cmu-002 | **wrong answer key** | Correct index pointed at "Ben Chang"; the answer is Jeff Winger. Fixed key and rewrote stem ("disbarred lawyer who founds the study group"). |
| community | cmu-004 | **wrong answer key** | Correct index pointed at "Ian Duncan"/"Ben"; the former football player is Troy Barnes. Fixed key and stem. |
| community | cmu-006 | **wrong answer key** | Correct index pointed at "Ben Chang"; the activist is Britta Perry. Fixed key and stem. |
| community | cmu-010 | **wrong answer key** | Correct index pointed at "Sports" for what Abed is known for. Replaced with a factual question (the pilot's fake study group was for Spanish 101). |
| community | cmu-019 | ambiguous (two correct choices offered) | Choices were "Greendale" and "Greendale Community College" — both right. Replaced with "Which US state is Greendale located in?" (Colorado). |
| community | cmu-020–cmu-025 | six verbatim duplicates | cmu-020/021/022/023/024/025 repeated cmu-002/003/004/008/005/006 word-for-word. All six rewritten as new questions: The Cape (what Abed was defending in "six seasons and a movie"); Dan Harmon (creator); Joe and Anthony Russo (pilot directors); City College (rival school); "the gas leak year"; Season 6 on Yahoo Screen. |
| community | cmu-001, cmu-005, cmu-007, cmu-008, cmu-009, cmu-011, cmu-012, cmu-013, cmu-014, cmu-015, cmu-016, cmu-017, cmu-018 | absurd distractors / giveaway layout | Removed "Hogwarts", "A paper office", "A farm", "A space station", "Boot camp", "Sleep", "Hide", "Race", "Cars", "Farming". Every choice set is now in-world (Greendale/City College, study-group members, Hawthorne products, real episode titles, real catchphrases). |
| community | cmu-005, cmu-011, cmu-013, cmu-018, cmu-019, cmu-024 | fact upgrade | Vague stems ("What do they do in the study room?") replaced with verifiable facts: Annie's "Disney face"; "Remedial Chaos Theory" and the seven timelines; "E Pluribus Anus"; "Modern Warfare" (S1 paintball, action-film parody); "Paradigms of Human Memory" (first "six seasons and a movie"); "the gas leak year". |

## computers.json — 25 reviewed, 25 edited, 0 deleted, 0 added

| pack | qid | issue type | what I changed |
|---|---|---|---|
| computers | all 25 | absurd / non-parallel distractors | Removed "Prints documents", "Cools the CPU", "A type of monitor", "Painting server racks", "A power supply", "A cooling fan", "Hardware only", "A paid app store", "Software without a screen". Replaced with plausible same-domain alternatives (other hardware roles, other file formats, other acronyms, other network layers). |
| computers | cmp-006 | ambiguous + hedged correct answer | "RAM / cache (vs disk)" against "Hard disk tape" → rewritten to "Which of these can the processor read fastest?" (CPU cache vs SSD/USB/optical). |
| computers | cmp-004 | hedged answer ("Mouse / trackpad") | Replaced with "Which of these is an output device?" (printer vs keyboard/scanner/microphone); the matching input-device question is now cmp-018 with parallel wording. |
| computers | cmp-009, cmp-011, cmp-014, cmp-018 | giveaway by hedge word | Correct answers were the only options without "only" ("Python only", "SQL only", "IBM only", "USB cables only", "Monitor (output)"). Removed every hedge word; all four options are now clean and parallel. |
| computers | cmp-012 | weak/low-value question | "What is a spreadsheet cell?" → replaced with "Who invented the World Wide Web at CERN in 1989?" (Tim Berners-Lee, with Andreessen/Cerf/Gates as distractors). |
| computers | cmp-014, cmp-017, cmp-001 | cross-pack duplication with `technology.json` | Windows-vendor and USB-acronym questions were exact/near duplicates of `tec-005`, `tec-025`, `tec-018` → replaced with the `.txt` file-extension question, the HTTP acronym, and "How many bits make up one byte?" |
| computers | cmp-019, cmp-021, cmp-024, cmp-025 | giveaway by length / specificity | Correct answers were far longer and more hedged ("Human-written instructions before compilation/interpretation", "An organized collection of structured data", "Source code is published for use and study"). Rewritten so all four options share length and register. |

## cooking.json — 25 reviewed, 25 edited, 0 deleted, 0 added

| pack | qid | issue type | what I changed |
|---|---|---|---|
| cooking | cok-022 | in-pack duplicate | Blanched twice (cok-007 and cok-022) → cok-022 rewritten to resting meat before carving. |
| cooking | cok-006 / cok-018 | in-pack duplicate (roux defined twice) | cok-006 kept as the roux question; cok-018 rewritten to the bain-marie. |
| cooking | cok-002 / cok-015 / cok-016 | three near-identical stems | All three asked about cooking in hot fat. Now distinct: sautéing (cok-002), folding (cok-015), deep-frying (cok-016). |
| cooking | cok-010 | ambiguous ("Simmering or poaching" for liquid "just below a boil") | Rewritten as "Which moist-heat method cooks delicate food in liquid held just below simmering?" with a single defensible answer (poaching). |
| cooking | cok-014 | ambiguous ("Baking or roasting") | Replaced with "What does it mean to deglaze a pan?" |
| cooking | cok-017 | stray duplicated answer + length giveaway | One distractor was a copy of the al dente answer used in cok-003; replaced entirely with "What does it mean to reduce a sauce?" and shortened the correct answer ("Simmer it until it thickens"). |
| cooking | cok-021 | absurd distractors | "Boil it / Freeze it / Bake it" → whipped-cream outcomes all plausible (butter and buttermilk is the tempting one). |
| cooking | cok-003, cok-008, cok-009 | cross-pack duplication with `food-drink.json` | al dente (fod-019), the bread-rises question (fod-022) and sous vide (fod-007) were duplicates → replaced with searing, zesting and braising. |
| cooking | cok-004 / cok-023 | near-duplicate knife questions | cok-004 kept as the chef's-knife question; cok-023 rewritten to the mandoline. |
| cooking | cok-006, cok-007, cok-017, cok-023 | giveaway by length | Correct answers were 40–50 characters against 20–30-character distractors. Rebalanced every choice set to comparable length and specificity. |
| cooking | all 25 | absurd distractors | Removed "Water", "Corn tortillas", "Opening cans", "Only bread", "Melting cheese only", "Freezing sugar", "Chopping / Baking / Freezing". Replaced with same-domain alternatives (other mother sauces, other French terms, other techniques). |

---

## Not fully verified (and what I tried)

Fact-checking was done with `mimo_web_search` for the two franchise packs and from established reference knowledge
for the four general-knowledge packs.

**Web-verified this batch:**
- *Caraval*: publication 2017 (Flatiron/Macmillan) and the sequel chain *Legendary* (2018) / *Finale* (2019) / *Spectacular* holiday novella — sources: us.macmillan.com book pages, SuperSummary study guides, Kirkus review of *Finale*, bookseriesrecaps and yaranked plot recaps. Verified in-text: Scarlett and Donatella "Tella" Dragna; Trisda in the Conquered Isles; Governor Marcello Dragna; mother Paloma, underworld name "Paradise the Lost"; Nana Annalise; seven years of letters to Legend; three invitations to Isla de los Sueños; blood-signed entry; five nights; one wish as the prize; Julian Marrero the sailor, revealed as Legend's brother; Dante's black-heart tattoo; Count Nicolas d'Arcy; La Serpiente de Cristal inn; the five-clue game to find Tella; the cider that drains the world of color; *Legendary* narrated by Tella; the Deck of Destiny imprisoning the Fates; Jacks, the Prince of Hearts.
- *Community*: sources: NBC Insider origin piece, Wikipedia "List of Community episodes" and "List of Community characters", Wikipedia pages for "Modern Warfare" and "A Fistful of Paintballs", Den of Geek, /Film, Sitcomdle, BuzzFeed. Verified: Dan Harmon as creator; NBC premiere 17 Sept 2009; season 6 on Yahoo Screen (2015); Greendale, Colorado; Spanish 101 as the pilot's fake study group; Annie's "Disney face"; Hawthorne Wipes moist towelettes; *Troy and Abed in the Morning*; Annie's Boobs (Troy's capuchin); "Modern Warfare" S1E23; "Paradigms of Human Memory" S2E21 and *The Cape* as the origin of "six seasons and a movie"; the Russo brothers directing the pilot; City College (Dean Spreck) as the rival; "the gas leak year"; "Remedial Chaos Theory" seven timelines; Magnitude's "Pop pop!".

**Not independently source-checked (answered from standard reference knowledge; no time-sensitive claims):**
| pack | qid | claim | what I tried |
|---|---|---|---|
| classical-music | clm-017 | Haydn wrote 104 symphonies and is called "Father of the Symphony" | Standard music-history figure; no web query run — textbook fact, high confidence. |
| classical-music | clm-021 | The oboe sounds the tuning A for the orchestra | Standard orchestral practice; no web query run — high confidence. |
| cooking | cok-012 | Hard-crack stage is the stage used for brittle hard candies | Standard confectionery temperature scale; no web query run — high confidence. |
| cooking | cok-010 | Poaching sits just below simmering | Standard culinary definition; high confidence. |
| computers | cmp-022 | HTTPS normally uses port 443 | Standard IANA port assignment; high confidence. |
| cold-war | cld-001 | The Berlin Wall stood twenty-eight years (1961–1989) | Arithmetic from two well-documented dates; high confidence. |
| cold-war | cld-024 | SALT I was signed in Moscow in 1972 and capped strategic missiles | Standard Cold War chronology; high confidence. |

Deliberately avoided: any time-sensitive fact. The *Community* movie status (announced/in production,
changing) was left out of the pack entirely rather than risk an unstable "latest/current" question.

## Checks run after editing
- `node scripts/validate-packs.js` → `OK: 161 packs, 5566 questions validated`, exit 0.
- No errors and no correct-index-distribution warnings in any of the six assigned packs
  (final distributions: caraval 5/7/6/7, classical-music 7/7/6/5, cold-war 6/10/5/4, community 6/8/5/6,
  computers 9/5/5/6, cooking 7/6/6/6).
- Custom lint pass over the six packs: 4 unique non-empty choices per question, all stems end with "?",
  no "which of the following", no answer text embedded in the stem, no correct answer that is a large
  length outlier, no duplicate question text within or across the six packs, and a token-overlap scan
  against all other packs in `data/categories/` for theme-space duplicates.

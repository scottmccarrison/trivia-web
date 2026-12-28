# Trivia Pack QA — batch 29

Packs: magic-school-bus, math, medicine, moana, modern-family, movie-musicals
Validator (`validate-packs.js`): **OK — 161 packs, 5566 questions, 0 warnings** (was 4 warnings before fix; the warnings were answer-position skew, see "Global change" below).

## Summary per pack

| Pack | Reviewed | Edited | Deleted | Added (replacements in place, ids kept) |
|---|---|---|---|---|
| magic-school-bus | 25 | 22 | 0 | 11 |
| math | 25 | 14 | 0 | 1 |
| medicine | 25 | 14 | 0 | 5 |
| moana | 25 | 16 | 0 | 8 |
| modern-family | 25 | 16 | 0 | 6 |
| movie-musicals | 25 | 24 | 0 | 6 |

**Global change (all 150 questions in all 6 packs):** correct-answer positions were mechanically rebalanced so the `correct` index is evenly distributed ([6,6,7,6] per pack). In magic-school-bus the correct answer had been at index 0 in 22/25 questions, and movie-musicals had index 2 used once — both giveaway patterns flagged by the validator. Choice *content* is unchanged by this step; only ordering.

**Systemic defect found:** in math.json and movie-musicals.json the `correct` index cycled 0,1,2,3… by position regardless of where the right answer actually sat, so 26 questions across those two packs were graded wrong. In modern-family.json the same bug hit 4 questions. All fixed.

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| magic-school-bus | msb-001 | style | Question reworded for clarity; choices (real fictional teachers) kept |
| magic-school-bus | msb-002 | answer-in-question / giveaway | "What do the kids ride?" → replaced: who voiced Ms. Frizzle (Lily Tomlin); verified via Wikipedia/character refs |
| magic-school-bus | msb-003 | choice quality | Joke distractors (Cooking/Driving/Farming) → Art/Science/History/Music |
| magic-school-bus | msb-004 | broken question + absurd choices | "Who is one of the students often?" → "Which of these students is in Ms. Frizzle's class?" with Simpsons classmates as parallel distractors |
| magic-school-bus | msb-005 | giveaway + joke distractors | → Arnold's famous quote ("I knew I should have stayed home today") with 3 other real show quotes as distractors; phrase verified |
| magic-school-bus | msb-006 | absurd choices (Cakes/Socks/Shoes) | → "classic field trip" question, 4 parallel trip options |
| magic-school-bus | msb-007 | giveaway + absurd choices | → Ms. Frizzle's lesson-themed dresses; 4 parallel clothing options |
| magic-school-bus | msb-008 | absurd choices (Cheat/Quit/Hide) | → what Ms. Frizzle encourages (real motto-based) |
| magic-school-bus | msb-009 | style | Reworded ("bold and first to volunteer" = Wanda, verified: foil to Arnold, always first to adventure) |
| magic-school-bus | msb-010 | giveaway + absurd choices | → famous motto vs 3 real proverbs |
| magic-school-bus | msb-011 | unverifiable fact | "student who plays guitar → Carlos" unsupported in any character reference (Carlos = class clown/invents devices) → replaced: class clown known for puns = Carlos (verified) |
| magic-school-bus | msb-013 | giveaway layout | → "Seatbelts, everyone!" vs parallel send-offs |
| magic-school-bus | msb-014 | duplicate of msb-003 | → Ms. Frizzle's school (Walkerville Elementary); verified |
| magic-school-bus | msb-015 | ambiguity (field trips vs bus) + near-dup | → publisher of the book series (Scholastic); verified |
| magic-school-bus | msb-016 | style | Reworded (D.A. bookish) |
| magic-school-bus | msb-017 | wrong fact | Ralphie is the athlete ("Is it just me, or…?"), Carlos is the joke-teller → replaced with Ralphie's catchphrase vs 3 other real catchphrases |
| magic-school-bus | msb-018 | ambiguity (bus also turns into a boat/flies) | → parallel "Transform into many vehicles" vs three "only…" options |
| magic-school-bus | msb-019 | answer embedded in question | → "Who wrote the original book series?" (Joanna Cole) |
| magic-school-bus | msb-021 | style | Reworded (Bruce Degen, illustrator — verified) |
| magic-school-bus | msb-022 | trivial giveaway ("Keesha's role… a student") | → Keesha's catchphrase "Let's get the facts!" (verified) |
| magic-school-bus | msb-023 | generic/dup of theme | → Rides Again new teacher = Fiona Frizzle (Ms. Frizzle's sister) |
| magic-school-bus | msb-025 | nonsense question ("student named Tim?") | → Tim = class artist (verified) |
| math | mth2-002,004,006,008,010,012,014,016,018,022,024 | wrong `correct` index | Answer index corrected to point at the factually right choice |
| math | mth2-019 | choice quality | Odd "2/8 only" distractor → "3/8" |
| math | mth2-020 | wrong index + near-duplicate distractors | correct→"0"; "Infinity"/"Undefined" pair split ("Infinity"→"Negative one") since both describe a vertical line |
| math | mth2-025 | duplicate of mth2-005 (pi to 2 dp) | → "What is the value of 2 to the power of 10?" (1024) |
| medicine | med-002 | choice quality | "MRI only" → "MRI" |
| medicine | med-004 | answer embedded in question + dup of med-018 | → medical term for high blood pressure (hypertension) |
| medicine | med-006 | answer embedded in choice | "Diabetes (high blood sugar)" → "Diabetes"; distractor "Influenza" → "Hypoglycemia" (tempting confusion) |
| medicine | med-009 | wording (double helix is the structure, not the discovery) | → "What shape did Watson and Crick reveal DNA to have in 1953?" |
| medicine | med-011 | style | Added "between humans in 1954" for precision (Murray kidney transplant) |
| medicine | med-013 | ambiguity | Question described *isolation* but answer was *quarantine* → reworded to "restricts movement of people exposed to a contagious disease" = quarantine |
| medicine | med-017 | giveaway + joke choices | → "What does a vaccine do?" with 4 parallel claims |
| medicine | med-018 | joke distractors (Hair/Tooth) | → "replacing a damaged organ…" = transplant, vs transfusion/biopsy/autopsy |
| medicine | med-020 | hedged "only" distractors | → parallel: viral infections / bacterial infections / broken bones / vitamin deficiencies |
| medicine | med-021 | giveaway + joke choices | → "What does CPR stand for?" with 4 parallel expansions |
| medicine | med-022 | giveaway + joke choices (Hair growth/Shoe size) | → hemoglobin carries oxygen, vs melanin/keratin/insulin |
| medicine | med-023 | joke choices (Cooking food) | → who discovered X-rays in 1895 (Röntgen) |
| medicine | med-024 | duplicate of med-007 (heart specialist) | → stethoscope |
| medicine | med-025 | giveaway layout | → "What part of the body does a neurologist treat?" with parallel options |
| moana | mna-001 | absurd distractors (Dead Sea/Black Sea) | → four real oceans/seas |
| moana | mna-003 | absurd distractor | "Tom" → "Tui" (Moana's father — genuinely tempting) |
| moana | mna-007 | broken wording + absurd choices | → "How does Moana voyage…?" = across the ocean in a canoe |
| moana | mna-008 | wording/choice quality | → "What does Moana return to restore Te Fiti?" = the heart of Te Fiti |
| moana | mna-009 | giveaway + joke choices (bakery/school) | → Te Kā is Te Fiti without her heart (film's reveal) |
| moana | mna-010 | giveaway + joke choices (Skiing/Space travel) | → why villagers avoid the reef (fear of the open ocean) |
| moana | mna-011 | style | Reworded ("song Maui sings about his deeds") |
| moana | mna-012 | absurd choices (invisible/frozen/dry) | → parallel descriptions of the ocean's behavior |
| moana | mna-013 | joke choices (Jester/Cook only) | → parallel village roles |
| moana | mna-014 | joke choices (Space jumping) | → "What seafaring tradition…?" = Polynesian wayfinding, 4 parallel options |
| moana | mna-016 | weak choices | → what calls to Moana from beyond the reef |
| moana | mna-017 | duplicate of mna-005/mna-006 (Heihei) | → what Chief Tui forbids (sailing beyond the reef) |
| moana | mna-018 | duplicate of mna-011 (You're Welcome) | → who voices Maui (Dwayne Johnson) |
| moana | mna-019 | joke choices (Cowboy/Viking only) | → four cultural traditions |
| moana | mna-020 | choice quality | Parallel leadership lessons |
| moana | mna-021 | duplicate of mna-015 (Gramma Tala) | → what is Tamatoa (giant treasure-loving crab) |
| modern-family | mfy-001 | weak distractors (silent film) | → four sitcom formats |
| modern-family | mfy-003 | absurd distractor ("Manny's twin") | → "Dede" (Jay's ex — tempting) |
| modern-family | mfy-004 | answer embedded ("real-estate dad") + dup of mfy-021 | → "Who is Claire's husband?" = Phil Dunphy |
| modern-family | mfy-006 | wrong `correct` index | Cameron Tucker, not Phil |
| modern-family | mfy-009 | weak distractors ("Only Luke") | → parallel sibling sets |
| modern-family | mfy-010 | wrong index + giveaway + joke choices | → Phil known for performing magic tricks (real trait) |
| modern-family | mfy-011 | joke choices (Surgery) | → parallel interests |
| modern-family | mfy-012 | wrong index + absurd choice ("Being a horse") | → Alex = smart middle daughter |
| modern-family | mfy-013 | weak choices | → Luke = goofy youngest child, parallel options |
| modern-family | mfy-018 | duplicate of mfy-017 (three families) | → actor playing Jay (Ed O'Neill) |
| modern-family | mfy-019 | duplicate of mfy-002 (patriarch) | → actress playing Gloria (Sofía Vergara) |
| modern-family | mfy-020 | factual error | Jay & Gloria's young son is **Joe**, not Manny (Manny is Gloria's son by prior marriage) → fixed question and answer |
| modern-family | mfy-022 | weak distractors | → Alex/Lily/Claire/Haley |
| modern-family | mfy-023 | duplicate of mfy-012 (smart daughter) | → Jay & Gloria's dog Stella (verified: French bulldog, "Good Cop Bad Dog") |
| modern-family | mfy-024 | duplicate of mfy-013 (clumsy son) | → sport Cameron coaches = football (verified; later seasons) |
| modern-family | mfy-025 | weak choices ("The mayor") | → family business Claire comes to run = Jay's closet business (Pritchett's Closets) |
| movie-musicals | mus-002,003,004,005,006,008,009,010,011,012,013,019,020,021 | wrong `correct` index (14 questions) | Every index pointed at the wrong choice (e.g. "Hakuna Matata → Tarzan", "Do-Re-Mi → Matilda", "East High → North High"); all corrected |
| movie-musicals | mus-007 | off-theme/awkward ("features the Hamilton stage story") | → which historical figure Hamilton is about (fits 2020 filmed version) |
| movie-musicals | mus-008 | duplicate distractors ("Annie (2014)" and "Annie") | → "Annie (2014)" → "The Music Man" |
| movie-musicals | mus-014 | answer embedded in question ("Mamma Mia ABBA songs") | → "Which movie musical is built around ABBA songs?" |
| movie-musicals | mus-015 | wrong premise (Megara is not an animal-talking princess) | → who sings "I Won't Say (I'm in Love)" = Megara |
| movie-musicals | mus-016 | duplicate of mus-001 (Let It Go/Elsa) | → Elsa's singing voice = Idina Menzel |
| movie-musicals | mus-017 | nonsense question ("name of the candy man in Willy Wonka") | → boy who finds the golden ticket = Charlie Bucket |
| movie-musicals | mus-018 | duplicate of mus-011 (magical nanny) | → who plays Mary Poppins in 1964 = Julie Andrews |
| movie-musicals | mus-022 | answer embedded in question ("Greek hero in … Hercules") | → Hercules' flying horse = Pegasus |
| movie-musicals | mus-023 | joke distractors (Dogs/Mice/Bats) | → Cats based on T. S. Eliot poetry |
| movie-musicals | mus-024 | weak distractors (The Ghost/The Mask) | → four real title-style answers |
| movie-musicals | mus-025 | duplicate of mus-004 (A Whole New World) | → Gene Kelly dances in the rain = Singin' in the Rain |

## Could not confidently verify

- **Original msb-011 claim "Carlos plays guitar"**: I found no support for this in any character reference (Alchetron character list, TV Tropes, Study.com — checked via web search). References describe Carlos as the pun-telling class clown who invents devices/instruments. Rather than guess, I replaced the question with a verified one (Carlos = class clown known for puns). No other unresolved items — all replacement facts (Lily Tomlin, Walkerville Elementary, Scholastic, Bruce Degen, Keesha/Ralphie catchphrases, Fiona Frizzle, Stella the dog, Cameron football coach, Joe Pritchett, Idina Menzel, East High, Megara, Pegasus, Cats/T. S. Eliot, Singin' in the Rain) are well-established and key ones were spot-checked via web search.

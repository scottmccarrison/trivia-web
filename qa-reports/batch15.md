# Trivia Pack QA — batch 15

Packs reviewed: `spongebob.json`, `stranger-things.json`, `willy-wonka.json`, `wings-of-fire.json`
All four reviewed question-by-question (156 questions total). All edits made in place; all question `id`s preserved.

## Per-pack counts

| pack | reviewed | edited | deleted | added | final count |
|---|---|---|---|---|---|
| spongebob | 39 | 37 | 0 | 0 (rewrites in place) | 39 |
| stranger-things | 39 | 37 | 0 | 0 (rewrites in place) | 39 |
| willy-wonka | 39 | 38 | 0 | 0 (rewrites in place) | 39 |
| wings-of-fire | 39 | 39 | 0 | 0 (full rewrite in place) | 39 |

No deletions or additions were needed: every pack stayed at 39 questions (inside the 25–80 band) because each bad question was either repaired in place or replaced by a new on-theme question under the same id.

## Systematic fixes applied to all four packs

- **Correct-answer position rebalance.** The old packs had heavily skewed answer positions (SpongeBob: 22 of 39 answers at index 0; Wings of Fire: 21 at index 2 / 3 at index 0). Correct choices were redistributed so each pack is now `[10, 10, 10, 9]`. This is why many questions show an index change in the diff even where the fact was already right.
- **Giveaway-length repair.** Every question where the correct choice was much longer or more hedged than its distractors was rewritten so all four choices are parallel in length and specificity (verified with a length-ratio audit script; now clean).
- **Joke/absurd filler removed** ("Surgery", "Farming", "Sleepy", "Willy Wonka actor 3", "A dessert", "Only robots", "Cheating") and replaced with same-category, genuinely tempting distractors.

## Material changes

### spongebob.json (SpongeBob SquarePants)

| qid | issue type | what changed |
|---|---|---|
| spg-003 | style / choice quality | "grumpy neighbor / clarinet player" → clear stem; distractors now all Bikini Bottom characters |
| spg-004 | choice quality | Invented "The Bikini Mall" replaced with real locations (Salty Spitoon, Goo Lagoon) |
| spg-009 | choice quality | Random "Farmer" distractor → in-world job (restaurant manager, news reporter, doctor) |
| spg-010 | giveaway + factual framing | "What is one of SpongeBob's hobbies?" with "Jellyfishing / blowing bubbles" vs "Surgery" → "What do SpongeBob and Patrick love to catch in Jellyfish Fields?" |
| spg-011 | giveaway / non-fact | "What is the Krusty Krab manager like? → Money-loving Mr. Krabs" (vibe question) replaced with Salty Spitoon fact question |
| spg-012 | giveaway | "Art and peace and quiet" vs one-word fillers → "What does Squidward dream of becoming?" with four parallel "A famous …" choices |
| spg-013 | giveaway + vague | "Karate and science" → "Which martial art does Sandy practise with SpongeBob?" (Karate / Judo / Taekwondo / Wrestling) |
| spg-014 | off-topic fluff | "What is one of Patrick's famous ideas? → Goofy plans that backfire" replaced with factual "Who is Mermaid Man's young sidekick?" |
| spg-017 | off-topic fluff | "What is one of Patrick's fun traits?" replaced with "Which ghost pirate haunts Bikini Bottom?" (The Flying Dutchman) |
| spg-018 | nonsense choices | "What is one of Sandy's hobbies?" with choices Mean/Scary/Sleepy/Lovable goofball → replaced with "The Krusty Krab Pizza" delivery-song question (verified episode "Pizza Delivery") |
| spg-020 | giveaway | "Fry cook at the Krusty Krab" vs Mayor/Teacher → "What is SpongeBob's job at the Krusty Krab?" (Fry cook / Cashier / Manager / Dishwasher) |
| spg-024 | correctness + giveaway | "An octopus (often drawn like one)" hedged giveaway → "Despite his name, what kind of sea creature is Squidward?" (An octopus; canon — show bible/"Truth or Square") |
| spg-027 | style | "name of the secret formula food" → "What food's secret formula is Plankton always trying to steal?" |
| spg-037 | duplicate | Was a near-duplicate of spg-010 (jellyfish); replaced with "What does SpongeBob keep failing at Mrs. Puff's boating school?" |
| spg-038 | choice quality | Random "Tom" distractor → "Fred" (the "my leg!" fish) |
| spg-001, 005, 015, 016, 019, 021–023, 025, 026, 028–032, 034–036, 039 | answer-position balance / style | Facts verified correct; wording tightened and correct-choice index rotated |

### stranger-things.json (Stranger Things)

| qid | issue type | what changed |
|---|---|---|
| stg-006 | factual distractor error | "Owen Owens" (no such character; the character is Dr. Sam Owens) → "Murray Bauman" |
| stg-007 | choice quality | Random "Tina" → "Claudia Henderson" (Dustin's mother) |
| stg-008 | giveaway | "Dungeons & Dragons" vs Risk/Clue/Monopoly length gap → four comparable tabletop games |
| stg-009 | choice quality | Weak "The Blob" distractor → "The Demodog" (genuinely tempting half-knowledge) |
| stg-010 | ambiguous wording | "What does Dustin often wear? — baseball cap vs trucker hat" (both defensible) replaced with factual "What does Dustin name the baby Demogorgon he finds in season two?" (D'Artagnan) |
| stg-012 | giveaway | "Ice cream scooper at Scoops Ahoy" vs short fillers → four parallel jobs |
| stg-014 | choice quality | Distractors now all Kate Bush songs (Cloudbusting / Hounds of Love / Wuthering Heights) |
| stg-015 | factual framing | Hellfire Club is Eddie's school D&D club, not a "game store club" → stem corrected |
| stg-017 | wording/ambiguity | "real first name in the lab" → "What is Eleven's birth name?" (Jane) |
| stg-018 | style | "scientist / papa figure" → clear stem (dropped "papa" so it does not give away stg-019) |
| stg-021 | choice quality | "The Blob" filler removed; stem adds the factually correct "also known as One" |
| stg-023 | wording | "older bully who gets a redemption arc" (opinion) → "Which former bully sacrifices himself in the Starcourt Mall finale?" (Billy Hargrove) |
| stg-026 | duplicate | Duplicated stg-012/stg-013 (Robin & Steve's shop) → replaced with Mr. Clarke (science teacher) question |
| stg-027 | giveaway | "Hawkins Middle / Hawkins High" hedged → "What is the name of the high school the older kids attend?" (Hawkins High) |
| stg-028 | ambiguous + giveaway | "name of the organization running the lab → The Hawkins Lab / DOE project" (hedged, and "The Order"/"SCP Foundation" joke options) → "Which government department runs Hawkins National Laboratory?" (Department of Energy) |
| stg-029 | duplicate | Duplicated stg-008 (D&D) → replaced with "What is Joyce Byers's job in season one?" (general store) |
| stg-033 | style/giveaway | "name of Eleven's powers style → Telekinesis / mental powers" → "Which of these is one of Eleven's powers?" |
| stg-034 | style | "name of the Christmas lights scene message → R-U-N" → "What one-word message does Will spell out using Christmas lights?" (RUN) |
| stg-036 | **factual error** | Surfer Boy Pizza is a **pizza** shop, question called it a "sandwich shop" → stem corrected; answer unchanged |
| stg-038 | giveaway | "Eight (Kali)" carried extra detail the other choices lacked → plain numeric choices |
| remaining | answer-position balance / style | Facts verified correct; correct index rotated |

### willy-wonka.json (Willy Wonka)

| qid | issue type | what changed |
|---|---|---|
| won-004 | choice quality | Joke fillers ("A school dance", "A bicycle") → four plausible prizes |
| won-005 | duplicate/framing | "kid who loves chocolate so much" overlapped won-012 → replaced with "What is the name of Charlie's mother?" (Mrs. Bucket) |
| won-006 | giveaway + banned filler | "Humble and good-hearted" vs Greedy/Mean/Lazy → four vices (Pride/Honesty/Vanity/Impatience); note "Greed" is on the repo's implausible-distractor list so it was not used |
| won-007 | giveaway | "Charlie's grandfather / adventure buddy" → "How is Grandpa Joe related to Charlie?" |
| won-008 | off-topic fluff | "What is one of Wonka's traits? → Mysterious and imaginative" replaced with "title of the 1964 Roald Dahl book" |
| won-009 | incorrect premise | The Bucket home has no name → "What is the Buckets' family home like?" (tiny cramped house) |
| won-011 | style | "girl who is a brat about gum" → neutral stem (Violet Beauregarde) |
| won-016 | giveaway | "She turns blue / becomes a blueberry" → "Turns her into a blueberry" with parallel consequences |
| won-017 | giveaway | "He falls in and gets sucked up a pipe" → "He is sucked up a pipe" |
| won-018 | **correctness + duplicate** | Veruca's fate differs by adaptation (1971 egg chute vs book/2005 nut-room chute) and duplicated won-025 → replaced with her famous refrain "I want it now" |
| won-019 | giveaway | Long correct choice → "Shrinks him" with parallel consequences |
| won-020 | choice quality | "A trip to space"/"A golden goose" jokes → plausible prizes |
| won-021 | style/giveaway | "name of the Oompa-Loompas' song style" → "What do the Oompa-Loompas do after each child's mishap?" |
| won-025 | style/ambiguity | Hedged "The squirrels think she is a bad nut and send her down the chute" → "That she is a bad nut"; stem scoped to the Nut Room (book / 2005 film) |
| won-029 | **broken distractor** | "Willy Wonka actor 3" placeholder → Peter Sellers / Dick Van Dyke era-appropriate actors |
| won-032 | giveaway | "The Television Chocolate Room" (much longer) → replaced with "What is the name of Wonka's glass lifting machine?" (The Great Glass Elevator) |
| won-033 | style | "name of the chewing gum meal invention" → "What meal does Wonka's experimental chewing gum taste like?" (three-course dinner) |
| won-034 | answer in question | "What is the name of the famous chocolate river? → The Chocolate River" (answer embedded in stem) → replaced with Arthur Slugworth rival-chocolatier question (scoped to the 1971 film) |
| won-035 | **wrong answer + broken choices** | Choices were mixed types ("The chocolate train", "Pink", "The fudge ferry", "Blue"); the 1971 Wonkatania is white-and-blue, **not pink** → replaced with "What is the name of Wonka's paddleboat on the chocolate river in the 1971 film?" (The SS Wonkatania), verified against AFI catalog and the LEGO 21360 designer article |
| won-036 | duplicate | Duplicated won-014 (Mike Teavee / TV) → replaced with "What is the name of Charlie's other grandfather?" (Grandpa George) |
| won-037 | duplicate | Duplicated won-011 (gum) → replaced with the Fizzy Lifting Drinks fan scene (1971 film) |
| remaining | answer-position balance / style | Facts verified correct; correct index rotated |

### wings-of-fire.json (Wings of Fire) — full rewrite in place

This pack was the worst: **12 questions had the correct index pointing at a wrong answer**, 8 questions were duplicates of other questions in the same pack, and most of the rest were vibe/joke questions. All 39 ids kept, every question rebuilt around verifiable series facts.

| qid | issue type | what changed |
|---|---|---|
| wof-002 | **wrong answer index** | `correct` pointed at "Horses"; answer is Dragons |
| wof-004 | **wrong answer index** | `correct` pointed at "Clans"; answer is Tribes |
| wof-006 | **wrong answer index** | `correct` pointed at "Ice only"; answer is Water/ocean → rebuilt as "Which dragon tribe lives underwater and has glowing stripes?" (SeaWings) |
| wof-008 | **wrong answer index** | `correct` pointed at "Farming" → rebuilt as NightWing mind-reading/prophecy question |
| wof-010 | **wrong answer index** | `correct` pointed at "Ice palace"; MudWings live in swamps |
| wof-012 | **wrong answer index** | `correct` pointed at "Cave mud"; SkyWings live in mountains |
| wof-015 | **wrong answer index** | `correct` pointed at "Ten"; the prophecy names five |
| wof-017 | **wrong answer index** | `correct` pointed at "A rock"; "scavenger" = human |
| wof-021 | **wrong answer index** | `correct` pointed at "A racing dragon" → rebuilt as Queen Scarlet question |
| wof-029 | **wrong answer index** | `correct` pointed at "Volcano" → rebuilt as Jade Winglet / Winter question |
| wof-033 | **wrong answer index** + nonsense stem | "What is a HiveWing / SilkWing era? → Pantala tribes" → rebuilt as "Where do the NightWings secretly live during the first arc?" |
| wof-037 | **wrong answer index** | `correct` pointed at "Sunny"; the SeaWing dragonet is Tsunami |
| wof-003 | giveaway + duplicate | "Pyrrhia (and later Pantala)" and duplicated wof-025 → rebuilt as "name of the continent where the first arcs are set" |
| wof-005 | giveaway | "The Dragonet Prophecy" vs "The Cat Prophecy"/"The Fish Map" → rebuilt as "How many dragonets does the first-arc prophecy name?" (Five) |
| wof-007 / wof-016 | duplicate pair | Both asked about RainWing colour-changing → wof-007 keeps colour-changing scales, wof-016 becomes "What natural weapon do RainWings have?" (venomous fangs) |
| wof-009 / wof-010 / wof-011 / wof-012 | giveaway, then duplicates of wof-028/031/029/030 | Merged so each tribe is asked exactly once |
| wof-013 / wof-032 | duplicate pair | wof-013 = SilkWings & metamorphosis, wof-032 = LeafWings & plantspeak |
| wof-014 | duplicate risk + index | First-novel question kept; wof-035 now asks the *second* novel (The Lost Heir) so the two do not collide |
| wof-018 | off-topic fluff | "What do dragons treasure sometimes? → Gold / shiny things / territory" → rebuilt as animus-magic question |
| wof-020 | off-topic fluff | "What theme runs through the books? → Chosen family and peace" → rebuilt as "Who are the Talons of Peace?" |
| wof-022 | off-topic fluff | "Who would love Wings of Fire?" (audience opinion) → rebuilt as Darkstalker question |
| wof-023 / wof-024 / wof-025 / wof-026 / wof-027 / wof-028 / wof-030 / wof-031 / wof-034 | duplicates inside the same pack | Each replaced with a distinct fact: Sunny (SandWing dragonet), Kestrel (guardian), Queen Coral, the three Pantalan tribes, Moonwatcher, MudWing eggs-in-mud, Queen Wasp, Blue, Jade Mountain Academy |
| wof-019 | giveaway | "A second continent in later books" vs "A dessert"/"A boat" → four parallel noun phrases |
| wof-036 / wof-037 / wof-038 / wof-039 | answer-position balance | Dragonet-of-destiny quartet kept, indices corrected and balanced |
| wof-001 | style | Question mark added |

## Questions I could not confidently verify

None left unresolved. Two items were checked on the web rather than from memory:

1. **won-035** (Wonka's riverboat): the original answer "Pink" was wrong. Verified via the AFI Catalog entry for *Willy Wonka and the Chocolate Factory* (1971) and the Blocks magazine interview with LEGO 21360 designer Laura Perron ("the white and blues of the Wonkatania") — the boat is the SS Wonkatania, white/blue with a red paddle wheel. Question rewritten to ask its **name**, which is unambiguous in both sources.
2. **spg-018** ("The Krusty Krab Pizza"): confirmed the song is from the season 1 episode "Pizza Delivery" where SpongeBob and Squidward deliver a Krusty Krab pizza together.

Everything else was verified against established knowledge of each franchise; where an adaptation-dependent detail was found (Veruca Salt's fate in won-018/won-025, Dustin's hat in stg-010) the question was rewritten to a time-stable, adaptation-safe formulation rather than guessed.

## Validation

`node /home/work/.openclaw/workspace/trivia-web/scripts/validate-packs.js`
→ `OK: 161 packs, 5566 questions validated (0 warning(s))`

No other pack files were touched.

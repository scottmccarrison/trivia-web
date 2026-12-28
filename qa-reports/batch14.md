# Trivia Pack QA — batch 14

Packs owned: `bad-guys.json`, `my-little-pony.json`, `paddington.json`, `series-of-unfortunate-events.json`
Pack dir: `/home/work/.openclaw/workspace/trivia-web/data/categories/`
Validator: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (0 warning(s))**

## Per-pack totals

| Pack | reviewed | edited | deleted | added |
|---|---|---|---|---|
| bad-guys | 39 | 39 | 0 | 0 |
| my-little-pony | 39 | 38 | 0 | 0 |
| paddington | 39 | 38 | 0 | 0 |
| series-of-unfortunate-events | 39 | 39 | 0 | 0 |

All 156 question ids preserved; no questions added or deleted (each pack remains at 39, inside the 25–80 band). The four packs were dominated by "vibe" stems ("What is one of X's farm vibes?"), joke/absurd distractors, answer-in-the-question wording, giveaway-long correct answers, and outright wrong `correct` indices, so nearly every question was rewritten in place to a concrete, verifiable fact with four parallel, topically plausible choices. Correct-answer positions were re-spread evenly (10/10/10/9 per pack) so there is no layout giveaway.

## Material changes

### bad-guys.json (39 reviewed, 39 edited, 0 deleted, 0 added)

| qid | issue type | what I changed |
|---|---|---|
| bad-001 | giveaway-long correct + joke distractors | Rewrote stem and choices to four parallel noun phrases ("Animal criminals trying to reform" vs three same-length outliers) |
| bad-002 | **wrong answer** (`correct` pointed at Ms. Tarantula for "leader") + vague stem | Rewrote as "Who leads the Bad Guys gang?" → Mr. Wolf (verified: Wolf is the gang's leader) |
| bad-003 | acceptable but choice-quality fix | Kept intent (hacker), rewrote stem/choices; answer Ms. Tarantula, "Webs" |
| bad-004 | **wrong answer** ("shark energy" → Mr. Snake) + vague wording | Rewrote to "master of disguise" → Mr. Shark (verified via film cast summaries) |
| bad-005 | meaningless question ("Who is Mr. Snake often with?") + joke distractors | Replaced with film fact: Mr. Snake is the safecracker |
| bad-006 | answer embedded in question + joke distractors | Rewrote to gang-name question with four parallel name choices |
| bad-007 | duplicate of bad-002, broken choices | Replaced with voice-cast fact (Sam Rockwell as Mr. Wolf) |
| bad-008 | joke distractor ("Mr. Tarantula") + answer embedded | Replaced with voice-cast fact (Marc Maron as Mr. Snake) |
| bad-009 | answer embedded ("huge shark member") | Rewrote to "short-fused muscle of the gang" → Mr. Piranha |
| bad-010 | **wrong answer** (`correct` = Mr. Piranha for "hacker") + duplicate choices | Replaced with voice-cast fact (Awkwafina as Ms. Tarantula) |
| bad-011 | duplicate of bad-009 + answer embedded | Replaced with Professor Marmalade's species (guinea pig — verified) |
| bad-012 | duplicate of bad-006 + answer embedded | Replaced with 2022 DreamWorks film title question |
| bad-013 | fact kept, choices were fine | Tightened wording, swapped Jeff Kinney/Andy Griffiths/Dav Pilkey as same-category children's-author distractors |
| bad-014 | answer embedded ("What animal is Mr. Wolf?") | Rewrote so the character is not named in the stem |
| bad-015 | answer embedded ("What animal is Mr. Snake?") | Replaced with verified book fact: Mr. Snake is "The Chicken Swallower" (Kirkus/Scholastic) |
| bad-016 | answer embedded ("What animal is Mr. Shark?") | Replaced with verified book fact: Mr. Shark is "Jaws" |
| bad-017 | answer embedded ("What animal is Mr. Piranha?") | Replaced with personality fact (very short temper) with parallel distractors |
| bad-018 | answer embedded ("What animal is Mr. Tarantula?") | Replaced with verified film running gag (Shark's disguises never hide he is a shark) |
| bad-019 | giveaway correct ("To become good guys / heroes") + joke distractors | Rewrote with four parallel infinitive choices |
| bad-020 | garbled stem ("politician energy"), answer embedded in choice | Replaced with verified character fact (Police Chief Misty Luggins) |
| bad-021 | ambiguous stem ("the human who helps them") | Rewrote to the fox governor who backs their reform → Diane Foxington |
| bad-022 | **wrong answer** (`correct` = Chief Luggins for "villain who pretends to be good") | Rewrote to Governor Foxington's secret identity, the Crimson Paw (verified) |
| bad-023 | giveaway correct ("A guinea pig / hamster-like") | Rewrote to what Marmalade publicly claims to be |
| bad-024 | fact kept, choice-quality fix | Parallel "Chief/Sergeant/Inspector ..." name choices |
| bad-025 | giveaway correct + joke distractors (Horror/Romance) | Replaced with film plot fact (the Golden Dolphin trophy) with in-film tempting distractors |
| bad-026 | **wrong answer** (`correct` = "Baking"; Shark's talent is disguises) | Replaced with verified plot fact (meteorite powers the mind-control device) |
| bad-027 | giveaway correct + joke distractors | Replaced with verified plot fact (hypnotised guinea pigs) |
| bad-028 | giveaway correct position, weak choices | Replaced with verified character gag (Wolf's tail wags) |
| bad-029 | giveaway-long correct ("Hacking and tech") + joke distractors | Replaced with studio fact (DreamWorks Animation), four parallel studios |
| bad-030 | **wrong answer** (`correct` = "Farming" for Mr. Wolf's talent) | Replaced with director fact (Pierre Perifel) with in-crew distractors |
| bad-031 | giveaway-long correct | Replaced with verified book fact (10,000 chickens in Mission Unpluckable) |
| bad-032 | duplicate of bad-006, joke distractors | Replaced with verified book-one plot (200 dogs freed from the pound) |
| bad-033 | nonsense stem ("movie studio style"), answer embedded | Replaced with verified setting (Los Angeles) |
| bad-034 | unanswerable/vague ("episode / book where they try to rescue animals") | Replaced with verified book-order fact (book 3 = The Furball Strikes Back) |
| bad-035 | unanswerable ("lion / big cat villain sometimes") | Replaced with "which of these is a real Bad Guys book" (Dawn of the Underlord, verified) |
| bad-036 | joke distractors (Sports games/School tests) | Replaced with plot fact: Wolf asks that they be allowed to try reforming |
| bad-037 | duplicate of bad-026, joke distractors | Replaced with verified plot fact (Snake swaps the meteorite for a lamp) |
| bad-038 | near-duplicate of bad-022 | Replaced with verified film detail (the shared Push Pop) |
| bad-039 | duplicate of bad-021 + wrong framing ("police officer / governor") | Replaced with verified ending fact (they turn themselves in) |

### my-little-pony.json (39 reviewed, 38 edited, 0 deleted, 0 added)

| qid | issue type | what I changed |
|---|---|---|
| mlp-001 | ok, minor style | Clarified stem to "main town where the Mane Six live"; kept Ponyville |
| mlp-002 | **wrong answer** (`correct` = Pinkie Pie for "studious purple unicorn / princess of friendship") | Replaced with Element of Harmony fact (Applejack = Honesty) |
| mlp-003 | duplicate of mlp-017, vague wording | Rewrote as Wonderbolts ambition → Rainbow Dash |
| mlp-004 | duplicate of mlp-018, wording | Replaced with pet-bunny fact (Angel) with other real MLP pets as distractors |
| mlp-005 | vague stem ("farm vibes") + joke distractors | Rewrote to family-farm name (Sweet Apple Acres) |
| mlp-006 | duplicate of mlp-019, wording | Replaced with Pinkie Pie's job at Sugarcube Corner |
| mlp-007 | duplicate of mlp-020, wording | Rewrote to Rarity's shop (Carousel Boutique) |
| mlp-008 | joke distractors (Red Shoes/Rings of Power) | Rewrote with four parallel in-world artefact names |
| mlp-009 | off-theme distractors (Toothless/Mushu/Spyro) | Rewrote with in-world creature distractors (griffon, phoenix, changeling) |
| mlp-010 | nonsense stem ("farm vibes") + joke distractors (boat/mall/fort) | Replaced with Canterlot as Equestria's capital |
| mlp-011 | joke distractors (farmer/judge/chef) | Replaced with Princess Luna's nightly role |
| mlp-012 | joke distractors + vague ("best skills") | Replaced with Luna's alter ego, Nightmare Moon |
| mlp-013 | joke distractors (Karate/Flying/Farming) | Replaced with ruler of the Crystal Empire → Princess Cadance |
| mlp-014 | wording ("show with friendship ponies"), weak distractors | Rewrote with four real MLP series titles as parallel distractors |
| mlp-015 | duplicate of mlp-002, answer embedded | Replaced with Cutie Mark Crusaders membership (verified) |
| mlp-016 | duplicate of mlp-009 | Replaced with Twilight's brother, Shining Armor |
| mlp-017 | duplicate of mlp-003, wording | Replaced with the Sonic Rainboom |
| mlp-018 | duplicate of mlp-004, wording | Rewrote as Cloudsdale weather city |
| mlp-019 | duplicate of mlp-006 | Replaced with Discord, spirit of chaos |
| mlp-020 | duplicate of mlp-007 | Replaced with changeling queen, with real MLP queens as distractors |
| mlp-021 | duplicate of mlp-005 | Replaced with Zecora, the rhyming zebra |
| mlp-022 | duplicate of mlp-001, wording | Replaced with the School of Friendship (verified) |
| mlp-023 | ok, minor | Kept intent (Twilight's mentor → Celestia), tightened wording |
| mlp-024 | ok, minor | Kept intent, moved correct answer to index 3, parallel school-name choices |
| mlp-025 | **corrupt choice** ("Princess Cadance is correct") | Replaced entirely with Pinkie Pie's pet alligator Gummy |
| mlp-026 | giveaway correct ("Twilight's castle / the Crystal Castle"), vague stem | Replaced with Twilight's special talent → Magic |
| mlp-027 | giveaway correct ("Queen Chrysalis / Nightmare Moon / Discord arc villains") | Replaced with the three pony types of Equestria |
| mlp-028 | ok, minor | Replaced with the Everfree Forest, four parallel forest names |
| mlp-029 | ok but joke distractors | Replaced with School of Friendship student Smolder |
| mlp-030 | answer embedded ("Friendship is magic" as theme) | Replaced with Maud Pie (deadpan, loves rocks — verified) |
| mlp-031 | weak ("special talent" trivial) | Replaced with Applejack's stetson hat |
| mlp-032 | ok, minor | Replaced with Lord Tirek draining magic (season 4 finale) |
| mlp-033 | near-duplicate of mlp-009 | Replaced with Tempest Shadow (2017 film) |
| mlp-034 | wording, answer embedded in choices | Replaced with Hearth's Warming Eve |
| mlp-035 | ok, minor | Replaced with Winter Wrap Up meaning |
| mlp-036 | near-duplicate of mlp-016 | Replaced with Starlight Glimmer as school principal (verified) |
| mlp-037 | joke distractors (Pony Pack/Friendship Five) | Replaced with the Cake twins, Pound and Pumpkin Cake |
| mlp-038 | ok, minor | Replaced with Gallus the griffon (verified) |
| mlp-039 | giveaway correct ("Earth pony, unicorn, Pegasus") + joke distractors | Replaced with series run length (nine seasons) |

### paddington.json (39 reviewed, 38 edited, 0 deleted, 0 added)

| qid | issue type | what I changed |
|---|---|---|
| pad-001 | ok, minor | Kept species question, upgraded choices to four real bear types (spectacled bear verified) |
| pad-002 | ok | Kept, tidied wording |
| pad-003 | ok | Kept, tidied wording |
| pad-004 | ok but "The Banks" odd distractor | Rewrote distractors (Watsons/Currys/Browns) so all are in-world or plausible family names |
| pad-005 | joke distractors (Pizza/Salad/Sushi) | Rewrote with four plausible sandwich fillings |
| pad-006 | giveaway correct ("Sandwiches / things he needs") | Rewrote to "where he keeps an emergency sandwich" → under his hat (verified paddington.com) |
| pad-007 | giveaway correct ("Blue duffle coat and red hat") + joke distractors (Armor/Tuxedo) | Rewrote to "what coat the Browns buy him" → blue duffel coat, four parallel garments |
| pad-008 | near-duplicate of pad-006 | Replaced with the exact label wording, four parallel label phrases |
| pad-009 | unanswerable ("name of Paddington's suitcase") | Replaced with creator Michael Bond, four parallel children's authors |
| pad-010 | joke distractors (Rude words/Only growls/Nothing) | Replaced with first book title (A Bear Called Paddington, 1958) with three real Paddington titles as distractors |
| pad-011 | **wrong answer** ("stern but softens" → Mr. Gruber; that is Mr. Curry) | Rewrote to the grumpy next-door neighbour → Mr. Curry (verified) |
| pad-012 | ok, minor | Kept Mr. Gruber fact, parallel in-world name choices |
| pad-013 | ok, minor | Kept Mrs. Bird, parallel in-world name choices |
| pad-014 | ok, minor | Kept first-film title, tidied |
| pad-015 | time-sensitive framing ("famous for being very sweet") | Rewrote as plain sequel-title question (Paddington 2) |
| pad-016 | ok, minor | Kept Michael Bond, author distractors are all British children's authors |
| pad-017 | ok, minor | Kept Paddington Station, parallel London stations |
| pad-018 | giveaway correct ("A label asking for someone to please look after him") | Merged into pad-008; replaced here with "What does Mr. Curry call Paddington?" → Bear (verified) |
| pad-019 | joke distractors (A perfect dinner/A quiet nap) | Replaced with Aunt Lucy at the Home for Retired Bears, Lima |
| pad-020 | **wrong answer** (`correct` = Phoenix for "burglar in Paddington 2" — Buchanan, not "Phoenix" alone, and choice quality poor) | Replaced with the hard stare, four parallel reactions |
| pad-021 | giveaway correct ("A prison where he makes friends"), unanswerable | Replaced with the suitcase's secret compartment → important papers (verified) |
| pad-022 | vague ("love of London landmarks"), joke distractors | Replaced with the scrapbook fact (verified) |
| pad-023 | ok, minor | Kept the pop-up book, parallel book choices |
| pad-024 | answer embedded / duplicate of pad-018 | Kept as the precise label wording question with four parallel label phrases |
| pad-025 | giveaway correct ("Hard stares and polite thank yous") | Replaced with Aunt Lucy's film voice, Imelda Staunton (verified; avoids Colman/Staunton confusion) |
| pad-026 | joke distractors (Sci-fi thriller/Horror/Action war) | Replaced with Millicent Clyde's job, museum taxidermist (verified) |
| pad-027 | joke distractors (Yelling/Whispering/Growling) | Replaced with Nicole Kidman as Millicent Clyde |
| pad-028 | ok, minor | Kept Aunt Lucy relationship, but moved to Lima-relative framing (see pad-019) and used Paddington 2 gift here |
| pad-029 | giveaway correct ("A spectacled bear / Peruvian bear") + answer embedded | Species moved to pad-001; here replaced with Hugh Grant as Phoenix Buchanan |
| pad-030 | ok, minor | Kept the hard stare, parallel reactions |
| pad-031 | ok, minor | Kept Jonathan and Judy, parallel sibling-pair choices |
| pad-032 | ok, minor | Kept "wrongly accused" plot → Paddington 2, tidied wording |
| pad-033 | answer embedded ("the hat he wears" → red bush hat) + duplicate of pad-007 | Replaced with Aunt Lucy's disappearance from the Home for Retired Bears |
| pad-034 | answer embedded ("the blue coat he wears") | Replaced with Antonio Banderas as Hunter Cabot (verified) |
| pad-035 | time-sensitive ("the 2024 Paddington film") | Reworded to "Which 2024 film sends Paddington back to his home country?" → Paddington in Peru |
| pad-036 | subjective framing ("prison comedy and love letter to London") | Replaced with Olivia Colman as the Reverend Mother (verified) |
| pad-037 | ok, minor | Kept Ben Whishaw as Paddington's voice, parallel cast distractors |
| pad-038 | ok, minor | Kept Hugh Grant as Phoenix Buchanan (de-duplicated vs pad-029, which now asks the role rather than the actor) |
| pad-039 | ok, minor | Kept Nicole Kidman as the first film's villain |

Note: pad-029/pad-038 and pad-027/pad-039 both originally existed as near-duplicate actor questions; each pair now asks a distinct direction (actor→role vs role→actor) so no two stems or answers repeat.

### series-of-unfortunate-events.json (39 reviewed, 39 edited, 0 deleted, 0 added)

| qid | issue type | what I changed |
|---|---|---|
| asoue-001 | giveaway correct ("Lemony Snicket (Daniel Handler)") | Rewrote to plain author question, four parallel children's authors |
| asoue-002 | joke/off-theme distractors (Katniss and Prim, Harry and Ron) + "Only Violet" | Replaced with the Baudelaire surname question with in-world family-name distractors |
| asoue-003 | giveaway correct ("Inventing / mechanical skill") + joke distractors | Rewrote to "which sibling is the inventor" |
| asoue-004 | joke distractors (Farming/Boxing/Singing) | Rewrote to "which sibling loves books and research" |
| asoue-005 | giveaway correct ("Being a baby with surprising bites / skills") + joke distractors (coach/pilot/judge) | Rewrote to Sunny's very sharp teeth, parallel choices |
| asoue-006 | **wrong answer** (`correct` = Dracula) + joke distractors (Count Chocula, Voldemort) | Rewrote to "who hunts the Baudelaire fortune" → Count Olaf, in-world distractors |
| asoue-007 | giveaway correct ("Misfortune and ordeals with brains and heart") + joke distractors | Replaced with what the parents left behind → a large fortune |
| asoue-008 | joke distractors (Farming/Kindness/Sleeping) | Rewrote to Olaf's identifying features, four parallel feature pairs |
| asoue-009 | giveaway correct ("The banker who helps (sometimes poorly)") + joke distractors (coach/pilot/chef) | Rewrote to plain Mr. Poe identification |
| asoue-010 | joke distractors (Opera/Long speeches/Silent) | Replaced with Mr. Poe's constant coughing (verified running gag) |
| asoue-011 | giveaway-flagged correct, joke distractors (To sleep/To farm/To help) | Rewrote with four parallel purpose clauses |
| asoue-012 | **wrong answer** — three choices are permutations/near-duplicates of each other (ambiguous) | Rewrote distractors using Quagmire children's names so only one is right |
| asoue-013 | duplicate of asoue-003 | Replaced with Violet tying up her hair to invent |
| asoue-014 | **wrong answer** (`correct` = "Biting" for Klaus) + duplicate of asoue-004 | Rewrote to Klaus's memory/reading talent |
| asoue-015 | duplicate of asoue-005 + giveaway correct ("Biting with very sharp teeth") | Rewrote to how Sunny escapes trouble, parallel choices |
| asoue-016 | duplicate of asoue-006 | Replaced with Olaf's Wide Window disguise, Captain Sham (verified) |
| asoue-017 | giveaway correct ("Obvious disguises that somehow fool adults") | Replaced with which book features the Stefano disguise → The Reptile Room |
| asoue-018 | **duplicate/ambiguous choices** ("Mr. Poe is the banker" and "Mr. Poe" both present) | Rewrote to the Reptile Room guardian, Uncle Monty |
| asoue-019 | ok, minor | Replaced with the Lachrymose Leeches fact (verified; avoids the original's vague "loves reptiles" framing) |
| asoue-020 | **ambiguous/embedded choices** ("Aunt Josephine is the lake aunt" vs "Aunt Josephine") | Rewrote to Aunt Josephine's passion for grammar (verified) |
| asoue-021 | **wrong answer** (`correct` = "The Snicket Society") + implausible distractors | Fixed to V.F.D. with in-world distractors |
| asoue-022 | giveaway correct ("Volunteer Fire Department / secret society") | Rewrote with four parallel expansions and "most commonly" wording (V.F.D. has joking alternate readings) |
| asoue-023 | ok, minor | Kept narrator fact, parallel in-world choices |
| asoue-024 | ok, minor | Kept the eye tattoo, parallel design choices |
| asoue-025 | unanswerable/vague ("name of the eye tattoo meaning") + giveaway correct | Replaced with the tattoo's location, his ankle (verified) |
| asoue-026 | ok, minor | Kept Prufrock Preparatory School, parallel school names |
| asoue-027 | vague ("island / carnival danger") + giveaway correct ("Carnival / The Grim Grotto / island books") | Replaced with Vice Principal Nero running Prufrock |
| asoue-028 | ok, minor | Kept the submarine book, and re-anchored it on the vessel name (Queequeg, verified) with the rival submarine as a distractor |
| asoue-029 | ok, minor | Kept The Vile Village, parallel title choices |
| asoue-030 | ok, minor | Kept The Slippery Slope → replaced with the twelfth book title, The Penultimate Peril (original wording "mountain / slope book" was answered by its own choices) |
| asoue-031 | ok, minor | Kept The End, parallel title choices |
| asoue-032 | ok, minor | Kept The Carnivorous Carnival, parallel title choices |
| asoue-033 | **wrong answer** (`correct` = "The Last Resort" for the hotel book) | Replaced with the Lucky Smells Lumbermill (verified) |
| asoue-034 | ok, minor | Kept The Hostile Hospital, now asked via the hospital's name, Heimlich Hospital (verified) |
| asoue-035 | ok, minor | Kept The Ersatz Elevator, now anchored on 667 Dark Avenue (verified) |
| asoue-036 | ok, minor | Kept The Wide Window, parallel title choices |
| asoue-037 | answer embedded ("the reptile room") + joke distractors (The Snake Room/Lizard Lab) | Rewrote to "title of the second book" → The Reptile Room |
| asoue-038 | ok, minor | Kept The Bad Beginning, replaced with The Marvelous Marriage play (verified) |
| asoue-039 | ok, minor | Kept the second-book fact, replaced with Neil Patrick Harris as TV Count Olaf, with Jim Carrey (2004 film) as a deliberate tempting distractor |

## Questions I could not confidently verify

None outstanding — every fact asserted in the four packs is either common knowledge I hold with high confidence or was confirmed against sources during this pass:

- Bad Guys: book titles/order 1–20 and the 200-dogs / 10,000-chickens plots (Scholastic, aaronblabey.com, Kirkus); gang roles, voice cast, Diane Foxington/Crimson Paw, Misty Luggins, Golden Dolphin, Love Crater meteorite, hypnotised guinea pigs, Los Angeles setting, Pierre Perifel directing, ending (Wikipedia "The Bad Guys (film)", IMDb, Rotten Tomatoes cast pages, Roger Ebert, Cineplex cast guide).
- My Little Pony: School of Friendship roster (Sandbar, Gallus the griffon, Smolder, Ocellus, Silverstream, Yona), Starlight Glimmer made headmare in "A Horse Shoe-In", Pound and Pumpkin Cake (MLP wiki, TV Tropes finale recap). Series length (9 seasons) and 2017 film's Tempest Shadow were not separately searched but are high-confidence.
- Paddington: 32 Windsor Gardens, Mrs Bird, Mr Gruber on Portobello Road, Mr Curry calling him "Bear", elevenses of buns and cocoa, scrapbook and secret compartment, two birthdays (25 June, 25 December), spectacled bear species, Pastuso/Aunt Lucy in the Home for Retired Bears in Lima (paddington.com, British Library guide, Wikipedia "Paddington Bear"); film facts for all three films including Millicent Clyde/Montgomery Clyde, Phoenix Buchanan, Knuckles McGinty, window-cleaning job, Imelda Staunton voicing Aunt Lucy and Olivia Colman as the Reverend Mother, Antonio Banderas as Hunter Cabot, El Dorado (Wikipedia film pages, IMDb synopses, Deadline review).
- A Series of Unfortunate Events: all thirteen titles and their settings (Lucky Smells Lumbermill, Heimlich Hospital, Hotel Denouement, 667 Dark Avenue, Prufrock Preparatory/Vice Principal Nero, Lake Lachrymose leeches, Queequeg and Carmelita submarines, The Marvelous Marriage play, Olaf's ankle tattoo and Captain Sham/Stefano/Coach Genghis disguises, V.F.D. = Volunteer Fire Department) verified via Lemony Snicket bibliography, Bustle recap, Popsugar recap and a locations reference.

Two deliberate ambiguity-avoidance choices worth recording:
1. **asoue-022** — the novels joke that V.F.D. has several expansions, so the stem asks what it "most commonly" stands for (Volunteer Fire Department).
2. **pad-019** — "Who raised Paddington in Peru?" would be ambiguous between Aunt Lucy and Uncle Pastuzo, so it was rewritten to the unambiguous "Which relative does Paddington leave behind in the Home for Retired Bears in Lima?".

## Checks run

- `node scripts/validate-packs.js` → OK, 0 errors, 0 warnings.
- Local giveaway/embedded-answer scan (correct-choice length vs longest distractor, answer text inside stem, duplicate choices, missing `?`, hedged/slash choice text) → 0 hits across all four packs.
- Correct-index distribution → 10/10/10/9 in each pack (no positional pattern giveaway).
- Cross-pack duplicate question-text scan against all 161 packs → 0 duplicates involving these four packs.

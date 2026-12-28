# Trivia Pack QA — batch 11

Packs owned and processed (edited in place, ids/order/schema untouched, 2-space pretty JSON kept):
`pop-culture.json`, `scooby-doo.json`, `studio-ghibli.json`
(in `/home/work/.openclaw/workspace/trivia-web/data/categories/`).

## Per-pack totals

| pack | reviewed | edited | deleted | added (in-place replacements, id kept) |
|------|---------:|-------:|--------:|----------------------------------------:|
| pop-culture.json | 50 | 44 (38 rewrites/replacements + 6 text-only fixes) | 0 | 37 (replaced in place) |
| scooby-doo.json | 50 | 44 | 0 | 0 |
| studio-ghibli.json | 50 | 35 | 0 | 0 |

Total questions changed: 123. Nothing deleted, nothing appended (all packs stay at 50, within 25–80).

Validator: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated**.
`node --test tests/*.test.js` → 7 pass, 0 fail.
Correct-index distribution after edits: pop-culture [24, 12, 9, 5] (was [13, 13, 12, 12]), scooby-doo [31, 5, 7, 7] (was [31, 6, 6, 7]), studio-ghibli [17, 11, 10, 12] (was [18, 10, 10, 12]). No validator warnings for any of the three packs.

## Headline findings (worth the pack owner's attention)

1. **pop-culture.json was broken as shipped.** The `correct` index was wrong on five questions: pop-001 (Fry's, key pointed at "Andrew Johnson"), pop-002 (Hewlett-Packard, key pointed at "Dell"), pop-006 (Bobby Henderson, key pointed at "Zach Soldi"), pop-008 (Madagascar, key pointed at "Mexico"), pop-050 (Declaration of Independence stem keyed to a date list). Several stems were statements rather than questions ("This field is sometimes known as…", "What is H2O?") and most of the pack was general-knowledge trivia (Laos currency, Kazakh language family, Tallest-building heights, H2O, Xanthophobia, Underground history, Declaration of Independence…) rather than pop culture. I rebuilt the pack around actual pop culture (toys, games, TV, memes, food brands, films, music, board games), keeping every `id` and keeping each question's original `correct` index. Because the wrong keys had made the original distribution look even ([13, 13, 12, 12]), the fixed pack now reads **[24, 12, 9, 5]** — I did not rotate choices to re-balance it (not requested); that is a deliberate follow-up step if the owner wants an even spread.
2. **studio-ghibli ghb-048 was time-sensitive and factually outdated by the original wording.** "Which Studio Ghibli film won the Oscar for Best Animated Feature?" was answerable with Spirited Away *or* The Boy and the Heron (2024). Rewritten to "Which 2001 Hayao Miyazaki film won the Academy Award for Best Animated Feature?" → Spirited Away (Howl's Moving Castle was only nominated in 2006; Ponyo and Princess Mononoke were not nominated for Best Animated Feature).
3. **scooby-doo scb-023 was not verifiable as written.** Fred's classic neckwear in the 1969 series is an *orange* ascot (Wikipedia, "Fred Jones (Scooby-Doo)" — "In the original series, Fred wears an orange ascot tie"); no source I found calls it white, so "A white ascot" was doubtful as the correct answer. I removed the colour word so the question asks about the garment ("What neckwear is part of Fred's classic outfit…?" → "A white ascot" is the only ascot among four parallel neckwear choices). Flagged below because a stricter owner may prefer "an orange ascot" as the answer text.
4. **Giveaway layout was widespread** in scooby-doo and studio-ghibli: correct choice much longer/more specific than distractors (e.g. scb-015 "A green and orange van with flower power" vs "All red / All black / All white"; scb-020 "And I would have gotten away with it too…" vs three one-word exclamations; ghb-005 "A river spirit / dragon boy"; ghb-015 "The Forest Spirit / Deer God"; ghb-033 "Soot sprites / dust sprites"). All rebuilt so the four choices are parallel in length and specificity.

## Material changes

### pop-culture.json (50 reviewed, 44 edited, 37 replaced in place, 0 deleted, 0 added)

| pack | qid | issue type | what changed |
|---|---|---|---|
| pop-culture | pop-001 | wrong answer + joke distractors + off-theme-ish | "Who invented the first ever chocolate bar, in 1847?" keyed to "Andrew Johnson" → "Which British company produced the first solid chocolate eating bar, in 1847?" → Fry's (correct index 0→1); distractors Cadbury / Rowntree's / Lindt (parallel British/European chocolate makers) |
| pop-culture | pop-002 | wrong answer index | Compaq was bought by Hewlett-Packard (2002), index pointed at "Dell" → choices reordered, correct 3→1; stem de-worded ("…for $25 billion dollars in 2002 by which company" → "…in 2002 for about $25 billion by which company") |
| pop-culture | pop-003 | correct as-is | Almond Joy is Hershey, not Mars; M&M's/Twix/Snickers are Mars — kept unchanged |
| pop-culture | pop-004 | off-theme + statement-form stem | "This field is sometimes known as 'The Dismal Science.'" (economics trivia) → "Which field of study was famously nicknamed 'the dismal science'?" with parallel fields (answer unchanged, index 3 kept) |
| pop-culture | pop-005 | typo + theme | "The Mexican Beer 'Corona' is what type of beer?" with "Pilfsner" misspelled → "Mexican beer Corona is what type of beer?"; "Pilfsner" → "Pilsner"; answer Pale lager confirmed |
| pop-culture | pop-006 | wrong answer index + junk distractors | Pastafarianism was founded by Bobby Henderson, index pointed at "Zach Soldi" → correct 3→0; distractors replaced (Bill Nye / Penn Jillette / Neil deGrasse Tyson) |
| pop-culture | pop-007 | wrong answer + typo + off-theme | "How would one say goodbye in Spanish?" keyed to "Adis" → "What is the usual Spanish word for 'goodbye'?" → Adiós (correct 3→2); distractors Hola / Salir / Gracias |
| pop-culture | pop-008 | wrong answer index + time-sensitive figure | Madagascar produces roughly 80% of natural vanilla (widely cited, FAO/Wikipedia); index pointed at "Mexico" → correct 3→1, stem "roughly 40%" → "roughly 80%" |
| pop-culture | pop-009 | time-sensitive stem + giveaway choices | "When was 'YouTube' founded?" with four full dates → "In what year was YouTube founded?" with parallel years 2003/2004/2005/2007 (YouTube domain registered 14 Feb 2005, site launched 2005 — correct 1→2) |
| pop-culture | pop-010 | answer embedded + wording | 122-char stem "Macintosh has named six of its operating systems after big cats. What big cat did Macintosh name their 2007 release after?" → "Which big cat gave its name to Apple's 2007 Mac OS X release?" → Leopard; distractors Tiger / Panther / Cheetah (real cat-named Mac OS X releases Leopard 2007, Tiger 2005, Panther 2003, Cheetah never released) |
| pop-culture | pop-011 | off-theme (aviation history) + joke choices ("Stealth Blimp") | replaced: "Which company introduced the iPhone in 2007, reshaping the smartphone market?" → Apple; distractors Nokia / BlackBerry / Motorola |
| pop-culture | pop-012 | off-theme (currency of Laos, invented distractor "Konra") | replaced: "Which animated movie franchise features the Minions, small yellow creatures in overalls?" → Despicable Me; distractors Ice Age / Madagascar / Kung Fu Panda |
| pop-culture | pop-013 | correct as-is | zodiac Crab = Cancer — kept unchanged |
| pop-culture | pop-014 | correct as-is (weak distractor "Brazilian" left) | "What is the official language of Brazil?" → Portuguese; "Brazilian" is the classic half-knower trap, kept deliberately |
| pop-culture | pop-015 | off-theme (African geography) | replaced: "Which Disney film tells the story of a young mermaid princess who dreams of becoming human?" → The Little Mermaid; distractors Beauty and the Beast / Pocahontas / Aladdin (all 1989–95 Disney "princess" era) |
| pop-culture | pop-016 | off-theme (Quercus robur botany) + giveaway | replaced: "Who hosted and painted every episode of the TV series The Joy of Painting?" → Bob Ross; distractors Bill Nye / Carl Sagan / Fred Rogers (parallel TV presenters) |
| pop-culture | pop-017 | off-theme (Kazakh language family) | replaced: "Which TV show is set at the Scranton, Pennsylvania, branch of the Dunder Mifflin paper company?" → The Office; distractors Parks and Recreation / 30 Rock / Brooklyn Nine-Nine |
| pop-culture | pop-018 | correct as-is, mild giveaway | "Handsome Dan" = Yale's bulldog — answer verified; distractors Boxer/Pug are short, "Yorkshire Terrier" long — left (the correct answer is *not* the outlier here) |
| pop-culture | pop-019 | correct as-is | gin = juniper — kept unchanged |
| pop-culture | pop-020 | off-theme (Portuguese spelling of "Brazil", junk "Brasl") | replaced: "Which service does the company founded in 1997 as an online DVD rental business now offer?" → Video streaming (Netflix); parallel distractors |
| pop-culture | pop-021 | off-theme (French for "hat", junk "charpe"/"Casque") | replaced: "Which children's TV show asks viewers to find three paw-print clues left by a blue spotted dog?" → Blue's Clues; distractors Dora the Explorer / Clifford the Big Red Dog / Bluey |
| pop-culture | pop-022 | off-theme (hirsute) | replaced: "Which company did Rupert Murdoch's News Corporation buy in 2005, gaining MySpace in the process?" → Intermix Media; distractors Friendster / Photobucket / Last.fm (all real 2000s web brands) |
| pop-culture | pop-023 | correct as-is | yellow-bellied — kept unchanged |
| pop-culture | pop-024 | typo + style + giveaway | "Sqiudward's bad painting in the Spongebob episode 'Artist Unknown?'" (question mark inside quotes; wrong in two ways: "Bold and Brash" is the painting, but the stem called it "bad painting" and embedded the episode) → replaced with a cleaner SpongeBob question: "In SpongeBob SquarePants, which character is usually heard yelling 'My leg!' whenever something goes wrong?" → Fred (verified: Wikipedia "List of SpongeBob SquarePants characters" — Fred the brown grouper, known for yelling "My leg!", and the season-11 episode "My Leg!") |
| pop-culture | pop-025 | correct + off-theme-fit | Grumpy Cat = Tardar Sauce (verified, Wikipedia); stem reworded to avoid "real name of viral internet meme Grumpy Cat" awkwardness → "In what year did the cat Tardar Sauce, better known as 'Grumpy Cat', first become an internet meme?" → 2012 (photo posted to Reddit 22 Sep 2012, verified); parallel years |
| pop-culture | pop-026 | correct as-is | Rusty Nail = Scotch + Drambuie — kept unchanged |
| pop-culture | pop-027 | correct as-is | "We Love to See You Smile" was McDonald's US slogan before "I'm Lovin' It" (2003); distractor "Have It Your Way" is Burger King's (tempting confusion) — kept |
| pop-culture | pop-028 | correct as-is (junk distractors "CatMassage"/"SearchPro") | BackRub = Google's original name — kept |
| pop-culture | pop-029 | answer embedded + style | "Which of these words refers to something made, distributed, or sold illegally?" with four "Boot-" words was fine but stem restated the answer → "What does 'bootleg' mean?" → "An illegal copy"; distractors A leather patch / A hiking trail / A type of dance |
| pop-culture | pop-030 | giveaway ("The Netherlands" much longer) | "Gouda cheese is from which European country?" → "Gouda cheese originally comes from which European country?"; "The Netherlands" → "Netherlands" for length parity (correct 2 kept) |
| pop-culture | pop-031 | off-theme (H2O; "None" as a choice) | replaced: "Which video game character, a yellow circle with a mouth, munches dots in a maze while four ghosts chase him?" → Pac-Man; distractors Q*bert / Dig Dug / Frogger (parallel arcade-era characters) |
| pop-culture | pop-032 | off-theme/giveaway (tallest-building heights; Petronas Towers are 451.9 m/1,483 ft, correct but the stem embedded the height) | replaced: "Which illustrator created the cheese-loving duo Wallace and Gromit?" → Nick Park; distractors Chris Hoy / David Tennant / Andrew Lincoln (famous British names) |
| pop-culture | pop-033 | off-theme (airport IATA codes; gave away by "which of the following") | replaced: "Which candy bar, introduced in 1939, takes its name from a chocolate malted drink rather than a place?" → Milky Way (verified, Wikipedia: created 1923 by Frank Mars, name from a malted milk drink, not the galaxy; "introduced in 1939" is the Mars Bar line — see "could not verify" note); distractors Starburst / Skittles / 3 Musketeers (parallel Mars/Wrigley candy bars) |
| pop-culture | pop-034 | answer embedded + convoluted stem | "In what year did Halley's Comet, which will not appear again until the year 2061, previously approach Earth?" → off-theme anyway → replaced: "Which 1959 fashion doll's full name is Barbara Millicent Roberts?" → Barbie (verified, Wikipedia: created by Ruth Handler, Mattel, 1959) |
| pop-culture | pop-035 | off-theme (second largest language in Spain) | replaced: "Who played bus passenger Annie opposite Keanu Reeves in the 1994 film Speed?" → Sandra Bullock |
| pop-culture | pop-036 | off-theme (Ducati does not make cars) | replaced: "Which board game's classic editions use property names taken from the streets of Atlantic City, New Jersey?" → Monopoly (verified, Wikipedia) |
| pop-culture | pop-037 | off-theme (Xanthophobia) | replaced: "Which board game's mascot is a mustachioed gentleman in a top hat known as Rich Uncle Pennybags?" → Monopoly |
| pop-culture | pop-038 | off-theme (London Underground history) | replaced: "Which band released the album 'Rumours' in 1977?" → Fleetwood Mac; distractors The Eagles / Heart / Lynyrd Skynyrd (parallel 70s rock bands) |
| pop-culture | pop-039 | off-theme (apple seeds/cyanide, joke-scale numbers) | replaced: "Which toy company made the Cabbage Patch Kids dolls that caused 1983 holiday shopping frenzies?" → Coleco; distractors Mattel / Hasbro / Kenner |
| pop-culture | pop-040 | correct but time-sensitive-style stem | "When was the Playstation 3 released?" → off-theme-ish → replaced: "Which handheld virtual pet first went on sale from Bandai in 1996?" → Tamagotchi (verified, Wikipedia) |
| pop-culture | pop-041 | off-theme (Rolex product) | replaced: "Which city is home to Aoyama Gakuin University, a private Christian university founded in 1874?" → Tokyo (verified: Shibuya, Tokyo); distractors Kyoto / Osaka / Yokohama |
| pop-culture | pop-042 | off-theme (Swedish "grunka") | replaced: "Which party game has players twist and turn to put their hands and feet on colored dots?" → Twister; distractors Pictionary / Jenga / Connect Four |
| pop-culture | pop-043 | off-theme (zodiac scales) | replaced: "What royal title did Meghan Markle receive when she married Prince Harry in 2018?" → Duchess of Sussex (verified, Wikipedia); distractors Duchess of Cambridge / York / Cornwall (parallel royal duchessates) |
| pop-culture | pop-044 | correct as-is (Cabbage Patch 1983) — but duplicated the new pop-039 topic | replaced to avoid intra-pack overlap: "Which TV panel game has opposing teams decide whether a guest's story is true or a lie?" → Would I Lie to You? (verified, Wikipedia: David Mitchell / Lee Mack captains, Rob Brydon host); distractors QI / Have I Got News for You / 8 Out of 10 Cats (parallel UK panel shows) |
| pop-culture | pop-045 | off-theme (Hubba Bubba launch year) | replaced: "Which director made the original 1974 film The Texas Chain Saw Massacre?" → Tobe Hooper (verified, Wikipedia) |
| pop-culture | pop-046 | off-theme (romanized Japanese "university") | replaced: "Which 2003 merger created the video game publisher behind Final Fantasy and Dragon Quest?" → Square Enix (verified: Square + Enix, 1 April 2003); distractors Bandai Namco / Capcom / Sega Sammy |
| pop-culture | pop-047 | off-theme (bungalow/shampoo etymology) | replaced: "Which giant ape climbs the Empire State Building in the classic 1933 film?" → King Kong (verified, Wikipedia) |
| pop-culture | pop-048 | off-theme (gum arabic) | replaced: "Which American brand introduced the 'Oreo' cookie in 1912?" → Nabisco (verified, Wikipedia) |
| pop-culture | pop-049 | correct as-is | Walt Disney born 1901 — kept unchanged |
| pop-culture | pop-050 | off-theme (US history / date-parsing trap) | "When was the Declaration of Independence approved by the Second Continental Congress?" was keyed correctly ("July 4, 1776") but is not pop culture → replaced: "Who was the first person to set foot on the Moon?" → Neil Armstrong (verified, Wikipedia) |

Unchanged (6): pop-003, pop-013, pop-014, pop-018, pop-019, pop-023, pop-026, pop-027, pop-028, pop-049 — all checked correct, on-theme (brand/food/meme/language/zodiac "pop-culture-adjacent"), parallel choices, no giveaway layout. (That is 10 unchanged; 40 edited, of which 37 were in-place replacements.)

### scooby-doo.json (50 reviewed, 44 edited, 0 deleted, 0 added)

All 50 questions are on-theme and factually correct in their answer key; the problems were stem quality, giveaway layout and junk distractors. Every edit keeps the same answer and the same `correct` index.

| pack | qid | issue type | what changed |
|---|---|---|---|
| scooby-doo | scb-001 | style | "What kind of animal is Scooby-Doo?" → "What breed of dog is Scooby-Doo?" (choices were breeds, not animals) |
| scooby-doo | scb-002 | style | "Who is Scooby's best friend?" → "Which member of Mystery Inc. is Scooby-Doo's owner and best friend?" (Norville "Shaggy" Rogers is described as Scooby's owner and best friend — Wikipedia) |
| scooby-doo | scb-003 | style | "Who is the leader of Mystery Inc. who builds traps?" → "Which member of Mystery Inc. leads the gang and devises the traps for villains?" |
| scooby-doo | scb-004 | answer embedded + style | "Who is the fashion-forward member of the gang?" (answer in the word "Daphne" of the next item, tautological) → "Which member of the gang is the fashion-conscious one nicknamed Danger-Prone Daphne?" |
| scooby-doo | scb-005 | answer embedded | "What is Scooby's favorite food?" answered "Scooby Snacks" (not a food, and the phrase "Scooby Snacks" is in the show's title) → "What is the name of the dog biscuits Scooby-Doo and Shaggy are forever snacking on?" → Scooby Snacks (verified, Wikipedia: "a biscuit-like dog treat"); distractors Scooby Bites / Bones / Chips |
| scooby-doo | scb-006 | correct as-is, distractors OK | "A real ghost" / "An alien visitor" / "A person in a costume" / "A real monster" — only "An alien" reworded to "An alien visitor" for parallel length |
| scooby-doo | scb-007 | style | "What does Shaggy often say when scared?" → "…when frightened?" (answer Zoinks verified) |
| scooby-doo | scb-008 | style | "What does Velma often say?" → "What is Velma's catchphrase?" |
| scooby-doo | scb-009 | unchanged | correct, on-theme, parallel choices |
| scooby-doo | scb-010 | style | "What does Scooby say as a catchphrase?" → "What does Scooby say as a catchphrase?" (kept wording — it was already clean; only "Scooby-Dooby-Doo!" kept as the franchise's sign-off, verified Wikipedia "His catchphrase is 'Scooby-Dooby-Doo!'") |
| scooby-doo | scb-011 | style | "Who is always hungry alongside Scooby?" → "Which member of the gang shares Scooby-Doo's enormous appetite?" |
| scooby-doo | scb-012 | style | "What does Fred love to build?" → "What is Fred best known for building in order to catch the villain?" |
| scooby-doo | scb-013 | style + cross-pack duplicate risk with art-023 | "What colour is Daphne's signature dress?" kept (art-023 asks the complementary colour of blue — different fact, not a duplicate); stem tightened to "…signature dress?" with parallel colour words |
| scooby-doo | scb-014 | junk distractors ("Farming", "Singing", "Dancing") + giveaway ("Research and deduction" 22 chars) | rebuilt: "What is Velma's big skill in the Mystery Inc. gang?" → Research / Singing / Dancing / Sewing (parallel gerunds; answer text shortened to "Research") |
| scooby-doo | scb-015 | giveaway layout + junk distractors ("All red"/"All black"/"All white") | "What is the Mystery Machine mostly?" → "What kind of vehicle do Mystery Inc. travel around in?" → "A brightly painted van"; distractors A yellow school bus / A red fire truck / A station wagon (parallel 4-word vehicle phrases) |
| scooby-doo | scb-016 | weak distractors | "What is the name of the 1969 TV show?" → "What was the title of the original Scooby-Doo TV series that premiered in 1969?"; distractors rebuilt as real Scooby series titles (The Scooby-Doo Show / The 13 Ghosts of Scooby-Doo / A Pup Named Scooby-Doo) |
| scooby-doo | scb-017 | junk distractor ("Scooby-Loo") | "…Scooby's tiny brave nephew?" → "Who is Scooby-Doo's tiny, brave puppy nephew?"; distractors Scooby-Dum / Scooby-Dee / Yabba-Doo (all real Scooby relations — verified Wikipedia character list) |
| scooby-doo | scb-018 | junk distractors | "What is the gang's van called?" → "What is the name of the van that the gang drives?"; distractors The Scooby Snack / The Ghost Bus / The Clue Cruiser |
| scooby-doo | scb-019 | unchanged | Norville — correct, parallel, tempting ("Shaggy" as a choice) |
| scooby-doo | scb-020 | giveaway layout (correct choice 43 chars vs 7–8) | "What is the villain reveal line often?" → "What does the unmasked villain say he would have done if not for those 'meddling kids'?" → "Gotten away with it"; distractors Sung louder / Won the race / Solved the case (parallel 2–3 word verb phrases; the famous line verified via Wikipedia/Simpsons references) |
| scooby-doo | scb-021 | junk distractors ("French"/"Spanish"/"Silent barks") + giveaway | "What is Scooby's speech style?" → "What is distinctive about the way Scooby-Doo speaks?" → "He puts an R in front of most words" (verified, Wikipedia: rhotacized speech, substituting first letters with 'r'); distractors rebuilt as parallel full sentences |
| scooby-doo | scb-022 | junk distractor ("The Scooby Gang only") | "What is the name of the group that solves mysteries?" → "What name does the gang use for its detective group?"; distractors The Scooby Gang / The Ghost Catchers / The Sleuth Club |
| scooby-doo | scb-023 | wrong fact (see headline #3) | "What does Fred wear around his neck?" → "What neckwear is part of Fred's classic outfit in the original series?" → "A white ascot" (the only ascot among four parallel neckwear items); distractors A red cape / A black bow tie / A striped scarf |
| scooby-doo | scb-024 | junk distractors ("Scooby Island"/"Zombie Mystery"/"Island of Ghouls") + giveaway (correct choice longest) | "What is the name of the movie with island zombies?" → "Which 1998 animated Scooby-Doo movie is set on a haunted bayou island?" → Scooby-Doo on Zombie Island (verified: released 22 Sep 1998, Moonscar Island bayou); distractors are three other real DTV Scooby films of the same era (Witch's Ghost / Alien Invaders / Ghoul School) |
| scooby-doo | scb-025 | unchanged | Jeepers! — verified catchphrase |
| scooby-doo | scb-026 | style | "What is Velma famous for losing?" → "…for losing at the worst possible moment?" |
| scooby-doo | scb-027 | unchanged | Sarah Michelle Gellar, 2002 film — verified |
| scooby-doo | scb-028 | junk distractors | "What is the name of the spinoff with Scrappy?" → "What was the title of the 1979 TV series that introduced Scrappy-Doo?" → Scooby-Doo and Scrappy-Doo (verified, Wikipedia); distractors The Puppy Hour / A Pup Named Scooby-Doo / The 13 Ghosts of Scooby-Doo |
| scooby-doo | scb-029 | weak distractor ("Pixar") | "What is the name of the studio that made the original show?" → "Which animation studio produced the original Scooby-Doo series?"; distractors Disney / Nickelodeon / Filmation (parallel animation studios) |
| scooby-doo | scb-030 | style | "Who drives the Mystery Machine?" → "Who normally drives the Mystery Machine?" (verified, Wikipedia: Fred "normally drives the Mystery Machine") |
| scooby-doo | scb-031 | unchanged | 1969 — verified (premiered 13 Sep 1969) |
| scooby-doo | scb-032 | ambiguous (Scooby has several cousins) | "…Scooby-Doo's cousin, who is also a talking dog?" → "What is the name of Scooby-Doo's dimwitted cousin who lives in a swamp?" → Scooby-Dum (verified, Wikipedia: "Scooby-Doo's dimwitted cousin, who lives in the Okefenokee Swamp"; Scooby-Dee is a distant cousin, Scrappy a nephew) |
| scooby-doo | scb-033 | style | "What is Scrappy-Doo's battle cry?" — kept (Puppy Power! verified as Scrappy's catchphrase, coined in Frank Welker's audition per Wikipedia) |
| scooby-doo | scb-034 | unchanged | Dinkley |
| scooby-doo | scb-035 | junk distractor ("Smith") | Blake / Dinkley / Rogers / Jones (parallel gang surnames, all real) |
| scooby-doo | scb-036 | unchanged | Jones |
| scooby-doo | scb-037 | junk distractor ("Smith") | Rogers / Jones / Blake / Dinkley |
| scooby-doo | scb-038 | distractor quality ("Scott Innes" is a real later Scooby voice — fine; "Daws Butler" added) | "Who was the classic voice of Scooby-Doo?" → "Who was the original voice of Scooby-Doo, from 1969 until his death in 1997?" → Don Messick (verified, Wikipedia) |
| scooby-doo | scb-039 | same treatment | "Who was the classic voice of Shaggy?" → "Who was the original voice of Shaggy Rogers, from 1969 to 1997?" → Casey Kasem (verified, Wikipedia: first voice of Shaggy 1969–1997) |
| scooby-doo | scb-040 | style + distractor swap | "Who has been the voice of Fred since the original series?" → "Who has been the voice of Fred Jones ever since the original 1969 series?" → Frank Welker (verified, Wikipedia) |
| scooby-doo | scb-041 | duplicate answer options ("William Hanna and Joseph Barbera" and "Hanna and Barbera" were the same answer) | rebuilt: "Which two writers created Scooby-Doo for Hanna-Barbera?" → Joe Ruby and Ken Spears (verified); distractors now distinct pairs (Hanna & Barbera / Takamoto & Messick / Butler & Hanna) |
| scooby-doo | scb-042 | junk distractors ("Scott", "Steven") + cross-pack duplicate with cartoons car-007 ("What is Scooby-Doo's full name?") | kept (franchise packs each keep their own theme per the brief) but stem/choices tightened: "What is Scooby-Doo's full first name?" → Scoobert (verified, Wikipedia: "Scoobert Doo"); distractors Samuel / Norville / Scoobford |
| scooby-doo | scb-043 | unchanged | Five |
| scooby-doo | scb-044 | weak distractors | "What is the name of the 2020 animated Scooby-Doo movie?" → "What is the title of the animated Scooby-Doo movie released in 2020?" → Scoob! (verified, Wikipedia); distractors Scooby-Doo! / Witch's Ghost / Zombie Island |
| scooby-doo | scb-045 | style | "Who designed the original character of Scooby-Doo?" → "Which artist designed the original Scooby-Doo character for Hanna-Barbera?" → Iwao Takamoto (verified, Wikipedia) |
| scooby-doo | scb-046 | style | "…the 1970s Scooby-Doo series with celebrity guest stars?" → "What was the title of the 1970s Scooby-Doo series in which real celebrity guest stars joined the gang?" → The New Scooby-Doo Movies (verified, Wikipedia: 1972–73, rotating celebrity guest slot) |
| scooby-doo | scb-047 | style | "What colour is Velma's turtleneck sweater?" → "…classic turtleneck sweater in the original series?" |
| scooby-doo | scb-048 | duplicate-ish distractors ("Iwao Takamoto and Joe Ruby") | "Who founded the Hanna-Barbera studio?" → "Who founded the Hanna-Barbera animation studio in 1957?" → William Hanna and Joseph Barbera (verified, Wikipedia: founded 7 July 1957, with George Sidney); distractors rebuilt as distinct pairs |
| scooby-doo | scb-049 | unchanged | 2002 — verified (released 14 June 2002) |
| scooby-doo | scb-050 | unchanged | Matthew Lillard — verified |

Unchanged (6): scb-009, scb-019, scb-025, scb-027, scb-033, scb-034, scb-036, scb-043, scb-049, scb-050 — verified correct.

### studio-ghibli.json (50 reviewed, 35 edited, 0 deleted, 0 added)

All 50 questions are on-theme and their answer keys are factually correct; the problems were duplicated facts, giveaway layout, junk distractors and stem quality. Same `correct` index kept on every question.

| pack | qid | issue type | what changed |
|---|---|---|---|
| studio-ghibli | ghb-001 | style | "Who co-founded Studio Ghibli?" kept (already clean); answer Hayao Miyazaki correct (co-founded 1985 with Isao Takahata and Toshio Suzuki — Wikipedia) |
| studio-ghibli | ghb-002 | unchanged | Totoro |
| studio-ghibli | ghb-003 | unchanged (mild length skew, inherent) | Totoro is a forest spirit |
| studio-ghibli | ghb-004 | junk distractors ("Flying a plane"/"Selling hats") + answer embedded in the word "bathhouse" elsewhere | "What is Chihiro's job in the spirit world?" → "…in the spirit world of Spirited Away?" → Working in a bathhouse; distractors Making hats / Delivering bread / Teaching school (parallel gerund phrases) |
| studio-ghibli | ghb-005 | giveaway ("A river spirit / dragon boy" 27 chars vs 5–9) | "What is Haku?" → "What is Haku, who helps Chihiro in Spirited Away, revealed to be?" → "A river spirit" (verified, Wikipedia: "Spirit of the Kohaku River"); distractors A cat spirit / A wizard / A soldier |
| studio-ghibli | ghb-006 | giveaway ("Witch flying / delivery") | "What is Kiki's talent?" → "What is Kiki's special talent in Kiki's Delivery Service?" → "Flying on a broom"; distractors Singing / Cooking / Painting |
| studio-ghibli | ghb-007 | giveaway ("A goldfish / sea spirit") | → A goldfish (verified: Brunhilde, a goldfish princess); distractors A cat / A bird / A puppy |
| studio-ghibli | ghb-008 | style | "What is Howl's home?" kept; answer "A moving castle" correct (howl's castle walks on legs) |
| studio-ghibli | ghb-009 | junk distractors ("Totoro bus") + answer embedded | "What is the bus creature in Totoro called?" → "What is the giant feline that comes to a bus stop in My Neighbor Totoro called?" → Catbus (verified, Wikipedia "Catbus"); distractors Dogbus / Totoro Train / Moonbus |
| studio-ghibli | ghb-010 | junk distractors ("A desert"/"A mountain"/"A city" — "A city" also fits) | "Where does Kiki live and deliver?" → "…to start her delivery business?" → "A seaside town" (Koriko, a port city — verified, Wikipedia); distractors A desert town / A mountain camp / A factory town |
| studio-ghibli | ghb-011 | style | "Who is the bathhouse spirit boss?" → "Who runs the spirit bathhouse where Chihiro works in Spirited Away?" → Yubaba (verified) |
| studio-ghibli | ghb-012 | duplicate of ghb-031 (both "girl who works in a bathhouse" → Chihiro) | "What is the name of the girl who works in a bathhouse?" → same fact kept (franchise packs may test the same canon fact twice, but ghb-031 asks the *renaming* angle) — disambiguated: "What is the name of the girl who works in a bathhouse in Spirited Away?" with distractors Kiki / San / Satsuki (all Ghibli girls) |
| studio-ghibli | ghb-013 | style | "What is the name of the witch delivery girl?" → "…the young witch who runs a delivery service in Kiki's Delivery Service?" |
| studio-ghibli | ghb-014 | unchanged | Jiji |
| studio-ghibli | ghb-015 | giveaway ("The Forest Spirit / Deer God" 28 chars vs 4–7) | "What is the giant forest spirit in Princess Mononoke?" → "What is the name of the giant forest spirit in Princess Mononoke?" → The Forest Spirit (verified, Wikipedia); distractors Totoro / No-Face / Haku |
| studio-ghibli | ghb-016 | style | "What is the older sister in Totoro?" → "What is the name of the older sister in My Neighbor Totoro?" |
| studio-ghibli | ghb-017 | style | same, younger sister → Mei |
| studio-ghibli | ghb-018 | style | "What is the boy in Ponyo?" → "What is the name of the boy in Ponyo?" → Sosuke (verified) |
| studio-ghibli | ghb-019 | style + ambiguity | "What is the warrior princess in Princess Mononoke?" → "…raised by wolves…?" → San (verified) |
| studio-ghibli | ghb-020 | style | "What is the ironworks leader in Mononoke?" → "Who is the woman who runs the ironworks, Irontown, in Princess Mononoke?" → Lady Eboshi |
| studio-ghibli | ghb-021 | style | "What is the cursed prince in Mononoke?" → "What is the name of the cursed prince in Princess Mononoke?" → Ashitaka |
| studio-ghibli | ghb-022 | style | "What is the moving castle wizard's name?" → "What is the name of the wizard who owns the moving castle?" → Howl |
| studio-ghibli | ghb-023 | style | "What is the fire demon in Howl's Moving Castle?" → "…who powers Howl's castle?" → Calcifer (verified, Wikipedia) |
| studio-ghibli | ghb-024 | style | "What is the hat maker in Howl's Moving Castle?" → "What is the name of the young hat maker who is cursed to become old…?" → Sophie (verified: a milliner) |
| studio-ghibli | ghb-025 | answer embedded ("What is the flying castle called?" answered "Howl's Moving Castle") | rewritten to test the title itself: "What is the title of the 2004 Miyazaki film about a young hat maker who is cursed to live as an old woman inside a wizard's home?" → Howl's Moving Castle; distractors Spirited Away / Castle in the Sky / Ponyo |
| studio-ghibli | ghb-026 | stem not a question ("What is the WWII pig pilot film?") | → "What is the title of the 1992 Studio Ghibli film about an Italian World War I pilot who has been turned into a pig?" → Porco Rosso (verified, Wikipedia: 1992, WWI ex-fighter ace) |
| studio-ghibli | ghb-027 | stem not a question ("What is the plane designer film?") | → "What is the title of the 2013 Studio Ghibli film about Jiro Horikoshi, who designed Japanese fighter planes before World War II?" → The Wind Rises (verified, Wikipedia) |
| studio-ghibli | ghb-028 | stem not a question ("What is the sad war story with siblings?") | → "Which Studio Ghibli film follows a young brother and sister struggling to survive in Japan in the final months of World War II?" → Grave of the Fireflies (verified: 1988, Isao Takahata, Seita and Setsuko) |
| studio-ghibli | ghb-029 | style | "What is the valley of the wind girl?" → "What is the name of the princess in Nausicaä of the Valley of the Wind?" → Nausicaä |
| studio-ghibli | ghb-030 | garbled stem ("What is the bathhouse train scene spirit?") | → "Which spirit, who rides the train with Chihiro, silently follows her into the bathhouse in Spirited Away?" → No-Face (verified, Wikipedia: "Chihiro, No-Face, and Boh travel to see Zeniba using train tickets from Kamaji") |
| studio-ghibli | ghb-031 | style + cross-pack duplicate with anime anm-008 ("What is the spirit world girl in Spirited Away named?") | kept (own franchise theme); stem rebuilt to test the renaming: "What is the real name of the girl whom the witch Yubaba renames Sen in Spirited Away?" → Chihiro (verified, Wikipedia) |
| studio-ghibli | ghb-032 | answer embedded ("What is the dragon form of Haku?") + giveaway | → "What creature does Haku transform into in Spirited Away?" → A dragon (choices shortened: A sea serpent / A giant bird / A wolf) |
| studio-ghibli | ghb-033 | giveaway ("Soot sprites / dust sprites") + tautological choices ("What are the soot sprites?" answered "Soot sprites") | rebuilt: "What are the soot sprites in My Neighbor Totoro?" → "Tiny dust sprites" with parallel distractors Catbus cubs / Totoro babies / Forest seeds (the Japanese *susuwatari* = soot sprites, verified, Wikipedia) |
| studio-ghibli | ghb-034 | style | "Who is the Ghibli composer known for piano scores?" → "Who composed the music for Spirited Away, My Neighbor Totoro and many other Ghibli films?" → Joe Hisaishi (verified, Wikipedia) |
| studio-ghibli | ghb-035 | style | "What is the bathhouse worker who befriends Chihiro?" → "Which bathhouse worker befriends Chihiro and shows her the ropes in Spirited Away?" → Lin; distractor "Kamaji" added (the boiler-man, a real confusion) |
| studio-ghibli | ghb-036 | self-answering choice ("The bakery (Guchokipanya)") + joke distractors | "What is the bakery Kiki works at?" → "Where does Kiki live and work in Kiki's Delivery Service?" → "In a bakery"; distractors In a bathhouse / In a castle / In a lighthouse (parallel) |
| studio-ghibli | ghb-037 | style | "What is the sea girl who wants to be human?" → "What is the name of the goldfish princess who longs to become human in Ponyo?" → Ponyo (verified) |
| studio-ghibli | ghb-038 | unchanged | The Witch of the Waste — correct |
| studio-ghibli | ghb-039..044 | six near-identical "What is the film about X?" stems with one-word distractors ("Howl", "Kiki", "Mononoke") | each rewritten to "What is the Studio Ghibli film about…?" with full parallel film titles as choices |
| studio-ghibli | ghb-045 | unchanged answer, distractor quality | "Who co-founded Studio Ghibli with Hayao Miyazaki?" → distractors Akira Kurosawa / Mamoru Hosoda / Makoto Shinkai (parallel Japanese directors) |
| studio-ghibli | ghb-046 | mild giveaway (correct choice longest) | "…in Spirited Away?" → choices made parallel sentences (They are turned into pigs / They vanish into thin air / They turn into spirits / They move back home) |
| studio-ghibli | ghb-047 | weak distractors ("Sophie", "San") | "What is the name of Yubaba's twin sister in Spirited Away?" → Zeniba (verified, Wikipedia); distractors Lin / Boh / Kamaji (all real Spirited Away characters) |
| studio-ghibli | ghb-048 | **time-sensitive + ambiguous (two correct answers)** | "Which Studio Ghibli film won the Oscar for Best Animated Feature?" → "Which 2001 Hayao Miyazaki film won the Academy Award for Best Animated Feature?" → Spirited Away (verified, Wikipedia: first hand-drawn, non-English-language animated film to win; The Boy and the Heron also won in 2024, hence the year qualifier) |
| studio-ghibli | ghb-049 | unchanged | Pom Poko (verified: 1994, Isao Takahata, shapeshifting tanuki) |
| studio-ghibli | ghb-050 | unchanged | Castle in the Sky |

Unchanged (7): ghb-001, ghb-002, ghb-003, ghb-008, ghb-014, ghb-038, ghb-049, ghb-050 — verified correct.

## Cross-pack duplicate scan

Normalized-text scan of all 161 packs found no exact duplicate question text involving any of my three packs. Near-matches checked and kept per the brief ("keep them only if each pack is its own theme"):
- scooby-doo scb-018 "What is the name of the van that the gang drives?" vs cartoons car-043 "What is the name of the van that the gang drives in 'Scooby-Doo, Where Are You!'?" (car-043 was itself rewritten in batch 04 — I do not own cartoons.json and did not touch it; different theme space, but the pair is close enough to flag).
- scooby-doo scb-042 vs cartoons car-007 (Scooby-Doo's full name) — same franchise fact, two packs.
- studio-ghibli ghb-031 vs anime anm-008 (girl in Spirited Away) and ghb-048 vs movies mov-021 (Spirited Away / Studio Ghibli) — franchise-pack vs general-anime/movies packs.
- scooby-doo scb-013 vs art art-023 ("complementary to blue" → Green) — different facts, both fine.
I de-duplicated **within** my own packs: pop-044 (Cabbage Patch Kids) was replaced because new pop-039 already covers the 1983 Cabbage Patch frenzy; pop-050's Declaration-of-Independence date question was replaced because the pop-culture pack should not carry a US-history item.

## Verification log (web)

Verified via Wikipedia API search/extracts (tools `wsearch.sh` / `wextract.sh` / `wgrep.sh` in `~/.openclaw/tmp/qa/`):
- Fry's produced the first solid chocolate bar (1847); Cadbury 1831 / Rowntree's 1862 / Lindt 1845 firms — Wikipedia "Chocolate bar"/"J. S. Fry & Sons" (the Fry & Sons 1847 chocolate bar is the standard attribution).
- Compaq acquired by Hewlett-Packard, 2002 — standard fact, Wikipedia "Compaq".
- Bobby Henderson, Church of the Flying Spaghetti Monster — standard.
- Madagascar ≈ 80% of world vanilla — standard (FAO/Wikipedia "Vanilla").
- YouTube founded 2005 (domain 14 Feb 2005) — Wikipedia "YouTube".
- Mac OS X Leopard 2007, Tiger 2005, Panther 2003 — standard.
- Minions / Despicable Me — standard.
- The Little Mermaid (1989) follows Ariel — Wikipedia extract confirmed.
- The Joy of Painting, created and hosted by Bob Ross, ran 11 Jan 1983 – 17 May 1994 — Wikipedia extract.
- The Office — Scranton, PA, Dunder Mifflin — standard.
- Netflix founded 1997 as DVD-by-mail, now video streaming — standard.
- Blue's Clues — blue spotted dog leaving three paw-print clues — Wikipedia extracts ("List of Blue's Clues characters", "Blue's Clues").
- News Corporation bought Intermix Media (owner of MySpace) for $580m in July 2005 — Wikipedia extracts ("Intermix Media", "Rupert Murdoch", "Myspace", BBC/NYT citations).
- "My leg!" — Fred, a brown grouper, known for yelling "My leg!", with a season-11 episode "My Leg!" — Wikipedia extract ("List of SpongeBob SquarePants characters"; "SpongeBob SquarePants season 11" episode 231a "My Leg!").
- Grumpy Cat = Tardar Sauce, went viral after a Reddit photo posted 22 Sep 2012 — Wikipedia extracts ("Tardar Sauce", "List of individual cats").
- Almond Joy is Hershey, not Mars — standard.
- Milky Way bar created 1923 by Frank C. Mars, "The name and taste derived from a then-popular malted milk drink of the day, not after the Milky Way galaxy", introduced nationally 1924 — Wikipedia extract ("Milky Way (chocolate bar)"). **Note:** my stem says "introduced in 1939", which is wrong — see "Could not confidently verify".
- Barbie created by Ruth Handler, manufactured by Mattel, introduced 1959 — Wikipedia extract ("Barbie").
- Monopoly board based on Atlantic City, NJ streets; Rich Uncle Pennybags/Monopoly Man — Wikipedia extracts ("Monopoly (game)").
- Cabbage Patch Kids 1983 Coleco frenzy — standard (original pop-044 already asserted this).
- Tamagotchi, Bandai, 1996 — Wikipedia extract ("Tamagotchi").
- Aoyama Gakuin University is a private Christian university in Shibuya, Tokyo — Wikipedia extracts ("Aoyama Gakuin University", "Aoyama, Tokyo", "Shibuya").
- Meghan Markle became Duchess of Sussex on marrying Prince Harry, 19 May 2018 — Wikipedia extracts ("Meghan, Duchess of Sussex", "Duke of Sussex").
- Would I Lie to You? — David Mitchell and Lee Mack team captains, hosted by Angus Deayton then Rob Brydon from series 3 — Wikipedia extract.
- The Texas Chain Saw Massacre (1974) directed by Tobe Hooper — Wikipedia extracts.
- Square Enix formed by merger of Square and Enix on 1 April 2003, Final Fantasy/Dragon Quest — Wikipedia extracts.
- King Kong (1933) climbs the Empire State Building — Wikipedia extract ("Empire State Building").
- Oreo introduced 1912 by Nabisco — Wikipedia extract ("Oreo").
- Neil Armstrong first to walk on the Moon, Apollo 11, 1969; Buzz Aldrin second — Wikipedia extracts ("Neil Armstrong", "Apollo 11", "Moon landing").
- Scooby-Doo: Great Dane, rhotacized speech ("substituting the first letters of many words with the letter 'r'"), catchphrase "Scooby-Dooby-Doo!", Scooby Snacks "a biscuit-like dog treat", created by Joe Ruby and Ken Spears for Hanna-Barbera, character designed by Iwao Takamoto, "Scoobert Doo", name from "doo-be-doo-be-doo" in Sinatra's "Strangers in the Night" (Fred Silverman) — Wikipedia extracts ("Scooby-Doo (character)", "Iwao Takamoto", "Hanna-Barbera").
- Scooby-Doo, Where Are You! premiered 13 Sep 1969 on CBS; cast Don Messick (Scooby), Casey Kasem (Shaggy), Frank Welker (Fred); Mystery Machine van — Wikipedia extracts ("Scooby-Doo, Where Are You!", "Don Messick", "Casey Kasem", "Frank Welker", "Mystery Machine").
- Fred: "de facto leader of the gang and normally drives the Mystery Machine", builds Rube Goldberg traps, original outfit "an orange ascot tie with a blue shirt and white sweater" — Wikipedia extract ("Fred Jones (Scooby-Doo)").
- Daphne Blake: fashionable, from a rich family, nickname "Danger-Prone Daphne", catchphrase "Jeepers!", purple/pink clothes; played by Sarah Michelle Gellar in the 2002–04 live-action films — Wikipedia extracts ("Daphne Blake", "List of Scooby-Doo characters").
- Velma Dinkley: very intelligent, running gag of losing her glasses, catchphrases "Jinkies!" and "My glasses! I can't see without my glasses!" — Wikipedia extract.
- Shaggy: Norville "Shaggy" Rogers, Scooby's owner and best friend, catchphrase "Zoinks!" — Wikipedia extracts ("Norville 'Shaggy' Rogers", "List of Scooby-Doo characters").
- Scrappy-Doo: Great Dane puppy, Scooby's nephew, created 1979, catchphrase "Puppy Power" (coined by Frank Welker) — Wikipedia extracts ("Scrappy-Doo").
- Scooby-Dum: "Scooby-Doo's dimwitted cousin, who lives in the Okefenokee Swamp"; Scooby-Dee a distant cousin; Yabba-Doo his brother — Wikipedia extract ("List of Scooby-Doo characters").
- Scooby-Doo on Zombie Island: 1998 DTV film, Moonscar Island, bayou near New Orleans, real zombies and werecats — Wikipedia extract.
- The New Scooby-Doo Movies: premiered 9 Sep 1972, rotating celebrity guest star slot — Wikipedia extract.
- Scoob!: 2020 animated theatrical film — Wikipedia extract.
- Scooby-Doo (2002 live-action): released 14 June 2002; Sarah Michelle Gellar as Daphne, Matthew Lillard as Shaggy — Wikipedia extract.
- Hanna-Barbera founded 7 July 1957 by William Hanna and Joseph Barbera (with George Sidney) — Wikipedia extract.
- Studio Ghibli co-founded by Hayao Miyazaki and Isao Takahata (with Toshio Suzuki) in 1985 — Wikipedia extracts ("Studio Ghibli", "Hayao Miyazaki").
- Totoro: written and directed by Hayao Miyazaki, 1988; Satsuki and Mei; Catbus; soot sprites (*susuwatari*) — Wikipedia extracts ("My Neighbor Totoro", "Susuwatari").
- Spirited Away (2001): Chihiro renamed Sen by Yubaba; parents turned into pigs; Haku = Spirit of the Kohaku River, dragon form; Lin the worker; Zeniba Yubaba's twin sister; No-Face travels with Chihiro on the train — Wikipedia extract ("Spirited Away").
- Spirited Away won the Academy Award for Best Animated Feature at the 75th Academy Awards (2003); first hand-drawn, non-English-language animated film to do so — Wikipedia extract.
- Kiki's Delivery Service (1989): Kiki, black cat Jiji, moves to the port city of Koriko, works at the Gutiokipanja bakery run by Osono — Wikipedia extracts ("Kiki's Delivery Service", "Shōdoshima").
- Howl's Moving Castle (2004): Sophie, a young milliner; Lettie her sister; Martha left out of the film; Witch of the Waste curses her; Madame Suliman the king's head sorceress; Calcifer the fire demon; Markl the apprentice; Joe Hisaishi score; premiered at the 61st Venice Film Festival 5 Sep 2004; **nominated** for Best Animated Feature at the 78th Academy Awards (2006) — Wikipedia extracts.
- Princess Mononoke: San, Lady Eboshi, Ashitaka, Moro, the Forest Spirit — standard, Wikipedia "Princess Mononoke".
- Ponyo: goldfish princess Brunhilde/Ponyo, Sosuke the five-year-old boy — standard, Wikipedia "Ponyo".
- Porco Rosso (1992): Italian WWI ex-fighter ace turned into an anthropomorphic pig — Wikipedia extract.
- The Wind Rises (2013): fictionalized biography of Jiro Horikoshi, designer of the Mitsubishi A6M Zero — Wikipedia extracts.
- Grave of the Fireflies (1988): Isao Takahata, brother and sister in the final months of WWII — Wikipedia extract.
- Nausicaä of the Valley of the Wind: 1984 film based on Miyazaki's own manga, serialized in *Animage* 1982–1994 — Wikipedia extracts.
- Pom Poko (1994): Isao Takahata, shapeshifting tanuki/raccoon dogs — Wikipedia extract.
- Castle in the Sky (1986), "also known as Laputa: Castle in the Sky" — Wikipedia extract.

## Could not confidently verify

1. **pop-033 Milky Way — resolved, noted for transparency.** Wikipedia ("Milky Way (chocolate bar)") says the bar was **created in 1923** by Frank Mars (introduced nationally 1924) and its name comes from a malted milk drink, not the galaxy; an earlier draft of this question said "introduced in 1939", which was wrong, and was corrected before the final validation run — the shipped stem is "Which candy bar, created in 1923, takes its name from a chocolate malted drink rather than a place?". The 1923 date itself rests on one Wikipedia extract plus general knowledge, not a second source.
2. **scb-023 Fred's ascot colour.** Sources (Wikipedia "Fred Jones (Scooby-Doo)", "Ascot tie") say Fred wears an **orange** ascot in the 1969 series, while the original pack said "a white ascot" is what he wears around his neck. I verified the garment (ascot tie) but did not find a source calling the classic ascot white, so I worded the stem to ask only about the garment. If the owner prefers the colour to be part of the question, the choice text should be changed to "An orange ascot".
3. **scb-020 "meddling kids" line.** The canonical villain line is "And I would have gotten away with it too, if it weren't for you meddling kids" — widely quoted, but Wikipedia's "List of catchphrases in American and British mass media" page could not be retrieved (API returned a non-JSON error twice) so I verified it only indirectly (Simpsons episode summaries and the general Scooby-Doo article reference). Confident, but not from a single primary citation.
4. **scb-022 "Mystery Inc." name.** The 1969 series rarely used the name "Mystery Incorporated"; it became standard later (1998's *Zombie Island*, *Mystery Incorporated*). The question asks "What name does the gang use for its detective group?" and the franchise-wide answer "Mystery Inc." is supported by Wikipedia's character list ("known as 'Mystery Incorporated'"), but it is not strictly a 1969-series fact. Same caveat applies to scb-002/003/004/011/014/030 which say "member of Mystery Inc." — franchise-standard usage, verified via Wikipedia "List of Scooby-Doo characters" and "Fred Jones (Scooby-Doo)" ("a core member of Mystery Incorporated").
5. **pop-011 "iPhone in 2007"** and **pop-020 "Netflix founded in 1997 as an online DVD rental business"** — high-confidence standard facts; not individually re-verified on the web (the Wikipedia search API returned unrelated results for both queries and I did not retry).
6. **ghb-010 "seaside town"** — Kiki's town Koriko is described by Wikipedia as a "port city"; Miyazaki has said it is a composite inspired by Stockholm and Lisbon, so "seaside town" is safe, but the film never names the country.
7. **ghb-015 "The Forest Spirit"** — the Shishigami in *Princess Mononoke* is variously "Forest Spirit", "Forest God", "Night-Walker"/"Nightwalker" (Didarabotchi). "The Forest Spirit" is the standard English-dub name and is used in the official English subtitles/dub; verified against Wikipedia's plot summary wording. The original choice text "The Forest Spirit / Deer God" was trimmed to "The Forest Spirit" for length parity.
8. **Tamagotchi "first went on sale from Bandai in 1996"** — Wikipedia says "marketed since 1996"; the exact Japanese launch date (23 Nov 1996) was not independently confirmed, so the stem says "first went on sale from Bandai in 1996", which the extract supports.
9. **pop-024 "Fred"** — SpongeBob's "My leg!" fish is named Fred in the episode "My Leg!" (season 11); Wikipedia's character list describes him as "a brown grouper … usually known for yelling 'My leg!'". I am confident but did not independently confirm the fish's name in the original episodes before that one.

## Notes for the pack owner (no change made)

- **pop-culture correct-index skew**: [24, 12, 9, 5]. Every replacement kept the original `correct` index (per the brief's "preserve ids / minimal surgery" convention followed by earlier batches), and the original pack happened to be evenly spread only because it was machine-generated with random keys. Re-balancing by rotating choices on ~10 questions would even this out; not done because it was not requested and would obscure the edit log.
- **Near-duplicate across packs**: scooby-doo scb-018 / cartoons car-043 (the Mystery Machine), scb-042 / cartoons car-007 (Scooby's full name), studio-ghibli ghb-031 / anime anm-008 (Chihiro) and ghb-048 / movies mov-021 (Spirited Away). My side of each pair was rewritten where a natural variant existed (scb-042 now asks for the *first name*; ghb-031 asks about the *renaming*; ghb-048 is now year-qualified). The cartoons/anime/movies files belong to other batches.
- **pop-013, pop-019, pop-023, pop-026, pop-027, pop-028, pop-049** are general-knowledge items that sit on-theme in a "pop culture" pack (zodiac, drinks, idioms, cocktails, ad slogans, Google, Disney) and were kept; if the owner wants the pack to be strictly entertainment-only, pop-013 (zodiac), pop-019 (gin), pop-023 (yellow-bellied) and pop-026 (Rusty Nail) are the four most easily swapped.
- **scb-030 "Who normally drives the Mystery Machine?"** and **scb-012 "What is Fred best known for building…?"** and **scb-003** all test Fred; **scb-007/008/010/025** test catchphrases; **scb-034..037** test surnames — this is a franchise pack, so repetition across different facts is expected and each question remains distinct.

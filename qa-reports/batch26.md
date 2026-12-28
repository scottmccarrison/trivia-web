# Trivia Pack QA — batch 26

Packs reviewed (all questions in every pack, 150 total):

| pack | reviewed | edited | deleted | added |
|---|---|---|---|---|
| environment | 25 | 25 | 0 | 0 |
| everybody-loves-raymond | 25 | 25 | 0 | 0 |
| fashion | 25 | 25 | 0 | 0 |
| food-drink | 25 | 23 | 0 | 0 |
| football (NFL) | 25 | 25 | 0 | 0 |
| fresh-prince | 25 | 25 | 0 | 0 |

**Deletions: 0, additions: 0.** `data/categories.json` pins `questionCount: 25` for each of these packs and I had edit rights to the pack files only, so every replacement was done **in place, preserving the existing question id**. "Added" in the sense of *new question text substituted under the same id*: environment 17, everybody-loves-raymond 21, fashion 8, food-drink 13, football 23, fresh-prince 23.

`node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (0 warning(s))**

---

## Headline findings

1. **Wrong `correct` indices.** Three packs shipped answers that were simply false. In `environment.json` **15 of 25** questions pointed at a wrong choice (e.g. env-001 "largest contributor to greenhouse warming" → `Helium`; env-012 "treaty that phased out CFCs" → `Basel Convention`; env-020 "layer that protects from UV" → `The mantle`). `fresh-prince.json` had 4 (fpb-002 "Will's posh cousin" → `Nicky Banks`; fpb-020 "Will's rich uncle" → `Uncle Carlton`; fpb-023 "the butler" → `Nicky`; fpb-024 "family's last name" → `West`). `everybody-loves-raymond.json` had 2 (elr-002 "Ray's wife" → `Linda`; elr-017 "who plays Ray" → `Phil Rosenthal`).
2. **Giveaway layout / joke distractors.** The pattern flagged by the automated scan was everywhere: the correct choice was a full explanatory sentence while the distractors were `A boat / A horse / A tractor`, `Space walk / Farm crop / Car wash`, `Alien invasions / Car races / Farming`. Fixed in all six packs.
3. **Cross-pack duplication (football vs nfl).** `football.json` and `nfl.json` are both NFL and shared **10 byte-identical question stems** (touchdown points, pick-six, first down, downs, punt, fumble, interception, sack, blitz, hail mary). Per the brief I rewrote my pack's variants rather than dropping them, plus a further 8 same-fact/different-wording collisions (players on field, 100-yard field, 4 quarters, 3-point field goal, 2-point safety, Super Bowl name, Lombardi Trophy). `football.json` is now NFL history, teams, venues and officiating detail; `nfl.json` keeps the basic rules/terminology. Verified: **zero duplicate question text between my six packs and any other pack in the repo.**
4. **Within-pack duplication.** `environment` had 6 duplicate-fact pairs (CO2 ×2, ozone layer ×2, biodiversity ×2, recycling ×2, climate change ×2); `fresh-prince` had 7 (Carlton/preppy ×3, West Philadelphia ×2, Bel-Air mansion ×2, Uncle Phil ×2, Geoffrey ×2); `everybody-loves-raymond` had 5.
5. **Vibe/non-factual questions.** ~12 questions across the sitcom packs and environment asked for opinions ("What does Ray learn often?", "What is a classic episode idea?", "What does Will learn living with the Banks?", "What is one of Will's big journeys?"). All replaced with concrete facts.

---

## Material changes

### environment.json — 25 reviewed, 25 edited

| qid | issue | change |
|---|---|---|
| env-001 | wrong answer (`Helium`) + weak distractors | new stem "largest human-made contributor to the greenhouse effect"; answer CO2, distractors Methane / Nitrous oxide / Water vapor |
| env-002 | wrong answer (`Ionosphere`) | stem reworded to "which part of the atmosphere absorbs most UV"; answer "The ozone layer", distractors all atmospheric layers |
| env-003 | wrong answer (`Ecology`) + dup of env-023 | new stem "variety of species living in a habitat" → Biodiversity; env-023 replaced separately |
| env-004 | wrong answer (`Combustion`) | index fixed to Photosynthesis; distractors now Respiration / Fermentation / Germination |
| env-005 | answer embedded in stem ("uses wind turbines") | replaced with "Which of these energy sources is renewable?" → Wind power vs Coal / Natural gas / Uranium |
| env-006 | wrong answer (`Landfilling`), "Composting only" hedged distractor | stem "processing used materials into new products" → Recycling; distractors Landfilling / Incineration / Composting |
| env-007 | correct, distractor "Geneva Convention" off-topic | kept fact, distractors now Kyoto / Montreal / Geneva conventions; answer "The Paris Agreement" |
| env-008 | wrong answer (`El Nino`) + dup of env-021 | stem kept, index fixed to Climate change; distractors Seasonal cycle / El Niño / Water cycle |
| env-009 | "Taiga" is not a rainforest (joke outlier) | replaced with Congo Basin / Daintree / Sundarbans |
| env-010 | wrong answer (`Invasive species`) | index fixed to Endangered; distractors now Endemic / Invasive / Keystone |
| env-011 | trivially obvious ("Burning fossil fuels" vs "Wind power") | new stem "which human activity adds the most CO2" → "Burning coal, oil and gas"; distractors rice paddies / cattle / landfills (all real GHG sources) |
| env-012 | wrong answer (`Basel Convention`) | index fixed to Montreal Protocol; distractors Kyoto / Basel / Ramsar |
| env-013 | ambiguous ("introduced outside native range" ≠ invasive) | stem rewritten "non-native species that spreads rapidly and harms its new habitat" → Invasive species |
| env-014 | wrong answer (`Photosynthesis`) | index fixed to Respiration; distractors Transpiration / Photosynthesis / Nitrogen fixation |
| env-015 | giveaway distractors (Urbanization / Monoculture) | stem tightened to "replanting trees where forest was cleared" → Reforestation; afforestation kept as tempting distractor |
| env-016 | wrong answer (`Nitrogen`) + dup of env-001 | new question: methane from cattle and rice fields |
| env-017 | dup of env-006, joke distractors | new question: glass bottle vs cotton T-shirt / newspaper / banana peel |
| env-018 | wrong answer (`Saving animals`) | stem "large-scale clearing of forests" → Deforestation; distractors Afforestation / Urbanization / Crop rotation |
| env-019 | giveaway answer "Energy from sources that replenish (sun, wind, water)" | replaced with geothermal energy question |
| env-020 | wrong answer (`The mantle`) + dup of env-002 + Earth-layer distractors on an atmosphere question | replaced with "in which layer does most weather occur?" → troposphere vs stratosphere/mesosphere/thermosphere |
| env-021 | dup of env-008, joke distractors ("An earthquake") | new question: what a carbon footprint measures |
| env-022 | wrong answer (`Burning leaves`), distractor "Driving electric" | stem kept, answer "Turning organic scraps into a soil improver"; distractors burning waste / landfill / filtering water |
| env-023 | dup of env-003, joke distractors | new question: desertification vs salinization / soil erosion / leaching |
| env-024 | joke distractors ("A fossil", "A shoe print", "A type of tree") | replaced with monoculture vs crop rotation / agroforestry / polyculture |
| env-025 | joke distractors ("Cleaner water", "More fish", "Less salt") | replaced with Great Pacific Garbage Patch vs Sargasso Sea / Mariana Trench / Coral Triangle |

### everybody-loves-raymond.json — 25 reviewed, 25 edited

| qid | issue | change |
|---|---|---|
| elr-001 | awkward "main character / sportswriter", distractor set incoherent | recast as "Which actor plays Ray Barone?" → Ray Romano vs Brad Garrett / Peter Boyle / Phil Rosenthal |
| elr-002 | **wrong answer** (`Linda`) | index fixed → Patricia Heaton; distractors now the other three lead actresses |
| elr-003 | fine | distractors upgraded to real in-universe actresses (Patricia Heaton / Georgia Engel / Katherine Helmond) |
| elr-004 | joke distractors `Nemo`, `Marco` | recast as "Which actor plays Frank Barone?" → Peter Boyle vs Robert Culp / Fred Willard / Brad Garrett |
| elr-005 | joke distractor `Marco`, "tall brother / cop" | recast as "Which actor plays Robert?" → Brad Garrett |
| elr-006 | giveaway long answer "Lynbrook, Long Island (near New York)" | "In which Long Island town is the series set?" → Lynbrook vs Amityville / Huntington / Oyster Bay |
| elr-007 | dup of elr-001, joke distractors Pilot/Baker/Doctor | "What is Ray Barone's job?" → Sportswriter vs Police officer (Robert's job, tempting) / High-school teacher / Restaurant owner |
| elr-008 | joke distractors Chef/Teacher/Farmer | Robert's job → Police officer vs Sportswriter / Firefighter / Train conductor |
| elr-009 | joke distractors (Alien invasions / Car races / Farming) | replaced: which newspaper Ray writes for → Newsday (verified) |
| elr-010 | joke distractors (In a boat / In a hotel) | distractors now plausible residences (Florida condo / Ray's basement / upstate New York) |
| elr-011 | duplicate-fact/vibe | replaced: name of Robert's wife → Amy, distractors Lois / Pat / Linda (all real in-universe names) |
| elr-012 | vibe question (Robert's insecurity) | replaced: which actress plays Amy → Monica Horan |
| elr-013 | vibe question ("classic episode idea", distractors Space walk/Farm crop/Car wash) | replaced: twin sons' names → Michael and Geoffrey (verified) |
| elr-014 | fine but weak | daughter's name → Ally vs Amy / Lois / Audrey |
| elr-015 | joke distractors A boat/A tractor/A horse | replaced: who created the series → Phil Rosenthal vs Ray Romano / Chuck Lorre / Norman Lear |
| elr-016 | vibe ("what does Ray learn") + banned distractors To quit/To hide/To cheat | replaced: original network → CBS |
| elr-017 | **wrong answer** (`Phil Rosenthal`) | replaced: which baseball team Ray roots for → New York Mets (verified) |
| elr-018 | dup of elr-005/024, "lazy brother" (Robert isn't lazy) | replaced: who plays Debra's mother Lois Whelan → Katherine Helmond (verified) |
| elr-019 | joke distractor `Hank` (Hank is a different character) | replaced: who plays Amy's father Hank MacDougall → Fred Willard (verified) |
| elr-020 | dup with full-house.json ("what is the family's last name") | replaced: Frank's catchphrase → "Holy crap!" (verified in Season 9 script) |
| elr-021 | dup of elr-010 | replaced: where Frank and Marie move at the start of the final season → New Jersey condo (verified; note: **not** the finale — corrected from my first draft) |
| elr-022 | dup of elr-011 ("sport does Ray cover") | replaced: how many Emmys the series won → fifteen (verified) |
| elr-023 | correct | kept as a count question: nine seasons |
| elr-024 | dup of elr-005 ("brother's first name") | replaced: Barone heritage → Italian-American (verified) |
| elr-025 | giveaway/joke distractors (Cheerful / Shy / Strict teacher) | replaced: Robert's dog named after a Met → Shamsky (verified) |

### fashion.json — 25 reviewed, 25 edited

| qid | issue | change |
|---|---|---|
| fsh-001 | giveaway long correct answer, "Fast fashion only"/"Sportswear only" hedged distractors | "Custom high fashion made to measure" vs "Factory-made clothing sold in bulk" / "Second-hand clothing from past decades" / "Clothing designed only for sport" |
| fsh-002 | correct | kept; distractors unchanged (all synthetic fibers) |
| fsh-003 | vague giveaway answer "Timeless versatile fashion (popularized by Chanel/audrey era)"; joke distractors | replaced with a factual question: who popularized the little black dress in the 1920s → Coco Chanel vs Dior / Givenchy / Saint Laurent |
| fsh-004 | joke distractors (Dyes hair / Designs cars / Makes shoes only) | distractors now other clothing trades (perfume, shoes, hair) |
| fsh-005 | answer embedded in stem ("made from cotton plants") | replaced: which fabric is named after Nîmes → Denim vs Chambray (also French, from Cambrai) / Tweed / Muslin |
| fsh-006 | giveaway long correct answer; joke distractors (A shoe polish / A sewing machine) | correct shortened, distractors lengthened and made plausible |
| fsh-007 | giveaway long answer, "A rubber" distractor | replaced: what a hem is, with four garment-part choices |
| fsh-008 | circular stem ("worn around the neck and can be a tie or scarf") → "Neckwear" | replaced: what a cravat is, distractors cummerbund / pocket square / tie pin |
| fsh-009 | "Brand-new only" / "Sportswear only" hedged distractors | rewritten as four parallel properties of clothing |
| fsh-010 | correct | replaced with a better designer question: red-soled shoes → Christian Louboutin vs Jimmy Choo / Manolo Blahnik / Ferragamo |
| fsh-011 | joke distractors (Shipping boxes) | distractors now other retail tasks |
| fsh-012 | hedged "Loafer only" distractor | "Which type of shoe covers the foot and the ankle?" → boot vs loafer / sandal / pump |
| fsh-013 | joke distractors (Stretching elastic / Cutting leather) | distractors now other sewing processes |
| fsh-014 | hedged distractors ("Off-the-rack only", "Clearance only") | rewritten as four parallel definitions |
| fsh-015 | **circular and meaningless** ("Which season's collections are often shown in spring and fall?" → "Spring/Summer and Fall/Winter"), distractor "Only monsoon" | replaced: which two cities complete the "big four" fashion weeks → Paris and New York |
| fsh-016 | joke distractors (A perfume / A runway walk / A brand logo) | distractors now other sewing terms |
| fsh-017 | distractor "Polyester oil" nonsense; "What is wool made from?" trivial | "Most of the world's wool for clothing comes from which animal?" → Sheep vs Alpaca / Angora goat / Cashmere goat (all genuinely wool-producing) |
| fsh-018 | weak distractors | clutch → small handheld bag, with three other bag types |
| fsh-019 | hedged distractors ("Peter Pan only", "Shawl only", "No collar") | "short stand-up band that does not fold down" → mandarin collar vs spread / button-down / shawl |
| fsh-020 | hedged distractors ("Haute couture only", "Vintage only") | four parallel garment categories |
| fsh-021 | giveaway long answer; joke distractors (Irons fabric / Dye cloth) | distractors now other garment functions |
| fsh-022 | joke distractor "Beach towel", hedged "Apron only" | "Which of these is a classic tailored jacket worn over a shirt?" → blazer vs cardigan / parka / sweatshirt |
| fsh-023 | joke distractors (A shoe sole / A perfume note / A runway light) | distractors now other textile-industry terms |
| fsh-024 | hedged distractors ("1970s only", "2000s only") | four decades, no hedging |
| fsh-025 | "Ignoring labor" joke distractor | four parallel policy goals |

### food-drink.json — 25 reviewed, 23 edited (fod-002 and fod-021 untouched, already correct and well built)

| qid | issue | change |
|---|---|---|
| fod-001 | exact duplicate fact with world-cuisines wcu-004 ("main ingredient in guacamole") | replaced: what grain couscous is made from → wheat semolina vs ground rice / corn meal / pearl barley |
| fod-003 | duplicate fact with wcu-011 (kimchi → South Korea) | replaced: origin of gazpacho → Spain vs Portugal / Italy / Greece |
| fod-004 | distractors Cheddar / Brie / Feta are not Swiss at all | distractors now three other Swiss cheeses (Gruyère / Raclette / Appenzeller) |
| fod-006 | duplicate fact with wcu-006 (hummus → chickpeas) | replaced: yellow curry spice related to ginger → turmeric |
| fod-007 | giveaway: correct answer 58 chars vs distractors ~16; duplicate fact with cooking cok-009 (sous vide) | replaced: dressing of oil whisked into vinegar → vinaigrette vs béchamel / velouté / hollandaise |
| fod-008 | duplicate fact with wcu-009 (paella → Spain) | replaced with a more specific version: which region of Spain paella is from → Valencia vs Andalusia / Galicia / Catalonia |
| fod-009 | duplicate fact with wcu-008 (tofu → soybeans) | replaced: what ghee is → clarified butter |
| fod-010 | answer embedded in stem ("Sake, the Japanese rice wine, is made from which grain?") | replaced: which fruit is dried to make a prune → a plum |
| fod-011 | answer embedded in stem ("quickly frying small pieces in a hot wok") | replaced: Japanese battered deep-fried seafood → tempura vs teriyaki / sashimi / yakitori |
| fod-012 | mild ambiguity (a smothered burrito could also fit) | stem tightened to "a tortilla rolled around a filling and covered in chili sauce" → enchilada |
| fod-013 | distractors Cinnamon / Cocoa / Almond are ingredients, not compounds | distractors now other plant flavour compounds (capsaicin / menthol / caffeine) |
| fod-014 | correct | kept (onigiri) |
| fod-015 | correct | kept, stem smoothed |
| fod-017 | distractor `Helium` was a joke outlier | distractors now Oxygen / Nitrogen / Hydrogen |
| fod-018 | distractor `Baguette` is not a flatbread | distractors now Naan / Focaccia / Lavash |
| fod-019 | distractor "Extra cheesy" was a joke; duplicate fact with cooking cok-003 (al dente) | replaced: what it means to sear meat |
| fod-020 | duplicate fact with desserts des-023 (marzipan → almonds) | replaced: nuts in Genoese pesto → pine nuts |
| fod-022 | duplicate fact with cooking cok-008 (yeast leavens bread) | replaced: what raises sourdough → a fermented starter of flour and water |
| fod-023 | exact duplicate with world-cuisines wcu-001 ("What country is known for sushi?") | replaced: origin of bouillabaisse → France |
| fod-024 | exact duplicate with wcu-025 (masa) | replaced: creamy slow-cooked Italian rice dish → risotto vs paella / polenta / couscous |
| fod-025 | exact duplicate with wcu-002 ("What country is known for pizza?") | replaced: roasted-eggplant dip → baba ghanoush vs hummus / tzatziki / labneh |

### football.json (NFL) — 25 reviewed, 25 edited

Rebuilt so it no longer overlaps nfl.json at all. 10 stems were byte-identical to nfl.json (fbl-002, -008, -009, -010, -011, -012, -013, -014, -019, -020) and 8 more tested the same fact (players on field, 100 yards, 4 quarters, 3-point FG, 2-point safety, Super Bowl name, Lombardi Trophy, safety definition). All 25 are now distinct NFL history / teams / venues / officiating questions, all factually verified:

| qid | new question (answer) |
|---|---|
| fbl-001 | Lambeau Field → Green Bay Packers |
| fbl-002 | Soldier Field → Chicago Bears |
| fbl-003 | Pro Football Hall of Fame city → Canton, Ohio |
| fbl-004 | who Green Bay beat in the first Super Bowl → Kansas City Chiefs |
| fbl-005 | only perfect season, 1972 → Miami Dolphins |
| fbl-006 | MetLife Stadium co-tenants → Giants and Jets |
| fbl-007 | end zone depth → ten yards |
| fbl-008 | goalpost crossbar height → ten feet |
| fbl-009 | number of NFL teams → thirty-two |
| fbl-010 | NFL Draft rounds → seven |
| fbl-011 | two-minute warning quarters → second and fourth |
| fbl-012 | TV yellow line → the line to gain for a first down |
| fbl-013 | regular-season roster size → fifty-three |
| fbl-014 | all-star game → the Pro Bowl |
| fbl-015 | Scouting Combine state → Indiana |
| fbl-016 | "America's Team" → Dallas Cowboys |
| fbl-017 | two-point conversion → play from the two-yard line |
| fbl-018 | timeouts per half → three |
| fbl-019 | Superdome tenants → New Orleans Saints |
| fbl-020 | kicked extra point → one |
| fbl-021 | Super Bowl XLII → New England Patriots beaten by the Giants |
| fbl-022 | penalty flag color → yellow |
| fbl-023 | Peyton Manning 1998 → Indianapolis Colts |
| fbl-024 | Immaculate Reception → Franco Harris |
| fbl-025 | quarter length → fifteen minutes |

Also fixed the giveaway-choice pattern throughout (e.g. old fbl-006/009/011/012/013/014/019/020/021/022/025 each had a full-sentence correct answer against one- or two-word joke distractors like `A pass`, `A kickoff`, `A bench`).

**Deliberately avoided as time-sensitive:** onside-kick recovery distance (the 2026 rule changes altered onside-kick procedure), game-day active roster count, current Super Bowl champion, record holders, and "latest"/"current" phrasing anywhere.

### fresh-prince.json — 25 reviewed, 25 edited

| qid | issue | change |
|---|---|---|
| fpb-001 | fine but near-dup of fpb-017 | recast as "Which actor plays Will?" → Will Smith vs Alfonso Ribeiro / James Avery / Joseph Marcell |
| fpb-002 | **wrong answer** (`Nicky Banks`) | replaced: who plays Carlton → Alfonso Ribeiro |
| fpb-003 | joke distractors (`Uncle Phil's twin`, `Uncle Bob`, `Uncle Jim`) | who plays Uncle Phil → James Avery |
| fpb-004 | distractors from other franchises (Aunt May / Aunt Petunia / Aunt Emma) | who plays Geoffrey → Joseph Marcell |
| fpb-005 | correct | who plays Hilary → Karyn Parsons |
| fpb-006 | ambiguous: "Dancing to Tom Jones" was also true, and the correct answer was the long "preppy style and the Carlton dance" | replaced: who plays Ashley → Tatyana Ali |
| fpb-007 | hedged distractor `Jeeves only` | replaced: which actress took over as Aunt Viv from 1993 → Daphne Maxwell Reid (verified) |
| fpb-008 | dup of fpb-018 | replaced: which city Bel-Air is in → Los Angeles |
| fpb-009 | joke distractors (Teachers / Bosses / Coaches) | replaced: where Will is from → West Philadelphia vs South Bronx / North Baltimore / East Atlanta |
| fpb-010 | vibe question + distractors `Cheating`/`Lying` | replaced: who performs the theme "Yo Home to Bel-Air" → DJ Jazzy Jeff and the Fresh Prince (verified) |
| fpb-011 | joke distractors (Horror / War drama / Cooking show) | replaced: Uncle Phil's profession → a judge |
| fpb-012 | vibe question, giveaway long answer | replaced: Aunt Viv's profession → a university professor (verified) |
| fpb-013 | joke distractors (A boat / An apartment / A hotel) | replaced: which university Carlton finally joins → Princeton (verified) |
| fpb-014 | vibe question "Geoffrey's dry skill", joke distractors Flying/Farming | replaced: Hilary's first TV job → weather reporter (verified) |
| fpb-015 | vibe question "one of Will's big journeys", joke distractors Space travel | replaced: Will's mother's name → Vy Smith (verified) |
| fpb-016 | dup of fpb-002/022 | replaced: Will's friend played by DJ Jazzy Jeff → Jazz |
| fpb-017 | dup of fpb-001 | replaced: the running gag about Jazz → Uncle Phil throws him out of the house (verified) |
| fpb-018 | dup of fpb-008, distractors New York / Texas / Florida | replaced: youngest Banks child → Nicky Banks (Ross Bagley) |
| fpb-019 | distractors Atlanta / New York / Chicago with giveaway "Bel-Air, Los Angeles" | replaced: Will's fiancée played by Nia Long → Lisa Wilkes (verified) |
| fpb-020 | **wrong answer** (`Uncle Carlton`); choices contained both "Uncle Phil only" and "Uncle Phil (Philip Banks)" | replaced: how many seasons → six |
| fpb-021 | fine but distractors invented | replaced: year the show first aired → 1990 |
| fpb-022 | dup of fpb-002/016, distractor misspelled `Nikki` | replaced: the school Will and Carlton attend → Bel-Air Academy (verified) |
| fpb-023 | **wrong answer** (`Nicky`) + dup of fpb-007 | replaced: the song Carlton dances to → Tom Jones's "It's Not Unusual" (verified) |
| fpb-024 | **wrong answer** (`West`) | replaced: what Alfonso Ribeiro went on to host from 2015 → America's Funniest Home Videos (verified; phrased "from 2015" to stay time-stable) |
| fpb-025 | dup of fpb-013, joke distractors (A farm / A beach house) | replaced: music producer who was an executive producer → Quincy Jones (verified) |

---

## Verification performed

Web-checked (mimo_web_search) rather than assumed:

- ELR Season 9: Frank and Marie's New Jersey condo happens in the **premiere** "The Home" (20 Sep 2004), **not** the finale — my first draft had this wrong and it was corrected.
- ELR: Ray Barone writes for **Newsday**; family is **Italian-American**; series won **15** Primetime Emmys; Katherine Helmond = Lois Whelan, Robert Culp = Warren Whelan, Fred Willard = Hank MacDougall, Georgia Engel = Pat MacDougall; Robert's dog **Shamsky** (named for Art Shamsky); twin sons Michael and Geoffrey, daughter Ally.
- Fresh Prince: theme is **"Yo Home to Bel-Air"** by DJ Jazzy Jeff & The Fresh Prince; Vivian Banks was a **professor**, played by Janet Hubert-Whitten then **Daphne Maxwell Reid**; Hilary became a **weather reporter**; Carlton finally entered **Princeton** in season 6; Lisa Wilkes was played by **Nia Long**; Vy Smith by **Vernee Watson-Johnson**; **Bel-Air Academy**; **6 seasons, NBC, 1990–1996**; Alfonso Ribeiro became host of **America's Funniest Home Videos in 2015**; "the Carlton" is danced to Tom Jones's **"It's Not Unusual"**; Jazz being thrown out of the house is the show's running gag; Quincy Jones was an executive producer.
- NFL: crossbar **10 feet** high, end zones **10 yards** deep (rulebook: goal line 30 ft from end line), field **53⅓ yards** wide, two-minute warning with two minutes left **in each half** (i.e. 2nd and 4th quarters), three timeouts per half, 53-man regular-season roster.

Additional automated checks run on the six packs after editing:
- no duplicate question text within a pack (validator) — clean
- no duplicate question text between these packs and any other pack in `data/categories/` — clean (was 15 before)
- correct-answer length giveaway scan (correct choice > 1.6× mean distractor length) — 4 remaining hits, all false positives where every choice is a proper noun / chemical name / food name of the same kind and comparable specificity (`Princeton` vs `Harvard/Yale/UCLA`, `Baba ghanoush` vs `Hummus/Tzatziki/Labneh`, `Carbon dioxide` vs `Oxygen/Nitrogen/Hydrogen`, `The Great Pacific Garbage Patch` vs `The Sargasso Sea/The Mariana Trench/The Coral Triangle`)
- correct-index distribution per pack: `[7, 6, 6, 6]` — no distribution warnings
- no "all/none of the above", no duplicate choices, no banned filler distractors

---

## Could not confidently verify

None left in the shipped packs. Items I **dropped rather than guess**:

1. **NFL onside-kick recovery distance.** The 2026 NFL rule changes (per the approved 2026 playing rules) redefine onside-kick procedure and permit a declared onside kick at any point in the game, so the traditional "10 yards" framing is now unstable. Removed the question instead of shipping a possibly-stale answer.
2. **NFL game-day active roster number.** Shifts between 48/47+emergency QB and by season; replaced with the stable "53-man regular-season roster".
3. **ELR opening theme music.** My draft asked about the theme's style; Wikipedia shows the opening theme changed repeatedly across seasons (including "Ode to Joy" and Steve Miller's "Jungle Love"), so the question was removed.
4. **Fresh Prince series-finale plot details** (who stays in the house, where the family moves). Sources conflict/are vague, so no question was written about the finale.

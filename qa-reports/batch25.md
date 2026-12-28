# Trivia Pack QA — Batch 25

Scope: `desserts.json`, `diary-of-a-wimpy-kid.json`, `dinosaurs.json`, `dog-man.json`, `drinks-coffee.json`, `encanto.json`
Dir: `/home/work/.openclaw/workspace/trivia-web/data/categories/`
Reviewed: 2026-12-29 · All 150 questions read and checked individually.

## Summary per pack

| Pack | Reviewed | Edited (any change) | Material rewrites | Deleted | Added |
|---|---|---|---|---|---|
| desserts | 25 | 22 | 17 | 0 | 0 |
| diary-of-a-wimpy-kid | 25 | 24 | 15 | 0 | 0 |
| dinosaurs | 25 | 25 | 25 | 0 | 0 |
| dog-man | 25 | 24 | 17 | 0 | 0 |
| drinks-coffee | 25 | 25 | 14 | 0 | 0 |
| encanto | 25 | 24 | 19 | 0 | 0 |
| **Total** | **150** | **144** | **107** | **0** | **0** |

No questions were deleted or added; every pack remains at 25 questions and all `id`s are preserved.

### Headline findings

1. **`dinosaurs.json` was systematically broken.** The `correct` index in the original file simply cycled
   `0,1,2,3,0,1,2,3…` down the pack without ever being matched to the right answer. **13 of 25 questions
   had the wrong choice marked correct** (e.g. "What does *dinosaur* mean in Greek?" marked *Giant bird*;
   "What dinosaur had three horns and a large frill?" marked *Parasaurolophus*; "What scientist studies
   dinosaurs?" marked *Geologist only*). It also contained 6 internal duplicate pairs and joke distractors
   ("A new ice cream", "A rock star"). The whole pack was rebuilt in place, ids preserved.
2. **Giveaway-length answers were widespread**, as the brief predicted. Most common forms: hedged answers
   ("Éclair or cream puff", "Pistachio or walnut", "The Encanto / the mountain town", "Chief, Li'l Petey, and
   others", "Argentinosaurus / large sauropods") and joke filler ("War"-style absurd outliers, e.g. "A shark",
   "A space station", "Broth", "Pirates"). All replaced with four parallel, plausible choices.
3. **Several questions had the answer embedded in the wording** ("Which frozen dessert is churned with more
   cream than ice milk?" → *Ice cream*; "What is the base spirit in a classic gin and tonic?" → *Gin*;
   "Which coffee roast is typically the lightest in color?" → *Light roast*). All rewritten.
4. **One genuine factual trap in `diary-of-a-wimpy-kid.json`** (wim-025) — see below.

## Material changes

### desserts.json (25 reviewed, 22 edited, 0 deleted, 0 added)

| qid | issue type | what changed |
|---|---|---|
| des-001 | giveaway length / q–answer mismatch | q asked "main flavor", answer was a full description. Now asks what flavours the custard → *Vanilla*, distractors Almond/Coffee/Rose water |
| des-003 | weak distractors | "Butter and flour"/"Yeast and milk" implausible → now four plausible baking mixtures |
| des-004 | answer embedded / hedged | "churned with more cream than ice milk" gave away *ice cream*. Replaced with dairy-free frozen dessert → *Sorbet* (sherbet = tempting near-miss) |
| des-005 | giveaway length | "A light baked dish that rises with beaten eggs" → now asks what makes a soufflé rise → *Beaten egg whites* |
| des-006 | absurd distractor | "Macaron shell only" removed; now *Molten chocolate lava cake* vs three real chocolate cakes |
| des-007 | absurd distractors | "A fried doughnut"/"A caramel apple" → now asks what "panna cotta" means → *Cooked cream* |
| des-008 | hedged answer / dup w/ des-025 | "Éclair or cream puff" → now defines *éclair* precisely (oblong choux, iced) |
| des-009 | giveaway + hedged | "Peanut only"/"Cashew only" and "Pistachio or walnut" → four parallel nut pairs → *Walnuts and pistachios* |
| des-010 | ambiguous / hedged | "Dulce de leche flan / key lime pie family" named two desserts → now "Key lime pie is traditionally made with sweetened condensed milk and which other key ingredient?" → *Egg yolks* |
| des-011 | nonsense answer / giveaway | answer was not an ingredient ("Less air and more flavoring…") → now asks how gelato differs → *churned more slowly, so it holds less air* |
| des-012 | weak distractors | "Shortbread finger"/"Gingerbread man" → *Macaron* vs Madeleine/Financier/Meringue nest |
| des-013 | absurd distractors | now asks what tops a crème caramel → *Liquid caramel* vs meringue/ganache/coulis |
| des-017 | implausible distractors | Matcha/Ube/Mint chip → "Which cheese forms the base of a New York cheesecake?" → *Cream cheese* vs ricotta/mascarpone/cottage |
| des-018 | **answer incorrect** | description "smooth chocolate fudge-like square often with nuts" was answered *Brownie*. Rewritten to the confection described → *Fudge* |
| des-019 | weak distractors | → four dessert-component descriptions → *A smooth strained fruit sauce* |
| des-020 | theme fit + giveaway | croissant is not a dessert and "Scone (usually denser)" was a hint → now asks what gives puff pastry its layers |
| des-022 | hedged answer / absurd distractors | "Panna cotta or jelly dessert" vs "Cookies"/"Bread" → replaced with *What is an English trifle?* |
| des-023 | weak distractor | "Honey and flour only" → four parallel pastes → *Ground almonds and sugar* |
| des-024 | off-type distractors | Tarte tatin/Baklava/Churros are not pies → now *Key lime pie* vs pumpkin/pecan/lemon meringue |
| des-025 | hedged answer / absurd distractors | "Cream puff / profiterole" vs "Baguette"/"Muffin" → *A small choux bun filled with cream* |

### diary-of-a-wimpy-kid.json (25 reviewed, 24 edited, 0 deleted, 0 added)

| qid | issue type | what changed |
|---|---|---|
| wim-003 | duplicate name leak | *Chirag* was a distractor here while being the answer to wim-019 → replaced with *Fregley*; all four now single first names so *Rowley* no longer stands out as the only full name |
| wim-006 | absurd distractors + giveaway length | "A recipe book"/"A car log"/"A sports almanac" → four parallel book types → *A handwritten journal with cartoons* |
| wim-010 | subjective / unverifiable | "What is Rowley's family like?" (answer "Kinder and more easygoing" — a judgement call, not a fact) → replaced with a verified fact: second book in the series → *Rodrick Rules* (2008) |
| wim-012 | absurd distractors | "A shark"/"Silent robot" → four personality descriptions → *Friendly and a bit naive* |
| wim-013 | off-theme + absurd | "What school subject/social life does Greg care about?" with "Grad school"/"Retirement" → four school-life goals → *Becoming popular at school* |
| wim-014 | giveaway length | correct answer was far longer → four parallel formats → *As diary entries with simple cartoons* |
| wim-015 | absurd distractors | "A space mission"/"A serious war" → four outcomes → *They backfire and make things worse* |
| wim-018 | absurd distractor | literal "None" was a choice → four outcomes → *The trips turn into a string of mishaps* |
| wim-020 | absurd distractors | "Space law"/"Car repair" → four subjects → *His school and family life* |
| wim-022 | absurd distractors / dup | "What is Rowley's family like?" with "Pirates"/"Aliens" → replaced with verified in-world fact: the yearbook comic by Greg and Rowley → *Zoo-Wee Mama!* |
| wim-023 | weak distractors | "A doctor"/"A teacher"/"A chef" → four parallel ambitions → *Rich and famous* (verified against book 1's opening) |
| wim-025 | **factual / ambiguity fix** | "What is the name of Greg's middle school?" → *Westmore Middle School* is correct **only for the films**; in the books the school is Larry Mack Junior Middle School (named in *No Brainer*, 2023). Reworded to "…in the Diary of a Wimpy Kid **films**?" and Larry Mack kept as a deliberate, fair distractor |
| wim-001/002/004/008/009/019/021/024 | minor wording | clarified question stems, replaced Dr. Seuss with Lincoln Peirce (comparable children's author), "Who is Chirag?" → "Who is Chirag Gupta?" |

### dinosaurs.json (25 reviewed, 25 edited, 0 deleted, 0 added)

| qid | issue type | what changed |
|---|---|---|
| din-001 | **answer incorrect** | marked *Giant bird*; correct is *Terrible lizard*. Q reworded to "traditional English translation of the Greek roots" (NHM/Merriam-Webster note Owen meant "fearfully great", so "traditionally" keeps it unambiguous) |
| din-002 | **answer incorrect** | marked *Jurassic only*; correct is *Mesozoic Era* |
| din-004 | **answer incorrect** | marked *Parasaurolophus*; correct is *Triceratops* |
| din-006 | **answer incorrect** | marked *Dimetrodon*; correct is *Pterosaur*. Rewritten as a classification question (pterosaurs = separate group of flying reptiles) so it can't be confused with Archaeopteryx |
| din-007 | **answer incorrect** | marked *Late Devonian*; correct is *Cretaceous-Paleogene* |
| din-008 | **answer incorrect** + dup | marked *T. rex*; correct is *Brachiosaurus*. Rewritten around the "arm lizard" etymology so it no longer duplicates din-017 |
| din-009 | duplicate | rewrote to the sail-backed predator → *Spinosaurus* (vs Carcharodontosaurus/Giganotosaurus/Suchomimus) |
| din-010 | **answer incorrect** | marked *Triceratops*; correct is *Plesiosaur*. Rewritten as "What were plesiosaurs?" → *Marine reptiles, not dinosaurs* |
| din-011 | giveaway / wording | → footprints, nests and droppings = *Trace fossils* vs body/index/living fossils |
| din-012 | **answer incorrect** | marked *Geologist only*; correct is *Paleontologist* |
| din-014 | **answer incorrect** | marked *Diplodocus*; correct is *Velociraptor* ("swift thief" verified) |
| din-016 | **answer incorrect** + absurd distractors | marked *The Stone Age*; correct is the Mesozoic. "Bronze Age"/"Ice Age"/"Stone Age" replaced with real period triplets |
| din-017 | hedged answer + dup | "Brontosaurus / Apatosaurus" → now asks about the 2015 reinstatement → *Brontosaurus* |
| din-018 | **answer incorrect** + dup | marked *Velociraptor* for "three horns"; duplicated din-004 → replaced with tail-club question → *Ankylosaurus* |
| din-019 | duplicate | duplicated din-005 → replaced with skull-dome question → *Pachycephalosaurus* |
| din-020 | **answer incorrect** + dup | marked *Old bone*; duplicated din-001 → replaced with "surviving lineage" → *Birds* |
| din-021 | absurd distractors + dup | "A new ice cream"/"Humans" and duplicated din-007 → replaced with impact site → *The Chicxulub crater in Mexico* |
| din-022 | **answer incorrect** + giveaway + dup | marked *A rock star*; duplicated din-012; answer was 5× longer than distractors → replaced with dating-method question → *Radiometric dating* |
| din-023 | giveaway length / absurd distractors | → best-preservation condition → *Rapid burial in fine sediment* |
| din-024 | hedged / time-sensitive | "What was the largest land dinosaur?" → *Argentinosaurus / large sauropods*. Superlatives shift with new finds (Patagotitan etc.), so reframed to the stable, verified claim → *Sauropods* |
| din-025 | awkward / giveaway | "Were dinosaurs reptiles?" → now "What does 'non-avian dinosaur' mean?" → *A dinosaur other than a bird* |

### dog-man.json (25 reviewed, 24 edited, 0 deleted, 0 added)

| qid | issue type | what changed |
|---|---|---|
| dgn-003 | hedged answer + absurd distractors | "Chief, Li'l Petey, and others" vs "Robots"/"Sharks" → replaced with verified fact → *Molly* (telekinetic baby frog) |
| dgn-004 | hedged answer | "A cat kid / young cat character" → four in-world character types → *A kind kitten cloned from Petey* |
| dgn-005 | vague / giveaway | "Comics, drawings, and funny chapters" → verified in-world publisher → *Tree-House Comix* |
| dgn-006 | duplicate | duplicated dgn-025 (Dog Man's job) → replaced with *Cat Kid* |
| dgn-007 | hedged + duplicate | "Petey the Cat (sometimes)" duplicated dgn-011/018 → replaced with verified acronym → *Fuzzy Little Evil Animal Squad* |
| dgn-008 | subjective / giveaway | "What is the tone of Dog Man?" → "Silly and good-hearted" → replaced with the verified cover tagline → *Part dog, part man, all hero* |
| dgn-009 | **off-theme** | asked about Captain Underpants, not Dog Man → replaced with *80-HD* |
| dgn-011 | duplicate | duplicated dgn-018 → replaced with Petey's character arc |
| dgn-012 | duplicate | duplicated dgn-017 → replaced with *Zuzu* (Sarah Hatoff's poodle) |
| dgn-013 | absurd distractors | "All cat"/"All robot"/"All fish" → four parallel descriptions incl. the tempting "man's head on a dog's body" |
| dgn-015 | vague / giveaway | "Kid-friendly puns and slapstick" → replaced with *Flippy* (telekinetic cyborg fish) |
| dgn-018 | answer embedded | "Who is the evil cat villain?" → *Petey the Cat*. Now quotes the book's own phrase "the world's most evilest cat" and the answer is just *Petey* |
| dgn-020 | reverse-giveaway | correct answer "Dog Man" was far shorter than the three real full titles → rephrased so all four are short titles: "Which of these Dog Man books was published first?" |
| dgn-021 | vague + absurd distractors | "Bones and being a good cop" vs "Homework"/"Cats" → replaced with the verified origin story |
| dgn-022 | **off-theme** | "What other series did Dav Pilkey create?" → replaced with *The Supa Buddies* |
| dgn-023 | **off-theme** + dup | "hero in underwear" duplicated dgn-009's Captain Underpants theme → replaced with *The Bark Knight* |
| dgn-025 | duplicate | duplicated dgn-006 → replaced with *Big Jim* |
| dgn-010/014/016/017/019 | choice quality | parallel, in-universe distractors (e.g. Sarah Hatoff vs Zuzu/Li'l Petey/Molly; Chief vs Petey/Big Jim/Grampa) |

### drinks-coffee.json (25 reviewed, 25 edited, 0 deleted, 0 added)

| qid | issue type | what changed |
|---|---|---|
| drk-002 | absurd distractor | "Tea with lemon" → four coffee preparations → *Espresso diluted with hot water* |
| drk-006 | absurd distractor | "Iced tea with milk" → four parallel drinks → *Espresso with a large amount of steamed milk* |
| drk-007 | **ambiguity** | "originally marketed as a patent medicine" → *Coca-Cola*, but Dr Pepper was also sold as a patent medicine in the 1880s, so two answers were defensible. Rewritten to name Pemberton and 1886 → unambiguous |
| drk-008 | giveaway length / odd framing | "main alcohol in most vodkas?" → answer was a long phrase. Now *Which alcohol is the drinkable intoxicant in beer, wine, and spirits?* → *Ethanol* vs methanol/isopropanol/glycerol |
| drk-010 | **answer embedded** | "What is the base spirit in a classic gin and tonic?" → *Gin*. Replaced with the legal definition → *Juniper* vs three other real gin botanicals |
| drk-012 | weak distractors | "Instant coffee crystals"/"A blend of ten countries" → four parallel readings → *It comes from one farm, region, or country* |
| drk-015 | vague premise | "Which Mexican beer style is often served with a lime wedge?" → now *Corona and Modelo Especial are examples of which style of beer?* → *Pale lager* |
| drk-016 | q–answer mismatch | asked for the "primary flavoring", answer named black tea + spices → now *What is added to black tea to make masala chai?* → *A blend of warming spices* |
| drk-017 | **answer embedded** | "Which coffee roast is typically the lightest in color?" → *Light roast*. Replaced with the dark end → *French roast* vs three real lighter roasts |
| drk-018 | vague + absurd distractor | "A milk steam" → now *What is a traditional Greek frappé made from?* → *Shaken instant coffee* |
| drk-020 | q–answer mismatch + dup | asked about "ratio of espresso shots", answer described milk/foam; duplicated drk-001 → replaced with *What is a ristretto?* (lungo used as the tempting distractor) |
| drk-021 | absurd distractors | "Tap water only"/"Broth" → replaced with quinine question → *Tonic water* |
| drk-022 | awkward + dup | "What is cold brew coffee usually served as?" duplicated drk-003 → now *How does cold brew differ from ordinary iced coffee?* |
| drk-023 | giveaway wording | "Coffea canephora **only**"/"liberica **only**" → four clean species names → *Arabica* |
| drk-001/003/004/005/009/011/013/014/019/024/025 | minor wording | stems clarified ("traditional tea" → "true tea", "caffe latte", etc.); answers and indices were already correct |

### encanto.json (25 reviewed, 24 edited, 0 deleted, 0 added)

| qid | issue type | what changed |
|---|---|---|
| enc-003 | hedged answer / giveaway | "None at first / she is special another way" → four parallel explanations → *She never received a magical gift* |
| enc-005 | hedged answer | "Making flowers / plants" → four parallel gift descriptions → *She can make plants and flowers grow* |
| enc-006 | absurd distractors | "A dancer"/"A baker"/"A pilot" → replaced with *What object holds the magic behind the Madrigal miracle?* → *A miracle candle* |
| enc-007 | absurd distractors + dup | Corona/Radiator Springs/Arendelle, and duplicated enc-025's town question → replaced with *Pedro* (Abuela Alma's husband) vs Félix/Agustín/Mariano |
| enc-008 | absurd distractors | "Win a race"/"Build a car" → four parallel goals → *Save the family's magic and Casita* |
| enc-011 | weak distractors | correct answer was obvious because distractors were non-Encanto songs → now the verified chart fact: *…reached number one on the US Billboard Hot 100 in 2022?* → *"We Don't Talk About Bruno"* |
| enc-012 | absurd distractors | "A chef"/"A dog"/"A coach" → four parallel explanations → *His visions often predicted trouble* |
| enc-013 | hedged answer | "Everything / super hearing" → four parallel gift descriptions → *She can hear sounds from far away* |
| enc-015 | vague + absurd distractors | "The family must figure it out together" vs "The house flies"/"Everyone sleeps" → four concrete events → *Cracks spread through the house* |
| enc-016 | vague + absurd distractors | "Helping everyone / being caring" vs "Fighting dragons"/"Doctor only" → replaced with a verified fact → *Julieta* (heals with her cooking) |
| enc-017 | subjective / absurd distractors | "What do the magical gifts represent?" → replaced with *Antonio*'s gift → *The ability to speak with animals* |
| enc-018 | answer embedded | "What does the house do?" → "It is alive and helps the family (Casita)" → now *How does Casita help…?* → *It moves its own tiles, doors, and shutters* |
| enc-021 | subjective | "What must Mirabel learn?" → replaced with a verifiable plot fact → *Antonio* |
| enc-022 | duplicate | duplicated enc-002 (Madrigal name) → replaced with *Who wrote the songs for Encanto?* → *Lin-Manuel Miranda* |
| enc-024 | ambiguous wording | "What song do **the sisters** sing about perfection and change?" was vague (Luisa's song also fits "pressure") → now names Isabela and Mirabel → *"What Else Can I Do?"* |
| enc-025 | hedged answer | "The Encanto / the mountain town" → four parallel place names → *The Encanto* |
| enc-004/009/014/019/020/023 | choice quality | distractors upgraded to other real Madrigal gifts / Encanto songs / neighbouring countries |
| enc-001/002/010 | minor wording | "The Rivieras" → "The Rivera family"; stems clarified |

## Verification performed (web)

Facts checked against external sources rather than assumed:
- "dinosaur" etymology — NHM London and Merriam-Webster (both note Owen's intended "fearfully great", hence the "traditionally" wording).
- Largest land animals are sauropods/titanosaurs (NHM, Britannica, Proc. Royal Society B) → din-024 rewritten to avoid a shifting superlative.
- *Velociraptor* = "swift thief", feathered, Late Cretaceous (J. Vert. Paleontol. centenary review; *Science* 2007 quill knobs).
- Greg Heffley's school: **books = Larry Mack Junior Middle School**, **films = Westmore Middle School** (Wimpy Kid Wiki / TV Tropes) → wim-025 disambiguated.
- Book order: *Diary of a Wimpy Kid* (2007), *Rodrick Rules* (2008), *The Last Straw* (2009), *Dog Days* (2009) → wim-010.
- Greg's "rich and famous" ambition and the journal-not-diary opening (ABC News excerpt / full text of book 1).
- "Zoo-Wee Mama!" as Greg and Rowley's yearbook strip (Wimpy Kid Wiki).
- Dog Man cast: Zuzu = Sarah Hatoff's poodle, Molly = telekinetic baby frog and Li'l Petey's best friend, 80-HD, Big Jim, Flippy, Grampa, F.L.E.A.S. = "Fuzzy Little Evil Animal Squad", "Part dog, part man, ALL HERO", Supa Buddies, The Bark Knight, Cat Kid, origin story (Scholastic educator packs + Wikipedia + archived book text).
- George and Harold create Dog Man through "Tree House Comix" in-universe (Scholastic's own Planet Pilkey character page + Wikipedia).
- Encanto: community called "the Encanto" in the mountains of Colombia; town unnamed (Disney Animation, D23, Wikipedia). Miracle candle is Alma's; Pedro's death triggers the miracle. Bruno's ritual = sand circle + burning leaves (published screenplay). "We Don't Talk About Bruno" reached No. 1 on the Billboard Hot 100 in Feb 2022 (Billboard, Variety).

## Not confidently verified / residual risk

- **wim-024** "The Cheese Touch" — extremely well known but I did not pull a dedicated source; left as-is (high confidence).
- **wim-021** "Cute but sly and spoiled" and **wim-012** "Friendly and a bit naive" are characterisations rather than hard facts. I reworded them to the consensus portrayal, but they are the least "quiz-tight" items in the batch. Verified only against general series descriptions, not a specific citation.
- **dgn-014** (George and Harold credited as in-universe creators) is solidly sourced, but the credit is presented differently across individual books — I phrased it as "credited with creating the comics within the Dog Man stories", which holds.
- **dgn-005** "Tree-House Comix" is a hyphenation/styling that varies in sources ("Tree House Comix" on Scholastic's page vs "Tree-House Comix" on book title pages). Both spellings appear; a player typing it isn't an issue since it's multiple choice, but note the variance.
- **din-013** "first bird" for Archaeopteryx is a popular label, not a strict taxonomic statement (it is a Late Jurassic avialan). The question says "often called", which keeps it defensible.
- **din-022** radiometric dating is the standard answer, but I phrased it "radioactive decay in volcanic ash" to keep it unambiguous versus radiocarbon dating (which cannot reach Mesozoic ages).
- No question in this batch was left with a known-wrong answer.

## Validator

`node /home/work/.openclaw/workspace/trivia-web/scripts/validate-packs.js`
→ `OK: 161 packs, 5566 questions validated (0 warning(s))`

Also ran an additional local scan across the six packs: no question missing a `?`, none with ≠4 choices,
no duplicate choices within a question, no "all/none of the above", no "which of the following", no
remaining correct-answer length outliers, no within-pack duplicate questions, and correct-index
distribution now balanced in all six packs (no index used fewer than 3 times).

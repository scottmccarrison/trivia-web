# QA Batch 20 — Trivia Pack Report

Packs owned/reviewed: `superheroes.json`, `celebrities.json`, `frozen.json`, `toy-story.json`, `ancient-civilizations.json`, `animals.json`
Repo: `/home/work/.openclaw/workspace/trivia-web/data/categories/`
Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (0 warning(s))**

## Per-pack totals

| pack | reviewed | materially edited | reordered only | deleted | added |
|---|---|---|---|---|---|
| superheroes | 30 | 8 | 15 | 0 | 0 |
| celebrities | 29 | 19 | 6 | 0 | 0 |
| frozen | 27 | 24 | 3 | 0 | 0 |
| toy-story | 27 | 26 | 0 | 0 | 0 |
| ancient-civilizations | 26 | 17 | 8 | 0 | 0 |
| animals | 26 | 14 | 6 | 0 | 0 |
| **total** | **165** | **108** | **38** | **0** | **0** |

No questions were deleted or added; all packs remain within the 25–80 range and all question ids are preserved.
"Reordered only" = the four choices were left as-is but rotated so the correct answer is not always in the same slot (the correct index was previously clustered at 0/1 in several packs, which is itself a giveaway pattern). No answer text changed in those items.

## Material change log

| pack | qid | issue type | what I changed |
|---|---|---|---|
| superheroes | sh-005 | choice quality (joke outlier, weak answer) | "Alfred"/"Edwin"/"Pennyworth the Younger" → "Alfred Pennyworth", "Edwin Jarvis", "Jarvis Pennyworth", "Lucius Fox" |
| superheroes | sh-012 | style/clarity | "at a major city newspaper" → "at the Daily Planet" |
| superheroes | sh-015 | ambiguity | distractor "Lasso of Hestia" (a real alternate name for the same lasso in the New 52) replaced with "Lasso of Persuasion"; added "Lasso of Athena" |
| superheroes | sh-017 | style | dropped unnecessary "in the Marvel Cinematic Universe" qualifier |
| superheroes | sh-019 | choice quality ("Hogwarts" outlier) | distractors → Avengers Academy / Kamar-Taj / Baxter Building |
| superheroes | sh-026 | answer embedded in question | "wall-crawling hero … with spider powers" → "Which of these Marvel heroes is known for swinging between New York skyscrapers?"; distractors now Daredevil/Moon Knight/Luke Cage |
| superheroes | sh-029 | duplicate within pack (sh-006 already resolved to The Flash) | rewritten to "What is the real name of the Reverse-Flash, archenemy of Barry Allen?" → Eobard Thawne |
| superheroes | sh-030 | answer embedded ("Amazon … lasso") | rewritten to "Which DC superhero first appeared in 1941 in 'All Star Comics' issue 8?" → Wonder Woman |
| celebrities | cel-002 | **wrong answer key** | `correct` pointed at "Lin-Manuel Marquez"; fixed to Lin-Manuel Miranda, distractor replaced with "Jonathan Larson"; wording tidied |
| celebrities | cel-003 | ambiguity (Carson *and* Leno hosted "for decades") | "hosted The Tonight Show from 1962 to 1992?" |
| celebrities | cel-004 | style | "famous for 'Planet Earth'" → "famous for presenting 'Planet Earth'" |
| celebrities | cel-005 | **wrong answer key** | `correct` pointed at Bill Gates; fixed to Richard Branson, question reworded |
| celebrities | cel-008 | off-theme (film title, no celebrity) | replaced with "Which actress played Princess Leia in the original 'Star Wars' trilogy?" → Carrie Fisher |
| celebrities | cel-010 | verified correct | confirmed Sarandon/pneumonia = Rocky Horror (Guardian, Vanity Fair interviews); wording tidied only |
| celebrities | cel-011 | ambiguity (John Candy was cast in Ghostbusters but never appeared; Home Alone is defensible for casual players) | replaced with "Which comedian and actor starred in 'Planes, Trains and Automobiles' and 'Uncle Buck'?" → John Candy |
| celebrities | cel-012 | choice quality (joke distractors "Cough Fi"/"Spear Mint"/"Mister E") | replaced with "Which comedian created and starred as Austin Powers?" → Mike Myers |
| celebrities | cel-013 | vague + off-theme ("improved box office results" — domestic vs worldwide undefined) | replaced with "Which singer released the best-selling album 'Thriller' in 1982?" → Michael Jackson |
| celebrities | cel-014 | giveaway layout (only actor name among three character names) + very obscure | replaced with "Which actor played the title role in the 1992 horror film 'Candyman'?" → Tony Todd, distractors Robert Englund/Kane Hodder/Doug Bradley |
| celebrities | cel-015 | typo in distractor | "Another Bites the Dust" → "Another One Bites the Dust" (answer "Don't Stop Me Now" verified) |
| celebrities | cel-016 | distractor quality | "Steven"/"Bryce" → "Belmont"/"Bryce" (Belmont was Bogart's father's name) |
| celebrities | cel-019 | style | moved quotes so the character name is not inside quotation marks |
| celebrities | cel-023 | accuracy of wording | "during the Cairo chase" → "during filming in Tunisia" (the Cairo sequence was shot in Tunisia) |
| celebrities | cel-024 | off-theme (character, not celebrity) | "Which actor played Inspector Harry Callahan in 'Dirty Harry'…?" → Clint Eastwood |
| celebrities | cel-026 | off-theme + joke distractor ("Actual Live Birds Singing") | replaced with "Which actor played the former superhero star in 'Birdman'?" → Michael Keaton |
| celebrities | cel-027 | off-theme (character surname) | replaced with "Which actress played Dorothy in the 1939 film 'The Wizard of Oz'?" → Judy Garland |
| celebrities | cel-028 | mojibake in distractors | "Alfonso Cuarn" → "Alfonso Cuarón", "Alejandro Gonzlez Irritu" → "Alejandro González Iñárritu", "Guillermo Del Toro" → "Guillermo del Toro" |
| celebrities | cel-029 | style | fixed broken quotation marks ("National Treasure?") |
| frozen | frz-001 | clarity | "Who is the queen with ice powers?" → "In Disney's 'Frozen', which queen has ice powers?" |
| frozen | frz-002 | choice quality (Elsa offered as her own sister's name) | distractors → Iduna / Gerda / Bulda (all female Frozen names) |
| frozen | frz-003 | clarity | "What is the kingdom called?" → "…the kingdom where Anna and Elsa grow up?" |
| frozen | frz-004 | giveaway ("To bring Elsa back / find Elsa") + absurd distractors | rewritten: four parallel goals, answer "Bring Elsa home" |
| frozen | frz-005 | choice quality (Baker/Doctor/Pilot filler) | distractors → Blacksmith / Fisherman / Ship's captain |
| frozen | frz-007 | clarity | added "brought to life by Elsa's magic" |
| frozen | frz-008 | distractor quality | Flying/Invisibility → "Water magic"/"Wind magic" (genuinely tempting given Frozen II) |
| frozen | frz-009 | ambiguity (Elsa has signature songs in both films) | "…the signature song Elsa sings in the first 'Frozen' film?"; distractors now all Frozen songs |
| frozen | frz-010 | choice quality (Kristoff/Olaf/Sven as "villain" filler) | distractors → Duke of Weselton / King Runeard / Marshmallow |
| frozen | frz-013 | giveaway ("Magic / healing and advice") + absurd distractors | rewritten to the concrete event: "They heal her and change her memories" |
| frozen | frz-014 | giveaway ("A palace / ice structures") | "What does Elsa build in the mountains during 'Let It Go'?" → "An ice palace" |
| frozen | frz-015 | nonsense distractors ("Summer beach", "Spring picnic") | rewritten: "What does Elsa accidentally plunge Arendelle into on her coronation day?" → "An eternal winter" |
| frozen | frz-016 | clarity | "Who does Anna become engaged to on the night of the coronation?" |
| frozen | frz-017 | giveaway ("Best friend / reindeer companion") + absurd distractors | replaced with a distinct question: Kristoff's solo song in Frozen II = "Lost in the Woods" (web-verified) |
| frozen | frz-018 | choice quality (dragon/shark/tornado filler) | rewritten: "Why does Elsa shut Anna out as the two sisters grow up?" → "To hide and control her powers" |
| frozen | frz-019 | choice quality ("Ice Cold", "Snow Day") | distractors → Frozen Forever / The Snow Queen / Frozen: Winter Magic |
| frozen | frz-020 | answer embedded in question | "…sings to ask Elsa to build a snowman" → "…the song young Anna sings outside Elsa's door?" |
| frozen | frz-022 | answer embedded ("enchanted forest" in question and answer) | "which forest is hidden behind a wall of magical mist?" |
| frozen | frz-023 | answer embedded + giveaway ("The Nokk (water spirit)") | "who or what is the Nokk?" → "A water spirit in the form of a horse"; distractors now the other elemental spirits |
| frozen | frz-024 | wording + distractor quality ("The Olympus") | "what is the name of the people living in the enchanted forest?" → The Northuldra; distractors Arendellians/Atlanteans/Southern Isles |
| frozen | frz-025 | distractor quality + near-duplicate options | distractors → Show Yourself / The Next Right Thing / Some Things Never Change |
| frozen | frz-026 | clarity | reworded; distractors made parallel Frozen songs |
| frozen | frz-027 | absurd distractors ("Quit", "Hide", "Sleep") | "What is Kristoff hoping to do throughout 'Frozen II'?" → Propose to Anna |
| toy-story | toy-001 | giveaway ("Andy's favorite cowboy toy / leader") + weak distractor (Buzz) | "Who is the leader of Andy's toys before Buzz Lightyear arrives?" → Woody; distractors Hamm/Slinky Dog/Mr. Potato Head |
| toy-story | toy-003 | joke distractor ("A potato") | distractors → cowboy doll / dinosaur figure / porcelain doll |
| toy-story | toy-004 | giveaway (only answer had detail) | "What kind of toy is Rex?" → "A green dinosaur"; distractors are other Toy Story toys |
| toy-story | toy-005 | absurd distractors (Flying/Swimming/Singing) | distractors → pull-string voice box / pop-out wings / wind-up key |
| toy-story | toy-006 | clarity | "…the boy next door who destroys toys?" |
| toy-story | toy-007 | clarity | "…the boy who owns the toys in the first 'Toy Story'?" |
| toy-story | toy-008 | answer embedded (only Toy Story title in list) | "Which 'Toy Story' film takes place largely in a daycare center?" (all four films now offered) |
| toy-story | toy-009 | giveaway ("A yodeling cowgirl toy") | distractors → space ranger / porcelain doll / troll doll |
| toy-story | toy-010 | answer embedded ("Woody's toy horse") | "What kind of toy is Bullseye?" → A horse; distractors dog/dinosaur/penguin (Slinky, Rex, Wheezy) |
| toy-story | toy-011 | absurd distractors (chef/doctor) | distractors → real sheriff / real soldier / real pilot |
| toy-story | toy-012 | style | quotation marks around film titles |
| toy-story | toy-013 | weak distractors (rocket/school/museum) | distractors now other Toy Story locations |
| toy-story | toy-014 | giveaway ("…bear in Toy Story 3") | distractors → ventriloquist dummy / porcelain clown / wind-up monkey (Lotso's actual henchmen) |
| toy-story | toy-015 | giveaway ("Craft supplies / spork") + absurd distractors (gold/ice/stone) | "A plastic spork and craft supplies" vs three other plausible junk-toy builds |
| toy-story | toy-016 | giveaway ("Being trash vs a toy") | "What does Forky keep trying to do…?" → "Throw himself away as trash" |
| toy-story | toy-017 | nonsense question + absurd distractors | "Where do the three-eyed little green aliens…come from?" → "A claw machine at Pizza Planet" |
| toy-story | toy-018 | style | quotation marks around "Toy Story" |
| toy-story | toy-019 | awkward wording ("wing feature") | "What pops out of the back of a Buzz Lightyear toy when his button is pressed?" → Wings; distractors parachute/laser sword/jet pack |
| toy-story | toy-020 | style | quotation marks |
| toy-story | toy-021 | vague/ambiguous answer ("The daycare toys and friends") | replaced with "Who is the baby-faced doll who acts as Lotso's enforcer at Sunnyside?" → Big Baby |
| toy-story | toy-022 | giveaway (only claw-related option) | "Which phrase do the three-eyed aliens repeat?" → "The Claw is our master", distractors are other real Toy Story lines |
| toy-story | toy-023 | choice quality (villain/chef/pilot filler) | "How has Bo Peep changed…in 'Toy Story 4'?" → "She is a confident lost toy" |
| toy-story | toy-024 | absurd distractors (boat/plant/rock) | "What does Gabby Gabby want from Woody?" → "His working voice box"; distractors hat/pull-string/place in Bonnie's room |
| toy-story | toy-025 | weak distractors (nurse/chef/farmer) + long answer | "What kind of toy is Duke Caboom?" → "A Canadian stuntman"; distractors circus acrobat/knight/deep-sea diver |
| toy-story | toy-026 | absurd distractors (Quit/Hide/Sleep) | "What motivates Woody throughout the films?" → "Loyalty to his kid and the other toys" |
| toy-story | toy-027 | nonsense question + answer embedded ("Spanish Buzz mode") | "What happens when Buzz is reset to a different language setting in 'Toy Story 3'?" → "He switches into Spanish mode" |
| ancient-civilizations | acv-003 | distractor quality ("Alphabet" too vague) | "Alphabet" → "Demotic" |
| ancient-civilizations | acv-004 | clarity | "Which ancient Roman city was buried by Mount Vesuvius in 79 AD?" |
| ancient-civilizations | acv-005 | clarity/spelling | "in the harbour of Alexandria" → "in the harbor of Alexandria" |
| ancient-civilizations | acv-010 | wording | "What ancient writing used pictures and was used in Egypt?" → "Which picture-based writing system was used in ancient Egypt?" |
| ancient-civilizations | acv-011 | wording | "Which ancient civilization developed democracy in the city of Athens?" |
| ancient-civilizations | acv-012 | giveaway ("Roman roads such as the Appian Way") | "What was the earliest and most famous of the great Roman roads, begun in 312 BC?" → The Appian Way |
| ancient-civilizations | acv-014 | precision (Sparta arrived late, so "defeated Persia at Marathon" is fine but wording tightened) | "Which Greek city-state led the victory over Persia at Marathon in 490 BC?" |
| ancient-civilizations | acv-016 | distractor quality (Amazon/Danube weak) | distractors → Tigris / Yellow River / Indus |
| ancient-civilizations | acv-017 | duplicate within pack (also answered "The Greeks") | replaced with "Which ancient civilization carved the colossal stone heads…?" → The Olmec |
| ancient-civilizations | acv-019 | absurd distractor ("The pyramid") | → "The amphitheater", "The baths", "The temple" |
| ancient-civilizations | acv-020 | **ambiguous — two defensible answers** (Egyptians and Romans both used 365-day calendars) | replaced with "Which ancient Mesopotamian city had gates decorated with blue glazed bricks and animals?" → Babylon (Ishtar Gate) |
| ancient-civilizations | acv-021 | giveaway answer + absurd distractors (doctor/pilot/chef) + off-theme definition question | replaced with "Which ancient library in Egypt was one of the largest collections of scrolls in the ancient world?" → Library of Alexandria |
| ancient-civilizations | acv-022 | duplicate within pack (cuneiform answered in acv-003) | replaced with "Which ancient people left behind the still undeciphered script known as Linear A?" → The Minoans |
| ancient-civilizations | acv-023 | duplicate within pack (Machu Picchu/Inca answered in acv-006) | replaced with "What was the capital city of the Inca Empire?" → Cusco |
| ancient-civilizations | acv-024 | duplicate within pack (Phoenician seafarers + alphabet = acv-013) | replaced with "Which ancient civilization built the planned brick city of Mohenjo-daro?" → Indus Valley |
| ancient-civilizations | acv-025 | duplicate within pack (Egyptian picture writing = acv-010) | replaced with "Which Egyptian pharaoh's tomb was discovered almost intact…in 1922?" → Tutankhamun |
| ancient-civilizations | acv-026 | duplicate within pack (Vesuvius/Pompeii = acv-004) | replaced with "Which Roman city, buried alongside Pompeii…lay closer to the volcano?" → Herculaneum |
| animals | ani-004 | **wrong answer key** | `correct` pointed at Koala; fixed to Platypus |
| animals | ani-006 | **wrong answer key** + embedded answer | `correct` pointed at Cassowary; fixed to Ostrich, question reworded to "What is the tallest living species of bird?" |
| animals | ani-007 | **wrong answer key** | `correct` pointed at Herd; fixed to Pride |
| animals | ani-008 | **wrong answer key** | `correct` pointed at Giraffe; fixed to African elephant |
| animals | ani-010 | **wrong answer key** | `correct` pointed at Cub; fixed to Joey |
| animals | ani-012 | **wrong answer key** | `correct` pointed at Gecko; fixed to Chameleon |
| animals | ani-014 | **wrong answer key** | `correct` pointed at Hammerhead shark; fixed to Whale shark |
| animals | ani-016 | **wrong answer key** + off-kind distractor (Sloth is not a marsupial) | fixed to Koala; distractors → Quokka / Wombat / Possum |
| animals | ani-018 | **wrong answer key** | `correct` pointed at Parliament (owls); fixed to Murder, distractors now all collective nouns (Parliament/Gaggle/Charm) |
| animals | ani-020 | **wrong answer key** | `correct` pointed at Carnivore; fixed to Omnivore |
| animals | ani-022 | **wrong answer key** + random distractor (Tiger) | fixed to Bat; question now specifies "mammal … catch flying insects in the dark"; distractor Tiger → Dolphin (echolocates but not insects/dark) |
| animals | ani-024 | **wrong answer key** | `correct` pointed at Calf; fixed to Kitten |
| animals | ani-025 | absurd distractors (Rhinoceros/Elephant/Giraffe) | distractors now plausible folk-etymology translations (Water pig / Marsh ox / Mud donkey) |
| animals | ani-026 | duplicate within pack (fastest land animal = ani-001) + **wrong answer key** (`correct` pointed at "The horse") | replaced with "Which is the fastest bird, able to exceed 300 km/h in a hunting dive?" → The peregrine falcon |

## Verification performed

Web-verified (mimo_web_search): Susan Sarandon's pneumonia during *The Rocky Horror Picture Show* (Guardian oral history + Sarandon's own interviews); "Don't Stop Me Now" in the final fight of *Hardcore Henry* (Wikipedia + multiple soundtrack guides); Zeppo Marx's final film = *Duck Soup* (Britannica, AFI, Wikipedia); Bombardier Billy Wells as the Rank gongman (Wikipedia, Independent); Humphrey **DeForest** Bogart (Britannica, Bogart Estate); Harrison Ford's dysentery during the Tunisian shoot of *Raiders of the Lost Ark* (Ford's Reddit AMA, ET, Wikipedia); "Lost in the Woods" is Kristoff's solo from **Frozen II**, 2019 (Wikipedia, Vanity Fair) — this last check caught and corrected an error I introduced in my own first pass of frz-017.

Everything else (superheroes, ancient civilizations, most of animals/frozen/toy-story) was checked against established reference knowledge; all corrected facts are standard, uncontested trivia.

## Questions I could not confidently verify

- **cel-012 (original)** "the fictional retro-mod band starring Austin Powers as the lead vocalist" → "Ming Tea". I believe "Ming Tea" is correct (the band that plays the Austin Powers theme), but I could not confirm it with a source within this session, so rather than ship an unverified answer I replaced the question with a verifiable one (Mike Myers created/starred as Austin Powers).
- **cel-014 (original)** "Who voices the Devil on Devil's Flight in *Final Destination 3*?" → Tony Todd. The answer key was probably right but unverified, and the choices mixed one actor with three character names (giveaway), so it was replaced with a verifiable Candyman/Tony Todd question.
- **cel-013 (original)** "Which movie sequel had improved box office results compared to its original film?" → *Toy Story 2*. Broadly true, but "box office results" is ambiguous (domestic vs worldwide vs inflation-adjusted) and I could not source a single unambiguous framing; replaced with a time-stable celebrity question.
- **cel-025** (Bombardier Billy Wells) is confirmed correct but is extremely obscure/non-international; I kept it because it is accurate and the distractors are plausible contemporary boxers, but it is the hardest question in the celebrities pack.

## Notes for the coordinator

- `animals.json` was the worst offender: **13 of 26 questions had the `correct` index pointing at the wrong choice** (e.g. platypus question keyed to "Koala", largest land animal keyed to "Giraffe", baby kangaroo keyed to "Cub"). All fixed.
- `celebrities.json` contained two outright wrong answer keys (cel-002 Hamilton, cel-005 Virgin) and several scraped, poorly worded movie-plot questions that were re-pointed at people to fit the pack theme.
- `frozen.json` and `toy-story.json` were factually fine but had systematic giveaway patterns (slash answers like "A palace / ice structures", joke filler like "To be a rock", "Sleep", "A potato") — almost every question was rewritten for parallel, tempting distractors.
- 38 further questions across the six packs had their choice order rotated so the correct answer is spread across indices 0–3 instead of clustering; no answer text changed in those.

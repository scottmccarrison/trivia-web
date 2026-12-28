# Trivia Pack QA — batch 35

Packs: us-landmarks, vehicles, vietnam-war, war-of-1812, weather, wine-beer
Validator (`trivia-web/scripts/validate-packs.js`): **OK — 161 packs, 5566 questions validated (6 warnings)**.
None of the 6 remaining warnings are in my packs (they are pre-existing in space, soccer, tennis, ted-lasso ×2, the-big-bang-theory, owned by other batches). My six packs emit **0 warnings** — correct-index distribution rebalanced in all six.

Backups of the pre-edit files: `.openclaw/tmp/qa/backup35/`. Build script used: `.openclaw/tmp/qa/build35.py`.

## Summary per pack

| Pack | Reviewed | Edited | Deleted | Added (replacements in place, ids kept) |
|---|---|---|---|---|
| us-landmarks | 25 | 18 | 0 | 11 |
| vehicles | 25 | 25 | 0 | 4 |
| vietnam-war | 25 | 25 | 0 | 10 |
| war-of-1812 | 25 | 24 | 0 | 13 |
| weather | 25 | 25 | 0 | 8 |
| wine-beer | 25 | 24 | 0 | 4 |

**No questions were deleted or added, and no ids changed.** All six packs sit at exactly 25 questions and `data/categories.json` (which I do not own) records `questionCount: 25` for each, so deleting or adding would have broken the index/count invariant enforced by `validate-packs.js`. Every off-theme, broken or duplicate question was therefore **replaced in place, keeping its id**.

## Systemic defects found

1. **`correct` index cycled 0,1,2,3 by position regardless of content** in `vehicles.json`, `vietnam-war.json`, `weather.json` (and partly `war-of-1812.json`). Result: a large number of questions were graded **wrong**. Wrong-answer questions found and fixed:
   - vehicles: veh-002 (SUV), veh-006 (EV), veh-010 (train), veh-014 (horsepower), veh-018 (bicycle), veh-022 (bus lane)
   - vietnam-war: vnm-002 (Tet), vnm-004 (Ho Chi Minh), vnm-006 (Paris Peace Accords), vnm-008 (Rolling Thunder), vnm-010 (My Lai)
   - war-of-1812: w12-008 (Lake Erie), w12-012 (Perry), w12-018 (Star-Spangled Banner), w12-020 (Lake Erie), w12-022 (Ghent)
   - weather: wea-002 (Fujita), wea-003 (Saffir-Simpson), wea-006 (snow), wea-008 (anemometer), wea-009 (hail), wea-011 (cumulonimbus), wea-012 (Fahrenheit), wea-014 (hygrometer), wea-015 (drought), wea-018 (hurricane), wea-022 (snow)
2. **Joke/absurd filler distractors** ("Charge the phone", "Paint the body", "Play music", "A type of weapon", "A city", "A treaty only", "Spanish Mexico", "Tea duties") — pervasive in vehicles, vietnam-war, weather. All replaced with same-category, genuinely tempting distractors.
3. **Giveaway layout** (correct answer much longer / hedged / slash-joined: "Sauternes / Tokaji-style", "Stout / porter family", "Pale ale / IPA family", "Fire truck / fire engine", "The White House / Capitol") — all rewritten to parallel choices.
4. **Answer embedded in the question** ("Which famous boardwalk and pier are in Ocean City, Maryland?" → "Ocean City Boardwalk"; "What electrical discharge… is called lightning?" → "Lightning"; "What did the British force do to Washington, D.C. in 1814?" → "Burned Washington, D.C."; "What 1970 U.S. incursion into Cambodia…?" → "Cambodian Incursion").
5. **Heavy within-pack duplication** (Golden Gate ×3, Mount Rushmore ×3, Statue of Liberty ×2 in us-landmarks; anthem ×2 / Madison ×2 / Ghent ×2 / Baltimore ×2 / New Orleans ×2 / Lake Erie ×2 in war-of-1812; barometer ×2, tornado ×2, snow ×2, hail ×2, cumulonimbus ×2 in weather).
6. **Trivial / answer-in-pack-name questions** ("What war was fought between the US and Britain from 1812 to 1815?", "How many wheels does a standard car have?", "How many wheels does a standard sedan have?", "In which country was the Vietnam War fought?").

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| us-landmarks | ulm-044 | choice quality | Template "famous U.S. landmark in or near which place?" with mixed city/state fillers → "stands on Liberty Island in which body of water?" with four parallel waterways |
| us-landmarks | ulm-045 | duplicate of ulm-050 (Golden Gate) | → Washington Monument obelisk on the National Mall; 4 D.C. monuments |
| us-landmarks | ulm-046 | broken grammar ("The Mount Rushmore is…") + duplicate Rushmore | → "Which of these presidents is not carved on Mount Rushmore?" (FDR vs Jefferson/Lincoln/T. Roosevelt) |
| us-landmarks | ulm-047 | ambiguity (Hoover Dam is on the NV/AZ line; "Nevada" only defensible) | → "Which dam on the Colorado River created Lake Mead?" (Hoover vs Glen Canyon/Grand Coulee/Bonneville) |
| us-landmarks | ulm-048 | choice quality (mixed city/state fillers) | → "In which city does the Gateway Arch stand?" (St. Louis vs Kansas City/Indianapolis/Memphis) |
| us-landmarks | ulm-050 | duplicate of ulm-045 | → Golden Gate Bridge paint colour (International orange) |
| us-landmarks | ulm-051 | choice quality | Choices re-ordered/kept; four neighbouring states |
| us-landmarks | ulm-054 | hedged distractor "Bay Bridge only" | → four parallel SF-bay bridges |
| us-landmarks | ulm-056 | duplicate of ulm-044 (Statue of Liberty) | → 1886 gift from France (Italy/Spain/Greece) |
| us-landmarks | ulm-060 | ambiguity (Sequoia NP *and* Kings Canyon/Yosemite all have giant sequoias) | → "General Sherman, the largest living tree in the world by volume, grows in which national park?" — verified against NPS |
| us-landmarks | ulm-062 | duplicate of ulm-046/051 (Mount Rushmore) | → Stone Mountain, Georgia (carved Confederate memorial) |
| us-landmarks | ulm-063 | ambiguity (dam straddles two states; "Arizona only"/"Nevada" both defensible) | → "sits on the border between Nevada and which state?" (Arizona) |
| us-landmarks | ulm-064 | answer embedded in question | → Ambassador Bridge (Detroit–Windsor) vs Mackinac/Blue Water/Peace — Blue Water also links Michigan to Canada, so stem names the two cities |
| us-landmarks | ulm-065 | ambiguity (Air & Space Museum has a second site, Udvar-Hazy, in Virginia) | → "stands on which park?" = the National Mall |
| us-landmarks | ulm-066 | imprecise ("stone arches") | → "Which bridge between Manhattan and Brooklyn opened in 1883?" (Brooklyn Bridge, 1883; Manhattan 1909, Williamsburg 1903, Queensboro 1909) |
| us-landmarks | ulm-067 | style/precision | → both documents signed at Independence Hall (vs Faneuil, Carpenters', Christ Church) |
| us-landmarks | ulm-068 | style | "Which waterfall straddles the border between New York and Ontario?" (answer verified: Niagara) |
| us-landmarks | ulm-069 | choice quality ("Montreal") | → Baton Rouge/Mobile/Savannah/New Orleans |
| vehicles | veh-001 | trivial ("How many wheels does a standard car have?") | → crankshaft (four real engine parts) |
| vehicles | veh-002 | **wrong index** (pointed at "Standard Utility Vehicle") | → SUV = Sport Utility Vehicle; parallel distractors |
| vehicles | veh-003 | absurd distractors ("Electricity only") | → Diesel fuel vs gasoline/kerosene/propane |
| vehicles | veh-004 | absurd choices ("Charge the phone","Play music") + giveaway length | → transmission function, four parallel claims |
| vehicles | veh-005 | hedged distractor "Starter motor only" | → alternator vs starter motor/radiator/muffler |
| vehicles | veh-006 | **wrong index** (pointed at "Extra Volume") | → EV = Electric Vehicle |
| vehicles | veh-007 | choice quality | Model T → Ford vs GM/Chrysler/Studebaker |
| vehicles | veh-008 | absurd choices ("A boat","A train") + giveaway length | → hybrid = gasoline engine + electric motor, four parallel powertrains |
| vehicles | veh-009 | absurd choices ("Increase speed only") | → catalytic converter reduces exhaust pollutants |
| vehicles | veh-010 | **wrong index** (pointed at "Tram only") | → train (rails + locomotive) |
| vehicles | veh-011 | absurd choices ("Store fuel","Cool the cabin") | → tire tread = grip and water dispersal |
| vehicles | veh-012 | absurd choices ("Four batteries") + giveaway length | → 4x4 meaning, four parallel readings |
| vehicles | veh-013 | hedged distractor "Blimp only" | → helicopter vs glider/seaplane/airship ("using rotors" keeps it unambiguous) |
| vehicles | veh-014 | **wrong index** (pointed at "Cabin length") | → horsepower measures engine power output |
| vehicles | veh-015 | joke distractors ("Ice cream van","Scooter") + slash answer "Fire truck / fire engine" | → fire engine vs ambulance/street sweeper/tanker trailer |
| vehicles | veh-016 | absurd choices ("A car with four trailers") | → convertible = roof that folds down or detaches |
| vehicles | veh-017 | choice quality | ABS = Anti-lock Braking System vs three plausible expansions |
| vehicles | veh-018 | **wrong index** (pointed at "Scooter (motor)") | → bicycle is the pedal-powered two-wheeler |
| vehicles | veh-019 | absurd choices ("Speedboat only","Canoe") + slash answer | → container ship |
| vehicles | veh-020 | absurd choices ("Paper maps only") | → GPS uses satellites |
| vehicles | veh-021 | joke distractors ("Lavatory","Galley") | → wings generate lift vs fuselage/landing gear/nose cone |
| vehicles | veh-022 | **wrong index** (pointed at "Bike storage only") | → bus lane reserved for scheduled buses |
| vehicles | veh-023 | hedged distractors ("Propane only","Diesel only") | → kerosene-based jet fuel vs aviation gasoline/diesel/hydrogen |
| vehicles | veh-024 | garbled question ("the top of a car's cabin where the roof is called?") + slash answer | → "What is the hinged cover over a car's engine called in the U.S.?" = hood |
| vehicles | veh-025 | duplicate of veh-001 ("How many wheels does a standard sedan have?") | → speedometer vs tachometer/odometer/fuel gauge |
| vietnam-war | vnm-001 | style | Stem clarified (1964 Gulf of Tonkin); choices kept |
| vietnam-war | vnm-002 | **wrong index** (pointed at "Paris Peace Accords") | → Tet Offensive, January 1968 |
| vietnam-war | vnm-003 | answer clash with vnm-018 (both "Saigon") | → last president of South Vietnam = Duong Van Minh (verified: surrendered 30 April 1975) |
| vietnam-war | vnm-004 | **wrong index** (pointed at "Le Duan") + broken wording | → "Whose name did Saigon receive when it was renamed in 1976?" = Ho Chi Minh |
| vietnam-war | vnm-005 | style | "In what year did Saigon fall?" = 1975 |
| vietnam-war | vnm-006 | **wrong index** (pointed at "Dayton Accords") | → Paris Peace Accords, 1973 |
| vietnam-war | vnm-007 | style | Viet Cong vs Khmer Rouge/Viet Minh/Pathet Lao |
| vietnam-war | vnm-008 | **wrong index** (pointed at "Operation Menu") | → Operation Rolling Thunder; "1965" added so Linebacker (1972) cannot also be right |
| vietnam-war | vnm-009 | hedged distractors ("Napalm only") | → Agent Orange vs napalm/white phosphorus/DDT (all four real, but only Agent Orange is a defoliant) |
| vietnam-war | vnm-010 | **wrong index** (pointed at "Kent State") | → My Lai massacre, 1968 |
| vietnam-war | vnm-011 | ambiguity ("significantly escalated" also true of Kennedy/Nixon) + hedged "John F. Kennedy only" | → "authorized large-scale combat troop deployments in 1965" = LBJ |
| vietnam-war | vnm-012 | answer embedded in question ("incursion into Cambodia" → "Cambodian Incursion") | → "Which U.S. president ordered the 1970 incursion into Cambodia?" = Nixon |
| vietnam-war | vnm-013 | ambiguity ("major strategic boundary" — Mekong vs Ben Hai/Red River) | → "The demilitarized zone… ran along which river?" = Ben Hai River (verified, Britannica/US State Dept FRUS) |
| vietnam-war | vnm-014 | giveaway length (correct answer much longer than "ARVN") | → distractors expanded to full formal names (Army of the Republic of Vietnam / National Liberation Front / Lao People's Army) |
| vietnam-war | vnm-015 | style | War Powers Resolution 1973 |
| vietnam-war | vnm-016 | trivial + absurd distractors ("In which country was the Vietnam War fought?" → Iraq/Afghanistan/Korea) | → "The Ho Chi Minh Trail ran through Laos and which other country?" = Cambodia |
| vietnam-war | vnm-017 | broken grammar ("What years is the main US involvement…") | → last U.S. combat troops left in 1973 under the Paris Peace Accords |
| vietnam-war | vnm-018 | self-referential choice ("Ho Chi Minh City" among the choices) | → Saigon vs Da Nang/Hanoi/Hue |
| vietnam-war | vnm-019 | vague ("What jungle warfare tactic was used in Vietnam?") | → "Search and destroy" vs island hopping/blitzkrieg/trench warfare |
| vietnam-war | vnm-020 | absurd distractors (Amazon/Nile/Mississippi) | → Mekong Delta vs Red/Irrawaddy/Chao Phraya deltas |
| vietnam-war | vnm-021 | absurd choices ("A type of weapon","A city","A treaty only") + giveaway | → 17th parallel vs 38th/49th/23rd parallels |
| vietnam-war | vnm-022 | off-theme + ambiguous (Veterans Day vs Memorial Day both honour the military) | → Kent State University, 1970 |
| vietnam-war | vnm-023 | off-theme, absurd choices ("A general only","A type of medal") | → General William Westmoreland (MACV 1964–68) |
| vietnam-war | vnm-024 | off-theme, joke choices ("A sports pick") | → Robert McNamara vs Rusk/Kissinger/LeMay |
| vietnam-war | vnm-025 | absurd distractors ("Spanish Mexico") + hedged "Dutch East Indies only" | → French Indochina vs British Malaya/Dutch East Indies/Spanish Philippines |
| war-of-1812 | w12-001 | giveaway from pack name ("In what year did the War of 1812 begin?") | → date of the declaration of war, June 18, 1812 |
| war-of-1812 | w12-002 | duplicate of w12-018 | → anthem question kept here, distractors now Hail Columbia / America the Beautiful / My Country 'Tis of Thee |
| war-of-1812 | w12-003 | choice quality | Francis Scott Key vs Dolley Madison/Francis Hopkinson/John Philip Sousa |
| war-of-1812 | w12-004 | answer embedded in question | → Washington, D.C. burned after the Battle of Bladensburg |
| war-of-1812 | w12-006 | duplicate of w12-019 | → Madison in office in 1812 (kept); w12-019 replaced |
| war-of-1812 | w12-007 | duplicate of w12-022 | → Treaty of Ghent (kept); w12-022 replaced |
| war-of-1812 | w12-008 | **wrong index** (pointed at "Battle of Baltimore") | → Battle of Lake Erie, 1813; distractor "Battle of Lake Champlain" removed as it is the same action as Plattsburgh |
| war-of-1812 | w12-009 | distractors were other ships, not nicknames | → "Old Ironsides" vs The Ironclad/Old Reliable/The Wooden Wall |
| war-of-1812 | w12-010 | broken question ("Which country was a British ally of Native American forces…") + **wrong answer** ("The Sioux Nation only") | → Battle of Horseshoe Bend 1814 vs Tippecanoe/Thames/Chippewa |
| war-of-1812 | w12-012 | **wrong index** (pointed at "Thomas Macdonough") | → Oliver Hazard Perry |
| war-of-1812 | w12-013 | weak/hedged answer ("War declaration of 1812") | → British general who burned Washington = Robert Ross (verified, NPS/LoC) |
| war-of-1812 | w12-014 | duplicate of w12-024 | → Baltimore / Fort McHenry (kept); w12-024 replaced |
| war-of-1812 | w12-015 | hedged distractor "Blockade of France only" | → impressment of sailors vs quartering/blockade/cargo seizure |
| war-of-1812 | w12-016 | trivial ("What war was fought between the US and Britain from 1812 to 1815?") | → the Napoleonic Wars context |
| war-of-1812 | w12-017 | slash answer "The White House / Capitol" + absurd distractors (Alamo, Statue of Liberty) | → Dolley Madison and the saved Washington portrait (verified, NPS) |
| war-of-1812 | w12-018 | duplicate of w12-002 + **wrong index** | → USS Constitution defeated HMS Guerriere, August 1812 |
| war-of-1812 | w12-019 | duplicate of w12-006 | → Louisiana admitted April 1812 (verified, Congress CRS / Senate) |
| war-of-1812 | w12-020 | duplicate of w12-008 + **wrong index** (pointed at "Battle of the Bulge") | → Macdonough at Plattsburgh, 1814 |
| war-of-1812 | w12-021 | era-mismatched distractors kept but stem tightened | Tecumseh, died 1813 |
| war-of-1812 | w12-022 | absurd choice "The Treaty of Ghent and Paris" + **wrong index** | → what the Treaty of Ghent did to the borders (status quo ante bellum) |
| war-of-1812 | w12-023 | trivial ("What is the national anthem's famous opening word?" → "O") | → Bainbridge vs HMS Java, December 1812 (verified, Naval History and Heritage Command) |
| war-of-1812 | w12-024 | duplicate of w12-014 + absurd distractor ("Denver") | → James Monroe, secretary of state, president from 1817 |
| war-of-1812 | w12-025 | duplicate of w12-005 | → James Lawrence, "Don't give up the ship" |
| weather | wea-002 | **wrong index** (pointed at "Richter scale") | → Enhanced Fujita scale |
| weather | wea-003 | **wrong index** (pointed at "Fujita scale") | → Saffir-Simpson scale |
| weather | wea-004 | style/duplicate of wea-019 | → rotating column of air touching the ground = tornado |
| weather | wea-005 | **wrong answer** ("Typhoon only") + ambiguous stem | → "general term for a rotating tropical storm over warm ocean water" = tropical cyclone |
| weather | wea-006 | **wrong index** (pointed at "Hail") + duplicate of wea-022 | → snow = ice crystals formed in clouds |
| weather | wea-007 | answer embedded in question | → what causes the sound of thunder |
| weather | wea-008 | **wrong index** (pointed at "Rain gauge") | → anemometer (wind vane kept as a tempting near-miss) |
| weather | wea-009 | **wrong index** (pointed at "Snow") + duplicate of wea-023 | → hail = balls of ice from thunderstorm clouds |
| weather | wea-010 | **wrong answer** ("La Nina" for "warm ocean current") + ambiguity between Gulf Stream and El Niño | → "warm phase of ENSO" = El Niño |
| weather | wea-011 | **wrong index** (pointed at "Stratus") + duplicate of wea-021 | → cumulonimbus |
| weather | wea-012 | **wrong index** (pointed at "Kelvin") | → Fahrenheit |
| weather | wea-013 | style | Stem clarified (seasonal wind shift bringing heavy summer rain to South Asia) |
| weather | wea-014 | **wrong index** (pointed at "Barometer") + duplicate of wea-020 | → hygrometer |
| weather | wea-015 | **wrong index** (pointed at "Flood") + joke distractors | → drought vs downburst/cold snap/whiteout |
| weather | wea-016 | style/duplicate of instrument theme | → thermometer |
| weather | wea-017 | duplicate of wea-001 (air pressure) + hedged "A hygrometer only" | → "What does a rapidly falling barometer usually suggest?" |
| weather | wea-018 | **wrong index** (pointed at "A dust storm") + absurd choices | → a hurricane's energy source = warm ocean water |
| weather | wea-019 | duplicate of wea-004 | → the eye vs eyewall/storm surge/rainband |
| weather | wea-020 | giveaway length (correct answer far longer) | → "At what relative humidity is air fully saturated?" = 100 percent |
| weather | wea-021 | duplicate of wea-011 | → cirrus (high, thin, wispy) |
| weather | wea-022 | **wrong index** (pointed at "Hail only") + hedged distractors | → freezing rain = rain that freezes on contact with cold surfaces |
| weather | wea-023 | duplicate of wea-009 | → Beaufort scale measures wind force |
| weather | wea-024 | style (was "What season is typically hottest…") | → cold front vs warm/stationary front/dry line |
| weather | wea-025 | joke choices ("A thermometer","A wind gauge") | → Watch vs Warning/Advisory/Outlook (NWS usage) |
| wine-beer | wbr-001 | giveaway layout (all three distractors were white grapes) | → left-bank Bordeaux = Cabernet Sauvignon vs Cabernet Franc/Petit Verdot/Malbec (all real Bordeaux reds, "dominant" keeps it unambiguous) |
| wine-beer | wbr-002 | trivial ("Which country is the Champagne region in?") | → what "Brut" means on sparkling wine |
| wine-beer | wbr-003 | hedged distractor "Nitrogen only" + slight ambiguity (nitrogen is used in some stouts) | → "released during fermentation" = carbon dioxide |
| wine-beer | wbr-004 | near-duplicate distractors (Pilsner and light lager are both lagers) | → Ale vs Pilsner/Bock/Märzen |
| wine-beer | wbr-006 | ambiguity + weak distractors (Riesling also shows green apple; three distractors were red grapes) | → Marlborough Sauvignon Blanc, gooseberry/grapefruit |
| wine-beer | wbr-007 | choice quality | IPA = India Pale Ale vs three tempting expansions |
| wine-beer | wbr-008 | choice quality | Rioja = Spain vs Portugal/Italy/Chile |
| wine-beer | wbr-009 | giveaway length | → wort, four parallel definitions |
| wine-beer | wbr-010 | risk of a second correct answer (Asti Spumante is also Italian tank-method) | → distractors changed to Champagne/Cava/Sekt so "Italian" + "tank method" uniquely gives Prosecco |
| wine-beer | wbr-011 | giveaway length (correct answer much longer) | → hops = bitterness and aroma |
| wine-beer | wbr-012 | weak distractors (Champagne/Riesling/Beaujolais) | → Sherry vs Port/Madeira/Marsala (all fortified) |
| wine-beer | wbr-013 | joke distractor ("Always red") | → dry = low residual sugar vs high acidity/full body/high alcohol |
| wine-beer | wbr-014 | style ("bottom-fermented and cold-conditioned") | → lager; distractors kept as other beer styles |
| wine-beer | wbr-015 | style | Sangiovese/Chianti |
| wine-beer | wbr-016 | giveaway slash answer "Sauternes / Tokaji-style" + absurd distractor "Light lager" | → "Which French dessert wine…" = Sauternes vs Beaujolais/Chablis/Cahors |
| wine-beer | wbr-017 | giveaway length (correct answer a full clause) | → tannins vs acidity/residual sugar/alcohol |
| wine-beer | wbr-018 | slash answer "Stout / porter family" | → stout (roasted barley, nitro) vs pilsner/hefeweizen/Kölsch |
| wine-beer | wbr-019 | style | vintage = harvest year of the grapes, four parallel readings |
| wine-beer | wbr-020 | nonsense question ("Which spirit is beer before distillation related to, in production?") | → malted barley is the main fermentable grain |
| wine-beer | wbr-021 | giveaway length + hedged "Increase sweetness always" | → malolactic fermentation converts malic to lactic acid |
| wine-beer | wbr-022 | slash answer "Pale ale / IPA family" + ambiguity (both pale ale and IPA are pale/hoppy) | → "Which strong German lager style takes its name from the town of Einbeck?" = Bock (verified, Oxford Companion to Beer) |
| wine-beer | wbr-023 | absurd distractors ("Freezing","Boiling") + giveaway length | → red wine serving temperature 16–18 °C vs 4–7 / 30–32 / 40–45 °C |
| wine-beer | wbr-024 | weak distractors (Bordeaux/Burgundy/Mosel are not Malbec regions) | → Mendoza vs Bordeaux/Rioja/Barossa Valley |
| wine-beer | wbr-025 | choice quality | sommelier = trained wine professional vs brewer/distiller/roaster |

## Verification performed (web)

- USS Constitution vs HMS Java, 29 Dec 1812, commanded by William Bainbridge — Naval History and Heritage Command + USS Constitution Museum.
- Duong Van Minh was the last president of South Vietnam and announced the surrender on 30 April 1975 — BBC On This Day, NYT archive, LA Times obituary.
- General Sherman is the largest living tree by volume and stands in Giant Forest, Sequoia National Park — US National Park Service.
- Major General Robert Ross led the British force that burned Washington after Bladensburg, 24 Aug 1814; Dolley Madison rescued the Washington portrait — NPS and Library of Congress.
- Louisiana admitted 30 April 1812 as the 18th state — Congress CRS "Admission of States to the Union", US Senate, National Archives.
- The Vietnamese DMZ demarcation line ran along the Ben Hai River near the 17th parallel — Britannica ("Seventeenth parallel", "Demilitarized zone") and FRUS 1952–54.
- Enhanced Fujita scale is the current US tornado intensity scale (EF0–EF5) — NWS Detroit/Pontiac.
- Bock originates in Einbeck and is a strong German lager — The Oxford Companion to Beer (Craft Beer & Brewing).

## Not verified / caveats

- **Ambassador Bridge (Detroit–Windsor)** — used for ulm-064. High confidence from general knowledge (opened 1929); the web check I ran covered the tornado-scale half of the same query and did not independently confirm the bridge. Low risk but flagged.
- **Marlborough Sauvignon Blanc / gooseberry-grapefruit (wbr-006)**, **Brut = very low residual sugar (wbr-002)**, **red wine 16–18 °C (wbr-023)**, **Prosecco tank method (wbr-010)**, **Sauternes and noble rot (wbr-016)** — standard reference facts; I did not fetch a source for each individually.
- **Kent State 1970 (vnm-022)**, **Westmoreland MACV 1964–68 (vnm-023)**, **McNamara as SecDef during the escalation (vnm-024)**, **Ho Chi Minh Trail through Laos and Cambodia (vnm-016)**, **Mekong Delta as a Viet Cong stronghold (vnm-020)** — well-attested standard history, not individually source-checked this session.
- No question in these packs had to be left unfixed; there were no unanswerable items remaining.

## Notes for the main agent

- I edited **only** my six assigned files. `data/categories.json` was **not** touched, so `questionCount` stays 25 for all six.
- A transient validator failure (`category file scritts-creek.json is not listed in categories.json`) appeared once during this run and cleared on re-run; it came from another batch's in-flight edit, not from my packs.
- All six packs now have correct-index distributions of [7,7,6,5], [6,7,6,6], [7,6,6,6], [8,6,5,6], [8,6,6,5], [7,6,6,6] — no index used fewer than 5 times.

# Trivia Pack QA — batch 31

Packs owned and processed: `other-sports.json`, `parks-and-recreation.json`, `philosophy.json`,
`phineas-and-ferb.json`, `photography.json`, `physics.json`.
Every question in every pack was reviewed (150 questions total). No question ids, pack ids or pack
names were changed; all packs stay at 25 questions (the validator's minimum), so there were no
deletions and no additions — every fix was an in-place rewrite.

## Per-pack totals

| pack | reviewed | edited | deleted | added |
|---|---|---|---|---|
| other-sports | 25 | 25 | 0 | 0 |
| parks-and-recreation | 25 | 25 | 0 | 0 |
| philosophy | 25 | 25 | 0 | 0 |
| phineas-and-ferb | 25 | 25 | 0 | 0 |
| photography | 25 | 25 | 0 | 0 |
| physics | 25 | 25 | 0 | 0 |
| **total** | **150** | **150** | **0** | **0** |

Cross-cutting fixes applied everywhere: correct answer re-positioned so each index 0–3 is used at
least 4–8 times per pack (validator warns below 3); all four choices made parallel in kind, length
and specificity; joke/absurd and "only X"/"X only" filler distractors removed; answer-giveaway
choices ("Seneca (also Stoic, but Meditations is Aurelius)", "Bacon and eggs, especially…")
rewritten.

## Material changes

### other-sports.json (Other Sports)

| qid | issue | change |
|---|---|---|
| osp-001 | wording/parallelism | Reworded to "racked at the start of a frame in ten-pin bowling"; choices now four numbers of the same kind |
| osp-002 | giveaway answer | "Knocking down all the pins on the first ball" vs joke filler → four parallel bowling outcomes |
| osp-003 | giveaway answer | Parallelised spare/strike/gutter descriptions; correct moved to index 3 |
| osp-004 | style | Reworded to "How many frames are there in a standard ten-pin bowling game?" |
| osp-005 | ambiguity | Split "16 (including the cue ball)" into the unambiguous "How many **object balls** are racked in 8-ball?" → Fifteen |
| osp-006 | ambiguity | "What is the black ball called" (answer 8-ball given away in wording) → "which ball must be legally pocketed last?" |
| osp-007 | fine, distractors weak | Kept fact; rebalanced number choices |
| osp-008 | **off-theme / cross-pack duplication** | Golf hole-in-one question duplicated `golf.json` glf-006 → replaced with darts: highest score with three darts (180) |
| osp-009 | **cross-pack duplication** | Marathon distance duplicated `olympics.json` oly-015 and `sports-general.json` spo-021 → replaced with team handball (7 players incl. goalkeeper) |
| osp-010 | giveaway answer + style | "What is a sprint?" → "Which of these distances is a sprint event in outdoor track and field?" with four distances |
| osp-011 | choice quality | Triathlon legs kept; distractors now three plausible sport combinations |
| osp-012 | **cross-pack duplication** | "How many rings on the Olympic symbol?" was a verbatim duplicate of `olympics.json` oly-001 → replaced with the three weapons used in competitive fencing |
| osp-013 | **cross-pack duplication** | "What sport uses a shuttlecock?" ≈ `sports-general.json` spo-003 → rewritten to badminton rally-point scoring (21) |
| osp-014 | style/duplication | Pickleball paddle question duplicated osp-025 → replaced with squash (walled court) |
| osp-015 | style | Table tennis alias kept; distractors now all real racket/bat sports (Paddleball, Racquetball, Fives) |
| osp-016 | absurd distractors | Volleyball goal had "Sinking a putt"/"Hitting a home run" → replaced with the term "a spike" plus dig/set/block |
| osp-017 | wording | Clarified to indoor six-a-side volleyball |
| osp-018 | giveaway answer + off-theme | "What is a serve in volleyball / tennis?" (tennis owned by `tennis.json`) → replaced with the rugby union scrum |
| osp-019 | joke distractors ("A hoop") | → "How many players does a cricket team have on the field?" |
| osp-020 | wording | Clarified stumps per wicket; parallel number choices |
| osp-021 | giveaway answer | Cricket hat trick distractors were "Three goals"/"Three runs"/"Three sixes" → four parallel cricket feats |
| osp-022 | **off-theme** | "What sport is the Super Bowl?" is NFL (owned by `football.json`/`nfl.json`) → replaced with the number of cycling Grand Tours (three) |
| osp-023 | giveaway answer | "What is MMA?" with "A water sport"/"A winter sport" → four plausible expansions of the acronym |
| osp-024 | time-sensitive + giveaway | "typical pace goal for elite men" (soft, unstable) → replaced with length of a men's professional boxing round (3 minutes) |
| osp-025 | giveaway answer | Pickleball equipment kept; distractors now three parallel equipment pairings |

### parks-and-recreation.json (Parks and Recreation)

| qid | issue | change |
|---|---|---|
| pnr-001 | giveaway answer | Four parallel Pawnee departments |
| pnr-002 | answer embedded in choice set | Kept Pawnee, Indiana; distractors now fictional towns (Stars Hollow, Springfield, Eagleton) |
| pnr-003 | answer correctness (fine) / style | Reworded; all choices are main characters |
| pnr-004 | vague wording | "Who is the outdoorsy libertarian man?" → "Leslie's libertarian boss who runs the Pawnee parks department" |
| pnr-005 | filler distractor ("Ethel") | → four real characters |
| pnr-006 | vague wording | "fun entrepreneur with catchphrases" → "swaggering Pawnee entrepreneur with big business ideas" |
| pnr-007 | **replacement (off-vague)** | "Who is the sweet, goofy entertainer?" (answer Andy Dwyer, duplicated pnr-015) → "Which actress plays Leslie Knope?" (Amy Poehler) |
| pnr-008 | giveaway answer | "Jerry / Garry / Terry" gave it away → parallel character names |
| pnr-009 | giveaway answer ("City auditor / Leslie's husband") | → "What is Ben Wyatt's job when he first arrives in Pawnee?" (a state auditor) |
| pnr-010 | giveaway answer | Chris Traeger distractors Farming/Cooking/Fishing → four parallel character traits |
| pnr-011 | joke distractors ("Race cars", "Hide") | → Pawnee's official town slogan, "First in friendship, fourth in obesity" (verified) |
| pnr-012 | joke distractors ("A car race") | → "What does Leslie Knope celebrate on February 13?" (Galentine's Day breakfast) |
| pnr-013 | distractor quality | Rival town kept (Eagleton); distractors now other fictional towns |
| pnr-014 | **wrong correct index** | Answer was at index 3 while the text was "Restaurants and flashy business ideas" → replaced with the concrete fact Entertainment 720 (Tom + Jean-Ralphio) |
| pnr-015 | fine | Kept (April marries Andy Dwyer); choices are all characters |
| pnr-016 | **tautological** | "What is Ron's first name?" with correct answer "Ron" → replaced with his jazz persona Duke Silver |
| pnr-017 | joke distractors ("Detention") | → Donna and Tom's "Treat Yo Self" day |
| pnr-018 | duplicate choices | "Cooking" and "A cooking show" were near-duplicates → four parallel filming styles (mockumentary) |
| pnr-019 | absurd distractors ("A shark","A pirate","A wizard") | → "Which actor plays Ron Swanson?" (Nick Offerman) |
| pnr-020 | giveaway answer | "Nerdy games like Cones of Dunshire" → the board game Ben invents, Cones of Dunshire |
| pnr-021 | **duplicate question** | Was a re-ask of pnr-001 → replaced with the miniature horse Li'l Sebastian |
| pnr-022 | fine | Waffle question sharpened to JJ's Diner, distractors now other Pawnee eateries |
| pnr-023 | giveaway answer | "Breakfast food, especially bacon and eggs" → "Bacon and other meats" with three parallel food choices |
| pnr-024 | **duplicate question** | Was "What is Parks and Rec about?" → replaced with Andy Dwyer's band Mouse Rat |
| pnr-025 | giveaway answer | "The Pawnee Commons / parks they work on" → the park built on the empty lot, Pawnee Commons |

### philosophy.json (Philosophy)

| qid | issue | change |
|---|---|---|
| phi-001 | style | Reworded to "the dialogue known as The Republic"; choices kept parallel |
| phi-002 | fine | Kept (Kant); "known for" → "introduced the concept of" |
| phi-003 | fine | Kept (Descartes); distractors now all rationalists |
| phi-004 | **nonsensical question** | "Which school of philosophy is associated with Stoicism?" → "Which ancient school taught that living by virtue and reason leads to a good life?" (Stoicism) |
| phi-005 | abbreviations | "Sartre"/"Camus"/"Wittgenstein" → full names |
| phi-006 | giveaway "only" distractors | "The study of ethics only"/"language only" → four branches of philosophy, question inverted to ask for epistemology |
| phi-007 | **ambiguous/compound stem** | "Who wrote Utilitarianism / developed utilitarian ethics with Bentham?" → "Who wrote the 1863 book Utilitarianism?" (Mill) |
| phi-008 | wording | Tightened to The Social Contract and the general will (Rousseau); distractors now social-contract theorists |
| phi-009 | distractor quality | "Blank slate of the mind" vs "Eternal return" etc. → four parallel set phrases |
| phi-010 | fine | Kept (Sartre); distractors reordered/varied |
| phi-011 | wording | "living in a tub / cynic lifestyle" → "lived in a large storage jar in Athens"; full names (Diogenes of Sinope) |
| phi-012 | absurd distractors | "Geometry of space"/"Economic inflation" → four branches of philosophy (ethics) |
| phi-013 | fine | Kept (Kant); choices rebalanced |
| phi-014 | fine | Kept (Nietzsche) |
| phi-015 | absurd distractors | "A method of cooking"/"A political party" → four parallel "X and Y" study descriptions (being and existence) |
| phi-016 | fine | Kept (Socrates); wording changed to "is credited with saying" |
| phi-017 | fine | Kept (de Beauvoir) |
| phi-018 | joke/"only" distractors | "A musical scale"/"A type of fallacy only" → four parallel descriptions of argument forms |
| phi-019 | fine | Kept (Hobbes, Leviathan); stem adds the clarifying "arguing for a powerful sovereign" |
| phi-020 | giveaway "only" distractors | "Phenomenology only"/"Deconstruction only" → "What is the Socratic method?" with four parallel method descriptions |
| phi-021 | distractor quality | "Art for art's sake"/"A political system" → four parallel philosophical views |
| phi-022 | **answer embedded in a choice** | Choice read "Seneca (also Stoic, but Meditations is Aurelius)" → four plain Stoic-era names, stem adds "Roman emperor" |
| phi-023 | distractor quality | "Will to power"/"Ubermensch" (both Nietzsche, same-shape) → four ideas from four different thinkers (veil of ignorance) |
| phi-024 | absurd "Only…" distractors | "Only mathematics"/"Only economic class" → four parallel descriptions of what a philosophy might study |
| phi-025 | fine | Kept (Machiavelli, The Prince); distractors now contemporaries |

### phineas-and-ferb.json (Phineas and Ferb)

| qid | issue | change |
|---|---|---|
| pnf-001 | style | "Who are the inventive stepbrothers?" → "first names of the stepbrothers at the heart of the show" |
| pnf-002 | style | "What is the sister who tries to bust them?" → "Who is the boys' older sister, who keeps trying to get them in trouble?" |
| pnf-003 | **duplicate question** (with pnf-025) | → "What is the name of the boys' pet platypus?" (Perry) |
| pnf-004 | vague + duplicated pnf-009 | "What do the boys do on summer days?" → "In which fictional city do Phineas and Ferb live?" (Danville) |
| pnf-005 | wording | "catchphrase energy" → "What does Isabella usually ask Phineas when she stops by?" ("Whatcha doin'?") |
| pnf-006 | giveaway answer + vague | "What is Dr. Doofenshmirtz's role?" → the "-inator" naming pattern |
| pnf-007 | fine | Kept Agent P; question reworded |
| pnf-008 | joke distractors ("To farm","To sleep") | → four parallel summer goals |
| pnf-009 | vague ("A suburban town") | → "What area do the characters call home?" (the Tri-State Area) |
| pnf-010 | **duplicate** (with pnf-015) | "What is Ferb like?" → "Which country is Ferb originally from?" (England — verified) |
| pnf-011 | vague | "Who is Baljeet?"/"A pilot"/"A chef" → "Which friend of the boys is a nervous boy who worries about his grades?" |
| pnf-012 | giveaway answer + wording | "Behold! / curse you Perry the Platypus" → four villain catchphrases, correct is Doofenshmirtz's "Curse you, Perry the Platypus!" |
| pnf-013 | ambiguity ("Candace's friend") | → "Who is Candace's best friend?" (Stacy Hirano) with in-universe distractors |
| pnf-014 | fine | Kept (Vanessa) |
| pnf-015 | **duplicate** (of old pnf-010) | → "How is Ferb known for speaking?" |
| pnf-016 | fine | Kept Flynn-Fletcher; distractors parallel (Flynn / Fletcher / Flynn-McGillicuddy) |
| pnf-017 | **duplicate** (of pnf-003/pnf-025) | "What is Perry's species?" → Phineas's line "Ferb, I know what we're gonna do today!" |
| pnf-018 | distractor quality | "Bad Guy LLC"/"Evil Inc." → four parallel company names (Doofenshmirtz Evil Incorporated) |
| pnf-019 | distractor quality ("Isabella","Mom Doofenshmirtz") | → four plausible family names (Linda Flynn-Fletcher) |
| pnf-020 | distractor quality ("Ferb Dad") | → four plausible family names (Lawrence Fletcher) |
| pnf-021 | fine | Kept Fireside Girls troop 46231 (verified); distractors include the "46321" error that appears in the show itself |
| pnf-022 | giveaway answer + vague | "What does Buford often do?"/"Tough kid with a soft side" → "Who is the neighbourhood bully who secretly looks after Baljeet?" (Buford Van Stomm) |
| pnf-023 | **wrong question shape** | "What is the name of the secret animal agency" → "What does O.W.C.A. … stand for?" (Organization Without a Cool Acronym — verified) |
| pnf-024 | ambiguity | Two real movies existed in the choices; stem now pins the 2011 parallel-dimension film (Across the 2nd Dimension — verified, 5 Aug 2011) |
| pnf-025 | **duplicate** (of old pnf-003) | → "Who is the boy Candace has a crush on for most of the series?" (Jeremy Johnson) |

### photography.json (Photography)

| qid | issue | change |
|---|---|---|
| pho-001 | giveaway/"only" distractors | "Color temperature only"/"Battery life" → four parallel camera functions (ISO = sensitivity) |
| pho-002 | **ambiguous** | "Which camera part controls how much light hits the sensor?" (shutter, aperture and ISO all do) → "Which camera setting controls the size of the opening in the lens?" (aperture) |
| pho-003 | giveaway answer | "More light and shallower depth of field" vs "Less light always"/"Only black and white" → four parallel effects of a small f-number |
| pho-004 | giveaway answer | "Chemical development of light-sensitive emulsion" vs "Thermal fax" → four parallel darkroom steps |
| pho-005 | joke distractors | "Using three cameras"/"Three-minute exposures" → four parallel composition rules |
| pho-006 | joke distractors | "The brand of camera"/"The zoom brand" → four parallel exposure explanations |
| pho-007 | ambiguity | Added "of the American West" (Yosemite) to disambiguate Ansel Adams from Lange/Avedon |
| pho-008 | joke distractors | "A camera strap"/"A studio light" → four parallel image-quality terms |
| pho-009 | giveaway "only" distractors | "Ultra fisheye only"/"Pinhole" → four focal lengths (85mm) |
| pho-010 | joke distractors | "A lens cap" → four parallel white-balance effects |
| pho-011 | joke distractors | "A printed photo" → four parallel file descriptions of a RAW file |
| pho-012 | "only" distractors | "Double exposure only"/"Clipping" → four composition techniques (leading lines) |
| pho-013 | joke distractors | "Megapixels"/"Battery drain" → four image problems a filter might fix |
| pho-014 | "only" distractors | "Noon harsh light"/"Studio strobe only" → four parallel light conditions (golden hour) |
| pho-015 | vague | "powerful Great Depression documentary images" → the specific photograph "Migrant Mother" (Dorothea Lange) |
| pho-016 | joke distractors | "The battery depth"/"A camera case" → four parallel definitions (depth of field) |
| pho-017 | joke distractors | "Printing photos"/"Developing film" → four parallel reasons to use a tripod |
| pho-018 | "only" distractors | "Scene auto only"/"Movie mode" → four exposure modes (aperture priority) |
| pho-019 | joke distractors | "A trip hazard" → four parallel definitions of a "stop" |
| pho-020 | "only" distractors | "A lens flare only" → four parallel image defects (chromatic aberration) |
| pho-021 | **off-theme / giveaway** | "common for motion pictures in cinema cameras" with "Only polaroid" → replaced with 120 film, the medium-format stock used by Hasselblad 500-series cameras |
| pho-022 | "only" distractors | "Only sports freezes" → four parallel long-exposure effects (light trails) |
| pho-023 | joke distractors | "Battery mAh" → four parallel definitions (megapixel) |
| pho-024 | **vague + "only" distractors** | "Which style uses bold lighting and contrast in black and white?" (answer "Low-key / high-contrast portraiture" was neither standard nor parallel) → replaced with EXIF data |
| pho-025 | fine | Kept (memory card); distractors now real camera functions |

### physics.json (Physics)

| qid | issue | change |
|---|---|---|
| phy-001 | fine | Kept (newton); choices rebalanced |
| phy-002 | fine | Kept (joule) |
| phy-003 | fine | Kept (Newton) |
| phy-004 | wording | "in vacuum approximately" → "in a vacuum, approximately?"; number choices kept |
| phy-005 | fine | Kept (special relativity, 1905); stem tightened |
| phy-006 | too trivial | "What force pulls objects toward Earth?" → "Which force keeps the Moon in orbit around Earth?" (gravity) |
| phy-007 | wording | "unit of electrical resistance" kept; choice order varied |
| phy-008 | ambiguity | "What particle carries a negative electric charge?" → "Which of these particles…" (electron) |
| phy-009 | weak distractor | "Inclination" → four parallel mechanics terms (inertia) |
| phy-010 | fine | Kept (watt) |
| phy-011 | style | "What is Newton's second law of motion?" → "What does Newton's second law of motion state?"; distractors remain the other laws |
| phy-012 | **broken choice** | "32 m/s^2 only as ft" removed → four accelerations incl. Moon (1.6) and Mars (3.7) as tempting distractors; correct 9.8 m/s² |
| phy-013 | **ambiguous** | "What phenomenon splits white light into a spectrum?" — refraction and dispersion are both defensible → stem now specifies "because refraction depends on wavelength" (dispersion) |
| phy-014 | fine | Kept (hertz); distractor "Meter" replaced with "Decibel" (a plausible confusion) |
| phy-015 | **topic repetition** | Fifth "what is the unit of…" question → replaced with mass × velocity = momentum |
| phy-016 | wording | "About 0.34 km/s" → "About 340 metres per second" with three parallel magnitudes |
| phy-017 | fine | Kept (volt); distractor "Watt" replaced with "Coulomb" |
| phy-018 | weak distractors | "A force only"/"A type of matter" → "What kind of energy does a moving object have because of its motion?" (kinetic) |
| phy-019 | fine | Kept (Newton's third law); distractor "Law of gravity" replaced with "Newton's law of gravitation" for parallelism |
| phy-020 | giveaway answer | Long hedged correct answer → four parallel statements of the conservation of energy |
| phy-021 | giveaway answer | "The distance between wave peaks" vs "A type of particle" → four parallel wave properties (amplitude/frequency/period as distractors) |
| phy-022 | joke distractors | "The coldest weather on Earth"/"A type of magnet" → four parallel temperature definitions |
| phy-023 | ambiguity | "What is the study of motion called?" (kinematics is defensible) → "Which branch of physics deals with motion and the forces that cause it?" (mechanics) |
| phy-024 | too trivial + joke distractors | "What is a force?"/"A unit of mass" → "Which of these is one of the four fundamental interactions in nature?" (gravity) |
| phy-025 | weak distractors | "A type of energy"/"A unit of power" → four parallel directions of action (friction opposes relative motion) |

## Questions I could not fully verify

- `pnf-022` — "Who is the neighbourhood bully who secretly looks after Baljeet?" The Buford/Baljeet
  dynamic is well established, but I did not find a canonical phrase for it; the answer (Buford Van
  Stomm) itself is certain. Phrasing kept general.
- `pnf-015` — "How is Ferb known for speaking?" Ferb does speak occasionally in the series; the
  correct answer ("He says very little but is a brilliant inventor") was worded to stay true, and the
  distractor "He never says a single word in the series" is deliberately the wrong extreme.
- Everything else marked "verified" was checked against web sources: Pawnee's slogan, Pawnee
  Commons/Lot 48, Entertainment 720, Duke Silver, Mouse Rat, Cones of Dunshire, Ben Wyatt as a state
  auditor, Amy Poehler/Nick Offerman casting, Fireside Girls Troop 46231 (incl. the "46321" goof),
  O.W.C.A. = Organization Without a Cool Acronym, Ferb born in England / living in Danville,
  *Across the 2nd Dimension* (5 Aug 2011), three-minute rounds in men's professional boxing, fencing's
  three weapons, badminton's 21-point games, team handball's 7 players, and the three cycling Grand
  Tours.

## Note on the validator run

Final run, after all packs were rewritten:

```
OK: 161 packs, 5566 questions validated (6 warning(s))
```

Exit code 0 — **green, with zero errors and zero warnings for the six packs in this batch.**
(Each of my six packs has its correct-answer index used 4–8 times, so none trip the
"correct index used only N time(s)" warning.)

Note for the record: mid-run the validator briefly reported
`ERROR: category file scritts-creek.json is not listed in categories.json`. That misspelled file was
written at 00:41 by the batch that owns `schitts-creek.json`; it was outside my assigned files so I
left it alone, and its owner removed/renamed it a few minutes later. The six remaining warnings
(space, soccer, tennis, ted-lasso ×2, the-big-bang-theory) are pre-existing correct-index-distribution
warnings in packs owned by other batches.

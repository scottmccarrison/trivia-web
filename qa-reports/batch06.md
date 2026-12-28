# Trivia Pack QA — Batch 06

Date: 2026-12-28
Assigned packs (exclusive): `us-cities.json`, `movies.json`
Pack dir: `/home/work/.openclaw/workspace/trivia-web/data/categories/`

## Summary

| Pack | Questions reviewed | Edited | Deleted | Added |
|---|---|---|---|---|
| us-cities.json | 63 | 53 (49 replaced with new on-theme questions, 4 edited in place) | 0 | 0 (all ids preserved; count 63 unchanged) |
| movies.json | 60 | 35 | 0 | 0 (all ids preserved; count 60 unchanged) |

Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (0 warning(s)), exit 0**.

---

## us-cities.json

### Pack-level finding
The pack was structurally broken: 43 of 63 stems asked **"In which U.S. state is the city of X located?"** while the four choices were mostly **county names** (a county is not a state — the marked answer was factually wrong as stated), several `correct` indexes were wrong even for the county reading (e.g. uct-004 Space Needle marked "Toronto", uct-008 Dallas marked "Orleans Parish", uct-009 Charlotte marked "Forsyth County", uct-017 Nashville marked "Miami-Dade County", uct-035 Tulsa marked "Wagoner County", uct-006 "most populous city in the Americas in 2015" answered "So Paulo" — off-theme, time-sensitive and misspelled). Many distractors mixed states, counties and a district ("Alaska", "Nevada", "Dallas County", "District of Columbia"), i.e. different kinds of things, and several reverse questions embedded the answer in the stem ("Which city is in San Diego County?" → "San Diego"; Dallas County → Dallas; El Paso County → El Paso; "New York City is in New York"). A handful had two defensible answers (uct-055 "Which U.S. city is located in Colorado?" — both Denver and Colorado Springs were choices; uct-058 Cleveland County — Oklahoma City only partly lies in it; uct-051 Denton County marked "Fort Worth" — Denton is the county's principal city; uct-038/uct-037 "Arlington"/"Aurora" — ambiguous city names).

Given the extent, the pack was rebuilt as genuine US-cities trivia (landmarks, nicknames, geography, state capitals, sports venues, culture, plus 12 cleaned-up "city ↔ county" questions that were already correct). All 63 ids preserved, count unchanged (within 25–80). Every new question was written with 4 parallel choices and a balanced correct-index distribution ([14, 21, 16, 12]).

### Change table (us-cities)

| Pack | QID | Issue type | What was changed |
|---|---|---|---|
| us-cities | uct-001 | theme/answer broken | "which state is NYC" w/ county distractors → "In which city is the Gateway Arch located?" → St. Louis (4 Midwest cities) |
| us-cities | uct-002 | choice quality | kept "Harvard University is located in which city?" → Cambridge; distractors improved to college cities, incl. Boston (common confusion) |
| us-cities | uct-003 | answer broken (county for state q) | → "In which city would you find the Alamo?" → San Antonio (Texas city distractors) |
| us-cities | uct-004 | wrong index + typo | Space Needle: correct was 1 ("Toronto") → 1/Seattle placed at index 1; "Los Angles"→"Los Angeles"; choices now 4 US cities |
| us-cities | uct-005 | answer broken | → "In which city is the Liberty Bell housed?" → Philadelphia |
| us-cities | uct-006 | off-theme + time-sensitive + misspelling | "most populous city in the Americas 2015" ("So Paulo") → "Which city is home to the Empire State Building?" → New York City |
| us-cities | uct-007 | answer broken | → "The Golden Gate Bridge spans the entrance to the bay of which city?" → San Francisco |
| us-cities | uct-008 | answer broken + wrong index | → "In which city does the Willis Tower stand?" → Chicago |
| us-cities | uct-009 | answer broken + wrong index | → "In which city is the Country Music Hall of Fame located?" → Nashville |
| us-cities | uct-010 | answer broken + wrong index | → "In which city is the Rock and Roll Hall of Fame located?" → Cleveland |
| us-cities | uct-011 | answer broken | → "Which U.S. city is known as the 'Windy City'?" → Chicago |
| us-cities | uct-012 | answer broken | → "Which city is nicknamed the 'Big Easy'?" → New Orleans (Baton Rouge added as tempting LA distractor) |
| us-cities | uct-013 | answer broken | → "Which city is known as the 'City of Brotherly Love'?" → Philadelphia |
| us-cities | uct-014 | answer broken | → "Which city is nicknamed the 'Motor City'?" → Detroit |
| us-cities | uct-015 | answer broken | → "Which city is known as the 'Mile High City'?" → Denver |
| us-cities | uct-016 | answer broken | → "Which city is nicknamed the 'Emerald City'?" → Seattle |
| us-cities | uct-017 | answer broken + wrong index | → "Which city is known as 'Beantown'?" → Boston |
| us-cities | uct-018 | answer broken + wrong index | → "Which city is known as the 'Steel City'?" → Pittsburgh |
| us-cities | uct-019 | answer broken | → "Which city is nicknamed 'Music City'?" → Nashville (Memphis tempting) |
| us-cities | uct-020 | answer broken | → "Which city is home to Fenway Park?" → Boston |
| us-cities | uct-021 | answer broken | → "Wrigley Field, home of the Cubs, is in which city?" → Chicago |
| us-cities | uct-022 | answer broken | → "Lambeau Field is located in which city?" → Green Bay |
| us-cities | uct-023 | answer broken | → "Churchill Downs, home of the Kentucky Derby, is in which city?" → Louisville |
| us-cities | uct-024 | answer broken | → "The Rose Bowl football game is played in which city?" → Pasadena |
| us-cities | uct-025 | answer broken | → "Johnson Space Center is located in which city?" → Houston (Cape Canaveral/Huntsville/Pasadena distractors) |
| us-cities | uct-026 | answer broken | → "Graceland, the former home of Elvis Presley, is in which city?" → Memphis (Tupelo tempting) |
| us-cities | uct-027 | answer broken | → "In which city is the U.S. Naval Academy located?" → Annapolis |
| us-cities | uct-028 | answer broken | → "Yale University is located in which city?" → New Haven |
| us-cities | uct-029 | answer broken | → "The University of Michigan is located in which city?" → Ann Arbor |
| us-cities | uct-030 | answer broken | → "In which city would you walk the Freedom Trail?" → Boston |
| us-cities | uct-031 | answer broken | → "Which city is the capital of Texas?" → Austin |
| us-cities | uct-032 | answer broken | → "Which city is the capital of California?" → Sacramento |
| us-cities | uct-033 | answer broken | → "Which city is the capital of Florida?" → Tallahassee (Jacksonville added — classic confusion) |
| us-cities | uct-034 | answer broken | → "Which city is the capital of New York State?" → Albany (NYC tempting) |
| us-cities | uct-035 | answer broken + wrong index | → "Which city is the capital of Illinois?" → Springfield (Chicago tempting) |
| us-cities | uct-036 | answer broken | → "Which is the most populous city in the United States?" → New York City (stable fact) |
| us-cities | uct-037 | ambiguous city name ("Aurora") + partly wrong county | → "Which city is home to the famous Ocean Drive beachfront strip?" → Miami Beach (re-checked wording: South Beach is in the separate city of Miami Beach, so this is now unambiguous) |
| us-cities | uct-038 | answer broken ("Arlington" ambiguous) | → "Which city is famous for its Mardi Gras celebrations?" → New Orleans (Mobile tempting) |
| us-cities | uct-039 | answer broken | → "Which city is known for its deep-dish pizza?" → Chicago |
| us-cities | uct-040 | answer broken | → "Alcatraz Island lies in the bay of which city?" → San Francisco |
| us-cities | uct-041 | answer broken | → "Which city was devastated by Hurricane Katrina in 2005?" → New Orleans (Biloxi tempting) |
| us-cities | uct-042 | answer broken | → "Which city hosted the 1996 Summer Olympics?" → Atlanta (Los Angeles 1984 tempting) |
| us-cities | uct-043 | answer broken ("Lexington" ambiguous) | → "The U.S. Space & Rocket Center is located in which city?" → Huntsville |
| us-cities | uct-044 | answer embedded in stem ("New York City is in New York") | → "Which U.S. city straddles the border between Missouri and Kansas?" → Kansas City |
| us-cities | uct-045 | — | kept as-is (Harris County → Houston, correct and clean) |
| us-cities | uct-046 | choice order | kept question/fact (Bexar County → San Antonio); answer moved to index 1 for index balance |
| us-cities | uct-047 | answer embedded ("San Diego County" → "San Diego") | → "In which city is the U.S. Air Force Academy located?" → Colorado Springs |
| us-cities | uct-048 | answer embedded ("Dallas County" → "Dallas") | → "The University of Wisconsin is located in which city?" → Madison |
| us-cities | uct-049 | — | kept as-is (Mecklenburg County → Charlotte) |
| us-cities | uct-050 | — | kept as-is (Duval County → Jacksonville) |
| us-cities | uct-051 | wrong answer (Denton County's principal city is Denton, not Fort Worth) | → "The Pro Football Hall of Fame is located in which city?" → Canton |
| us-cities | uct-052 | choice order | kept question/fact (Marion County → Indianapolis); answer moved to index 1 |
| us-cities | uct-053 | — | kept as-is (California → San Francisco) |
| us-cities | uct-054 | — | kept as-is (King County → Seattle) |
| us-cities | uct-055 | two correct answers (Denver AND Colorado Springs are both in Colorado) | → "In which city is the oldest public park in the United States?" → Boston (Boston Common; verified via NPS/boston.gov) |
| us-cities | uct-056 | trivial/answer embedded (only one city in D.C.) | → "The NBA's Trail Blazers play in which city?" → Portland |
| us-cities | uct-057 | — | kept as-is (Davidson County → Nashville) |
| us-cities | uct-058 | ambiguous (Oklahoma City only partly in Cleveland County) | → "Which is the largest city in Ohio by population?" → Columbus (Cleveland tempting) |
| us-cities | uct-059 | answer embedded + two El Paso Counties (TX and CO) | → "Which is the largest city in Arizona by population?" → Phoenix (Tucson/Mesa tempting) |
| us-cities | uct-060 | — | kept as-is (Suffolk County → Boston) |
| us-cities | uct-061 | — | kept as-is (Clark County → Las Vegas) |
| us-cities | uct-062 | — | kept as-is (Wayne County → Detroit) |
| us-cities | uct-063 | — | kept as-is (Shelby County → Memphis) |

---

## movies.json

### Pack-level finding
Factually mostly decent, but several **wrong `correct` indexes** (mov-001 E.T. marked James Cameron; mov-007 Jack Dawson marked Matt Damon; mov-013 Forrest Gump marked Apollo 13; mov-002 Hellboy assassin marked a fabricated name instead of Kroenen), **giveaway/absurd choices** (mov-006 correct answer much longer than distractors; mov-020 "2-Pump Chump" category outlier; mov-053 "Miranda Keyes" is a fictional Halo character; mov-056 choices "John/Will/Carl" are not films), **ambiguity** (mov-012 Barliman Butterbur does appear in the Fellowship film, unnamed), **time-sensitivity** (mov-027 "has only been in a Tarantino film once") and assorted typos ("Shia LeBouf", "Quantum Solace", "Wrangler YJ Sahar"). Correct-index distribution rebalanced to [13, 15, 16, 16].

### Change table (movies)

| Pack | QID | Issue type | What was changed |
|---|---|---|---|
| movies | mov-001 | wrong answer index | E.T. director: correct 1 (Cameron) → 2 (Spielberg) |
| movies | mov-002 | wrong answer + fabricated distractor | Hellboy (2004) assassin: correct 1 → 0 (Karl Ruprecht Kroenen, verified via Wikipedia/SR/screenrant); question clarified to "Rasputin's masked, clockwork assassin"; fabricated "Klaus Werner von Krupt" replaced by real characters (Rasputin, Ilsa Haupstein, Johann Kraus) |
| movies | mov-003 | clarity | stem now quotes the actual line "Toto, I've a feeling we're not in Kansas anymore" |
| movies | mov-004 | style (statement, no "?") | → "Who is the young protagonist of the 1999 film 'The Iron Giant'?" (Hogarth Hughes) |
| movies | mov-005 | giveaway length | Woody/Pixar: distractors "Cars/Up/Shrek" → "Cars/Inside Out/The Incredibles" (parallel, all Pixar) |
| movies | mov-006 | giveaway length (correct answer much longer) | John Wick motivation: all four choices rewritten parallel ("His puppy is killed and his car is stolen" / "His house is burned down by a rival" / "He is framed for a murder" / "He is blackmailed by an old boss") |
| movies | mov-007 | wrong answer index | Jack Dawson: correct 1 (Damon) → 3 (DiCaprio) |
| movies | mov-008 | style | "What city did the monster attack in the film, 'Cloverfield'?" → "Which city does the monster attack in the film 'Cloverfield'?" |
| movies | mov-009 | clarity/ambiguity | "correct spelling of the protagonist of the book" → "which is the correct spelling of the young warrior's name?" (Atreyu) |
| movies | mov-011 | index balance | Wings → index 1 (fact unchanged: Wings won first Outstanding Picture) |
| movies | mov-012 | ambiguity (Butterbur appears in the film — verified Tolkien Gateway: played by David Weatherley, brief) | distractor "Barliman Butterbur" → "Haldir" (in the film, Craig Parker); stem de-"which one of the following" |
| movies | mov-013 | wrong answer index | Forrest Gump: correct 2 (Apollo 13) → 3 |
| movies | mov-016 | style (statement) | → "Which movie contains the quote 'I feel the need ... the need for speed!'?" (Top Gun) |
| movies | mov-020 | absurd outlier + shaky year | "2-Pump Chump" (not a weapon name) → "Doomstick"; "1992 film" → "cult film" (premiered 1992, wide release 1993) |
| movies | mov-022 | wording | "was kept under safe possession by who" → "Who is keeping the Reality Stone (the Aether) when Thanos comes for it in Avengers: Infinity War?" (The Collector) |
| movies | mov-023 | style | de-"which of the following" ("Which of these is NOT a quote from the 1942 film Casablanca?") |
| movies | mov-024 | giveaway length | rat chef Pixar film: distractors → "A Bug's Life / Monsters, Inc. / Coco" (parallel lengths, all Pixar) |
| movies | mov-027 | time-sensitive | "has only been in a Tarantino film once" → "Across the nine feature films Quentin Tarantino directed through 2019, which of these actors appeared in exactly one?" (John Travolta — 1 film; Waltz 2, Keitel ≥2, Jackson ≥3) |
| movies | mov-029 | grammar | "disguise themselves into a woman" → "disguise himself as a woman" |
| movies | mov-030 | index balance | Dr. No → index 1 |
| movies | mov-031 | index balance | Amity Island → index 1 |
| movies | mov-036 | unverifiable detail | "Sgt. Gordon Elias" → "Sgt. Elias" (couldn't verify first name "Gordon"; answer Willem Dafoe is certain) |
| movies | mov-038 | typo | "Shia LeBouf" → "Shia LaBeouf" |
| movies | mov-040 | ambiguity + giveaway length | "What is the oldest Disney film?" (Steamboat Willie is older) → "What was Walt Disney's first feature-length animated film?"; answer "Snow White and the Seven Dwarfs" → "Snow White" (parallel length) |
| movies | mov-041 | punctuation/stray quote | 'Tower Heist?"' → 'Tower Heist"?'; "the role of the main antagonist" → "the main antagonist" |
| movies | mov-044 | style | de-"which of the following" |
| movies | mov-047 | style + missing "?" | → "Which of these actors does not appear in the movie 'The Usual Suspects'?" (Steve Buscemi) |
| movies | mov-049 | wording clarity | "the first superhero film James Gunn was involved with" → "the first superhero film James Gunn worked on as a writer" (The Specials, 2000) |
| movies | mov-051 | typo | "Quantum Solace" → "Quantum of Solace" |
| movies | mov-052 | typo | "1992 Jeep Wrangler YJ Sahar" → "…Sahara" (answer 1992 Ford Explorer XLT verified) |
| movies | mov-053 | absurd outlier + role wording | "Miranda Keyes" (fictional Halo character) → "John Williams"; "foley artist … designed the famous sounds" → "sound designer created the sounds of Star Wars, including Chewbacca's roar and R2-D2's beeps" (Ben Burtt) |
| movies | mov-054 | index balance | The Aristocats → index 1 |
| movies | mov-056 | broken choices ("John/Will/Carl" are not films) | → "Which 1993 comedy, directed by Ivan Reitman and co-written by Gary Ross, stars Kevin Kline as a presidential look-alike?" → Dave; distractors "The American President / Primary Colors / Wag the Dog" (parallel political comedies) |
| movies | mov-057 | style | de-"which of the following" |
| movies | mov-059 | giveaway length | trash-compactor Pixar film: distractors "Up/Cars/Inside Out" → "Brave/Inside Out/Finding Nemo" (parallel, all Pixar) |

---

## Verification log (web-checked)

- Hellboy (2004): Kroenen reimagined as "undying assassin / Hitler's top assassin" — Wikipedia, Screen Rant, Villains Wiki → mov-002 answer fixed.
- LOTR: FotR film — Barliman Butterbur does appear (David Weatherley, brief, unnamed) — Tolkien Gateway → mov-012 distractor swapped for Haldir (in film).
- Star Wars: Obi-Wan's homeworld Stewjon is canon (StarWars.com Databank) → mov-055 kept.
- Balto (1995): Steele's teammates/accomplices Nikki, Kaltag, Star — IMDb plot/cast, Wikiquote → mov-017 kept.
- Rat Race (2001): ends at a Smash Mouth charity concert — IMDb, Rotten Tomatoes, /Film → mov-043 kept.
- Boston Common: "considered the oldest public park in the United States", 1634 — U.S. National Park Service, boston.gov → uct-055.
- John Wick, BTTF II date (Oct 21 2015), Army of Darkness "boomstick", Jurassic Park Ford Explorer XLT, Platoon/Willem Dafoe, Aristocats 1970, Parasite, etc. — high-confidence knowledge, no conflict found.

## Could not fully verify

1. **mov-049 — "The Specials (2000) was the first superhero film James Gunn worked on."** The web search for confirmation returned HTTP 429 (rate-limited) on three attempts. Answer based on my own knowledge (Gunn co-wrote The Specials, a 2000 superhero comedy about a superhero team, before writing/directing Super in 2010). Kept the question as written; if a stricter source is wanted, this one should be double-checked (e.g. James Gunn filmography on Wikipedia).
2. **mov-036 — "Sgt. Gordon Elias" in Platoon (1986).** Could not confirm the first name "Gordon" (character is credited as "Sgt. Elias" in standard sources). I removed the first name rather than risk an inaccurate detail; the marked answer (Willem Dafoe) is certain.

Everything else in both packs was either web-verified (above) or is standard, unambiguous factual knowledge (landmark locations, state capitals, major film credits/dates, city nicknames).

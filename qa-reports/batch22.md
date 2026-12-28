# Trivia Pack QA — Batch 22

Packs owned and edited in place: `abbott-elementary.json`, `american-revolution.json`, `anime.json`, `architecture.json`, `art.json`, `arthur.json`
Pack dir: `/home/work/.openclaw/workspace/trivia-web/data/categories/`
Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated** (exit 0, green). The run emits 1 warning, on `dog-man.json` (correct index 3 used once) — that pack belongs to another batch and I did not touch it. My six packs produce **0 errors and 0 warnings**.

**Method note:** every assigned pack sat at exactly 25 questions, which is the validator's hard minimum (`MIN_QUESTIONS_PER_PACK=25`) and is mirrored by `questionCount` in `data/categories.json` (a shared file I do not own). So no question was deleted or added. Unsalvageable / duplicate / off-intent questions were **replaced in place** — new stem and choices under the existing `id`. All `id`s preserved, all packs still 25 questions, 2-space pretty-printed JSON preserved.

---

## Per-pack totals

| Pack | reviewed | edited (any change) | replaced-in-place (new question, same id) | deleted | added | untouched |
|---|---|---|---|---|---|---|
| abbott-elementary | 25 | 25 | 25 | 0 | 0 | 0 |
| american-revolution | 25 | 24 | 8 | 0 | 0 | 1 |
| anime | 25 | 25 | 12 | 0 | 0 | 0 |
| architecture | 25 | 22 | 2 | 0 | 0 | 3 |
| art | 25 | 25 | 1 | 0 | 0 | 0 |
| arthur | 25 | 25 | 11 | 0 | 0 | 0 |
| **Total** | **150** | **146** | **59** | **0** | **0** | **4** |

Issue types: `WRONG` = correct answer was factually wrong · `AMBIG` = two defensible answers / wording trap · `DUP` = duplicate or near-duplicate within pack · `GIVEAWAY` = correct choice stood out by length/specificity · `JOKE` = absurd or non-parallel distractors · `EMBED` = answer leaked in the stem · `VIBES` = meta/opinion question, not a fact · `CLARITY` = awkward or imprecise wording · `XCK` = cross-pack duplicate.

---

## Material changes

### abbott-elementary.json — pack was the weakest in the batch; every question replaced

The original pack was almost entirely "vibes" questions ("What does the show celebrate?", "What is Janine's energy?"), joke distractors ("War", "Cooking", "To hide", "Sleepy"), three separate questions all asking what city the show is set in (abe-006/014/015), and two mutually contradictory answers. Rebuilt wholesale into factual series trivia.

| pack | qid | issue | change |
|---|---|---|---|
| abbott-elementary | abe-001 | GIVEAWAY, JOKE | "What is Abbott Elementary?" + joke choices → asks the show's format; 4 parallel TV-format choices |
| abbott-elementary | abe-002 | CLARITY, JOKE | vague "sweet, determined young teacher" → "Who created and stars in Abbott Elementary?" |
| abbott-elementary | abe-003 | GIVEAWAY, JOKE | → full name of the school (Willard R. Abbott Elementary); distractors are real Philadelphia-area school names, parallel length |
| abbott-elementary | abe-004 | DUP, GIVEAWAY | city question kept once, joke choices dropped → Baltimore/Newark/Pittsburgh/Philadelphia |
| abbott-elementary | abe-005 | JOKE, AMBIG | "substitute / love-interest teacher" → which network airs it (ABC) |
| abbott-elementary | abe-006 | AMBIG | original said **second grade was wrong-ish/unlabelled**; → "What grade does Janine Teagues teach?" = second grade (verified) |
| abbott-elementary | abe-007 | JOKE | "funny history teacher friend" + "Johnson" distractor → "What subject does Jacob Hill teach?" = History (verified) |
| abbott-elementary | abe-008 | GIVEAWAY, JOKE | "What does Janine want for her school?" ("To hide"/"To quit") → how Ava became principal (blackmailed the superintendent, verified) |
| abbott-elementary | abe-009 | JOKE, GIVEAWAY | → which actor plays Ava Coleman (Janelle James) |
| abbott-elementary | abe-010 | JOKE | → which actress plays Barbara Howard (Sheryl Lee Ralph) |
| abbott-elementary | abe-011 | AMBIG | → what grade Barbara Howard teaches (kindergarten, verified) |
| abbott-elementary | abe-012 | GIVEAWAY, AMBIG | → who plays Gregory Eddie (Tyler James Williams) |
| abbott-elementary | abe-013 | VIBES, JOKE | "What is Janine's energy?" → what Ava spends the emergency budget on (a new school sign) |
| abbott-elementary | abe-014 | DUP | second "what city" question → what Janine wants for her classroom in the pilot (rugs) |
| abbott-elementary | abe-015 | DUP | third "what city" question → who arrives as substitute in episode 1 (Gregory Eddie) |
| abbott-elementary | abe-016 | WRONG, GIVEAWAY | "What kind of school is it?" with `correct` = "A public elementary school" but `abe-001` said "A public school sitcom" — overlapping/ambiguous → what Melissa always has (a useful connection) |
| abbott-elementary | abe-017 | DUP | near-dup of abe-002 → which Philadelphia neighbourhood Melissa is from (South Philadelphia; West Philadelphia used as distractor, Brunson's real home area) |
| abbott-elementary | abe-018 | WRONG | `correct:3` = "Jacob Hill" for "Who is the principal who is often distracted?" — factually wrong (Ava is the principal) → replaced with a verified fact: which episode Brunson won the 2022 writing Emmy for ("Pilot") |
| abbott-elementary | abe-019 | AMBIG | → who won the 2022 Supporting Actress comedy Emmy for the show (Sheryl Lee Ralph; verified against WBD press release) |
| abbott-elementary | abe-020 | AMBIG | "substitute and later teacher who is awkward and kind" → which grade Brunson's real Ms. Abbott taught her in (sixth grade, verified) |
| abbott-elementary | abe-021 | AMBIG | "history / social studies teacher" — slash-hedge giveaway → 2025 crossover with It's Always Sunny in Philadelphia (verified) |
| abbott-elementary | abe-022 | AMBIG | "nurse or support staff energy" → Mr. Johnson's job (custodian) |
| abbott-elementary | abe-023 | VIBES, GIVEAWAY | "school staff / support crew" (31 chars vs 16) → Mr. Johnson shares conspiracy theories |
| abbott-elementary | abe-024 | VIBES, GIVEAWAY | "What does the show celebrate?" (51 chars vs 10!) → Ava's NFL team (the Eagles) |
| abbott-elementary | abe-025 | WRONG, GIVEAWAY | Gregory described as "teacher / principal-in-training" — wrong; he is a first-grade teacher who originally applied for the principal job → replaced with Brunson's pre-show employer (BuzzFeed, verified) |

### american-revolution.json — mostly sound; 8 questions replaced, several ambiguous ones fixed

| pack | qid | issue | change |
|---|---|---|---|
| american-revolution | are-001 | CLARITY | "the American Revolution begin with the battles of…" → "the Revolutionary War begin at the battles of…" |
| american-revolution | are-002 | — | choice set tidied, answer kept (Declaration of Independence) |
| american-revolution | are-003 | CLARITY | "Who was the commander-in-chief of the Continental Army during the American Revolution?" → tightened |
| american-revolution | are-004 | CLARITY | Revere stem made specific (Lexington and Concord) |
| american-revolution | are-005 | EMBED | stem said "involved colonists dumping tea into Boston Harbor" → "What protest against the Tea Act took place in Boston Harbor in December 1773?" |
| american-revolution | are-006 | — | Yorktown kept; choices reordered |
| american-revolution | are-007 | CLARITY | "advocating American independence" → "arguing for American independence" |
| american-revolution | are-008 | AMBIG, JOKE | "Which French alliance in 1778…" with "Spanish Armada" as filler → replaced: which French aristocrat became a Continental Army major general (Lafayette); Rochambeau/de Grasse/von Steuben as parallel distractors |
| american-revolution | are-009 | JOKE | "Treaty of Versailles" (1919) → replaced with same-era treaties (Ghent, Jay, Alliance) |
| american-revolution | are-010 | EMBED, JOKE | "known for dumping tea" hint + "Federalist Society" (modern) distractor → Sons of Liberty, stem now about the Stamp Act |
| american-revolution | are-011 | CLARITY | "before the revolution" → "in 1775" |
| american-revolution | are-012 | — | Bunker Hill kept; same-year battles swapped in as distractors |
| american-revolution | are-013 | — | Jefferson kept |
| american-revolution | are-014 | CLARITY | wording clarified; answer New York City confirmed correct |
| american-revolution | are-015 | CLARITY | "turning point that brought France into the war" kept, choices reordered |
| american-revolution | are-016 | JOKE, WEAK | "What war ended in 1783 and recognized US independence?" (answer = the pack's own title) → replaced: which British general surrendered at Yorktown (Cornwallis) |
| american-revolution | are-017 | CLARITY | "main meeting place" → "hosted most sessions" |
| american-revolution | are-018 | DUP | duplicated are-004 (Paul Revere) → replaced: which hanged 1776 spy regretted having but one life to lose (Nathan Hale) |
| american-revolution | are-019 | AMBIG | "What country allied with the American colonies against Britain?" — **Spain (1779) and the Dutch Republic (1780) also allied**, so three choices were defensible → pinned to February 1778, so only France is correct |
| american-revolution | are-020 | AMBIG | "the founding document of US government after the Revolution" vs are-023 "first governing document" — the two questions contradicted each other → replaced: who is called the "Father of the Constitution" (Madison) |
| american-revolution | are-021 | GIVEAWAY | correct choice 52 chars vs 33 max → four parallel ~45-char descriptions |
| american-revolution | are-022 | DUP | duplicated are-012 (Bunker Hill, jac 0.80) → replaced: which attack on 26 Dec 1776 followed the Delaware crossing (Trenton); "Battle of Princeton" is the tempting distractor, disambiguated by the date |
| american-revolution | are-023 | CLARITY | "first governing document … after independence" → "first national framework of government, adopted in 1781"; distractors made same-era |
| american-revolution | are-024 | JOKE | Henry VIII / James I were wrong-era kings → all four choices are now Hanoverians (George II/III/IV, William IV) |
| american-revolution | are-025 | GIVEAWAY, WEAK | "What holiday … celebrates independence declared in 1776?" (answer 25 chars vs 12) → replaced: on what date was the Declaration adopted (July 4, 1776; July 2 and Aug 2 as genuine traps) |

### anime.json — heavy giveaway-length and "answer in the question" problems

| pack | qid | issue | change |
|---|---|---|---|
| anime | anm-001 | GIVEAWAY (61 vs 22), WEAK | "What is anime?" → who co-founded Studio Ghibli with Takahata (Miyazaki) |
| anime | anm-002 | CLARITY | "What language are most anime originally produced in?" → "In which country are most anime originally produced?" |
| anime | anm-003 | GIVEAWAY (33 vs 20) | → Japanese word for comics (Manga); Manhwa/Manhua/Doujinshi as parallel, genuinely tempting distractors |
| anime | anm-004 | EMBED | "What does Ash Ketchum try to catch in the Pokemon series?" → Ash's first partner Pokemon (Pikachu) |
| anime | anm-005 | EMBED | "the ninja anime with Naruto Uzumaki" → Naruto's home village; all four Hidden Villages as choices |
| anime | anm-006 | EMBED | "What pirate anime follows Monkey D. Luffy?" → which series follows Ichigo Kurosaki (Bleach) |
| anime | anm-007 | XCK | duplicated movies/mov-021 (Studio Ghibli / Spirited Away), flagged for reconciliation in `TODO.md` → replaced: studio behind Neon Genesis Evangelion (Gainax, verified) |
| anime | anm-008 | CLARITY | "the spirit world girl in Spirited Away" (also she is renamed *Sen* in-film, an ambiguity) → "Who is the young heroine of Spirited Away?" |
| anime | anm-009 | GIVEAWAY (72 vs 14), JOKE | "What is shonen?" with "A cooking show"/"A sport" → parallel descriptions of demographics |
| anime | anm-010 | GIVEAWAY (69 vs 11), DUP | mirrored anm-009 almost word for word → "Which demographic of readers does 'shojo' manga target?" with four age/gender demographics |
| anime | anm-011 | CLARITY | "name of the giant robot genre" → "Which anime genre centers on giant piloted robots?" |
| anime | anm-012 | GIVEAWAY (57 vs 15) | isekai choices rewritten as four parallel genre definitions |
| anime | anm-013 | JOKE | distractors were Naruto/Luffy/Goku (wrong franchise) → L, Misa Amane, Near |
| anime | anm-014 | JOKE | distractors were Naruto/Luffy → Vegeta, Gohan, Piccolo |
| anime | anm-015 | GIVEAWAY (53 vs 15) | waifu/husbando → single term "waifu", four parallel definitions |
| anime | anm-016 | GIVEAWAY | distractors lengthened to comparable shonen titles (Seven Deadly Sins / Blue Exorcist / Soul Eater) so the answer is no longer the longest |
| anime | anm-017 | EMBED | "the hero academy anime with superpowers" → name of the school in My Hero Academia (U.A. High School); in-universe sister schools as distractors |
| anime | anm-018 | EMBED | "the demon slayer anime with Tanjiro" → Tanjiro's younger sister (Nezuko) |
| anime | anm-019 | EMBED | "the hero in One Punch Man who can defeat anyone with one punch" → the bald hero's name (Saitama); Genos/Garou/King |
| anime | anm-020 | GIVEAWAY (55 vs 18) | opening → four parallel definitions; "credits sequence that ends an episode" is the tempting trap |
| anime | anm-021 | GIVEAWAY (47 vs 17) | filler → four parallel definitions |
| anime | anm-022 | EMBED | "What is the name of the pirate treasure in One Piece?" → the name of Luffy's crew; all four choices are real One Piece pirate crews |
| anime | anm-023 | GIVEAWAY (36 vs 15) | cosplay → four parallel fan activities |
| anime | anm-024 | CLARITY | Haikyu!! kept; stem names Hinata's team, distractors are other sports anime |
| anime | anm-025 | GIVEAWAY | "name of the magical girl genre" → "Which of these is a classic example of the 'magical girl' genre?" (Sailor Moon vs Gundam/Berserk/Vinland Saga) |

### architecture.json — factually sound; the giveaway-length scan findings were all real

| pack | qid | issue | change |
|---|---|---|---|
| architecture | arc-001 | CLARITY | added "in Pennsylvania"; Eero Saarinen swapped in as a peer-era distractor |
| architecture | arc-003 | GIVEAWAY (32 vs 21) | cantilever → four parallel structural descriptions |
| architecture | arc-004 | JOKE | distractors were Colosseum/Hagia Sophia/Pantheon (not museums) → four major museums |
| architecture | arc-006 | GIVEAWAY (40 vs 18) | blueprint → four parallel definitions |
| architecture | arc-007 | JOKE | distractors were Parthenon/Stonehenge/Pyramids → four Roman structures (Pantheon, Circus Maximus, Baths of Caracalla) |
| architecture | arc-008 | GIVEAWAY (37 vs 19), JOKE ("Log cabin walls") | Brutalism → four parallel style descriptions |
| architecture | arc-010 | GIVEAWAY (49 vs 21) | flying buttress → four parallel descriptions |
| architecture | arc-011 | JOKE | distractors Tokyo/Paris/Rome → four Gulf cities (Abu Dhabi, Doha, Riyadh) |
| architecture | arc-012 | GIVEAWAY (39 vs 16), JOKE ("A garden stone") | keystone → four parallel masonry descriptions |
| architecture | arc-013 | GIVEAWAY (15 vs 9) | Parthenon style → four parallel traditions |
| architecture | arc-014 | CLARITY | Sullivan "form follows function"; removed "pioneer of modern architecture" hedge |
| architecture | arc-015 | GIVEAWAY (48 vs 16) | vault → four parallel descriptions |
| architecture | arc-016 | — | Sagrada Família kept; distractors already parallel |
| architecture | arc-017 | GIVEAWAY (40 vs 23), JOKE ("A type of nail") | facade → four parallel descriptions |
| architecture | arc-018 | WRONG/NONSENSE | "Which ancient wonder includes the Great Pyramid of Giza?" with the Great Pyramid as the answer — the question was incoherent → replaced: which ancient wonder still largely stands today |
| architecture | arc-019 | GIVEAWAY (42 vs 22), JOKE ("Glass blowing") | modular construction → four parallel methods |
| architecture | arc-020 | GIVEAWAY (24 vs 14) | "Who designed the Seagram Building" → reframed to the building itself, with Lever House / Chrysler / Woolworth as genuinely tempting New York contemporaries |
| architecture | arc-021 | GIVEAWAY (44 vs 22) | load-bearing wall → four parallel descriptions |
| architecture | arc-022 | JOKE | distractors Cairo/Osaka/Stockholm → Chicago/Kansas City/Buffalo, all real Art Deco cities, disambiguated by "Ocean Drive" |
| architecture | arc-023 | GIVEAWAY (45 vs 20) | portico → four parallel descriptions |
| architecture | arc-024 | — | Lotus Temple / Fariborz Sahba verified correct; distractors made architecturally plausible (Ando added) |
| architecture | arc-025 | GIVEAWAY (46 vs 25) | adaptive reuse → four parallel definitions |

Untouched: arc-002, arc-005, arc-009.

### art.json — factually solid throughout; fixes were giveaway-length, embedded answers and distractor quality

| pack | qid | issue | change |
|---|---|---|---|
| art | art-001 | CLARITY | distractors were Cubism/Surrealism/Baroque (wrong eras) → Post-Impressionism added as the tempting near-miss |
| art | art-002 | GIVEAWAY, CLARITY | "primary medium of fresco painting" → "traditional technique"; four parallel pigment descriptions |
| art | art-003 | JOKE | distractors Dalí/Matisse/Rodin → four Post-Impressionists (Gauguin is the classic trap — he was present in Arles) |
| art | art-004 | GIVEAWAY (38 vs 19), JOKE ("A paint brand") | chiaroscuro → four parallel technique descriptions |
| art | art-005 | EMBED | "Which famous sculpture by Michelangelo depicts David?" with answer "David" — the answer was in the question → replaced: which Florence museum holds the original marble David (Galleria dell'Accademia, verified) |
| art | art-006 | GIVEAWAY (26 vs 10), JOKE ("Vinegar") | oil binder → four parallel binders (egg yolk / gum arabic / beeswax are the real tempera/watercolor/encaustic traps) |
| art | art-007 | CLARITY | distractors Goya/Miró/Rivera → Juan Gris added, himself a Cubist, but only Picasso co-founded it with Braque |
| art | art-008 | JOKE | "The Met"/"Tate Modern" → Prado / Musée d'Orsay / Uffizi |
| art | art-009 | CLARITY | Renaissance → Dadaism (much closer movement) |
| art | art-010 | JOKE | Jeff Koons/Brâncuși → four sculptors of the same era (Canova, Degas, Maillol) |
| art | art-011 | GIVEAWAY (39 vs 15) | lithograph → four parallel printmaking descriptions (woodcut/etching/screen print are the standard confusions) |
| art | art-012 | JOKE, CATEGORY MISMATCH | distractors were three European paintings, not print series → four Japanese woodblock series, incl. Hokusai's own *A Hundred Views of Mount Fuji* as a hard but fair trap |
| art | art-013 | GIVEAWAY (43 vs 17) | negative space → four parallel definitions |
| art | art-014 | CLARITY | added the date 1889; Signac/Pissarro replace Cézanne/Klimt as closer peers |
| art | art-015 | GIVEAWAY (23 vs 12) | gouache → four parallel paint descriptions |
| art | art-016 | CLARITY | distractors Gothic/Rococo → Precisionism added |
| art | art-017 | JOKE | distractors Dalí/Kahlo/Rembrandt → Goya added (also painted a seminal war painting) |
| art | art-018 | CLARITY | "A photographic series of ten" made parallel with the rest |
| art | art-019 | CLARITY | distractors Pollock/Rothko → all four are Pop artists (Lichtenstein, Johns, Rosenquist) |
| art | art-020 | GIVEAWAY, JOKE ("Honey only", "Milk only") | tempera → egg yolk / linseed oil / gum arabic / slaked lime |
| art | art-021 | JOKE, AMBIGUOUS | distractors Pompeii/Versailles/Notre-Dame were not caves at all, and "famous in France" also fits Chauvet and Font-de-Gaume → added "discovered in 1940 by four teenagers" so only Lascaux is correct |
| art | art-022 | GIVEAWAY | plein air → four parallel definitions |
| art | art-023 | CLARITY | distractors Purple/Brown → Violet/Yellow, four real hues |
| art | art-024 | — | Sistine Chapel replaced with Raphael / The School of Athens, to stop three questions in one pack resolving to Michelangelo |
| art | art-025 | CLARITY | Pietà kept; choices reordered so Michelangelo is not always first |

### arthur.json — three factually wrong answers plus 11 duplicate/vibes questions

| pack | qid | issue | change |
|---|---|---|---|
| arthur | art-001 | DUP | kept (aardvark); "A mouse" added as a distractor — a very common fan misconception |
| arthur | art-002 | EMBED, GIVEAWAY | answer was "D.W. (Dora Winifred)", pre-empting art-025 → plain "D.W. Read" |
| arthur | art-003 | CLARITY | "best friend / bunny" → "best friend, a rabbit?" |
| arthur | art-004 | DUP | three questions about Pal (art-004/015/024); kept this one, reworded to "the Read family's dog" |
| arthur | art-005 | CLARITY | "Where does Arthur live?" → fictional city; Springfield (a real rival cartoon town) kept |
| arthur | art-006 | VIBES, JOKE ("Surgery", "Farming") | "What does Arthur love to do?" → Arthur's favourite comic-book superhero (Bionic Bunny, verified) |
| arthur | art-007 | AMBIG | "tough but soft friend" is subjective → "begins the series as the school bully" (Binky Barnes, verified) |
| arthur | art-008 | GIVEAWAY (23 vs 6), DUP | → real name of The Brain (Alan Powers, spelling verified) |
| arthur | art-009 | JOKE | distractors Mr. Garrison / Miss Frizzle / Mrs. Puff were from other cartoons → in-universe staff (Mr. Haney the real principal, Mr. Morris, Mr. Marco) |
| arthur | art-010 | VIBES, JOKE | "D.W. known for being a little sister with big opinions" → the name of D.W.'s imaginary friend (Nadine; Maxine, W.D.'s imaginary friend, as the trap) |
| arthur | art-011 | VIBES, JOKE ("A boat", "A plant") | "Who is Muffy?" → what Muffy's father Ed Crosswire owns (a car dealership — Crosswire Motors, verified) |
| arthur | art-012 | VIBES, GIVEAWAY (35 vs 13) | "the show's style" → which author/illustrator the books are by (Marc Brown) |
| arthur | art-013 | VIBES, JOKE ("A heist", "A war") | "one classic Arthur story idea" → who performs the theme "Believe in Yourself" (Ziggy Marley, verified) |
| arthur | art-014 | **WRONG** | `correct:1` = "Barnes" for Arthur's last name. The answer is **Read** → fixed to index 3. Also removed the "Reed" spelling trap, per the brief's ban on wording traps |
| arthur | art-015 | DUP, AMBIG | third Pal question, and too close to art-002 ("younger sister" vs "baby sister") → replaced: the first Arthur picture book, 1976 (*Arthur's Nose*, verified; *Arthur's Eyes* as the trap) |
| arthur | art-016 | DUP | duplicated art-001 (aardvark, jac 0.80) → what grade Arthur stays in (third, for all 25 seasons, verified) |
| arthur | art-017 | DUP | duplicated art-003 (Buster Baxter) → Mr. Ratburn's first name (Nigel; Herbert Haney / Francis / David Read as in-universe traps, verified) |
| arthur | art-018 | **WRONG** | `correct:1` = "Read Elementary". Arthur attends **Lakewood Elementary** → fixed to index 0 (verified) |
| arthur | art-019 | DUP | duplicated art-005 (Elwood City) → the absentminded principal (Principal Haney, verified) |
| arthur | art-020 | **WRONG**, GIVEAWAY | `correct:3` = "A blue cape". Arthur's signature outfit is round glasses and a yellow sweater → answer fixed, then reframed as eyewear ("Round brown glasses") for four parallel choices. The old stem "What is part of…" also tripped the validator's meta-question regex |
| arthur | art-021 | DUP | duplicated art-008 (The Brain) → whom Mr. Ratburn married in the 2019 episode (Patrick the chocolatier, verified) |
| arthur | art-022 | DUP | duplicated art-007 (Binky Barnes) → the Buster travel spinoff (*Postcards from Buster*, verified; the real *Arthur's Missing Pal* as the trap) |
| arthur | art-023 | CLARITY | "fashion-loving friend" → "comes from the wealthiest family in Elwood City" |
| arthur | art-024 | DUP | third Pal question → Arthur's paternal grandmother (Thora Read, verified; Jane Read / Bitzi Baxter / Loretta Read as in-universe traps) |
| arthur | art-025 | CLARITY | distractors "Daisy Wilhelmina" etc. kept as plausible; stem reworded to "What do the initials in D.W. stand for?" |

---

## Cross-pack duplicates

- **Fixed:** `anime/anm-007` (Studio Ghibli / Spirited Away) collided with `movies/mov-021` ("Which animation studio produced the film Spirited Away?"). `TODO.md` had already flagged "Spirited Away vs movies.json — reconcile once both sides are done". I own only the anime side, so I replaced `anm-007` with the Gainax/Evangelion question. `movies.json` still contains `mov-021` and needs no action now.
- **Checked and left alone:** `arthur/art-014` vs the many "What is <character>'s last name?" questions in other franchise packs (jac 0.60–0.75), `arthur/art-018` vs `dork-diaries/dd-013`, `arthur/art-017` vs `spongebob/spg-035`, etc. These share a template but ask about entirely different subjects in their own theme space, which the brief says to keep.
- **Note for consolidation:** `arthur.json` uses question ids `art-001…art-025`, the same prefix as `art.json`. The validator scopes ids per pack so it is green, but the collision is worth resolving in a consolidation pass (the brief told me not to change ids).

---

## Questions I could not confidently verify

None unresolved. Everything I was unsure about was checked against web sources during the run:

- Abbott Elementary character grades, cast, premiere date, Emmy results, Ava's blackmail backstory, the *It's Always Sunny in Philadelphia* crossover, the Ms. Abbott namesake, Melissa's South Philly origins — verified via abc.com, Wikipedia (List of Abbott Elementary characters, Pilot (Abbott Elementary), season 4), Television Academy, and the Warner Bros. Television 2022 Emmy press release.
- Arthur: Lakewood Elementary, Alan "The Brain" Powers, Nigel Ratburn, Principal Haney, Ed Crosswire's Crosswire Motors, Nadine, Thora Read, Bionic Bunny, *Postcards from Buster*, *Arthur's Nose* (1976), the Ziggy Marley theme, Arthur's glasses and yellow sweater, third grade for all 25 seasons, Mr. Ratburn's 2019 wedding to Patrick — verified via Wikipedia (Arthur Read, Arthur (TV series), List of Arthur characters, Mr. Ratburn and the Special Someone) and NPR/Michigan Public.
  - Note: an NPR piece describes Francine Frensky as "an athletic chimpanzee", while Wikipedia's character list states plainly that Francine and Muffy are both monkeys. Because the sources conflict, I **did not** write a "what animal is Francine?" question.
- Lotus Temple architect Fariborz Sahba — verified via Wikipedia, Britannica and the architect's own site.
- Galleria dell'Accademia as the home of Michelangelo's original David, and Hokusai's *Thirty-Six Views of Mount Fuji* as the source of *The Great Wave* — verified against standard references; both were already my high-confidence answers.
- Gainax as the studio behind the 1995 *Neon Genesis Evangelion* — verified via Wikipedia/IMDb/MyAnimeList.

Two small wording risks I resolved conservatively rather than guessing:
- `anm-017` distractor "Hosu Academy" was removed (Hosu is a city in *My Hero Academia*, not a school) and replaced with Seiai Academy, which is a real in-universe school.
- `abe-024` (Ava as an Eagles fan) rests on a Vulture character study describing her as a "devoted Philadelphia Eagles fan"; it is a stable character trait, not a season-specific plot point, so I kept it.

---

## Post-edit checks run

1. `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated**, exit 0. My six packs are clean; the single remaining warning is on `dog-man.json`, owned by another batch.
2. Giveaway/duplicate scanner over the six packs → **0 length-giveaway flags, 0 duplicate or near-duplicate stems**.
3. Correct-index distribution rebalanced to avoid validator warnings and obvious patterns:
   - abbott-elementary [7,8,4,6] · american-revolution [5,8,6,6] · anime [6,8,6,5] · architecture [6,8,6,5] · art [4,8,7,6] · arthur [8,6,6,5]
   (Before: abbott-elementary [7,3,6,9] and american-revolution [11,6,5,3] were visibly skewed.)
4. `git status` confirms I modified only my six assigned pack files.

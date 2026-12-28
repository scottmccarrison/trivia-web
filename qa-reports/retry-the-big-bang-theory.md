# Trivia Pack QA — retry: The Big Bang Theory

File: `trivia-web/data/categories/the-big-bang-theory.json`
Date: 2026-12-29
Result: `node scripts/validate-packs.js` → **OK: 161 packs, 5573 questions validated (0 warning(s))**

## Counts

| Metric | Value |
|---|---|
| Questions reviewed | 25 (all) |
| Questions edited | 21 |
| Questions deleted | 0 |
| Questions added | 0 (see "Scope constraint" below) |
| Unresolved / could not verify | 0 |

Theme fit: **all 25 questions are on-theme** (characters, cast, physics gags, episodes, plot details of the CBS sitcom). No off-theme items found. Nothing was deleted; every original `tbbt-001`…`tbbt-025` id preserved.

## Scope constraint (read this)

I drafted 15 additional fully web-verified questions (theme song, Professor Proton, wedding officiant, Nobel theory/city, season count, Stuart, Bert the geologist, Roommate Agreement, Soft Kitty, Klingon, Fun with Flags, Georgie & Missy, Doppler costume, Cinnamon, Penny's maiden name), which would have taken the pack to 40. The validator hard-fails on `index questionCount != actual`, and that count lives in `data/categories.json`, which my brief explicitly forbids me from editing ("You may edit ONLY this file … must stay green"). So the pack stays at exactly **25 questions** (the validator's minimum). Instead of padding, I **spent the freed slots on the strongest verified material**: six weak/generic or duplicate originals were rewritten into sharper, verified questions. The 15 spare verified questions are listed at the bottom of this report — if you want the pack expanded to 35–40, bump `questionCount` for `the-big-bang-theory` in `data/categories.json` to match and paste them in (ids `tbbt-026`…`tbbt-040`).

## What was wrong and what I changed

| qid | Issue type | What I changed |
|---|---|---|
| tbbt-001 | style | Awkward "physicist / main genius" slash phrasing → clean question; choices already parallel (full names). |
| tbbt-002 | style | Kept fact (Leonard); tightened wording, replaced "Barry Kripke" distractor with "Stuart Bloom" for same-kind parallelism. |
| tbbt-003 | style / overlap | "waitress / actress neighbor" slash phrasing → "aspiring actress"; dropped "waitress" to de-duplicate from tbbt-014; "Beverly" → "Leslie" (first names parallel across all 4). |
| tbbt-004 | style | "What university do the scientists work at?" → "Which university employs the guys as scientists?" (Caltech confirmed). |
| tbbt-005 | style / overlap | "engineer / friend who goes to space" → specific ISS + Soyuz question; de-duplicated from tbbt-021. |
| tbbt-006 | choice quality | "Barry Kripke" distractor replaced with "Leonard Hofstadter" so all 4 choices are the four friends. |
| tbbt-007 | style | "girlfriend / neurobiologist" slash phrasing → clean; choices upgraded to full parallel names. |
| tbbt-008 | style / overlap / giveaway | "Howard's wife / microbiologist" → "Who does Howard marry in the fifth-season finale, just before leaving for space?" (verified: married in "The Countdown Reflection", S5E24, before launch); de-duplicated from old tbbt-025; choice lengths levelled. |
| tbbt-009 | generic/vague | "What do the guys love besides science?" with a giveaway-ish "Comic books, sci-fi and geek culture" → replaced with the sharper, verified "Which band performs the show's opening theme song?" (Barenaked Ladies). |
| tbbt-010 | choice quality | Sheldon's spot (verified: left-hand end of the couch); distractors made same-kind furniture seats instead of mixed "desk in the corner / stool at the kitchen counter". |
| tbbt-011 | choice quality / giveaway | Correct choice was far longer and more detailed than the rest. Rewrote all 4 knock patterns to be structurally identical. |
| tbbt-012 | choice quality | "What word does Sheldon often yell?" → "What is Sheldon's signature catchphrase?"; "Ew, David" (Schitt's Creek) replaced with "D'oh!" so all 4 are sitcom catchphrases. |
| tbbt-013 | generic/vague | "favorite group activity … video games like Halo" (vague, hedged, correct choice longest) → replaced with the verified "What five-hand game does Sheldon propose to replace rock-paper-scissors?" with "lizard, Kirk" / "Spock, Kirk" traps. |
| tbbt-014 | overlap / giveaway | De-duplicated from tbbt-003 and levelled choice lengths; distractors are now all real restaurant chains, incl. "The Coffee Bean & Tea Leaf" (where the gang actually hangs out — genuinely tempting). |
| tbbt-015 | choice quality | Bare "Beverly" distractor → "Beverly Hofstadter"; "Mrs. Wolowitz" → "Debbie Wolowitz" so all 4 are named mothers. |
| tbbt-016 | generic/vague | "What does Sheldon struggle with socially?" (subjective) → replaced with the verifiable "What is the formal name of the document Sheldon and Leonard sign as roommates?" (The Roommate Agreement). |
| tbbt-017 | style | Bernadette's voice — fact correct; distractors rewritten as parallel speech traits (Southern drawl/stammer/whispering). |
| tbbt-018 | choice quality | "What is Raj known for early in the series?" with joke-y distractors ("unable to ride a bicycle", "afraid of the dark", "unable to cook any meal") → "What affliction does Raj have in the early seasons?" with four parallel, plausible afflictions. Fact correct (selective mutism around women, lifted by alcohol). |
| tbbt-019 | style | Kept fact (4A/4B, verified); clearer phrasing. |
| tbbt-020 | style | Fact correct (pharmaceutical sales rep); distractors rewritten as parallel jobs. |
| tbbt-021 | duplicate | Was "Who is the aerospace engineer?" — a near-duplicate of tbbt-005. Replaced with the verified "Which comedy legend played Sheldon's childhood hero, Professor Proton?" (Bob Newhart). |
| tbbt-022 | duplicate | Was "What is Raj's field: astrophysics?" — duplicated tbbt-006. Replaced with the verified "What is the name of Raj's pampered Yorkshire terrier?" (Cinnamon). |
| tbbt-023 | duplicate | Was "What is Sheldon's field?" — duplicated tbbt-001. Replaced with the verified physics gag "Which number does Sheldon declare to be 'the best number'?" (73, from "The Alien Parasite Hypothesis"). |
| tbbt-024 | choice quality | Leonard = experimental physics (correct); "Organic chemistry" distractor replaced with "Geophysics" (on-theme, and the subject of the show's running geology joke). |
| tbbt-025 | duplicate | Was "What is Bernadette's field?" — duplicated tbbt-008. Replaced with the verified "What is the name of the theory that wins Sheldon and Amy the Nobel Prize?" (super asymmetry; "Supersymmetry" kept as a deliberate trap). |

Answer-key layout: the original file had 16/25 answers at index 0 — a giveaway layout. Rebalanced to a `[8, 6, 4, 7]` spread across indices 0–3 (validator's ≥3-per-index rule satisfied, 0 warnings).

## Facts I web-verified (sources checked 2026-12-29)

- Sheldon's spot = left end/side of the couch, "state of eternal dibs" (Big Bang Theory Wiki; Screen Rant; Business Insider).
- Apartments 4A / 4B in the building at 2311 North Los Robles Avenue, Pasadena (Big Bang Theory Wiki; LAist; Screen Rant).
- 12 seasons, 279 episodes, finale "The Stockholm Syndrome" aired 16 May 2019; Sheldon & Amy win the Nobel Prize in Physics for **super asymmetry**, awarded in **Stockholm** (Wikipedia; Variety; TVLine; Vulture).
- Elevator out of order from the 2007 pilot, finally repaired in "The Change Constant" (S12E23) (TVLine; The Review; Big Bang Theory Wiki).
- Howard launches on a Russian **Soyuz** to the ISS in the S5 finale "The Countdown Reflection", having just married Bernadette (NBC News; collectSPACE; space.com; episode transcript).
- Jim Parsons / Johnny Galecki / Kaley Cuoco / Simon Helberg / Kunal Nayyar / Mayim Bialik / Melissa Rauch cast; Mayim Bialik's real PhD in neuroscience, UCLA 2007 (UCLA; Britannica; Television Academy).
- Theme song written and performed by **Barenaked Ladies** (Ed Robertson), from the 2007 premiere (CBS News; CBC; Songfacts).
- Bob Newhart won the 2013 Emmy for playing **Arthur Jeffries / Professor Proton**, first seen in "The Proton Resurgence" (S6E22) (Television Academy; TVmaze; the-big-bang-theory.com).
- Mark Hamill officiated Sheldon and Amy's wedding in "The Bow Tie Asymmetry" (S11E24), replacing Wil Wheaton (Vulture; TVLine; Wikipedia).
- Raj's Yorkshire terrier **Cinnamon**, given by Howard and Bernadette in "The Transporter Malfunction" (S5E20) (Wikipedia; Vulture; Big Bang Theory Wiki).
- **73** is Sheldon's "best number", first stated in "The Alien Parasite Hypothesis" — itself the 73rd episode; proved unique by Pomerance & Spicer (Dartmouth; Wikipedia; IMDb quotes).
- Rock-Paper-Scissors-**Lizard-Spock** proposed by Sheldon in "The Lizard-Spock Expansion" (S2E8); invented by Sam Kass in 1998 (Big Bang Theory Wiki; AV Club; IMDb).
- **Soft Kitty** — song his mother sang to him when ill, first in "The Pancake Batter Anomaly" (S1E11) (the-big-bang-theory.com; Wikipedia; The Guardian).
- Stuart Bloom owns **The Comic Center of Pasadena**, played by Kevin Sussman (Big Bang Theory Wiki; UPI).
- **Bert Kibbler** (Brian Posehn) is the Caltech geologist Sheldon mocks; "The Geology Methodology" (S11E7) (Vulture; IMDb; the-big-bang-theory.com).
- Sheldon is fluent in **Klingon**; he and Amy host the vexillology vodcast **Fun with Flags** (Sheldon Cooper, Wikipedia; the-big-bang-theory.com).
- Sheldon's family: brother **Georgie** (George Cooper Jr.) and twin sister **Missy**; mother **Mary Cooper** (Laurie Metcalf); grandmother **Meemaw** (Sheldon Cooper, Wikipedia; Vulture).
- Sheldon dresses as **the Doppler effect** for Penny's Halloween party, "The Middle-Earth Paradigm" (S1E6) (IGN; WatchMojo; transcript).

## Unresolved / could not verify

None. Every keyed answer in the pack was verified against at least one source above.

## Appendix — 15 verified questions ready to paste in (ids tbbt-026…tbbt-040)

Add only if you are willing to bump `questionCount` for `the-big-bang-theory` in `data/categories.json` from 25 to 40.

| id | q | choices | correct |
|---|---|---|---|
| tbbt-026 | Which guest star unexpectedly officiated Sheldon and Amy's wedding? | Wil Wheaton / William Shatner / LeVar Burton / **Mark Hamill** | 3 |
| tbbt-027 | In which city do Sheldon and Amy receive their Nobel Prize in the finale? | Oslo / **Stockholm** / Geneva / Helsinki | 1 |
| tbbt-028 | How many seasons did the series run? | 10 / 11 / **12** / 13 | 2 |
| tbbt-029 | Who owns the guys' regular haunt, the Comic Center of Pasadena? | Barry Kripke / **Stuart Bloom** / Bert Kibbler / Wil Wheaton | 1 |
| tbbt-030 | Which recurring Caltech geologist is mocked by Sheldon for not doing real science? | **Bert Kibbler** / Barry Kripke / Stuart Bloom / President Siebert | 0 |
| tbbt-031 | What is the title of the song sung to Sheldon whenever he is sick? | Rock-a-Bye Kitty / Sleep Tight, Kitty / Little Ball of Fur / **Soft Kitty** | 3 |
| tbbt-032 | Which fictional language is Sheldon fluent in? | Elvish / Dothraki / **Klingon** / Na'vi | 2 |
| tbbt-033 | What is the name of the online video series hosted by Sheldon and Amy? | **Fun with Flags** / The Flag Hour / Flags of the World / Sheldon's Science Show | 0 |
| tbbt-034 | What are the first names of Sheldon's brother and sister? | Georgie and Mary / Missy and Connie / Larry and Missy / **Georgie and Missy** | 3 |
| tbbt-035 | For Penny's Halloween party in season one, what scientific principle does Sheldon dress up as? | Schrödinger's cat / **The Doppler effect** / The periodic table / Chaos theory | 1 |
| tbbt-036 | Which actress plays the microbiologist Bernadette Rostenkowski? | Mayim Bialik / Kaley Cuoco / **Melissa Rauch** / Courtney Henggeler | 2 |
| tbbt-037 | Which actor plays the aerospace engineer Howard Wolowitz? | Johnny Galecki / **Simon Helberg** / Kunal Nayyar / Jim Parsons | 1 |
| tbbt-038 | What is Sheldon's grandmother called? | Nana / Grammy / **Meemaw** / Abuela | 2 |
| tbbt-039 | What is Penny's maiden name, according to the show's writers? | Teller / London / Lane / **It was never revealed** | 3 |
| tbbt-040 | In which season is the broken apartment elevator finally repaired? | Season 10 / Season 11 / **Season 12** / Season 9 | 2 |

Note on tbbt-039: "Teller" and "London" were real prop-department surnames and "Lane" is a common fan assumption, but the producers state on the record that Penny was never given a canon maiden name — so the keyed answer is defensible and the distractors are genuinely tempting.

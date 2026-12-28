# Trivia Pack QA — retry: `hamilton`

File owned/edited: `trivia-web/data/categories/hamilton.json` (only file touched).
Validator: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (6 warning(s))** — zero errors/warnings for `hamilton` (the 6 warnings are pre-existing in space/soccer/tennis/ted-lasso/big-bang-theory).

## Summary per pack

| pack | reviewed | edited (material) | deleted | added (replaced in place) |
|---|---|---|---|---|
| hamilton | 36 | 33 | 0 | 0 (ids preserved; content rewritten under same ids) |

Question count kept at 36 — `data/categories.json` carries `questionCount: 36` and that file is out of my edit scope, so no question was deleted or added; weak questions were rewritten in place under their existing ids. All 36 ids `ham-001 … ham-036` preserved, JSON pretty-printed with 2-space indent, `confidence`/`source` fields retained (sources updated to what was actually verified).

## Systemic issue fixed across the pack

**Predictable answer position.** Original file keyed answers in a strict `0,1,2,3,0,1,2,3…` rotation for the first 31 questions — the correct slot was guessable without reading the question. Answer positions are now shuffled to an irregular sequence with a perfectly balanced distribution `[9,9,9,9]` (validator's MIN_INDEX_USES satisfied with no warning).

**Giveaway layout / joke fillers.** Original pack had correct answers that were long hedged phrases against absurd distractors ("A bank crash", "A war treaty", "A real-estate deal", "Only opera", "Only country", "A dance battle", "A horse race", "A bake-off", "King", "Mayor of Boston", "Longest-running disaster epic", "Only a jazz club piece"). All replaced with parallel, same-category, genuinely tempting distractors (real song titles, real Broadway theatres, real historical offices, real cast/creative-team names). A post-edit script confirmed no correct answer is >1.8× or <0.5× the mean distractor length, with one documented exception (ham-020, below).

## Material changes

| qid | issue type | what changed |
|---|---|---|
| ham-001 | style | Stem → "Who wrote the book, music, and lyrics for Hamilton?" (verified: IBDB opening-night credits). Distractors (Webber/Sondheim/Larson) already parallel — kept. |
| ham-002 | triviality / answer embedded | "What historical figure is Hamilton about?" → "Which biography inspired Lin-Manuel Miranda to create Hamilton?" → Ron Chernow's *Alexander Hamilton* (verified in IBDB credits: "Inspired by the book *Alexander Hamilton* by Ron Chernow"). Four parallel biography choices. |
| ham-003 | broken wording + giveaway | "name of the opening number style that sets up the show" → "What is the title of the musical's opening number?" Removed the giveaway choice "Alexander Hamilton (title number)". |
| ham-004 | ok | Kept (Aaron Burr); distractors already parallel. |
| ham-005 | ambiguous answer + giveaway | Keyed choice was "Talk less, smile more / Wait for it" (two answers in one, longest choice). → lyric completion: "'Talk less, …'" → "Smile more" (verified in 'Aaron Burr, Sir' lyrics). Distractors "Fight/Write/Wait more". |
| ham-006 | giveaway (correct was shortest vs long titles) | Distractors replaced with parallel short titles: Yorktown / Non-Stop / **My Shot** / Satisfied. |
| ham-007 | giveaway | Correct choice was "Eliza Hamilton (Schuyler)". → four parallel full names incl. Maria Reynolds. |
| ham-008 | ok | Kept (Angelica, Eliza, and Peggy); distractors already parallel (First-Lady names). |
| ham-009 | answer embedded | "What song introduces the Schuyler sisters…" → literally answered by "The Schuyler Sisters". → "In 'The Schuyler Sisters', what does Angelica say she is looking for?" → "A mind at work" (verified in lyrics). |
| ham-010 | factually wrong / ambiguous | "Who plays the humorous King George?" but choices were *characters*. → "Who originated the role of King George III on Broadway?" → Jonathan Groff (verified IBDB + linmanuel.com). Distractors: three original-cast leads. |
| ham-011 | weak distractors | Burr song replaced with "One Last Time"; all four now King-George-era titles. |
| ham-012 | style | Reworded to "Which war provides the backdrop for Act One of Hamilton?" (American Revolution). |
| ham-013 | ambiguous | "close friend and fellow soldier" also fits Lafayette and Mulligan. → "…portrayed as a passionate abolitionist?" → John Laurens (verified: Laurens is the show's abolitionist). |
| ham-014 | joke distractor | "Charlemagne" removed. Distractors now French/revolutionary figures active in the period (Rochambeau, Napoleon, Louis XVI). |
| ham-015 | nonsense question | "name of the battle where … Laurens is involved in war storylines" with answer "Revolutionary War battles (Yorktown era)". → "Whom does Philip Hamilton duel in the musical?" → George Eacker (verified: 'Blow Us All Away'; Eacker, Wikipedia). |
| ham-016 | giveaway | Correct was "Yorktown (The World Turned Upside Down)" vs short distractors. → all four plain song titles; stem quotes the lyric so the answer isn't embedded. |
| ham-017 | trivial + answer embedded | "Who becomes the first Secretary of the Treasury in the show?" (Hamilton) → "Which cabinet post does Hamilton take after the war?" Four real cabinet posts. |
| ham-018 | invented distractors | "Senate Showdown / Floor Fight / Debate Club" → real Act II titles (The Room Where It Happens, Washington on Your Side, Non-Stop). |
| ham-019 | joke fillers | "Only opera / Only country / Only jazz" → Baroque opera, Bluegrass and folk, Disco and funk. |
| ham-020 | giveaway | Correct "Burn" vs long titles → four one-word titles (Helpless / Non-Stop / **Burn** / Yorktown). See "not fully resolved" note. |
| ham-021 | weak distractors | → "Which song finds Alexander and Eliza grieving after Philip's death?" Distractors now Blow Us All Away (very tempting), Stay Alive, Dear Theodosia. |
| ham-022 | giveaway (correct far longest) | Distractors lengthened to real long titles: The Room Where It Happens / The World Was Wide Enough / Your Obedient Servant. |
| ham-023 | ok / style | "Who shoots Alexander Hamilton in the famous duel?" → "Who kills Alexander Hamilton in the duel at Weehawken?" |
| ham-024 | ok / precision | Added "eldest" (Philip Hamilton verified as the eldest son). |
| ham-025 | joke fillers + giveaway | "A bank crash / A war treaty / A real-estate deal" → four parallel full-sentence scandals (Burr's plot, Jefferson's dealings, Washington's resignation). |
| ham-026 | duplicate answer (My Shot already ham-006) | → "Who leads the song 'Guns and Ships'?" → Marquis de Lafayette (verified credits: "Guns and Ships" – Burr, Lafayette, Washington & Company). |
| ham-027 | broken wording + embedded | "What song has Helpless / romantic duet vibes with Eliza?" → "Which song do Hamilton and Eliza sing together after the winter's ball?" Removed "vibes". |
| ham-028 | wrong song title in choices | "Quiet Uptown" is not a title → "Take a Break". Stem now cites the rewind device (verified: "Satisfied" rewinds the ball). |
| ham-029 | vibe/meta question | "What is the show's big idea about history?" with answers "Only money wins / Never compromise / Kings always win" → factual: "At which Broadway theatre did Hamilton open in 2015?" → Richard Rodgers Theatre (verified IBDB/Playbill, Aug 6 2015). |
| ham-030 | style | "Where does much of Hamilton's story start in America?" → "Which city does the young Hamilton arrive in at the start of the musical?" → New York (verified: 'Aaron Burr, Sir' opens "1776. New York City"). |
| ham-031 | joke fillers + giveaway + wrong framing | "What office does Hamilton never achieve but Burr seeks?" with "King / Mayor of Boston" and hedged correct "President (Burr runs; Hamilton is statesman/Secretary)". → "Which office did Aaron Burr hold at the time of his 1804 duel with Hamilton?" → Vice President of the U.S. Distractors Governor of New York (very tempting), Secretary of State, Chief Justice. |
| ham-032 | duplicate of ham-019 + joke fillers | "What is the show's mix of styles known for?" ("Silent film / Documentary only / Opera only") → "Who directed the original Broadway production of Hamilton?" → Thomas Kail (verified Tony 2016; distractors Lacamoire, Blankenbuehler, Seller). |
| ham-033 | factually wrong answer | "What song deals with Hamilton stepping away from politics?" keyed "One Last Time" — it is *Washington* who steps down. → "In which song does George Washington tell Hamilton he will not run for president again?" → One Last Time (verified lyrics: "I'm stepping down. I'm not running for President"). |
| ham-034 | style | "Who succeeds Washington as president in history and the show's context?" → "…as referenced in the musical?" → John Adams (verified; Adams referenced in 'I Know Him'). |
| ham-035 | joke fillers | "What is a duel in the musical about?" ("A dance battle / A horse race / A bake-off") → "Where does the fatal duel between Hamilton and Burr take place?" → Weehawken, New Jersey (verified). |
| ham-036 | joke fillers + giveaway | "What Broadway milestone is Hamilton famous for?" ("First silent show / Longest-running disaster epic / Only a jazz club piece") → "How many Tony Awards did Hamilton win in 2016?" → Eleven (verified: 11 wins from 16 nominations). Distractor "Sixteen" = nominations, deliberately tempting. |

Unchanged in substance: ham-004, ham-008 (both were already on-theme, factually correct, and had parallel choices). All other 34 questions were edited.

## Fact-verification performed (web)

Verified against IBDB, Playbill, TonyAwards.com, linmanuel.com, the OCR'd Broadway cast-album lyric booklet, Hamilton (musical) Wikipedia cast/song tables, New York Theatre Guide and BroadwayWorld:
- Book/music/lyrics by Lin-Manuel Miranda; inspired by Ron Chernow's *Alexander Hamilton*
- Opened Broadway 6 Aug 2015, Richard Rodgers Theatre; directed by Thomas Kail (Tony 2016); choreography Andy Blankenbuehler; orchestrations Alex Lacamoire; producer Jeffrey Seller
- 11 Tonys from 16 nominations in 2016
- Original Broadway cast incl. Jonathan Groff (King George), Daveed Diggs (Lafayette/Jefferson, Tony Featured Actor), Christopher Jackson (Washington), Leslie Odom Jr. (Burr), Phillipa Soo (Eliza), Anthony Ramos (Laurens/Philip), Okieriete Onaodowan (Mulligan/Madison)
- Lyrics/plot points: "Talk less. Smile more." ('Aaron Burr, Sir'); "a mind at work" ('The Schuyler Sisters'); "I'm stepping down. I'm not running for President" ('One Last Time'); Angelica's rewind device ('Satisfied'); Eliza burns the letters ('Burn'); Philip duels George Eacker ('Blow Us All Away'); 'It's Quiet Uptown' follows Philip's death; "1776. New York City"; "Guns and Ships" led by Lafayette; Act One backdrop = American Revolution; John Laurens as the show's abolitionist; Weehawken, NJ as the duel site for both Philip's and Alexander's duels; Burr was VP in 1804; John Adams succeeded Washington.

## Not fully resolved / caveats

- **ham-020 ("Burn")** — verified correct, but the answer is 4 characters against distractors of 8–9 ("Helpless", "Non-Stop", "Yorktown"). All four are genuine one-word Hamilton song titles, so the choices are parallel in kind and specificity; the correct answer being the *shortest* is an artifact of the real title, not a hedge/giveaway phrasing. I deliberately did not fabricate a longer distractor set. Same trade-off, much smaller, on ham-022 where the true finale title is inherently the longest string in the set (mitigated by using only long multi-word titles as distractors). Attempted to source an alternative Eliza question ("That Would Be Enough") to remove the asymmetry, but the search API returned HTTP 429 and Genius/Fandom/Broadway Direct returned 403/bot-challenge, so I did not swap in an unverified fact.
- No question was left factually unverified. Nothing was deleted, added, or renumbered.

## Notes for the main agent

- The pack previously passed the automated validator despite ~25 questions with joke filler, giveaway-length answers, embedded answers, one factually wrong key (ham-033) and one nonsense question (ham-015) — the validator's junk-distractor list is narrow, so other packs in this repo may have the same un-flagged problems.
- `hamilton.json` content now overlaps thematically with `theater-musicals.json` / `movie-musicals.json` (they mention Hamilton). Those packs are outside my edit scope; worth a cross-pack duplicate pass if desired.

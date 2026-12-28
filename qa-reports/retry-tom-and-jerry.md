# Trivia Pack QA — retry-tom-and-jerry

Date: 2026-12-28
Pack: `data/categories/tom-and-jerry.json` ("Tom and Jerry")
Scope: editorial fact-check + choice-quality pass per `.openclaw/tmp/qa/BRIEF.md`

## Summary counts

| Pack | Questions reviewed | Edited | Deleted | Added |
|---|---|---|---|---|
| tom-and-jerry | 38 | 38 | 0 | 0 (rewritten in place, ids preserved) |

Every question in the pack was touched. The original file was a placeholder-grade set: 30+ stems were of the form "What is the name of the famous ___ sometimes?" with joke/absurd distractors ("A horse", "A shark", "Heavy metal", "Rap", "Podcasts", "Comics", "Space lasers", "Magic wands") and correct answers that stood out by being the only long, descriptive option ("Slapstick chase with clever tricks", "Light orchestral comedy music", "Household gadget traps", "Tom and Jerry (2021) / The Movie"). All 38 were rewritten into specific, verifiable Tom and Jerry facts; ids `tjy-001`…`tjy-038` and the JSON shape/indent are unchanged. Question count stayed at 38 (within the 25–80 policy).

## Theme fit

All 38 questions are on-theme (characters, creators, episodes, awards, studio history). Three originals were off-theme or unanswerable and were replaced wholesale:

- `tjy-020` asked who created **Droopy** — a Tex Avery/MGM question, not a Tom and Jerry fact. Replaced with the director of the 1992 feature.
- `tjy-033` asked for "the famous droopy dog in the same universe" — false premise (Droopy is not in the Tom and Jerry universe). Replaced with a verified TV-history question.
- `tjy-023` ("name of the ice skating / holiday episode style") and `tjy-025` ("name of the famous vacuum / gadget gags") described no real episode or category. Replaced with concrete facts.

## Material changes

| Pack | qid | Issue type | What changed |
|---|---|---|---|
| tom-and-jerry | tjy-001 | Vague stem + joke distractors | Replaced with "Which Hollywood studio produced the original theatrical shorts?" → Metro-Goldwyn-Mayer. Distractors: Warner Bros. / Walt Disney Productions / Fleischer Studios. |
| tom-and-jerry | tjy-002 | Trivial ("Who is the cat?") | Replaced with the cat's name in the 1940 debut → Jasper. Distractors Jinx/Thomas/Butch (all in-universe names). |
| tom-and-jerry | tjy-003 | Trivial ("Who is the mouse?") | Replaced with first short to use the Tom and Jerry names on screen → The Midnight Snack (1941). Distractors are other 1941–42 shorts. |
| tom-and-jerry | tjy-004 | Ungrammatical ("Who is the big bulldog sometimes?") | Reworded to a specific fact: the bulldog who attacks Tom when woken → Spike. |
| tom-and-jerry | tjy-005 | Slash answer "Tuffy / Nibbles" (ambiguous) | Narrowed to Spike's son → Tyke. Removed the ambiguous slash pair. |
| tom-and-jerry | tjy-006 | Unanswerable ("What is Tom known for?") | Replaced with voice-actor fact: who voiced Mammy Two Shoes → Lillian Randolph. Distractors are contemporary Black actresses of the era. |
| tom-and-jerry | tjy-007 | Absurd distractors ("A horse", "A shark") | Replaced with MGM producer → Fred Quimby. Distractors are other golden-age cartoon producers. |
| tom-and-jerry | tjy-008 | Duplicate of tjy-006, giveaway answer length | Replaced with first Oscar winner → The Yankee Doodle Mouse. Distractors swapped to other Oscar-winning shorts after length check. |
| tom-and-jerry | tjy-009 | Unanswerable ("What is Jerry always doing?") | Replaced with Oscar count → Seven. Choices Three/Five/Seven/Nine (parallel). |
| tom-and-jerry | tjy-010 | Slash in stem ("puppy / son"), duplicated by tjy-024 | Kept intent, rewrote as director of the 13 Prague shorts → Gene Deitch. |
| tom-and-jerry | tjy-011 | Slash answer "Nibbles / Tuffy" | Narrowed to the mouse in 'The Little Orphan' → Nibbles (the character was renamed Tuffy only in 1957), so the answer is now unambiguous. |
| tom-and-jerry | tjy-012 | Slash in stem ("alley cat rival sometimes") | Reworded: the black alley cat who is Tom's rival → Butch. |
| tom-and-jerry | tjy-013 | Giveaway answer length + joke distractors | Replaced with Jerry's cousin in the 1951 short → Muscles Mouse. Four parallel two-word mouse names. |
| tom-and-jerry | tjy-014 | Correct answer much longer than distractors | Replaced with the 'Anchors Aweigh' dance partner → Gene Kelly. Four parallel song-and-dance stars. |
| tom-and-jerry | tjy-015 | Giveaway answer ("Light orchestral comedy music") vs "Rap" | Replaced with composer → Scott Bradley. Distractors Carl Stalling / Henry Mancini / Victor Young. |
| tom-and-jerry | tjy-016 | Fine fact but "A bulldog" giveaway-style clarity issue | Replaced with the Liszt concert short → The Cat Concerto. Distractors are other musical/shorts titles. |
| tom-and-jerry | tjy-017 | Trivial, distractors not parallel ("A dog","A rabbit","A fox","A cat") | Kept intent, upgraded to the canonical description → a gray shorthair cat; four parallel cat-type choices. |
| tom-and-jerry | tjy-018 | Joke-adjacent distractors ("A hamster") | Kept intent; distractors narrowed to rodent confusions (rat / mouse / hamster / squirrel) — genuinely tempting. |
| tom-and-jerry | tjy-019 | "Famous dog who gets involved" — vague | Replaced with last Tom and Jerry Oscar winner → Johann Mouse. |
| tom-and-jerry | tjy-020 | Off-theme (Droopy creator) | Replaced with director of the 1992 feature → Phil Roman. |
| tom-and-jerry | tjy-021 | Unanswerable ("name of the famous cartoon short style"), distractors "Podcasts"/"Comics" | Replaced with count of MGM theatrical shorts 1940–1967 → 161. Numeric choices 61/114/134/161 (the 114 Hanna-Barbera figure is a deliberate tempting distractor). |
| tom-and-jerry | tjy-022 | Soft/arguable ("Jerry's favourite food" — not canonically fixed) | Replaced with the setting of 'The Two Mouseketeers' → France. |
| tom-and-jerry | tjy-023 | Describes no real thing ("ice skating / holiday episode style") | Replaced with the hotel in the 2021 film → The Royal Gate Hotel. Distractors are parallel invented hotel names. |
| tom-and-jerry | tjy-024 | Duplicate of tjy-010 | Rewritten as first appearance of Tyke → 'Love That Pup' (1949). Distractors are other Spike/T shorts. |
| tom-and-jerry | tjy-025 | Describes no real category ("famous vacuum / gadget gags") | Replaced with the robot cat in 'Push-Button Kitty' → Mechano. |
| tom-and-jerry | tjy-026 | Near-duplicate of tjy-013, giveaway answer | Replaced with the railway-tracks short → 'Blue Cat Blues'. Distractors are other real short titles. |
| tom-and-jerry | tjy-027 | Slash answer "Tom and Jerry (2021) / The Movie" | Replaced with songwriter of the 1992 film → Henry Mancini. |
| tom-and-jerry | tjy-028 | Nonsense stem ("classic catchphrase-less style") | Replaced with the 1990 Fox Kids series → Tom & Jerry Kids. |
| tom-and-jerry | tjy-029 | Trivial ("mouse who wins most chases") | Replaced with Jerry's uncle in 'Pecos Pest' → Uncle Pecos. |
| tom-and-jerry | tjy-030 | Trivial ("cat who never gives up") | Replaced with the ex-Warner Bros. director of 34 shorts → Chuck Jones. |
| tom-and-jerry | tjy-031 | Trivial ("What colour is Tom?") | Replaced with the yellow duckling character → Quacker (Little Quacker). Distractors narrowed to other character names after length check. |
| tom-and-jerry | tjy-032 | Slash answer "The alley cats / Butch gang", giveaway length | Replaced with the last Hanna-Barbera MGM short → 'Tot Watchers' (1958). All four choices are real 1958 shorts. |
| tom-and-jerry | tjy-033 | False premise (Droopy "in the same universe") | Replaced with the 2006–08 Kids' WB series → Tom and Jerry Tales. |
| tom-and-jerry | tjy-034 | Correct, but kept | Verified and left as-is: creators → William Hanna and Joseph Barbera. Distractors already parallel (other animation duos). |
| tom-and-jerry | tjy-035 | Correct, but distractors were absurd ("A space station") | Rewritten as director of the 2021 film → Tim Story. Distractors are other animation directors. |
| tom-and-jerry | tjy-036 | Duplicate of tjy-015 | Replaced with the 1957 Spike-and-Tyke spin-off → 'Spike and Tyke'. |
| tom-and-jerry | tjy-037 | Correct answer fine, distractors weak/uneven | Kept the fact (1992 first feature), made the four titles perfectly parallel: The Chase / The Musical / The Feature / The Movie. |
| tom-and-jerry | tjy-038 | Correct answer and index right | Kept, lightly reworded for clarity and parallel numeric choices. |

## Facts verified against sources (web)

- Created by William Hanna and Joseph Barbera for MGM; first short *Puss Gets the Boot*, released 10 Feb 1940, cat named **Jasper** (mouse called Jinx off-screen); names Tom and Jerry first used on screen in *The Midnight Snack* (1941). (Wikipedia *Tom and Jerry*; Cartoon Research; Snopes)
- MGM released **161** theatrical shorts; 114 by Hanna-Barbera (1940–58), 13 by **Gene Deitch** at Rembrandt Films, Prague (1961–62), 34 by **Chuck Jones** (1963–67). (Wikipedia *Tom and Jerry* + *Tom and Jerry filmography*)
- **7 Academy Awards** for Best Short Subject (Cartoons) from **13 nominations**; first win *The Yankee Doodle Mouse* (1943); last win *Johann Mouse* (1952). (Wikipedia *Academy Award for Best Animated Short Film*; CartoonWiki awards table)
- *The Cat Concerto* — Tom plays Liszt's *Hungarian Rhapsody No. 2*; music by Scott Bradley; won the Oscar. (Wikipedia *The Cat Concerto*; IMDb; BCDB)
- **Scott Bradley** was the musical director/composer for the classic MGM shorts. (tomandjerryonline.com; Wikipedia)
- Spike is an English bulldog; first Tom and Jerry appearance *Dog Trouble* (1942); son **Tyke** first appeared in *Love That Pup* (1949). Butch = black alley cat. (Wikipedia *Spike (Tom and Jerry)*; MGM cartoon short filmography; IMDb *Love That Pup*)
- **Nibbles** is the mouse in *The Little Orphan*; the character was renamed **Tuffy** in *Feedin' the Kiddie* (1957). (Tom & Jerry Wiki; IMDb *Feedin' the Kiddie*; Animation Scoop)
- **Muscles Mouse** debuted in *Jerry's Cousin* (1951); **Uncle Pecos** (folk singer/guitarist) in *Pecos Pest* (1955); **Toodles Galore** debuted in *Springtime for Thomas* (1946); **Little Quacker** the duckling. (Wikipedia *Tom and Jerry filmography*; Cartoon Research; Tom and Jerry Wiki)
- Mammy Two Shoes voiced by **Lillian Randolph**; 19 cartoons, 1940–1952, last in *Push-Button Kitty*. (Wikipedia *Mammy Two Shoes*; IMDb *Push-Button Kitty*)
- **Fred Quimby** produced the MGM shorts (Oscars credited to him). (Wikipedia filmography; awardlists.com)
- *The Two Mouseketeers* (1952) — Oscar-winning, set in France. (Wikipedia filmography + awards list)
- *Blue Cat Blues* (1956) — ends with Tom and Jerry on railway tracks as a train approaches. (Wikipedia *Blue Cat Blues*; Snopes)
- *Tot Watchers* (1958) — final Hanna-Barbera MGM short. (Wikipedia filmography; *Blue Cat Blues* article notes)
- *Spike and Tyke* — 1957 MGM theatrical spin-off. (Wikipedia *Tom and Jerry* infobox/filmography)
- 1992 *Tom and Jerry: The Movie* — first feature, directed by **Phil Roman**, songs by **Henry Mancini** and Leslie Bricusse. (Wikipedia; AFI Catalog)
- *Tom & Jerry* (2021) — directed by **Tim Story**, live-action/animation hybrid, set in New York's **Royal Gate Hotel**. (Wikipedia; IMDb)
- *Tom & Jerry Kids* debuted on **Fox Kids** 8 Sept 1990 (Hanna-Barbera/Turner); *Tom and Jerry Tales* (2006–08) from Warner Bros. Animation on the **Kids' WB** block of The CW. (Wikipedia *Tom & Jerry Kids*; *Tom and Jerry Tales*; Warner Bros. press release 2006)
- Jerry danced with **Gene Kelly** in *Anchors Aweigh* (1945). (AFI Catalog entry for *Tom and Jerry – The Movie*, citing the 1945 cameo)

## Verification status / caveats

Nothing in the pack was left unverified, but two items are worth flagging:

1. **Naming contest attribution.** Sources disagree on whether the animator who won the in-studio "Tom and Jerry" naming contest was **John Carr** or **Jack Carr** (Wikipedia says Jack; Barbera's memoir and Cartoon Research say John, and one source disputes the story entirely). I deliberately **did not** key a question on this.
2. **"Jinx" as Jerry's original name.** Cartoon Research notes there is no contemporary documentation that the mouse was ever called Jinx on screen; MGM publicity used "Pee Wee". This is why `tjy-002` asks only for the **cat's** name (Jasper), which is stated on screen in *Puss Gets the Boot* and is unambiguous across sources.
3. **Release dates of some 1940s shorts** vary by a few weeks between sources (e.g. *The Little Orphan* is dated 1948 and April 1949 in different places). No question in the pack keys on those dates.

## Validation

`node scripts/validate-packs.js` → `OK: 161 packs, 5566 questions validated (6 warning(s))`. The 6 warnings are all from other packs (space, soccer, tennis, ted-lasso, the-big-bang-theory); grep confirms **zero errors and zero warnings** for `tom-and-jerry`.

Additional self-checks on the file: 38 questions; correct-index distribution 11/10/9/8 (no index under-used); every stem ends with `?`; every question has exactly 4 unique choices; no question where the keyed choice is strictly the longest; no slash-answers or joke distractors remain.

# Trivia Pack QA — batch 28

**Packs owned by this batch (only these six files were modified):** `holidays.json`, `how-i-met-your-mother.json`, `inventions.json`, `land-of-stories.json`, `languages.json`, `looney-tunes.json`
**Pack dir:** `/home/work/.openclaw/workspace/trivia-web/data/categories/`
**Date:** 2026-12-29
**Validator:** `node scripts/validate-packs.js` → **green (`OK: 161 packs, 5566 questions validated`, exit 0)**. Immediately after this batch's edits the run was `0 warning(s)`. On the final run, minutes later, 6 warnings had appeared, all from packs owned by other batches and edited concurrently (`space`, `soccer`, `tennis`, `ted-lasso` ×2, `the-big-bang-theory` — answer-index distribution only). **None of the warnings concern this batch's six packs**, whose correct-index spread is `[6,6,7,6]`, `[5,7,7,6]`, `[7,7,6,5]`, `[6,6,7,6]`, `[7,6,8,4]`, `[8,6,7,4]`.
Schema, pack ids, pack names, question ids and question counts are unchanged; every pack still has exactly 25 questions, so `data/categories.json` `questionCount` values remain correct.

## Headline finding: 22 questions had a wrong answer key

The `correct` index pointed at a factually wrong choice in **22 questions** across three packs — worst in `inventions.json` (13 of 25) and `land-of-stories.json` (7 of 25). These were the most serious defects and are all fixed.

| Pack | qid | Wrong key before | Correct answer now |
|---|---|---|---|
| inventions | inv-002 | was marked: Thomas Edison | now: Alexander Graham Bell |
| inventions | inv-004 | was marked: Vint Cerf | now: Tim Berners-Lee |
| inventions | inv-006 | was marked: Louis Pasteur | now: replaced (John Walker's friction match) |
| inventions | inv-007 | was marked: Fax machine | now: the electric telegraph |
| inventions | inv-008 | was marked: Edward Jenner | now: Jonas Salk |
| inventions | inv-009 | was marked: Interchangeable parts system | now: replaced (the cotton gin) |
| inventions | inv-010 | was marked: Kodak Brownie | now: replaced (the daguerreotype) |
| inventions | inv-012 | was marked: Alan Turing | now: Charles Babbage |
| inventions | inv-014 | was marked: Nikola Tesla | now: replaced (Emile Berliner) |
| inventions | inv-016 | was marked: Nikola Tesla | now: replaced (John Logie Baird) |
| inventions | inv-018 | was marked: Tesla and Edison | now: replaced (George Eastman) |
| inventions | inv-020 | was marked: The light bulb | now: replaced (Charles Goodyear) |
| inventions | inv-022 | was marked: The telegraph | now: replaced (Alessandro Volta) |
| inventions | inv-024 | was marked: The telephone | now: replaced (Louis Braille) |
| how-i-met-your-mother | him-020 | was marked: Robin | now: Bob Saget / Ted |
| land-of-stories | los-002 | was marked: Dora and Diego | now: Alex and Conner |
| land-of-stories | los-006 | was marked: To hide | now: replaced (The Wishing Spell) |
| land-of-stories | los-010 | was marked: Run away | now: replaced (Prince Charlie Charming) |
| land-of-stories | los-014 | was marked: Laundry | now: replaced (Alex Bailey) |
| land-of-stories | los-018 | was marked: To ignore friends | now: replaced (The Brothers Grimm) |
| land-of-stories | los-022 | was marked: Being a sailor | now: replaced (the Fairy Godmother) |
| land-of-stories | los-024 | was marked: Red | now: replaced (the Charming Kingdom) |
| looney-tunes | ltn-008 | was marked: (stem: 'slow-speaking rooster') | now: replaced (Porky Pig's 1935 debut) |

## Per-pack counts

| Pack | Reviewed | Edited | Deleted | Added | correct-index spread after edit [0,1,2,3] |
|---|---|---|---|---|---|
| holidays.json | 25 | 25 | 0 | 0 | [6, 6, 7, 6] |
| how-i-met-your-mother.json | 25 | 25 | 0 | 0 | [5, 7, 7, 6] |
| inventions.json | 25 | 25 | 0 | 0 | [7, 7, 6, 5] |
| land-of-stories.json | 25 | 25 | 0 | 0 | [6, 6, 7, 6] |
| languages.json | 25 | 25 | 0 | 0 | [7, 6, 8, 4] |
| looney-tunes.json | 25 | 25 | 0 | 0 | [8, 6, 7, 4] |
| **Total** | **150** | **150** | **0** | **0** | |

"Edited" counts questions with a material change (stem, choices and/or answer index). In these six packs **every one of the 150 questions needed at least one material fix** — the defects were not isolated, so each question was rewritten in place under its original id rather than patched piecemeal. No question was deleted and none was added; packs stay at 25 questions each (within the 25–80 policy).

## Recurring defect patterns found and fixed

1. **Wrong answer keys** (22 questions) — see table above.
2. **Junk / joke distractors** — "Sushi platter", "Pizza", "A tax deadline", "A lunar eclipse", "Only robots", "Filing taxes", "A new phone release", "A type of Christmas tree", "Sleep only", "Cry only". Removed everywhere; all four choices are now the same kind of thing at comparable specificity.
3. **Giveaway layout** — the correct choice was routinely the only long/hedged one ("A Jewish festival of lights lasting eight nights", "Suit up! / Legendary!", "English (and five others)", "Spring Festival / Tết / Seollal (regional names)"). All four choices are now parallel in length and specificity (automated re-scan for correct-choice length outliers now returns zero across the six packs).
4. **In-pack duplication** — `inventions.json` asked the same five facts two or three times each (light bulb ×2, telephone ×2, Wright brothers ×3, printing press ×4, penicillin ×2); `how-i-met-your-mother.json` asked the bar name twice and Robin/Barney/Ted's jobs repeatedly; `looney-tunes.json` asked about Bugs, Porky and Taz twice each; `land-of-stories.json` asked who the twins are twice. Each duplicate was replaced with a new on-theme fact.
5. **Ambiguous wording traps** — "What is Marshall Eriksen known for being?" (both "Funny and tall" and "Tall and a devoted husband" were defensible); "What is Sylvester's catchphrase?" ("Sufferin' succotash!" is also Daffy Duck's line); "What is the Road Runner's sound?" ("Beep beep!" vs the widely captioned "Meep meep!"); "Which holiday ... soldiers who died in service?" (Memorial Day vs Veterans Day); "What everyday fastener did Whitney help popularize?" (stem said fastener, answer said interchangeable parts). All rewritten or replaced.
6. **Answers embedded in the stem** — "Which holiday features fireworks in many countries on New Year's Eve?", "Who is 'the Mother' (Tracy) ...?", "Which holiday is known for colored eggs and a bunny?", "Which language ... in the Basque Country" → Basque. Rewritten so the answer is not contained in the question.
7. **Meta / non-factual stems** — "Who would love these books?", "What is one thing that is fun for readers?", "What is a classic episode type?", "What is one classic gadget joke?", "What do Alex and Conner learn?" — these ask for vibes, not facts, and are the pattern `validate-packs.js` explicitly rejects (`META_Q_RE`). All replaced with checkable facts.
8. **Ambiguous/dated facts** — none of the six packs contained "current president"/"world record" style questions; the one dated framing found (UN languages, Switzerland's four languages, most-native-speakers rankings) was kept in time-stable phrasing ("has the largest number of native speakers", "How many official languages does the United Nations use?").

## Material changes — every question (150 rows)

| Pack | qid | Issue type | What was changed |
|---|---|---|---|
| holidays | hol-001 | answer in stem / trivial | Rewritten as a fixed-vs-moveable date question — was: "Which holiday is celebrated on December 25 in many countries?" (marked "Christmas") |
| holidays | hol-002 | giveaway layout | Replaced with a plain date question, four parallel date choices — was: "What is Halloween associated with?" (marked "October 31, costumes, and trick-or-treating") |
| holidays | hol-003 | choice quality | Distractor Veterans Day swapped in; answer moved to index 3 — was: "Which US holiday is on July 4?" (marked "Independence Day") |
| holidays | hol-004 | giveaway layout / vague | Replaced with 'How many nights does Hanukkah last?' — was: "What is Hanukkah?" (marked "A Jewish festival of lights lasting eight nights") |
| holidays | hol-005 | imprecise + giveaway | Ramadan is a month, not a holiday; replaced with Eid al-Adha (Festival of Sacrifice) question — was: "Which holiday includes fasting during the day for many Muslims?" (marked "Ramadan (and Eid al-Fitr after)") |
| holidays | hol-006 | joke distractors | Sushi/Pizza/Tacos removed; four real roast-meat choices — was: "What is the traditional Thanksgiving meal centerpiece in the US?" (marked "Roast turkey") |
| holidays | hol-007 | answer in stem | 'colored eggs and a bunny' gave away Easter; now asks which country the Easter Bunny tradition came from — was: "Which holiday is known for colored eggs and a bunny in many cultures?" (marked "Easter") |
| holidays | hol-008 | giveaway + junk distractors | Now asks what kind of lamps are lit at Diwali (diyas) — was: "What is Diwali?" (marked "A festival of lights celebrated in Hindu, Jain, and Sikh traditions") |
| holidays | hol-009 | trivial / choice quality | Rewritten as 'Which holiday falls on February 14?' with four date-holidays — was: "Which holiday is associated with hearts and cards in mid-February?" (marked "Valentine’s Day") |
| holidays | hol-010 | giveaway layout | Hedged answer 'Spring Festival / Tết / Seollal' removed; now asks which country calls it Tết — was: "What is the Lunar New Year also known as in many East Asian cultures?" (marked "Spring Festival / Tết / Seollal (regional names)") |
| holidays | hol-011 | answer in stem / trivial | Replaced with the Spanish New Year's Eve twelve-grapes custom — was: "Which holiday is on January 1?" (marked "New Year’s Day") |
| holidays | hol-012 | giveaway + junk distractors | Four parallel biblical events; answer no longer the only detailed choice — was: "What is Passover?" (marked "A Jewish holiday commemorating the Exodus") |
| holidays | hol-013 | trivial | Upgraded to 'St Patrick's Day is the patron saint's day of which country?' — was: "Which holiday is strongly associated with the color green and shamrocks?" (marked "St. Patrick’s Day") |
| holidays | hol-014 | giveaway + junk distractors | 'A lunar eclipse' removed; now asks which fast Eid al-Fitr ends — was: "What is Eid al-Fitr?" (marked "The festival marking the end of Ramadan") |
| holidays | hol-015 | in-pack overlap / trivial | Replaced with the Lincoln 1863 Thanksgiving proclamation — was: "Which holiday is on the fourth Thursday of November in the US?" (marked "Thanksgiving") |
| holidays | hol-016 | joke distractors | 'A tax deadline'/'A type of Christmas tree' removed; now asks which season Mardi Gras precedes — was: "What is Carnival / Mardi Gras associated with?" (marked "Festivities before Lent") |
| holidays | hol-017 | trivial | Upgraded to the 36-candle hanukkiah total — was: "Which holiday includes lighting a menorah?" (marked "Hanukkah") |
| holidays | hol-018 | joke distractors | 'A new phone release' removed; now asks for the April 22 date — was: "What is Earth Day about?" (marked "Environmental awareness, April 22") |
| holidays | hol-019 | ambiguity (Veterans Day vs Memorial Day) | Original wording could be answered either way; rewritten as the November 11 armed-forces holiday — was: "Which holiday is observed with a national moment of remembrance for US soldiers who died in service?" (marked "Memorial Day") |
| holidays | hol-020 | giveaway + junk distractors | Four parallel definitions of Islamic terms — was: "What is Ramadan?" (marked "A holy month of fasting in Islam") |
| holidays | hol-021 | in-pack duplicate | Halloween was asked twice (hol-002, hol-021); replaced with Day of the Dead dates — was: "Which holiday is known for trick-or-treating?" (marked "Halloween") |
| holidays | hol-022 | giveaway + junk distractors | Four parallel Mexican/US history events with dates — was: "What is Cinco de Mayo?" (marked "A celebration of a Mexican battle victory on May 5") |
| holidays | hol-023 | answer in stem | 'fireworks ... on New Year's Eve' gave it away; replaced with Hanukkah latkes — was: "Which holiday features fireworks in many countries on New Year’s Eve?" (marked "New Year’s Eve / Day") |
| holidays | hol-024 | giveaway + junk distractors | Four parallel religions — was: "What is Rosh Hashanah?" (marked "The Jewish New Year") |
| holidays | hol-025 | choice quality / giveaway | Now asks which month Canadian Thanksgiving falls in, four parallel months — was: "Which holiday is associated with giving thanks and family meals in Canada in October?" (marked "Canadian Thanksgiving") |
| how-i-met-your-mother | him-001 | vague stem | 'tells the long story in the show' → specified the 2030 frame narration — was: "Who tells the long story in the show?" (marked "Ted Mosby") |
| how-i-met-your-mother | him-002 | implausible distractor | Lily was offered as Ted's 'lawyer roommate'; replaced with Carl the bartender — was: "Who is Ted's best friend and lawyer roommate?" (marked "Marshall Eriksen") |
| how-i-met-your-mother | him-003 | awkward stem | 'wife / kindergarten teacher' rewritten cleanly; parallel character choices — was: "Who is Marshall's wife / kindergarten teacher?" (marked "Lily Aldrin") |
| how-i-met-your-mother | him-004 | in-pack duplicate | Robin asked three times (him-004/016/025); kept here, others replaced — was: "Who is the Canadian news reporter friend?" (marked "Robin Scherbatsky") |
| how-i-met-your-mother | him-005 | vague stem + duplicate | 'suit-loving catchphrase friend' overlapped him-022; now asks for MacLaren's Pub, with Hoser Hut / McGee's / Puzzles as distractors — was: "Who is the suit-loving catchphrase friend?" (marked "Barney Stinson") |
| how-i-met-your-mother | him-006 | giveaway layout | 'Suit up! / Legendary!' longer and hedged; now 'Which of these catchphrases belongs to Barney Stinson?' — was: "What is one of Barney Stinson's famous catchphrases?" (marked "Suit up! / Legendary!") |
| how-i-met-your-mother | him-007 | in-pack duplicate | Bar name asked three times; now asks for Puzzles, the bar Barney and Ted open — was: "What is the group's favorite bar?" (marked "MacLaren's Pub") |
| how-i-met-your-mother | him-008 | trivial / choice quality | Four comparable US cities — was: "What city is the show set in?" (marked "New York City") |
| how-i-met-your-mother | him-009 | awkward stem + joke distractors | 'What is Marshall's dream job often?' cleaned; corporate lawyer added as a tempting distractor — was: "What is Marshall's dream job often?" (marked "Environmental lawyer") |
| how-i-met-your-mother | him-010 | joke distractor | 'Trucking' removed; now asks Lily's day job — was: "What is Lily Aldrin's passion?" (marked "Painting and art") |
| how-i-met-your-mother | him-011 | joke distractors | Baker/Pilot/Doctor removed; four real professions from the show — was: "What is Ted's job?" (marked "Architect") |
| how-i-met-your-mother | him-012 | answer in stem | 'Who is the Mother (Tracy)' answered itself; now asks which actress plays Tracy McConnell — was: "Who is 'the Mother' (Tracy) on How I Met Your Mother?" (marked "Tracy McConnell") |
| how-i-met-your-mother | him-013 | joke distractors | Farming/Cooking/Laundry removed; now asks for the title of Barney's playbook — was: "What is one of Barney's loves?" (marked "Suits and elaborate schemes") |
| how-i-met-your-mother | him-014 | ambiguity | 'Funny and tall' vs 'Tall and a devoted husband' were both defensible; replaced with Marshall's home state — was: "What is Marshall Eriksen known for being?" (marked "Tall and a devoted husband") |
| how-i-met-your-mother | him-015 | joke distractors | News/Cooking/Space logs removed; now asks the year of the frame story — was: "What does the show use as a storytelling device?" (marked "Future Ted telling the story") |
| how-i-met-your-mother | him-016 | in-pack duplicate | Robin's job repeated him-004; now asks which Canadian city she is from — was: "What is Robin Scherbatsky's job?" (marked "News reporter / journalist") |
| how-i-met-your-mother | him-017 | joke distractors + meta stem | 'What is a classic episode type?' removed; now asks who created the series — was: "What is a classic episode type?" (marked "Big city friend adventures / flash-forwards") |
| how-i-met-your-mother | him-018 | precision | Ranjit described as the group's regular limo driver, four parallel roles — was: "Who is Ranjit on How I Met Your Mother?" (marked "A limo driver the group knows") |
| how-i-met-your-mother | him-019 | joke distractors | 'How to farm/race/cook' removed; now asks about the Mother's yellow umbrella — was: "What is the show's full title about?" (marked "How Ted met the mother of his kids") |
| how-i-met-your-mother | him-020 | WRONG ANSWER + duplicate | Marked answer was 'Robin' for narrator (it is Ted, voiced by Bob Saget); rewritten as the voice-actor question — was: "Who is the narrator of the show?" (marked "Robin") |
| how-i-met-your-mother | him-021 | in-pack duplicate | Bar name asked twice; now asks about the blue French horn — was: "What is the name of the group's favorite bar?" (marked "MacLaren's") |
| how-i-met-your-mother | him-022 | in-pack duplicate | 'suit-loving legend' repeated him-005; now asks which actor plays Barney — was: "Who is the suit-loving legend of the group?" (marked "Barney Stinson") |
| how-i-met-your-mother | him-023 | ambiguity + giveaway | 'Challenge accepted is also his'/'Legendary! / Suit up!' both defensible; replaced with the suit musical number title — was: "What is Barney's famous catchphrase?" (marked "Legendary! / Suit up!") |
| how-i-met-your-mother | him-024 | awkward stem + vague choices | 'Building'/'Bar' choices removed; now asks which university the three attended — was: "What field does Ted Mosby work in?" (marked "Architecture firm") |
| how-i-met-your-mother | him-025 | in-pack duplicate | Robin repeated him-004/016; now asks for her Robin Sparkles stage name — was: "Who is the Canadian pop star / journalist?" (marked "Robin Scherbatsky") |
| inventions | inv-001 | tightened | Kept the Edison question but worded it as 'first commercially practical' to avoid the Swan ambiguity — was: "Who is credited with inventing the practical incandescent light bulb?" (marked "Thomas Edison") |
| inventions | inv-002 | WRONG ANSWER + duplicate | Marked answer was Thomas Edison for the telephone; fixed to Bell (1876 patent) and de-duplicated from inv-017 — was: "Who invented the telephone?" (marked "Thomas Edison") |
| inventions | inv-003 | choice quality | 'Bell brothers'/'Wright cousins' were absurd; now four real inventor-brother pairs (Wright, Lumière, Montgolfier, Duryea) — was: "Which brothers are credited with the first powered airplane flight?" (marked "Wright brothers") |
| inventions | inv-004 | WRONG ANSWER | Marked answer was Vint Cerf for the World Wide Web; fixed to Tim Berners-Lee (CERN, 1989) — was: "Who is associated with the development of the World Wide Web?" (marked "Vint Cerf") |
| inventions | inv-005 | tightened | Gutenberg stem clarified to 'in Europe around 1440'; distractors now four printing technologies — was: "What printing technology did Johannes Gutenberg develop?" (marked "Movable-type printing press") |
| inventions | inv-006 | WRONG ANSWER + cross-pack duplicate | Marked answer was Louis Pasteur for penicillin, and medicine.json med-001 asks the same question; replaced with John Walker's 1826 friction match — was: "Who discovered penicillin?" (marked "Louis Pasteur") |
| inventions | inv-007 | WRONG ANSWER | Marked answer was 'Fax machine' for Morse; fixed to the electric telegraph — was: "What device did Samuel Morse help develop for long-distance communication?" (marked "Fax machine") |
| inventions | inv-008 | WRONG ANSWER + giveaway | Marked answer was Edward Jenner for the polio vaccine, and 'Albert Sabin only' was hedged; fixed to Jonas Salk (1955 inactivated vaccine) — was: "Who is credited with inventing the first successful polio vaccine?" (marked "Edward Jenner") |
| inventions | inv-009 | stem/answer mismatch + ambiguity | Asked for 'everyday fastener' but marked 'Interchangeable parts system'; replaced with the cotton gin, now worded so 'cotton' is not in the stem — was: "What everyday fastener did Whitney help popularize in manufacturing?" (marked "Interchangeable parts system") |
| inventions | inv-010 | WRONG ANSWER + garbled stem | 'with Nipce heritage' stem and marked answer 'Kodak Brownie' both wrong; now the 1839 daguerreotype process with four parallel early photo processes — was: "Who invented the first practical camera photograph process with Nipce heritage?" (marked "Kodak Brownie") |
| inventions | inv-011 | tightened | Watt question kept; four parallel engine types — was: "What engine type is associated with James Watt's improvements?" (marked "Steam engine") |
| inventions | inv-012 | WRONG ANSWER | Marked answer was Alan Turing for the first mechanical computer design; fixed to Charles Babbage's Analytical Engine — was: "Who is credited with inventing the first mechanical computer design concepts?" (marked "Alan Turing") |
| inventions | inv-013 | tightened | Hyatt/celluloid question kept; distractors now four plastics — was: "What material did John Wesley Hyatt help develop as an early plastic?" (marked "Celluloid") |
| inventions | inv-014 | WRONG ANSWER | Marked answer was Nikola Tesla for the phonograph; rewritten as Emile Berliner's 1887 gramophone patent — was: "Which inventor is associated with the phonograph?" (marked "Nikola Tesla") |
| inventions | inv-015 | choice quality | Answer was right but distractors were random farmers/inventors; now four full-name 19th-century inventors of comparable length — was: "Who invented the first commercially successful typewriter with Remington?" (marked "Christopher Latham Sholes") |
| inventions | inv-016 | WRONG ANSWER + duplicate | Marked answer was Nikola Tesla for the light bulb, and inv-001 already asked it; replaced with Baird's 1926 television demonstration — was: "Who is credited with inventing the practical light bulb?" (marked "Nikola Tesla") |
| inventions | inv-017 | in-pack duplicate | Repeated the telephone question (inv-002); replaced with Elisha Otis and the 1854 safety elevator — was: "Who is credited with inventing the telephone?" (marked "Alexander Graham Bell") |
| inventions | inv-018 | WRONG ANSWER + duplicate | Marked answer was 'Tesla and Edison' for the first powered airplane; replaced with Eastman's 1888 Kodak camera — was: "Who are credited with the first powered airplane?" (marked "Tesla and Edison") |
| inventions | inv-019 | in-pack duplicate + joke distractors | Third printing-press question, with 'The telephone'/'The light bulb' as distractors; replaced with Percy Spencer and the microwave oven — was: "What did Johannes Gutenberg invent that changed printing?" (marked "The printing press") |
| inventions | inv-020 | WRONG ANSWER + duplicate | Marked answer was 'The light bulb' for what Fleming discovered; replaced with Goodyear's 1839 vulcanised rubber — was: "What did Alexander Fleming discover?" (marked "The light bulb") |
| inventions | inv-021 | in-pack duplicate + joke distractors | Third Wright brothers question; replaced with Gideon Sundback's 1913 separable fastener patent — was: "What did the Wright Brothers invent / fly?" (marked "The airplane") |
| inventions | inv-022 | WRONG ANSWER + duplicate | Marked answer was 'The telegraph' for what Whitney invented; replaced with Volta's 1800 voltaic pile — was: "What did Eli Whitney invent that changed cotton farming?" (marked "The telegraph") |
| inventions | inv-023 | in-pack duplicate + joke distractors | Fourth printing-press question ('used for ... Cooking food'); replaced with the magnetic compass — was: "What is the printing press used for?" (marked "Mass-producing books and documents") |
| inventions | inv-024 | WRONG ANSWER + giveaway | Marked answer was 'The telephone' for Franklin's electricity work; replaced with Louis Braille's raised-dot system — was: "What did Benjamin Franklin experiment with in electricity?" (marked "The telephone") |
| inventions | inv-025 | in-pack duplicate + joke distractors | Second 'talks over wires' question; replaced with the 1947 transistor at Bell Labs — was: "What invention lets people talk over long distances with wires?" (marked "The telephone") |
| land-of-stories | los-001 | choice quality | Author question kept; distractors now four comparable children's authors — was: "Who wrote The Land of Stories?" (marked "Chris Colfer") |
| land-of-stories | los-002 | WRONG ANSWER + junk distractors | Marked answer was 'Dora and Diego' for the twins; fixed to Alex and Conner — was: "Who are the twin siblings in the series?" (marked "Dora and Diego") |
| land-of-stories | los-003 | joke distractors | 'It grows plants'/'It drives cars' removed; now asks the twins' surname, with Charming/Grimm/Spriggins as in-series distractors — was: "What is special about the book they find?" (marked "It pulls them into fairy-tale world") |
| land-of-stories | los-004 | giveaway + junk distractors | 'A desert only' removed; now asks what Grandma gives the twins — was: "What kind of world do they enter?" (marked "A fairy-tale story world") |
| land-of-stories | los-005 | junk distractors | 'Only robots'/'Only sharks'/'Only trains' removed; now asks what the book does to them — was: "What classic characters do they meet?" (marked "Fairy-tale kings/queens and heroes") |
| land-of-stories | los-006 | WRONG ANSWER + meta stem | Marked answer was 'To hide' for 'What do Alex and Conner learn?'; replaced with the title of the first book — was: "What do Alex and Conner learn?" (marked "To hide") |
| land-of-stories | los-007 | joke distractors | Cooking/Sports removed; now asks how many Wishing Spell items are needed — was: "What genre is The Land of Stories?" (marked "Fantasy adventure") |
| land-of-stories | los-008 | in-pack duplicate + junk distractors | Repeated los-005 ('what do they find'); replaced with Goldilocks the wanted fugitive — was: "What do they find in fairy-tale land?" (marked "Characters from known tales") |
| land-of-stories | los-009 | junk distractors | 'Sleep only'/'Cry only' removed; now asks the name of the talking frog — was: "What does Conner often do?" (marked "Jokes and heart while learning") |
| land-of-stories | los-010 | WRONG ANSWER + junk distractors | Marked answer was 'Run away' for what Alex does; replaced with Froggy's real identity (Prince Charlie Charming) — was: "What does Alex often do?" (marked "Run away") |
| land-of-stories | los-011 | junk distractors | 'Only sand'/'Empty gray' removed; now asks what job Charlotte Bailey does — was: "What is the enchanted world like?" (marked "Full of kingdoms and magic") |
| land-of-stories | los-012 | meta / non-factual stem | 'Who would love these books?' is the kind of stem the validator bans; replaced with the grandmother = Fairy Godmother reveal — was: "Who would love these books?" (marked "Kids who love fairy tales and adventure") |
| land-of-stories | los-013 | meta stem + joke distractors | 'What is one quest type?' with 'Filing taxes'/'Fixing a sink'; replaced with the elected Queen Red Riding Hood — was: "What is one quest type?" (marked "Helping fairy-tale folks and finding a way home") |
| land-of-stories | los-014 | WRONG ANSWER + meta stem + joke distractors | Marked answer was 'Laundry' for 'what is fun for readers?'; replaced with which twin stays behind to learn magic — was: "What is one thing that is fun for readers?" (marked "Laundry") |
| land-of-stories | los-015 | junk distractors | 'Only pilots'/'None'/'Only cooks' removed; now asks for the first book's villain — was: "What role do kings and queens play?" (marked "Important fairy-tale rulers") |
| land-of-stories | los-016 | giveaway + junk distractors | 'Each other' was the only sensible choice; now asks what Conner does professionally — was: "What do the twins rely on?" (marked "Each other") |
| land-of-stories | los-017 | giveaway + junk distractors | 'Only comics'/'Only songs' removed; now asks the title of book two — was: "What is the series format?" (marked "Novels with chapter adventures") |
| land-of-stories | los-018 | WRONG ANSWER + meta stem | Marked answer was 'To ignore friends'; replaced with who sends the warning in A Grimm Warning — was: "What do the kids learn about their own world?" (marked "To ignore friends") |
| land-of-stories | los-019 | in-pack duplicate | Repeated the twins question (los-002); now asks for the Happily Ever After Assembly — was: "Who are the twins who fall into the book?" (marked "Alex and Conner") |
| land-of-stories | los-020 | answer in stem | 'the fairy tale land they enter' gave away the title; now asks which villain is loose in Beyond the Kingdoms — was: "What is the name of the fairy tale land they enter?" (marked "The Land of Stories") |
| land-of-stories | los-021 | in-pack duplicate + joke distractors | Repeated los-009 and offered 'Being a dragon'; now asks for Goldilocks's horse, Porridge — was: "What is Conner known for?" (marked "Humor and being reluctant") |
| land-of-stories | los-022 | WRONG ANSWER + duplicate | Marked answer was 'Being a sailor' for what Alex is known for; now asks what Alex becomes — was: "What is Alex known for?" (marked "Being a sailor") |
| land-of-stories | los-023 | giveaway + joke distractors | Sports/War/Space operas removed; now asks about Jack and the beanstalk — was: "What kind of stories are mixed together in the book?" (marked "Fairy tales") |
| land-of-stories | los-024 | WRONG ANSWER | Marked answer was 'Red' for the twins' mother; the mother is Charlotte Bailey. Rewritten as which kingdom Cinderella rules — was: "What is the name of the twins' mother?" (marked "Red") |
| land-of-stories | los-025 | choice quality / giveaway | 'A map'/'A cookbook' removed; now asks which city Worlds Collide is set in — was: "What book do the twins fall into?" (marked "Their grandmother's book of fairy tales") |
| languages | lan-001 | giveaway layout | 'Romance (Indo-European)' longer and hedged; now four parallel language branches — was: "Which language family does Spanish belong to?" (marked "Romance (Indo-European)") |
| languages | lan-002 | precision + length balance | Stem clarified to 'largest number of native speakers'; choices made parallel in length — was: "What is the most spoken language by native speakers worldwide?" (marked "Mandarin Chinese") |
| languages | lan-003 | style | Bare digits replaced with words; four parallel counts — was: "How many official languages does Switzerland have?" (marked "4") |
| languages | lan-004 | choice quality | Glagolitic added as a tempting near-miss ancestor of Cyrillic — was: "What writing system is used for Russian?" (marked "Cyrillic") |
| languages | lan-005 | choice quality | Distractors swapped to Thai/Korean/Arabic so only one uses Devanagari — was: "Which language uses the Devanagari script among its primary scripts?" (marked "Hindi") |
| languages | lan-006 | joke distractors | 'Someone who writes code'/'A dialect only' removed; replaced with a cognates question — was: "What is a bilingual person?" (marked "Someone who speaks two languages") |
| languages | lan-007 | cross-pack duplicate | pop-culture.json pop-014 asks the identical 'official language of Brazil' question; this one reversed to 'Portuguese is the official language of which South American country?' — was: "Which language is an official language of Brazil?" (marked "Portuguese") |
| languages | lan-008 | giveaway + junk distractors | 'A language without words' removed; now asks what changes meaning in a tonal language — was: "What is a tonal language?" (marked "A language where pitch changes word meaning") |
| languages | lan-009 | precision | Clarified to 'largest number of native Spanish speakers' (Mexico) — was: "Which country has the most Spanish speakers?" (marked "Mexico") |
| languages | lan-010 | giveaway layout | 'A constructed international auxiliary language' was the only detailed choice; four parallel descriptions, dated 1887 — was: "What is Esperanto?" (marked "A constructed international auxiliary language") |
| languages | lan-011 | weak distractors | Hungarian/Finnish/Basque are not Germanic at all; replaced with the Afrikaans-from-Dutch question — was: "Which language is closely related to Dutch?" (marked "German") |
| languages | lan-012 | junk distractors | 'A type of font' removed; four parallel definitions — was: "What is a dialect?" (marked "A regional variety of a language") |
| languages | lan-013 | giveaway | 'Kanji only' removed; now asks which 15th-century alphabet was made for Korean — was: "Which script is used to write Korean?" (marked "Hangul") |
| languages | lan-014 | giveaway | 'Greek only'/'Aramaic only' hedges removed; now asks the main language of the Byzantine Empire — was: "What language did the Roman Empire primarily speak in the West?" (marked "Latin") |
| languages | lan-015 | style | Tightened to 'What is the official language of Egypt?' with four regional languages — was: "Which language is spoken in Egypt as an official language?" (marked "Arabic") |
| languages | lan-016 | junk distractors | 'A computer language'/'A dead language' removed; four parallel definitions of creole — was: "What is a creole language?" (marked "A stable language that developed from a mix of languages") |
| languages | lan-017 | ambiguous stem + giveaway | 'uses the most characters in common everyday use among CJK' was vague and the answer was hedged; replaced with kanji + hiragana/katakana — was: "Which language uses the most characters in common everyday use among CJK?" (marked "Chinese (thousands of hanzi)") |
| languages | lan-018 | giveaway layout | 'English (and five others)' hedged and longest; now asks how many official languages the UN uses — was: "What is an official language of the United Nations?" (marked "English (and five others)") |
| languages | lan-019 | choice quality | Four parallel scripts/languages, only one right-to-left — was: "Which language is written right-to-left among these?" (marked "Arabic") |
| languages | lan-020 | trivial + giveaway | 'Alsatian only' hedge removed; replaced with the Basque language isolate question — was: "What is the primary language spoken in France?" (marked "French") |
| languages | lan-021 | in-pack overlap | Near-duplicated lan-001; now asks for the ancestor of Hindi (Sanskrit) — was: "Which language is the ancestor of many Romance languages?" (marked "Latin") |
| languages | lan-022 | junk distractors | 'A music notation' removed; replaced with ASL's roots in French Sign Language — was: "What is sign language?" (marked "A language using visual gestures and expressions") |
| languages | lan-023 | giveaway | 'Frisian only'/'German only' hedges removed; now asks which language is co-official in the Netherlands besides Dutch — was: "Which language is spoken in the Netherlands?" (marked "Dutch") |
| languages | lan-024 | junk distractors | 'A translator machine' removed; four parallel definitions — was: "What is a polyglot?" (marked "A person who knows many languages") |
| languages | lan-025 | hedged answer | 'Japonic (classification debated)' was not a clean answer; replaced with which alphabet Vietnamese uses today — was: "Which language family includes Japanese?" (marked "Japonic (classification debated)") |
| looney-tunes | ltn-001 | junk distractors | Horror/War/Cooking removed; now asks which studio made the theatrical shorts — was: "What kind of comedy is Looney Tunes?" (marked "Classic cartoon slapstick") |
| looney-tunes | ltn-002 | dup cluster | Bugs was asked about in ltn-002/003/014/018/020; now asks what vegetable he munches — was: "Who is the famous rabbit trickster?" (marked "Bugs Bunny") |
| looney-tunes | ltn-003 | in-pack duplicate | Repeated Bugs' catchphrase (ltn-018); now asks which actor's 1934 carrot scene inspired the habit — was: "What is Bugs Bunny's famous line?" (marked "What's up, Doc?") |
| looney-tunes | ltn-004 | vague stem | 'greedy / angry duck' cleaned; now asks in which 1940 short Bugs debuted — was: "Who is the greedy / angry duck?" (marked "Daffy Duck") |
| looney-tunes | ltn-005 | vague stem | Rewritten as Bugs' greeting with four real Looney Tunes lines — was: "Who is the lisping pig?" (marked "Porky Pig") |
| looney-tunes | ltn-006 | vague stem + duplicate cluster | 'the cat always after the bird' cleaned; now asks which 1937 short introduced Daffy Duck — was: "Who is the cat always after the bird?" (marked "Sylvester") |
| looney-tunes | ltn-007 | vague stem | Now asks which character says the closing line (Porky Pig) — was: "Who is the little yellow bird?" (marked "Tweety") |
| looney-tunes | ltn-008 | WRONG characterisation | Foghorn Leghorn is not 'slow-speaking' (he is loud and fast-talking); replaced with Porky Pig's 1935 debut — was: "Who is the slow-speaking rooster?" (marked "Foghorn Leghorn") |
| looney-tunes | ltn-009 | vague stem | 'coyote always chasing the bird' → asks for the ACME mail-order company — was: "Who is the coyote always chasing the bird?" (marked "Wile E. Coyote") |
| looney-tunes | ltn-010 | ambiguity trap | Marked 'Beep beep!' but 'Meep meep!' is the widely captioned version; question deleted and replaced with who created the Road Runner cartoons — was: "What is the Road Runner's sound?" (marked "Beep beep!") |
| looney-tunes | ltn-011 | vague stem | 'hunter with the speech pattern' cleaned; now asks Foghorn Leghorn's catchphrase — was: "Who is the hunter with the speech pattern?" (marked "Elmer Fudd") |
| looney-tunes | ltn-012 | vague stem + duplicate | 'little devil who spins' repeated ltn-021; replaced with who says 'Be vewy vewy quiet' — was: "Who is the little devil who spins?" (marked "The Tasmanian Devil (Taz)") |
| looney-tunes | ltn-013 | giveaway + junk distractors | 'A cowboy/A chef/A coach' removed; now asks the name of Tweety's owner — was: "Who is Marvin the Martian?" (marked "A space alien with a helmet") |
| looney-tunes | ltn-014 | junk distractors | Sleeping/Farming/Cooking removed; now asks Tweety's line — was: "What is Bugs often doing?" (marked "Outsmarting hunters and rivals") |
| looney-tunes | ltn-015 | junk distractors + meta stem | 'What is one classic gadget joke?' with Cars/Cakes/Phones; replaced with which cat chases Tweety — was: "What is one classic gadget joke?" (marked "ACME products backfire") |
| looney-tunes | ltn-016 | in-pack duplicate | Porky asked three times (ltn-005/016/022/023); now asks what kind of animal Taz is — was: "Who says Th-th-th-that's all folks?" (marked "Porky Pig") |
| looney-tunes | ltn-017 | junk distractors | Documentary/News/Cooking removed; now asks why Marvin the Martian wants to destroy Earth — was: "What kind of shorts are they?" (marked "Animated comedy shorts") |
| looney-tunes | ltn-018 | in-pack duplicate | Repeated Bugs' catchphrase (ltn-003); now asks which cowboy has the big red moustache — was: "What is Bugs Bunny's catchphrase?" (marked "What's up, Doc?") |
| looney-tunes | ltn-019 | choice quality | Now asks what kind of animal Pepé Le Pew is, with Penelope-style distractors — was: "What does Daffy Duck often say?" (marked "You're despicable!") |
| looney-tunes | ltn-020 | in-pack duplicate | Elmer asked twice (ltn-011/020); now asks for Speedy Gonzales — was: "Who is the hunter who chases Bugs?" (marked "Elmer Fudd") |
| looney-tunes | ltn-021 | in-pack duplicate | Repeated Taz (ltn-012); now asks which 1957 Wagner parody features 'Kill the wabbit' — was: "What is Taz's full nickname?" (marked "The Tasmanian Devil") |
| looney-tunes | ltn-022 | in-pack duplicate | Repeated Porky (ltn-005); now asks the name of the Looney Tunes theme music — was: "Who is the stuttering pig?" (marked "Porky Pig") |
| looney-tunes | ltn-023 | in-pack duplicate | Repeated Porky's closing line (ltn-016); now asks which voice actor originated Bugs, Daffy and Porky — was: "What does Porky Pig say at the end?" (marked "Th-th-th-that's all, folks!") |
| looney-tunes | ltn-024 | duplicate cluster | Fourth Tweety/Sylvester question; replaced with the Space Jam question — was: "Who is the singing skunk?" (marked "Pepé Le Pew") |
| looney-tunes | ltn-025 | ambiguity | 'Sufferin' succotash!' is also Daffy Duck's line; replaced with Duck Amuck — was: "What is Sylvester's catchphrase?" (marked "Sufferin' succotash!") |

## Verification

Web-checked before writing (mimo_web_search, sources include Wikipedia, Britannica, US National Archives/NPS, Hachette Book Group, thelandofstories.com, LitCharts, AFI Catalog, Google Patents, HIMYM Wiki):

- **holidays** — Lincoln's 1863 Thanksgiving proclamation (US National Archives, NPS); 36 Hanukkah candles excluding the shamash (My Jewish Learning, Wikipedia); Easter Bunny ← German/Pennsylvania-Dutch immigrants; Times Square ball drop (dropped in favour of the Spanish twelve-grapes custom); Día de Muertos 1–2 November; Battle of Puebla 1862; Eid al-Adha during the Hajj.
- **how-i-met-your-mother** — 208 episodes / 9 seasons / CBS / Carter Bays & Craig Thomas / narrator Bob Saget / children Penny and Luke / MacLaren's named after Carl MacLaren / Marshall from St Cloud, Minnesota / Wesleyan / blue French horn / Robin Sparkles / "Nothing Suits Me Like a Suit"; "Puzzles" is the bar Barney and Ted open (S7 "Tailgate"); PLEASE = "Provide Legal Exculpation And Sign Everything" (S9 "Unpause").
- **inventions** — Baird's first public television demonstration, London 26 Jan 1926 (Wikipedia); Sholes & Glidden typewriter manufactured by Remington from 1874 (Britannica); Hyatt celluloid 1869; Sundback's "Separable fastener" patent US1060378, granted 1913 (Google Patents); Otis 1854; Kodak 1888 slogan; Volta 1800; transistor at Bell Labs 1947.
- **land-of-stories** — author/publisher and all six titles and order (Hachette, thelandofstories.com); Alex & Conner Bailey, mother Charlotte Bailey a children's-hospital nurse, father John Bailey, grandmother = the Fairy Godmother; Froggy = Prince Charlie Charming; eight Wishing Spell items; Goldilocks a wanted fugitive; Red Riding Hood the elected queen (later Center Kingdom); Happily Ever After Assembly; the Masked Man in book 4; New York in *Worlds Collide*.
- **languages** — ASL's roots in French Sign Language; Afrikaans from 17th-century Dutch; West Frisian co-official in the Netherlands; Hangul 15th century; Japanese kanji + hiragana/katakana; six UN official languages; Switzerland's four national languages; Esperanto 1887.
- **looney-tunes** — Warner Bros. studio; Bugs's debut *A Wild Hare* (27 Jul 1940); Daffy in *Porky's Duck Hunt* (1937); Porky in *I Haven't Got a Hat* (1935); Foghorn Leghorn in *Walky Talky Hawky* (1946); Wile E. Coyote/Road Runner created by Chuck Jones; *What's Opera, Doc?* (1957); *Duck Amuck* (1953); theme "The Merry-Go-Round Broke Down" (Merrie Melodies used "Merrily We Roll Along"); Mel Blanc; Marvin the Martian and Venus (1948); Bugs's carrot habit modelled on Clark Gable in *It Happened One Night* (AFI Catalog, quoting Bob Clampett).

A final automated scan over the six packs for (a) correct-choice length outliers, (b) answer text appearing inside the stem, (c) duplicate choices, (d) duplicate question text across all 161 packs, and (e) correct-index distribution, returned **0 issues**.

## Cross-pack duplicates resolved from this batch's side

| This batch's question | Other pack | Action taken |
|---|---|---|
| `inventions/inv-006` "Who discovered penicillin in 1928?" | `medicine/med-001` (identical text) | This batch's copy replaced (John Walker's friction match); `medicine/med-001` left untouched |
| `languages/lan-007` "What is the official language of Brazil?" | `pop-culture/pop-014` (identical text) | This batch's copy rewritten from the other direction (Portuguese → Brazil); `pop-culture/pop-014` left untouched |
| `land-of-stories/los-017` "What is the title of the second book in the series?" | `series-of-unfortunate-events/asoue-037` (identical generic stem) | Stem made pack-specific ("...second Land of Stories book?") |

No exact question-text duplicates now remain involving any of this batch's six packs.

## Could not confidently verify

- **None outstanding.** Every answer key in the 150 rewritten questions was either checked against a source listed above or is a standard, unambiguous fact.
- Judgement calls worth flagging for the consolidation pass:
  1. `him-023` — "Nothing Suits Me Like a Suit" (S5, "Girls Versus Suits") is Barney's suit musical number; the distractor "Suited for Success" is intentionally plausible and is *not* a real HIMYM song.
  2. `ltn-011` — Foghorn Leghorn's catchphrase is rendered "I say, I say, son!"; the exact wording varies by cartoon ("I say, boy!", "That's a joke, son!"). The stem asks for *his catchphrase* and only one choice is his, so it is not answerable two ways, but the phrasing is a composite.
  3. `ltn-020` — "the fastest mouse in all Mexico" is Speedy Gonzales's billing; Warner's on-screen wording is "the fastest mouse in all of Mexico". Same fact, minor wording difference.
  4. `los-013` — Red Riding Hood is described in-book as "the only elected queen in history"; the stem ("chosen by her own people as their ruler") relies on that. Defensible and source-backed (book text quoted on the series wiki), but it is the only Land of Stories question that depends on a single line of narration.
  5. `hol-021` — Día de Muertos is formally observed 31 Oct–2 Nov; the stem says "mainly observed on which dates?" and the answer is 1 and 2 November, which is the standard answer. Flagged in case a reviewer prefers "October 31 to November 2" as an option.

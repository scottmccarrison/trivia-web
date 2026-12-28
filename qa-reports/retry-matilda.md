# QA Report — matilda.json (retry batch)

Pack: `trivia-web/data/categories/matilda.json` (Matilda — Roald Dahl's book, films, musical)
Validator: `node trivia-web/scripts/validate-packs.js` → **green, exit 0, zero warnings for this pack** (remaining warnings are from other packs).

## Counts

- Questions reviewed: 38
- Edited (wording/choices/answer-index fixes, same intent): 28
- Replaced with new on-theme questions (same id): 5 (mat-015, mat-019, mat-027, mat-032, mat-036)
- Deleted: 0
- Added: 0 (pack size unchanged at 38, within 25–80)

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| matilda | mat-002 | giveaway layout | "Telekinesis / moving things with her mind" vs short fillers → trimmed to "Telekinesis"; choices made parallel |
| matilda | mat-004 | joke fillers | "Miss Piggy" distractor → replaced with Matilda-universe names (Miss Honey, Mrs. Wormwood, Mrs. Phelps) |
| matilda | mat-005 | joke fillers | "Race cars/Farm/Cook" → parallel hobbies (play sports, watch television, bake cakes); "watch television" is tempting given her mother |
| matilda | mat-006 | giveaway layout | "Not very kind / neglectful of her gifts" → "They neglect and belittle her" with parallel distractors |
| matilda | mat-007 | giveaway layout | "The Chokey / cruel locks" → "The Chokey" vs parallel school punishments |
| matilda | mat-008 | wording trap | Awkward "name of the ... attitude" question → "What do Matilda's parents think of her reading habits?" → "A waste of time" (book-accurate) |
| matilda | mat-010 | giveaway layout | "Trunchbull is her aunt / cruel guardian" → plain "Her aunt" vs mother/sister/cousin; added "In Roald Dahl's book" (1996 film makes her step-aunt) |
| matilda | mat-011 | giveaway layout | "Pranks with clever tricks" → "Plays clever pranks on him" vs parallel actions |
| matilda | mat-012 | ambiguous + giveaway | "The public library / Mrs. Phelps's library" → "Where does young Matilda go to read widely?" → "The public library" |
| matilda | mat-013 | wording | Clarified to "What house does Miss Trunchbull live in?" → "Miss Honey's family home" (verified via LitCharts summary) |
| matilda | mat-014 | weak distractors | "A castle / A mansion" → parallel dwellings (farmhouse, town flat, boarding house) |
| matilda | mat-015 | question replaced | "name of the cake-eating punishment scene?" (vague, duplicated mat-016) → "What does Miss Trunchbull force Bruce Bogtrotter to eat in front of the school?" → "A giant chocolate cake" |
| matilda | mat-016 | joke distractor | "Lavender" as "the boy" → replaced with "Michael Wormwood" (real tempting confusion) |
| matilda | mat-018 | giveaway layout | "A strict school with a cruel headmistress" → parallel descriptions; answer "A strictly run harsh school" |
| matilda | mat-019 | question replaced | Roundabout near-duplicate of mat-001 → "Which of these books was also written by the author of Matilda?" → "Charlie and the Chocolate Factory" (distractors: Charlotte's Web, The Jungle Book, Peter Pan) |
| matilda | mat-020 | wording | "What does Matilda use to write on the blackboard with her mind?" → "What does Matilda move with her mind to write on the blackboard?" → "Chalk" |
| matilda | mat-021 | ambiguous | Cake scene/Trunchbull exist in both the 1996 film and the 2022 musical film → "What was the title of the 1996 film adaptation...?" → "Matilda" |
| matilda | mat-022 | ambiguity trap | Miss Honey is called "Jenny" in the book, so "first name?" had two defensible answers → "What is Miss Honey's **full** first name in the book?" → "Jennifer" (verified against book text: "My name is Jennifer Honey") |
| matilda | mat-023 | ambiguous across adaptations | "Helps her get her house / freedom" giveaway; "headmistress" distractor is true in the musical → anchored "In Roald Dahl's book" and rewrote choices parallel |
| matilda | mat-024 | joke fillers | "Books/Bakery/Toys" → "Used cars" vs used furniture/bakery/toy shop |
| matilda | mat-027 | **factually wrong, replaced** | "Miss Wormwood" is **not a Matilda character** — she is Calvin and Hobbes' teacher (verified: Calvin and Hobbes Wiki, Polygon, Wikipedia character list). Matilda's classroom teacher is Miss Honey. Replaced with "What is the name of Miss Honey's father in the book?" → "Dr. Magnus Honey" (verified via LitCharts/book text) |
| matilda | mat-028 | weak/embedded answer | "What is the name of the book-loving girl genius?" → "What is Matilda's full name in Roald Dahl's book?" → "Matilda Wormwood" ("in the book" guards against the musical's "Matilda Honey") |
| matilda | mat-029 | giveaway layout | "The pigtails hammer throw / Amanda Thripp" → "What does Miss Trunchbull grab hold of to throw Amanda Thripp?" → "Her pigtails" |
| matilda | mat-030 | wording | "girl with pigtails who is thrown?" → "Which girl does Miss Trunchbull throw by her pigtails?" |
| matilda | mat-031 | joke fillers | "Matilda Sings / Roald Dahl's Music / The Trunchbull Songs" → real-musical distractors (Oliver!, Annie, Billy Elliot) |
| matilda | mat-032 | off-theme, replaced | Pure Roald Dahl question (not Matilda) → "What sport made Miss Trunchbull famous before she became a teacher?" → "Hammer throw" (verified: roalddahl.com "used to throw the hammer at the Olympics") |
| matilda | mat-033 | wording | "kind librarian / library patron?" → "Who is the friendly librarian who encourages Matilda's reading?" → "Mrs. Phelps" (verified) |
| matilda | mat-034 | joke-ish distractors | "Mr. Honey / Mr. Trunchbull" → four plausible Wormwood first names |
| matilda | mat-035 | wording | Clarified: "Who directed the 1996 Matilda film and played Matilda's father?" → Danny DeVito (fact unchanged, verified) |
| matilda | mat-036 | off-theme, replaced | Pure Dahl question (giant peach) → "Who played Miss Trunchbull in the 1996 film?" → "Pam Ferris" (verified; Emma Thompson 2022 film is a tempting distractor) |
| matilda | mat-038 | ambiguous | "Matilda's big song" is vague ("When I Grow Up" also famous) → "In Matilda the Musical, which song does Matilda sing about characters such as Jack and Jill and Cinderella?" → "Naughty" (verified against libretto/song guides) |

Also rebalanced correct-index distribution on mat-002 and mat-021 (answer moved to index 3) so the pack passes the validator's distribution check with zero warnings.

## Verified and kept as-is (spot-checked, no issue)

mat-001 (author), mat-003 (Miss Honey), mat-009 (Crunchem Hall), mat-017 (Lavender — confirmed "Matilda's best friend" on roalddahl.com), mat-025 (Lavender and the newt — confirmed on roalddahl.com), mat-026 (Agatha Trunchbull — confirmed), mat-037 (Mara Wilson).

## Could not confidently verify

None outstanding. Note: web search was intermittently rate-limited (HTTP 429), and Wikipedia/Fandom blocked fetches, so verification used roalddahl.com character pages, LitCharts character/summaries, the Matilda Musical libretto PDF and MTI song list, Calvin and Hobbes Wiki/Polygon (for the Miss Wormwood negative finding), and a Penguin Readers text extract ("My name is Jennifer Honey"). All keyed answers in the final file were either confirmed by these sources or are uncontroversial publication facts (1996 film cast/credits).

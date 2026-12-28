# Trivia Pack QA — batch 19

Reviewer: subagent batch19
Date: 2026-12-29
Packs: shrek.json, magic-tree-house.json, pixar.json, harry-potter.json

All four packs processed in place; every question reviewed for theme fit, answer correctness, choice quality and style. `node /home/work/.openclaw/workspace/trivia-web/scripts/validate-packs.js` is green after edits (`OK: 161 packs, 5566 questions validated (0 warning(s))`).

## Per-pack summary

| Pack | #questions reviewed | #edited | #deleted | #added |
|---|---|---|---|---|
| shrek | 34 | 26 | 0 | 0 |
| magic-tree-house | 33 | 28 | 0 | 0 |
| pixar | 31 | 24 | 0 | 0 |
| harry-potter | 30 | 12 | 0 | 0 |

No questions were deleted or added; all packs stayed well inside the 25–80 range. All question ids preserved.

## Material changes

| pack | qid | issue type | what I changed |
|---|---|---|---|
| shrek | shk-003 | style | Q wording tightened ("Which princess does Shrek rescue from the dragon's tower?"); distractors made parallel ("Princess Aurora/Belle/Cinderella") |
| shrek | shk-004 | duplicate + style | Was a near-duplicate of shk-017 (tiny lord/ruler). Replaced with verified new question: what Shrek lights in his swamp (candle made of earwax); parallel choices |
| shrek | shk-005 | choice quality | "A spaceship"-type joke distractors replaced with parallel dwelling types (stone castle / wooden ship / hill cave / swamp cottage) |
| shrek | shk-006 | choice quality | Joke distractors (robot/fish/horse) replaced with four plausible fairy-tale secrets |
| shrek | shk-007 | duplicate + style | Was "Who is the smooth cat hero?" (dup of shk-022, awkward phrasing). Replaced with verified new question about the Poison Apple pub in Shrek 2 |
| shrek | shk-008 | duplicate + choice quality | Was "Who is the gingerbread cookie character?" (dup of shk-020, "Gingy / Gingerbread Man" slash answer). Replaced with Fiona's voice actor (Cameron Diaz), parallel actress choices |
| shrek | shk-009 | giveaway layout | Answer "Talk about feelings / adventures" was long/hedged; rewritten to "What does Shrek complain that Donkey never stops doing?" with one-word parallel choices |
| shrek | shk-010 | off-theme/junk | "What is one of Shrek's moods?" (answer "Grumpy outside, warm inside") replaced with the verified "ogres are like onions" question |
| shrek | shk-012 | choice quality | Joke distractors (cat/horse/plant) replaced; question rewritten to what becomes of the dragon who guards Fiona |
| shrek | shk-013 | style + choice quality | "What is Fiona's curse energy?" rewritten to "What is the curse that afflicts Princess Fiona?" with four parallel curse descriptions |
| shrek | shk-014 | choice quality | Joke distractors (pilot/chef) replaced with plausible goals |
| shrek | shk-016 | ambiguous/dup | "Kingdom Shrek lives near" (ambiguous: Duloc vs Far Far Away; dup of shk-011) replaced with verified new question about Pinocchio's nose |
| shrek | shk-018 | answer embedded + duplicate | "Name of the talking donkey" (answer in question, dup of shk-002) replaced with verified Happily Ever After potion question (distractors "Beauty Divine"/"Love Potion Nine" are real Shrek 2 potions) |
| shrek | shk-019 | choice quality | "What does Donkey love to do?" overlapped shk-009; replaced with verified question about why fairy-tale creatures camp in the swamp |
| shrek | shk-021 | correctness/style | "They broke off / not the gumdrop buttons!" slash answer rewritten to "What does Gingy beg Lord Farquaad not to pull off?" (his gumdrop buttons) |
| shrek | shk-022 | style | "smooth cat in boots" rewritten to "sword-fighting cat who wears boots" |
| shrek | shk-024 | choice quality | Joke distractors (Fairy Godmother/Prince Charming/Rumpelstiltskin as "parents") replaced with royal couples from other fairy tales |
| shrek | shk-025 | answer embedded | "name of the fairy godmother villain" contained the answer; rewritten to "Who is Prince Charming's scheming mother in Shrek 2?" |
| shrek | shk-026 | style + choice quality | "Fiona's prince boyfriend / rival" slash phrasing fixed; distractors made parallel princes |
| shrek | shk-027 | duplicate | "What kind of home does Shrek live in?" duplicated shk-005; replaced with verified "What are you doing in my swamp?" quote question |
| shrek | shk-028 | ambiguous | "Sequel where Shrek becomes a father" was ambiguous (triplets born in Shrek the Third, but he's a dad in Forever After); rewritten to "In which film does Shrek first become a father?" — verified Shrek the Third |
| shrek | shk-029 | style | "film with Rumpelstiltskin deals" rewritten to "Which Shrek film features Rumpelstiltskin as the main villain?"; distractor length rebalanced (Puss in Boots: The Last Wish) |
| shrek | shk-030 | ambiguous | "tiny man with the magic mirror" was confusing; rewritten to "Who is Lord Farquaad's masked henchman?" (Thelonious) |
| shrek | shk-031 | style | "Shows / answers questions with shows" giveaway answer; rewritten to "What does Lord Farquaad use the Magic Mirror to find?" (a princess to marry) |
| shrek | shk-032 | duplicate + choice quality | "Name of the dragon who guards the princess" overlapped shk-012; replaced with verified "What song do Duloc's guards sing?" (The Muffin Man) |
| shrek | shk-034 | layout | Correct index moved off 0; choices kept parallel |
| magic-tree-house | mth-002 | wrong answer | correct index pointed at "Dipper and Mabel"; fixed to Jack and Annie (index 3) |
| magic-tree-house | mth-003 | choice quality | "A spaceship / a mall" joke distractors replaced with plausible woodland finds |
| magic-tree-house | mth-004 | wrong answer + choice quality | correct index pointed at "Cook"; fixed to "Read and take notes"; distractors replaced with plausible hobbies |
| magic-tree-house | mth-005 | style + giveaway | "Jump into action with heart" rewritten to "How does Annie usually approach their adventures?" with four parallel behaviours |
| magic-tree-house | mth-006 | correctness/style | "Who is Morgan le Fay sometimes involved?" was broken grammar; rewritten to "Who is Morgan le Fay in the series?" — verified: enchanted librarian from Camelot |
| magic-tree-house | mth-007 | wrong answer | correct index pointed at "Food"; fixed to "Books" |
| magic-tree-house | mth-008 | ambiguous | "Who sends them on missions?" ambiguous (Morgan le Fay in main series, Merlin in Merlin Missions); rewritten to "Who owns the magic tree house that Jack and Annie discover?" (Morgan le Fay) |
| magic-tree-house | mth-009 | wrong answer + dup | correct index pointed at "Cooking"; duplicated mth-004. Replaced with verified new question: where Jack and Annie live (Frog Creek, Pennsylvania) |
| magic-tree-house | mth-010 | choice quality | "Being mean / being a coach" junk distractors; rewritten to Annie's attitude toward animals with parallel choices |
| magic-tree-house | mth-011 | giveaway layout | Correct answer ("...books / wish for a place and time") was long and hedged; rewritten with four parallel travel methods |
| magic-tree-house | mth-013 | wrong answer + duplicate | correct index pointed at "The Dino House"; duplicated mth-012. Replaced with verified new question: saber-tooth book (Sunset of the Sabertooth) |
| magic-tree-house | mth-015 | wrong answer + choice quality | correct index pointed at "Egypt House"; fixed to Mummies in the Morning with plausible title distractors |
| magic-tree-house | mth-016 | choice quality | Pirate title distractors replaced with plausible invented titles |
| magic-tree-house | mth-017 | wrong answer | correct index pointed at "Spot"; fixed to Teddy, and question made precise ("the young magician who is turned into a dog") — verified |
| magic-tree-house | mth-018 | wrong answer | correct index pointed at "Space Tree"; fixed to Midnight on the Moon, distractors rebalanced |
| magic-tree-house | mth-019 | wrong answer (answer absent) | correct choice "Ninja of the Twilight" was NOT the real title and the correct answer (Night of the Ninjas) was missing entirely; fixed |
| magic-tree-house | mth-020 | junk/off-theme wording | "What is the name of the dog magic later books?" was nonsense; replaced with verified new question: Amazon book (Afternoon on the Amazon) |
| magic-tree-house | mth-022 | answer embedded | "What does the tree house look like?" had answer "A tree house with books inside"; rewritten to "Where do Jack and Annie find the magic tree house?" with parallel choices |
| magic-tree-house | mth-023 | junk + giveaway | "What is the name of the bookmark / gold medal style?" (answer "They earn medals / find special things") replaced with verified question about the gold medallion engraved with an M |
| magic-tree-house | mth-025 | duplicate + style | "What is the name of Jack's notebook habit?" duplicated mth-004; replaced with verified new question: ancient Olympics book (Hour of the Olympics) |
| magic-tree-house | mth-026 | duplicate + junk | "What is the name of Annie's animal habit?" duplicated mth-010; replaced with verified new question: Civil War book (Civil War on Sunday) |
| magic-tree-house | mth-027 | ambiguous/dup | "first mission giver" overlapped mth-006/008; rewritten to what Morgan le Fay asks Jack and Annie to do (help her with missions across time) |
| magic-tree-house | mth-028 | wrong answer + duplicate | correct index pointed at "Buster" and duplicated mth-017 (Teddy); replaced with verified new question: Hawaii book (High Tide in Hawaii) |
| magic-tree-house | mth-029 | ambiguous | "name of the tree house's magic rule" duplicated mth-011; replaced with verified new question: Merlin gives the quests in the Merlin Missions |
| magic-tree-house | mth-030 | wrong answer | correct index pointed at "Snow Day"; fixed to Christmas in Camelot; distractors length-balanced |
| magic-tree-house | mth-032 | wrong answer + answer embedded | correct index pointed at "The Big Ship"; question contained "Titanic". Fixed index and rewrote question to "In which book do Jack and Annie sail on a famous doomed ship?" |
| magic-tree-house | mth-033 | answer embedded | "the dragon / China book" contained "Dragon"; rewritten to "What is the title of the Magic Tree House book set in ancient China?"; distractors length-balanced |
| pixar | pxr-004 | style | "What does Buzz always say about flying?" rewritten to "What is Buzz Lightyear's famous catchphrase?" |
| pixar | pxr-008 | style | "Sully / James P. Sullivan" slash answer cleaned to James P. Sullivan; distractors upgraded to real characters (Randall Boggs, Henry Waternoose) |
| pixar | pxr-009 | style + choice quality | "What is Mike Wazowski mostly?" with joke distractors (train/bear/horse) rewritten to "What does Mike Wazowski look like?" with parallel monster descriptions |
| pixar | pxr-011 | style | "the old man's name in Up" rewritten to "the retired balloon salesman in Up" (Carl Fredricksen) |
| pixar | pxr-012 | choice quality | Joke distractors (cat/wolf/rabbit); replaced with a factual question: what breed is Dug — verified Golden Retriever (pixar.com, Wikipedia) |
| pixar | pxr-013 | choice quality | Distractors included near-duplicate "Parrs"; replaced with surnames from other Pixar families (Rivera, Fredricksen, Sullivan) |
| pixar | pxr-014 | style | "What is Dash's super speed power?" rewritten to "What is Dash's superpower?" with the other Parrs' powers as distractors |
| pixar | pxr-015 | style | "what does the rat want to be" rewritten to "what does Remy dream of becoming" |
| pixar | pxr-017 | choice quality | Joke distractors (Halloween candy/Valentines/Birthdays only); rewritten to "Which holiday inspires the Land of the Dead in Coco?" with parallel holiday names |
| pixar | pxr-019 | style + choice quality | "name of the family remembering in Coco" with joke distractors (Smiths/Jones/Kims); rewritten to "What is Miguel's family name in Coco?" with Coco surnames as distractors |
| pixar | pxr-021 | choice quality | Joke distractors (bus/bike/train); replaced with vehicle types incl. Mater's tow truck |
| pixar | pxr-023 | giveaway layout | "Wilderness Explorer badges" was far more specific than distractors; rewritten to "What is the name of the scout-like group Russell belongs to in Up?" with four parallel group names |
| pixar | pxr-024 | style | "what does Joe love most" rewritten to "What is Joe's greatest passion in Soul?"; distractors made parallel |
| pixar | pxr-025 | choice quality | "Finding a reason to live on Earth" vs joke distractors; rewritten to "What must 22 find in order to go to Earth in Soul?" (her spark) |
| pixar | pxr-027 | ambiguous | "what do the boys discover on land" was muddled; rewritten to "what secret do the boys hide from the townspeople" (they are sea monsters in disguise) |
| pixar | pxr-028 | answer embedded | "which new emotion is often red/anxiety?" contained the answer; rewritten to "Which new emotion joins Riley's mind in Inside Out 2?" |
| pixar | pxr-029 | answer embedded | "In Monsters University, what school do they attend?" contained the answer; rewritten to "Where do Mike and Sulley study in the prequel to Monsters, Inc.?" with Fear Tech as a tempting distractor |
| pixar | pxr-030 | junk choices | "To choose her own path / archery freedom" vs quit/sleep/cook; rewritten to "What tradition does Merida defy in Brave?" with four parallel tradition descriptions |
| harry-potter | hp-001 | layout | Choice order rebalanced (correct index 1) |
| harry-potter | hp-002 | layout | Choice order rebalanced (correct index 0) |
| harry-potter | hp-006 | layout | Choice order rebalanced (correct index 0) |
| harry-potter | hp-010 | choice quality | "Ginny Molly Weasley" made parallel full name "Ginevra Molly Weasley"; layout rebalanced |
| harry-potter | hp-012 | layout | Choice order rebalanced (correct index 0) |
| harry-potter | hp-017 | choice quality | Added tempting distractor "Defence Against the Dark Arts" so correct answer is not the longest |
| harry-potter | hp-019 | giveaway layout | "Their heart's deepest desire" was much longer than distractors; shortened to "Their heart's desire", distractor lengthened |
| harry-potter | hp-020 | style | "Centaurs" plural inconsistent in "what kind of being" question; fixed to "Centaur" |
| harry-potter | hp-021 | choice quality | "Askaban Keep" looked like a misspelling of the answer; replaced with "The Ministry holding cells" |
| harry-potter | hp-023 | choice quality | "The Polar Express" (other franchise) replaced with plausible invented "The Platform Nine Express" |
| harry-potter | hp-026 | answer embedded | "journal that Tom Riddle used" contained the answer; rewritten to "What does Harry destroy with a basilisk fang in the Chamber of Secrets?" (Tom Riddle's diary) |
| harry-potter | hp-028 | answer embedded | "the snowy owl's owner in the early Harry Potter books" gave away "Harry Potter"; replaced with "What pet does Ron Weasley have?" (Scabbers), with Errol/Trevor/Crookshanks as tempting distractors |

## Verified facts (web)

- Shrek: candle made of earwax (first film script, IMSDb/Genius); "in the mornin' I'm makin' waffles"; "What are you doing in my swamp?!"; "What are you doing in my house/swamp" scene; Happily Ever After potion and Love Potion Nine (Shrek 2 script, Wikiquote); Shrek the Third ends with Fiona giving birth to triplets Fergus, Farkle, Felicia (Wikipedia, TV Tropes, Shrek wiki).
- Magic Tree House: Jack and Annie Smith of Frog Creek, Pennsylvania; Morgan le Fay = King Arthur's sister, librarian/enchantress of Camelot; gold medallion with letter M found in Dinosaurs Before Dark; Night of the Ninjas = #5; Afternoon on the Amazon = #6; Sunset of the Sabertooth = #7; Midnight on the Moon = #8; Vacation Under the Volcano = #13 (Pompeii/Vesuvius); Day of the Dragon King = #14; Hour of the Olympics = #16 (ancient Greece); Tonight on the Titanic = #17; Civil War on Sunday = #21; High Tide in Hawaii = #28; Teddy = young magician turned into a dog (Enchanted Dog arc, #17–20); Merlin sends the quests in the Merlin Missions; Fact Trackers = nonfiction companions. (Wikipedia "Magic Tree House" + Penguin Random House series pages + primary-text excerpts.)
- Pixar: Dug is a Golden Retriever (pixar.com official character page, Wikipedia, AFI).

## Questions I could not confidently verify

None unresolved. Every fact I changed or introduced was either already certain or web-verified (see above). No time-sensitive questions were present in these four packs. Two deliberate non-changes worth noting:

- hp-002 "Platform 9 and three-quarters" and pxr-004 "To infinity and beyond!" remain the longest choice in their questions; the answer is a fixed proper noun/catchphrase and cannot be shortened without losing correctness, so these were left as-is rather than artificially padded.
- Several questions remain whose correct answer is a proper noun of a different length than distractors (e.g. "Radiator Springs", "Carl Fredricksen"); these are same-category place/person names and were judged not to be the "hedged detail" giveaway pattern described in the brief.

## Validation

`node /home/work/.openclaw/workspace/trivia-web/scripts/validate-packs.js` → `OK: 161 packs, 5566 questions validated (0 warning(s))`. All four packs: 4 distinct choices per question, `correct` within range, ids sequential and preserved, 2-space pretty-printed JSON.

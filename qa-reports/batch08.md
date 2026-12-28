# Trivia Pack QA — batch 08

Packs: `us-state-capitals.json`, `bluey.json` (dir: `/home/work/.openclaw/workspace/trivia-web/data/categories/`)
Validator after edits: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (0 warning(s))**

## Per-pack summary

| pack | reviewed | edited | deleted | added |
|---|---|---|---|---|
| us-state-capitals | 52 | 52 (3 replaced in place) | 0 | 0 |
| bluey | 50 | 12 (4 replaced in place) | 0 | 0 |

No questions added or deleted; all ids preserved; JSON re-serialized with 2-space indent.

## Material changes

### us-state-capitals (52 questions)

The pack had 2 wrong answer keys, 2 off-theme questions, 1 within-pack duplicate, and distractors that were random unrelated state capitals. All 50 "capital of X" questions got parallel, tempting distractors: all 4 choices are now cities of the asked state (the famous "capital vs biggest city" confusions), so no giveaway layout remains and every distractor is plausible.

| pack | qid | issue type | what changed |
|---|---|---|---|
| us-state-capitals | usc-001 | wrong answer key | correct was "Salem" (idx 2); Alabama's capital is Montgomery. Fixed key, reworked choices to AL cities (Birmingham/Mobile/Huntsville) |
| us-state-capitals | usc-006 | wrong answer key | correct was "Carson City" (idx 3); Colorado's capital is Denver. Fixed key, reworked choices to CO cities |
| us-state-capitals | usc-007 | off-theme | "Rose Capital of the World" (Tyler, Texas) is not a state-capital question. Replaced with "Which US state capital lies farthest north?" → Juneau, Alaska (verified) |
| us-state-capitals | usc-016 | off-theme + typo | "Capital of the United States" is not a state capital (and "Los Angelas" was misspelled). Replaced with "Which US state capital has the smallest population?" → Montpelier, Vermont (verified, Census Vintage 2025) |
| us-state-capitals | usc-004 | within-pack duplicate | Duplicated usc-049 (both asked Washington's capital) and had a non-capital distractor ("Yukon"). Replaced with "Which US state capital has the largest population?" → Phoenix, Arizona (verified) |
| us-state-capitals | usc-002..052 (50 q's) | choice quality / giveaway layout | All distractor sets rebuilt to 4 parallel in-state cities per question (e.g. Chicago for Illinois, Las Vegas for Nevada, Detroit for Michigan — classic capital/largest-city confusions). No absurd or off-type distractors remain |
| us-state-capitals | all | validator balance | Rebalanced correct-answer positions (was 22/22/8/0, index 3 never used) to 13/13/13/13 |

### bluey (50 questions)

| pack | qid | issue type | what changed |
|---|---|---|---|
| bluey | blu-001 | giveaway layout | Correct choice "A Blue Heeler (Australian Cattle Dog)" was longer/more specific than distractors. Removed parenthetical so all 4 are parallel |
| bluey | blu-017 | answer accuracy | Bluey attends primary school (Glasshouse Primary); Bingo attends kindy. Reworded "teacher at kindy" → "teacher at school" (Calypso verified) |
| bluey | blu-023 | wrong answer | "Wackadoo!" is **Chilli's** catchphrase, not Bluey's (verified on Blueypedia + ABC iView "Wackadoo! Chilli's Greatest Hits!"). Rewrote question to "What is Chilli's catchphrase?" |
| bluey | blu-030 | answer accuracy | "the shy friend who is a Beagle" — Honey is described as "confident, thoughtful and mindful" (CBeebies), not shy. Reworded to "What is the name of Bluey's Beagle friend?" |
| bluey | blu-038 | answer accuracy | "What network makes Bluey" → produced by Ludo Studio. Reworded to "What network airs Bluey in Australia?" |
| bluey | blu-039 | answer embedded in question | "episode where they play 'Hotel'" → "Hotel" (tautology). Replaced with "How old is Bluey when the series begins?" → 6 (verified) |
| bluey | blu-041 | ambiguous/vague | "What is the outdoor adventure episode called?" matched several episodes. Replaced with "Which Australian state is Bluey set in?" → Queensland (verified) |
| bluey | blu-042 | answer embedded in question | "running a shop" → "Shops". Reworded to plot-based "Which game does Bluey almost ruin by endlessly changing everyone's roles?" (roles chaos verified in "Shops" transcript) |
| bluey | blu-044 | answer embedded + distractor | "pretend horse game" → "Horsey Wedding" (verified as the real game in "Horsey Ride": Sparkles/Gallahop wedding). Reworded to "What game do the kids invent where Sparkles marries Gallahop?"; replaced weak distractor "Camping" (an episode, not a game) with "Bus Drivers" (a real game in the show) |
| bluey | blu-047 | answer embedded in question | "episode where they spend the day at the beach" → "The Beach" (tautology). Replaced with "Who voices Chilli Heeler?" → Melanie Zanetti (verified); distractors Rose Byrne / Miranda Tapsell / Kate Miller-Heidke all voice other Bluey characters, so genuinely tempting |
| bluey | blu-048 | answer embedded in question | "episode where the kids learn to ride bikes" → "Bike" (tautology). Replaced with "What is the name of Chilli's older sister?" → Brandy (verified in "Onesies"); distractors Trixie/Frisky/Wendy are all aunt-figures in the show |
| bluey | blu-050 | answer embedded in question | "pretend to be grannies" → "Grannies". Reworded to "Which pretend game features the characters Janet and Rita?" (Janet=Bluey, Rita=Bingo, verified on official bluey.tv) |

Verified-correct and left unchanged (spot-checked against Wikipedia / official bluey.tv / Blueypedia / CBeebies): all other Bluey questions, incl. breeds (Bluey/Bandit blue heeler, Chilli/Bingo red heeler, Mackenzie border collie, Chloe dalmatian, Coco poodle, Judo chow chow, Honey beagle, Rusty kelpie, Jack jack russell), Brumm/McCormack/Zanetti credits, 2018 premiere, Brisbane setting, Queenslander house, Janet & Rita, Jean-Luc, "Horsey Wedding", "The Sign", "Sleepytime", "Baby Race", Bob Bilby, Floppy, Featherwand, Shadowlands, Keepy uppy.

## Questions I could not confidently verify

None. Every fact in the final files was either common knowledge confirmed against the full Britannica/Census capital list (usc-*) or web-verified (bluey.tv official episode pages, Blueypedia character/breed lists, Wikipedia "Bluey (TV series)" + "List of Bluey characters", CBeebies). Note: the "farthest-east state capital" question I drafted early was dropped rather than shipped — I could not web-verify it before the search API rate-limited me (HTTP 429), so the pack instead uses the fully verified largest/smallest/northernmost superlatives.

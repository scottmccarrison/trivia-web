# QA Report — countries-flags

File: `trivia-web/data/categories/countries-flags.json`
Reviewed against `BRIEF.md` criteria: theme fit, keyed-answer correctness, choice quality / no giveaway layout, style.

## Counts

| Metric | Value |
|---|---|
| Questions reviewed | 42 (cfl-001 … cfl-042) |
| Questions edited (material change) | 42 |
| Keyed-answer index corrected (was factually wrong) | 6 |
| Questions fully rewritten (theme/duplication) | 20 |
| Deleted | 0 |
| Added | 0 (ids preserved; rewrites in place) |

Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated**, no warnings for `countries-flags` (remaining warnings are other packs). Correct-index distribution now `[7, 14, 12, 9]`, 42 unique ids, 42 unique question strings.

## Headline problems found

1. **Six questions had a wrong answer key** — the `correct` index pointed at a wrong country (see table).
2. **cfl-023 … cfl-042 were reverse duplicates of cfl-001 … cfl-022.** The first 22 asked "which country has flag X", the last 20 asked "which flag feature belongs to country Y" — the same facts asked backwards, with the same phrase pool recycled as choices (e.g. "nine horizontal blue and white stripes with a white cross" appeared as a wrong answer in six different questions). Every one of those 20 was rewritten into a new, distinct flag question.
3. **Weak / non-tempting distractors throughout.** Original packs used the same four or five countries as filler regardless of question (Norway, Brazil, Italy, France, Sweden…). Replaced with genuinely confusable alternatives (e.g. Niger for India's saffron-white-green wheel; Uruguay's nine blue/white stripes for Greece's nine blue/white stripes; Iceland for Norway's outlined cross; Indonesia and Monaco for Poland's bicolour; Montenegro's gold double-headed eagle for Albania's black one; Luxembourg and Russia for the Netherlands tricolour).
4. **Wording traps / ambiguity fixed** — several original questions had more than one defensible answer.

## Material changes

| qid | Issue type | Change |
|---|---|---|
| cfl-001 | weak distractors | Choices replaced (Switzerland, Denmark, Turkey — red-prominent flags) |
| cfl-002 | style ("which of the following") | Reworded; distractors now Bhutan/Mongolia/Cambodia (Asian emblem flags) |
| cfl-003 | **wrong key** | Key was 1 (Norway) → now 3 (Japan). Distractors now Bangladesh/Laos/South Korea, all of which have a disc/circle on their flag |
| cfl-004 | choice quality | Distractors changed to 5 / 6 / 2 (6 is tempting — Australia has six stars) |
| cfl-005 | **wrong key** | Key was 1 (United Kingdom) → now 1 (Brazil, choices reordered) |
| cfl-006 | **wrong key** + answer embedded in wording | Key was 1 (South Korea) → United States. Removed "stars and stripes" giveaway; distractors Liberia/Malaysia also have stripes + starred canton |
| cfl-007 | **ambiguity** (UK, Australia, NZ, Fiji all "feature the Union Jack") | Reworded to "is itself commonly known as the Union Jack"; choices Ireland/Australia/UK/New Zealand |
| cfl-008 | **wrong key** + ambiguity (blue-white-red vertical tricolour) | Key was 3 (China) → 1 (France); added "with blue at the hoist"; distractors Netherlands/Italy/Romania |
| cfl-009 | **ambiguity** (Mexico is also vertical green-white-red) | Added "plain"; distractors Mexico/Ireland/Hungary |
| cfl-010 | weak distractors | Choices now Belgium/Austria/Hungary/Germany (Belgium's vertical black-yellow-red is the classic confusion) |
| cfl-011 | weak distractors | Choices now Niger/Ireland/India/Hungary — Niger is orange-white-green with a central disc |
| cfl-012 | weak distractors | Choices now Peru/Mexico/El Salvador/Italy |
| cfl-013 | weak distractors | Choices now Denmark/Georgia/Switzerland/Austria |
| cfl-014 | weak distractors | Choices now Japan/South Korea/China/Mongolia |
| cfl-015 | **wrong key** + ambiguity (NZ also has Union Jack + Southern Cross) | Key was 3 (South Korea) → 2 (Australia); added "large white Commonwealth Star"; choices New Zealand/Fiji/Australia/Tuvalu (all Union Jack canton flags) |
| cfl-016 | weak distractors | Choices now Jamaica/Botswana/Ghana/South Africa |
| cfl-017 | weak distractors | Choices now Vietnam/China/Morocco/Turkey (all single/few-star-on-red flags) |
| cfl-018 | weak distractors | Reworded to "broad yellow stripe between two thinner red stripes"; choices Belgium/Colombia/Austria/Spain |
| cfl-019 | **ambiguity** (Luxembourg's flag is near-identical to the Netherlands') | Added "with deep blue at the bottom"; choices Russia/France/Luxembourg/Netherlands |
| cfl-020 | weak distractors | Choices now Finland/Sweden/Denmark/Norway |
| cfl-021 | weak distractors | Choices now Iceland/Denmark/Norway/Finland (Iceland has the mirrored red-on-blue outlined cross) |
| cfl-022 | weak distractors | Choices now Uruguay/Greece/Honduras/Argentina (Uruguay also has nine blue-and-white stripes, but no cross) |
| cfl-023 | duplicate of cfl-003 pattern | **Rewritten**: white crescent and star on a red field → Turkey (distractors Tunisia/Pakistan/Malaysia) |
| cfl-024 | duplicate pattern | **Rewritten**: only non-rectangular national flag → Nepal |
| cfl-025 | duplicate pattern | **Rewritten**: white thunder dragon, diagonally divided yellow/orange → Bhutan |
| cfl-026 | duplicate pattern | **Rewritten**: green cedar tree → Lebanon |
| cfl-027 | duplicate pattern | **Rewritten**: light blue-white-light blue with centred Sun of May → Argentina (distractors Uruguay/Honduras/Guatemala) |
| cfl-028 | duplicate pattern | **Rewritten**: red flag with green interlaced five-pointed star → Morocco |
| cfl-029 | duplicate pattern | **Rewritten**: Jamaica is the only national flag with none of red/white/blue |
| cfl-030 | duplicate pattern | **Rewritten**: black double-headed eagle on red → Albania (distractor Montenegro has a gold one) |
| cfl-031 | duplicate pattern | **Rewritten**: plain white-over-red bicolour → Poland (distractors Indonesia/Monaco/Austria) |
| cfl-032 | duplicate pattern | **Rewritten**: blue Star of David → Israel |
| cfl-033 | duplicate pattern | **Rewritten**: blue Nordic cross on white → Finland |
| cfl-034 | duplicate pattern | **Rewritten**: the Dannebrog → Denmark |
| cfl-035 | duplicate pattern | **Rewritten**: white crescent and star on dark green with white hoist stripe → Pakistan |
| cfl-036 | duplicate pattern | **Rewritten**: green flag, white Arabic script above a white sword → Saudi Arabia |
| cfl-037 | duplicate pattern | **Rewritten**: vertical green-white-green → Nigeria (distractors Niger/Ivory Coast/Ireland) |
| cfl-038 | duplicate pattern | **Rewritten**: black hoist triangle with aquamarine and gold bands → Bahamas |
| cfl-039 | duplicate pattern | **Rewritten**: black trident head → Barbados |
| cfl-040 | duplicate pattern | **Rewritten**: white triangle with sun and three stars → Philippines |
| cfl-041 | duplicate pattern | **Rewritten**: single white star on light blue → Somalia |
| cfl-042 | duplicate pattern | **Rewritten**: US-like flag with eleven stripes and one star → Liberia |

## Facts web-verified

- Jamaica is the only sovereign-state flag without red, white or blue (Britannica; Wikipedia — Mauritania gained red bars in 2017).
- Nepal has the only non-quadrilateral national flag, two stacked pennants (Britannica, Constitution of Nepal, CNN).
- Greece: nine horizontal blue/white stripes with a white cross on a blue canton (Wikipedia, Greek MFA, Britannica).
- Uruguay: nine stripes (5 white, 4 blue) with a 16-ray Sun of May in a white canton; Argentina: three bands, 32-ray Sun of May centred (Britannica, Wikipedia).
- Liberia: eleven stripes (6 red, 5 white) and a single white star in a blue canton (Liberian MFA, Britannica, Wikipedia).

## Not verified / notes

- No unresolved questions. A few design details were answered from established knowledge rather than a fresh source check (Barbados trident, Bahamas aquamarine/gold, Somalia's star, Bhutan's thunder dragon, Lebanon's cedar, Morocco's interlaced pentagram, Pakistan's hoist stripe). These are standard, stable vexillological facts and none is time-sensitive.
- cfl-019 is the one judgement call worth flagging: the Netherlands and Luxembourg flags differ mainly in the shade of blue, so the question wording explicitly says "deep blue at the bottom" and Luxembourg is deliberately kept as the strongest distractor rather than removed.
- No time-sensitive questions ("current president", "latest", "world record") were present in this pack.

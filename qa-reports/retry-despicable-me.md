# QA Report — despicable-me (Trivia Pack Editorial Review)

File: `trivia-web/data/categories/despicable-me.json`
Reviewer: subagent (editorial fact-check pass), 2026-12-29

## Summary counts

| Pack | Reviewed | Edited | Deleted | Added |
|---|---|---|---|---|
| despicable-me | 36 | 36 | 0 | 0 |

- All 36 questions reviewed (theme fit, keyed-answer correctness, choice quality, style).
- All 36 questions edited in place (ids preserved, JSON shape preserved).
- 0 deleted, 0 added (36 questions, within the 25–80 policy).
- Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated**; **0 errors, 0 warnings for despicable-me** (6 remaining warnings are other packs' answer-position distributions, out of scope).

## Material changes

| Pack | qid | Issue type | Change |
|---|---|---|---|
| despicable-me | dgm-001 | style (vague stem) | "Who is the reformed supervillain dad?" → "Which reformed supervillain adopts three orphaned girls?" |
| despicable-me | dgm-002 | choice quality (weak fillers "Puppies") | Parallelized: Elves / Minions / Gremlins / Imps |
| despicable-me | dgm-003 | giveaway layout (correct answer far longer) | Parallel sister-name sets incl. plausible confusions (Lucy, Poppy) |
| despicable-me | dgm-004 | choice quality (joke fillers "Laundry/Farming") | "Unicorns" vs Dinosaurs / Pandas / Mermaids |
| despicable-me | dgm-005 | style ("with a vector" nonsense) | → "Who is Gru's young, tracksuit-wearing rival in the first film?" |
| despicable-me | dgm-006 | giveaway + vague ("Gru's job later") | Replaced with plot fact: Gru plans to steal the moon (verified) |
| despicable-me | dgm-007 | giveaway ("Agent / Gru's partner") + joke fillers | → voice-cast question: Kristen Wiig as Lucy Wilde (verified) |
| despicable-me | dgm-008 | giveaway layout | Parallel outfits; correct "Blue overalls and goggles" no longer longer |
| despicable-me | dgm-009 | duplicate fact with dgm-026 + joke fillers ("Ew David") | Replaced: the girls sell cookies door to door (verified) |
| despicable-me | dgm-010 | nonsense stem ("last name connection") | → Gru adopts the girls to infiltrate Vector's lair (verified) |
| despicable-me | dgm-011 | joke fillers ("Being a plant") | → Vector's father is Mr. Perkins of the Bank of Evil (verified) |
| despicable-me | dgm-012 | ok, cosmetic | kept; choices reordered |
| despicable-me | dgm-013 | choice quality (random distractors) | → Gru marries Lucy Wilde; distractors are franchise women |
| despicable-me | dgm-014 | giveaway ("Anti-Villain League agent") + overlap w/027 | → Gru and Lucy's baby son in DM4 is Gru Jr. (verified; note Gru Jr. is introduced in DM4, not DM3) |
| despicable-me | dgm-015 | within-pack duplicate of dgm-005 | → Vector steals the shrink ray from Gru (verified); gadget distractors are real franchise devices |
| despicable-me | dgm-016 | ok, cosmetic | kept El Macho; parallel villain distractors |
| despicable-me | dgm-017 | choice quality | distractors parallelized to full villain names |
| despicable-me | dgm-018 | joke fillers ("The Yellow Movie") + giveaway | → release year of first film: 2010 (verified) |
| despicable-me | dgm-019 | ambiguity ("Minions' prequel villain" could mean 2022 film) | → "villain in the 2015 film Minions" = Scarlet Overkill (verified) |
| despicable-me | dgm-020 | ok | bananas kept; distractors parallel foods |
| despicable-me | dgm-021 | giveaway ("Minionese / gibberish...") | → Minionese, with real constructed-language distractors |
| despicable-me | dgm-022 | giveaway layout (long correct answer) | → "What lies beneath Gru's suburban house?" = a secret lair |
| despicable-me | dgm-023 | answer embedded in stem ("name of the shrink ray gadget" → "The Shrink Ray") | → Who voices the Minions? Pierre Coffin (verified, incl. Illumination sources) |
| despicable-me | dgm-024 | joke fillers ("Dr. Gru/Dr. Vector/Dr. Minion") | distractors now real franchise characters |
| despicable-me | dgm-025 | giveaway layout ("Fluffy the unicorn toy") | → Agnes's stuffed unicorn is called Fluffy; parallel name distractors |
| despicable-me | dgm-026 | ok | "It's so fluffy!" kept; parallel exclamations |
| despicable-me | dgm-027 | joke fillers ("Vector League/Gru League") | → AVL = Anti-Villain League, with plausible acronym distractors |
| despicable-me | dgm-028 | nonsense stem ("name of the Minions' goggles") | → the evil bank = Bank of Evil (verified, incl. "formerly Lehman Brothers" gag) |
| despicable-me | dgm-029 | ok | Steve Carell kept; parallel comedy-actor distractors |
| despicable-me | dgm-030 | ambiguous/unverifiable stem (girls' surname "after adoption" — never stated on screen) | → PX-41 serum turns Minions purple in DM2 (verified) |
| despicable-me | dgm-031 | ok | Kevin = tall leader (verified); stem clarified to "of the Minion trio" |
| despicable-me | dgm-032 | sloppy stem ("two eyes / short") | → smallest Minion in the trio = Bob (verified: Bob is youngest/smallest, heterochromic) |
| despicable-me | dgm-033 | **WRONG KEYED ANSWER** (keyed Kevin for "one-eyed Minion") | Fixed: the one-eyed Minion is **Stuart** (verified via Minions (2015) cast descriptions) |
| despicable-me | dgm-034 | giveaway-ish distractors | orphanage name "Miss Hattie's Home for Girls" (verified); distractors parallelized |
| despicable-me | dgm-035 | ok, cosmetic | Silas Ramsbottom kept; stem clarified ("director of the AVL in DM2") |
| despicable-me | dgm-036 | ok | Margo kept; distractors now all franchise girl names (Edith/Agnes/Poppy) |
| despicable-me | all | answer-position distribution (validator warning) | Rebalanced `correct` indices to exactly 9 per index 0–3 |

## Fact-checks performed (web-verified)

- Vector steals the shrink ray from Gru; Mr. Perkins is Vector's father and president of the Bank of Evil; Vector's real name is Victor Perkins — IMDb plot, Wikipedia, Despicable Me Wiki.
- Lucy Wilde voiced by Kristen Wiig; Silas Ramsbottom is AVL director (voiced by Steve Coogan); PX-41 mutagen turns Minions purple — Wikipedia/Illumination.
- Minion trio: Kevin tall two-eyed leader, Stuart one-eyed musician, Bob short heterochromic — Wikipedia "Minions (film)" voice-cast section.
- Pierre Coffin voices the Minions — Wikipedia DM2/Minions.
- Gru Jr. is introduced in **Despicable Me 4 (2024)**, born between DM3 and DM4 (an initial draft question said DM3 and was corrected before shipping) — Wikipedia, Variety, Universal press release.
- Agnes is obsessed with unicorns (Illumination DM3 page); the stuffed unicorn is marketed as "Fluffy" (official Build-A-Bear / Universal licensed merch); "It's so fluffy!" is the film line; Miss Hattie's Home for Girls; girls sell cookies; Gru adopts them to infiltrate Vector's lair — IMDb plot, Despicable Me Wiki.
- Release year 2010 for Despicable Me; Scarlet Overkill is the villain of the 2015 *Minions* film — high confidence, cross-checked.

## Could not fully verify / residual notes

- **dgm-025 (Agnes's stuffed unicorn = "Fluffy")**: the toy is called "Fluffy" in official licensed merchandise and *Minion Rush*, but the films themselves refer to it descriptively ("Agnes' unicorn"). Considered safe as worded ("beloved stuffed unicorn called Fluffy"); sources: Universal/Build-A-Bear official product naming, Despicable Me Wiki ("Agnes' Unicorn"). If strict on-screen-only canon is required, this is the one to re-examine.
- **dgm-010 ("Infiltrate Vector's lair")**: slightly simplified (Gru uses the girls' cookie deliveries to get back into Vector's fortress to reclaim the shrink ray); wording kept simple to match choice length. Defensible and sourced from IMDb/Wikipedia plot summaries.
- No other unresolved items. Every keyed answer was cross-checked against at least one external source; no guesses shipped.

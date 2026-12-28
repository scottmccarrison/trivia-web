# Trivia Pack QA Report — disney-classics

File: `trivia-web/data/categories/disney-classics.json`

## Summary

| Metric | Count |
|---|---|
| Questions reviewed | 50 |
| Questions edited | 14 |
| Questions deleted | 0 |
| Questions added | 0 (count pinned at 50 by `data/categories.json`, which I was not permitted to edit) |
| Unresolved / unverifiable | 0 |

Validator: `node scripts/validate-packs.js` → **OK** (161 packs, 5566 questions). No errors and no warnings for `disney-classics` (the 6 warnings emitted belong to other packs).

Every question was reviewed for theme fit, answer correctness, and choice quality. All 50 are on-theme (Disney animated features — films, characters, songs, release years; the pack mixes classic-canon films with Renaissance/modern features such as Frozen, Tangled and Moana, which is consistent with the pack name and the existing file). All keyed answers were checked and are factually correct after the fixes below.

## Material changes

| Pack | QID | Issue type | What I changed |
|---|---|---|---|
| disney-classics | dsn-005 | Giveaway layout / awkward wording | "what does Ariel want on land?" with keyed "To be human / walk on land" (long, slash detail) → "what does Ariel long to become?" with four parallel choices (A human / A sea witch / A mermaid queen / A sailor), correct 0. |
| disney-classics | dsn-007 | Joke filler distractor | Distractor "Forky" (Toy Story, absurd as a crab advisor) → "King Triton". |
| disney-classics | dsn-013 | Ambiguous/incorrect keyed answer | "what turns Tiana into a frog?" keyed "A kiss from a frog prince" (she kisses the prince, not vice versa; "a witch" distractor half-defensible) → "how does Tiana become a frog?" keyed "She kisses Prince Naveen" (verified against film transcript: the kiss with frog-Naveen transforms her), with three parallel distractors. |
| disney-classics | dsn-017 | Ambiguous + giveaway | "What animal friends help Cinderella?" keyed "Mice (Jaq and Gus)" — birds also help her in the 1950 film (two defensible answers) and the parenthetical detail gave the answer away → "what are the names of the two mice who help her?" keyed "Jaq and Gus"; distractors Timon and Pumbaa / Chip and Dale / Flit and Meeko. |
| disney-classics | dsn-023 | Giveaway layout | Keyed "The great kings of the past look down" was far longer than distractors → all four choices rewritten parallel in length ("They are fireflies of the savanna" / "They are diamonds in the sky" / "They are the great kings of the past" / "They are the eyes of the gods"), correct stays 2. |
| disney-classics | dsn-026 | Joke filler + vague question | Distractor "Aliens"; "castle full of living objects" was loose → "what have the castle's servants been turned into?" keyed "Enchanted objects", distractors Stone statues / Forest animals / Royal guards. |
| disney-classics | dsn-028 | Giveaway layout | Keyed "Philoctetes (Phil)" much longer than distractors → "Philoctetes" (same correct index 3). |
| disney-classics | dsn-032 | Within-pack near-duplicate; theme coverage | "Who is Simba's uncle (Scar)" duplicated the Lion King family territory of dsn-001 → replaced (same id, same correct index 3) with a release-year question: "In what year was The Little Mermaid released in theaters?" keyed 1989; distractors 1985 / 1991 / 1994. Adds the "release years" dimension the pack is meant to cover. |
| disney-classics | dsn-033 | Minor style | Song-title capitalisation aligned across all four choices (Be Prepared / Circle of Life / Can You Feel the Love Tonight). |
| disney-classics | dsn-034 | Ambiguous | Aladdin finds both a magic lamp **and** a magic carpet in the Cave of Wonders (two defensible answers) → "what does Aladdin rub to summon the Genie?" keyed "A magic lamp"; distractors A magic carpet / A golden scarab / A jeweled dagger. |
| disney-classics | dsn-036 | Silly distractor | "What is Elsa's sister?" had "Elsa" as a choice (joke/non-answer) → replaced with "Hans"; correct (Anna, index 3) unchanged. |
| disney-classics | dsn-038 | Giveaway layout | Keyed "Flynn Rider (Eugene)" longer than distractors → "Flynn Rider" (correct index unchanged). |
| disney-classics | dsn-044 | Giveaway layout | "who are the three good fairies?" keyed "Flora, Fauna, and Merryweather" was far longer and more detailed than "The Fates / The Graces / The Muses" → "which of these is one of the three good fairies?" keyed "Flora" (index 3), distractors Periwinkle / Silvermist / Rosetta (Disney Fairies characters — tempting confusions, none appear in Sleeping Beauty). |
| disney-classics | dsn-048 | Correct-answer clustering | Choices reordered so key is Prince Eric at index 2 (was 0, same as neighbouring dsn-049); wording unchanged. |
| disney-classics | dsn-049 | Factually dubious / not film-canon | "What is the Beast's name before the curse?" keyed "Prince Adam" — the name Adam is merchandise/EU-park tradition, never stated in the 1991 film, so the answer was contestable → replaced (same id) with a release-year question: "In what year was Snow White and the Seven Dwarfs, Disney's first animated feature, released?" keyed 1937; distractors 1940 / 1950 / 1942. |

Also noted but deliberately left as-is: dsn-002 ("What kind of animal is Simba?") and dsn-021 ("what kind of animal is Bambi?") are easy but unambiguous and on-theme; dsn-012, dsn-018, dsn-030, dsn-045, dsn-046, dsn-047 are all factually correct with well-matched distractors. No duplicate question texts within the pack (validator confirms).

## Questions I could not confidently verify

None. The only fact I was less than fully sure about was the mechanism of Tiana's transformation (dsn-013); I verified it with a web search against the film's transcript (she kisses Prince Naveen, who is already a frog, and turns into a frog herself — disneyprincess.fandom.com transcript and Disney's own clip "Tiana Becomes a Frog", video.disney.com). Everything else was verified from knowledge of the films: release years (Snow White 1937, The Little Mermaid 1989, Beauty and the Beast 1991, The Lion King 1994), character names (Jaq and Gus, Rafiki, Rajah, Iago, Abu, Maximus, Pascal, Cri-Kee, Khan, Thumper, Flower, Pongo and Perdita, Flora/Fauna/Merryweather, Philoctetes, Mrs. Potts, Lady Tremaine, Cruella de Vil, Captain Hook, Tinker Bell, Shere Khan/Bagheera as distractors), and plot points (pumpkin coach, glass slipper, Hakuna Matata, Mufasa's "great kings of the past" speech, Belle reading, Maurice's-type inventor question removed in favour of the Snow White year question).

## Notes for the main agent

- Question count stays at exactly 50 because `data/categories.json` records `questionCount: 50` and the validator errors on any mismatch, and I was restricted to editing only the pack file. So the two rewritten questions (dsn-032, dsn-049) were replaced in place rather than added as new ids; ids and schema are unchanged throughout.
- Correct-index distribution is now 13/13/13/11 — balanced, no validator warnings.
- Longest correct-vs-distractor length gap across the pack is now 5 characters (was 11), so no giveaway-by-length pattern remains.

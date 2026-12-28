# QA Report — `miraculous-ladybug.json`

## Summary
- **Pack:** `trivia-web/data/categories/miraculous-ladybug.json`
- **Questions reviewed:** 38
- **Questions edited:** 34 (26 fully rewritten, 8 lightly edited for choices/wording/correct-index)
- **Questions deleted:** 0
- **Questions added:** 0 (38 → 38, within the 25–80 range)
- **Validator:** `node scripts/validate-packs.js` → **OK: 161 packs, 5573 questions validated (0 warning(s))** — pack is clean, no warnings from this pack.

## Main problems found
1. **Joke / absurd fillers** in several questions ("To sleep", "To bake", "To farm", "Cowboy jokes", "Bazinga", "Ew David", "Farming", "Singing", "A chef / A pilot / A judge", "To cheat / To quit"). All replaced with plausible, in-universe, parallel distractors.
2. **Giveaway layout** — the keyed answer was the only long/detailed choice ("Miraculouses and magical jewels", "Cat Noir / Adrien", "Akumatized villains", "Rich mean-girl energy / rivalry", "A famous fashion designer"). All choices rewritten to be parallel in length and specificity.
3. **Duplicate questions inside the pack** — Marinette's hero name was asked twice (mlb-005 / mlb-018), Adrien's hero name twice (mlb-006 / mlb-019), Miraculouses twice (mlb-007 / mlb-021). Each duplicate rewritten to a distinct fact.
4. **Answers embedded in the question** — e.g. "What animal does the Ladybug Miraculous represent?" → "A ladybug"; "What is the name of the monkey-themed hero?" → "King Monkey"; "rabbit-themed hero" → "Bunnyx". All rewritten.
5. **Ambiguous keys** — mlb-032 ("snake hero with a second chance power") was ambiguous between Viperion and Aspik, both snake heroes who use Second Chance. Rewritten to an unambiguous phrasing.
6. **Cross-question leakage** — several questions named the answer to another question in the same pack (Hawk Moth named in mlb-014/mlb-023/mlb-030 while being the answer to mlb-020; Plagg named in mlb-009/mlb-017 while being the answer to mlb-012). All neutralised.
7. **Correct-index distribution** — 27/38 keys sat at index 0 (a layout giveaway). Choices were rotated (answers preserved) to an even distribution `[9, 9, 10, 10]`.

## Fact-check notes (all verified via web search against the official Miraculous site, the Miraculous Ladybug Wiki, Wikipedia, TV Tropes and episode transcripts)
Collège Françoise Dupont · Tom & Sabine Boulangerie · Marinette = fashion design · Alya Césaire / Ladyblog / Rena Rouge · Chloé Bourgeois / Queen Bee / daughter of mayor André Bourgeois · Sabrina Raincomprix · Nino Lahiffe / Carapace · Luka Couffaine / Viperion (Aspik is Adrien's snake form) · Alix Kubdel / Bunnyx / Fluff / the Burrow · Max Kanté / Pegasus / Voyage · Lê Chiến Kim / King Monkey / Uproar · Zoé Lee / Vesperia · Mylène Haprèle / Polymouse · Gabriel Agreste = fashion designer, Hawk Moth/Shadow Moth/Monarch, motive to restore comatose wife Émilie · Émilie Agreste kept in a glass coffin · Félix = Adrien's cousin, son of Amélie Graham de Vanily · Master Wang Fu = Guardian, Miracle Box hidden in his gramophone in his massage shop · Su-Han · Denis Damocles = principal · Kwami concepts (Tikki=Creation, Plagg=Destruction, Trixx=Illusion, Wayzz=Protection, Nooroo=Transmission/Butterfly, Duusu=Peacock) · powers (Lucky Charm, Cataclysm, Mirage, Shell-ter, Second Chance, Uproar, Voyage) · catchphrases ("Tikki, spots on!", "No more evil-doing for you, little akuma. Time to de-evilize! Gotcha! Bye-bye, little butterfly.", "Miraculous Ladybug!") · Plagg's Camembert · Cat Miraculous = ring, Ladybug = earrings · akumatized villains / sentimonsters / amoks.

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| miraculous-ladybug | mlb-001 | giveaway layout / near-duplicate | Choices normalised to four hero names ("Ladybug" / "Cat Noir" / "Rena Rouge" / "Queen Bee"), answer no longer the only detailed one |
| miraculous-ladybug | mlb-002 | giveaway layout | "Cat Noir / Adrien" → "Cat Noir"; four parallel hero names |
| miraculous-ladybug | mlb-003 | correct-index rebalance only | Wording kept; choice order rotated |
| miraculous-ladybug | mlb-004 | joke fillers + answer leakage | Replaced "To sleep / To bake / To farm" joke options; answer reworded to "To save his comatose wife" (no longer leaks Émilie's name, which is the answer to mlb-019); distractors now plausible villain goals |
| miraculous-ladybug | mlb-005 | duplicate of mlb-018 | Kept as the single "Marinette's kwami" question; distractors now all kwami names |
| miraculous-ladybug | mlb-006 | duplicate of mlb-019 | Rewritten to "Adrien's cousin who looks just like him?" → Félix |
| miraculous-ladybug | mlb-007 | joke/giveaway + duplicate of mlb-021 | Rewritten to "What weapon does Ladybug fight with?" → A yo-yo (distractors: staff / flute / umbrella — all real hero weapons) |
| miraculous-ladybug | mlb-008 | vague wording + mixed specificity | Now names the Ladyblog; choices all full character names |
| miraculous-ladybug | mlb-009 | joke fillers + leakage | Rewritten to Plagg's food → Cheese (distractors strawberries / croissants / macarons, all real kwami foods); Plagg's name removed from stem so it no longer answers mlb-012 |
| miraculous-ladybug | mlb-010 | joke fillers ("Bazinga", "Pivot", "Ew David") | Rewritten to the real repair catchphrase → "Miraculous Ladybug!"; other three choices are genuine in-show lines |
| miraculous-ladybug | mlb-011 | misleading stem ("Guardian helper kwami of Ladybug") | Rewritten to the Fox kwami → Trixx |
| miraculous-ladybug | mlb-012 | weak distractor ("Bunny") | Distractors are now all real kwamis (Tikki / Trixx / Fluff) |
| miraculous-ladybug | mlb-013 | joke fillers | Rewritten to "Chloé's loyal friend and follower" → Sabrina Raincomprix |
| miraculous-ladybug | mlb-014 | answer leaked by other stems | "Nino Lahiffe" distractor replaced with principal Denis Damocles; stem no longer contains "Hawk Moth" |
| miraculous-ladybug | mlb-015 | joke fillers ("Farming / Singing / Baking") | Rewritten to "Marinette's father, the Paris baker" → Tom Dupain |
| miraculous-ladybug | mlb-016 | off-topic/joke ("What do the heroes learn?") | Rewritten to the school name → Collège Françoise Dupont; three plausible Paris school names as distractors |
| miraculous-ladybug | mlb-017 | joke fillers ("A chef / A pilot / A judge") | Rewritten to the kwami's concept → Destruction (vs Creation / Illusion / Protection) |
| miraculous-ladybug | mlb-018 | duplicate of mlb-005 | Rewritten to Marinette's passion → Fashion design |
| miraculous-ladybug | mlb-019 | duplicate of mlb-006 | Rewritten to Adrien's mother → Émilie Agreste (distractors include her twin Amélie) |
| miraculous-ladybug | mlb-020 | slight time-sensitivity | Stem pinned to "the show's early seasons"; distractors now his actual later identities plus Mayura |
| miraculous-ladybug | mlb-021 | minor wording | "use" → "wear"; choices kept |
| miraculous-ladybug | mlb-022 | minor wording | Clarified "small magical beings"; choices kept |
| miraculous-ladybug | mlb-023 | joke fillers ("Shadow bats", "Hawk puppets", "Villain bugs") | Choices replaced with real in-universe terms (Sentimonsters, Miraculized heroes, Kwami hosts); stem no longer names Hawk Moth |
| miraculous-ladybug | mlb-024 | giveaway/awkward phrasing | Rewritten to "spoiled daughter of the mayor of Paris"; four parallel classmate names |
| miraculous-ladybug | mlb-025 | giveaway length ("A famous fashion designer") | Choices made parallel: fashion designer / baker / school principal / city mayor |
| miraculous-ladybug | mlb-026 | mixed specificity ("Tomoe", "Nino") | Choices now full names, all in-universe |
| miraculous-ladybug | mlb-027 | answer embedded ("Cat Miraculous" → "A black cat") | Rewritten to the jewel's disguise → A ring (vs earrings / bracelet / necklace — all real Miraculous forms) |
| miraculous-ladybug | mlb-028 | answer embedded + clustered with mlb-026 | Rewritten to "In what object does the Guardian hide the Miracle Box?" → A gramophone (sewing box is a tempting distractor) |
| miraculous-ladybug | mlb-029 | minor wording | "fox hero" → "fox-themed heroine"; choices kept |
| miraculous-ladybug | mlb-030 | answer leaked by mlb-024 | Stem rewritten to "the first Bee Miraculous holder" (no Chloé named); Vesperia kept as the key distractor |
| miraculous-ladybug | mlb-031 | minor wording | Added "turtle-powered"; choices kept |
| miraculous-ladybug | mlb-032 | **ambiguous key** (Viperion *and* Aspik both snake heroes with Second Chance) | Rewritten to "Luka Couffaine's snake identity" → Viperion; Aspik retained as a deliberate distractor |
| miraculous-ladybug | mlb-033 | minor wording | "power does Cat Noir use to destroy things" → "Cat Noir's destructive superpower"; choices kept |
| miraculous-ladybug | mlb-034 | minor wording | "summon an object" → "summon a helpful object"; choices kept |
| miraculous-ladybug | mlb-035 | wording | "kwami who helps the Butterfly Miraculous" → "bound to the Butterfly Miraculous" |
| miraculous-ladybug | mlb-036 | answer embedded ("monkey-themed hero" → King Monkey) | Rewritten to the hero who uses the power 'Uproar' → King Monkey |
| miraculous-ladybug | mlb-037 | answer embedded ("rabbit-themed hero" → Bunnyx) | Rewritten to "time-travelling hero who guards the Burrow" → Bunnyx |
| miraculous-ladybug | mlb-038 | answer embedded ("horse-themed hero" → Pegasus) | Rewritten to the hero who uses 'Voyage' → Pegasus |
| miraculous-ladybug | all 38 | answer-position giveaway (27/38 keyed at index 0) | Choices rotated so keys land evenly at `[9, 9, 10, 10]`; answer text unchanged |

## Questions I could not confidently verify
None. Every keyed answer in the pack was confirmed against at least one reliable source (official Miraculous site, Miraculous Ladybug Wiki, Wikipedia, TV Tropes, or episode transcripts).

## Notes / residual risks
- The show is ongoing (Season 6 in production), so a few phrasings are pinned to "at the start of the series" / "the show's early seasons" to stay time-stable rather than "current".
- Character names are kept in their French form (Chloé, Émilie, Félix, Césaire) as used by the official English-language materials.

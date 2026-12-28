# QA report — `pokemon.json`

File reviewed: `/home/work/.openclaw/workspace/trivia-web/data/categories/pokemon.json`
Validator: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated** (0 errors, 0 warnings for `pokemon`; the 6 remaining warnings are from other packs and were out of scope).

## Totals

| metric | value |
|---|---|
| questions reviewed | 38 (pkm-001 … pkm-038) |
| materially edited (question/answer/choices rewritten) | 28 |
| lightly copy-edited (stem wording only, same answer + choices) | 7 |
| unchanged | 3 (pkm-031, pkm-033, pkm-035) |
| deleted | 0 |
| added | 0 |

Pack size stays at 38 (within 25–80). All ids preserved, JSON still 2-space pretty-printed.

## Structural fix worth noting

The original pack keyed **16 of 38 answers to index 0** (distribution `[16, 8, 8, 6]`), which is itself a layout giveaway. After the rewrite the distribution is **`[9, 11, 10, 8]`**, so position no longer leaks the answer.

The other systemic defect: many keyed answers were the longest/most detailed option, or the distractors were joke fillers ("A hat", "Cooking", "A boat", "A mall", "Meow", "Roar", "Neigh"). All such questions were rebuilt with four parallel, same-category options.

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| pokemon | pkm-001 | ambiguous / off-vague stem | "franchise about collecting creatures" also fits Digimon/Bakugan → replaced with a dated fact stem ("began in Japan in 1996 with Red and Green?"); choices are now four comparable monster-collecting franchises (Digimon, Monster Rancher, Pokémon, Yo-kai Watch) |
| pokemon | pkm-002 | subjective answer | "most famous yellow Pokemon" is opinion → now asks for the franchise mascot; distractors are all Electric-type Pikachu relatives (Jolteon, Raichu, Pichu) |
| pokemon | pkm-003 | vague stem | "first famous partner" → asks for the named hero who travels with Pikachu; distractors are four real anime characters |
| pokemon | pkm-004 | joke fillers | "A hat / A phone / A backpack" → four real Poké devices (Poké Ball, Pokédex, Poké Gear, Poké Flute) |
| pokemon | pkm-005 | joke fillers | "Cooking / Farming / Sleeping" → new factual question: how many Kanto Gym Badges are required before the Pokémon League (Four/Six/Ten/Eight) |
| pokemon | pkm-007 | joke fillers | "A farm / A boat / A mall" → four parallel one-sentence definitions of in-game buildings (Pokémon Center, trade, Gym, Poké Mart) |
| pokemon | pkm-008 | garbled stem | "Who is Jessie and James style team?" → clear stem; four villain teams (Magma, Rocket, Aqua, Galactic) |
| pokemon | pkm-009 | joke fillers | "Meow / Roar / Neigh" → replaced with the fact that Meowth walks upright and talks; four Team Rocket Pokémon (Arbok, Wobbuffet, Victreebel, Meowth) |
| pokemon | pkm-010 | joke fillers | "chef / pilot / farmer" → four parallel life goals (Pokémon Master, Gym Leader, Professor, breeder) |
| pokemon | pkm-011 | length giveaway | key "Grass, Fire, and Water" vs one-word distractors "Water"/"Fire" → four parallel type trios |
| pokemon | pkm-013 | weak distractors | Rock/Flying → Water/Dragon/Fire/Rock (Dragon is tempting for a lizard) |
| pokemon | pkm-015 | **factually ambiguous** | Bulbasaur is Grass **and** Poison, so both "Grass" and "Poison" were defensible → now asks for the dual typing, with four parallel type pairs |
| pokemon | pkm-017 | duplicate question | Was "yellow electric mouse Pokémon" = same answer as pkm-002 → replaced with an on-theme item question (Potion vs Repel/Escape Rope/Super Rod) |
| pokemon | pkm-018 | duplicate answer | Was "evil team that steals Pokémon in the original series" = Team Rocket, duplicating pkm-008 → replaced with the Ruby plot fact (Team Magma wants to expand the landmass) |
| pokemon | pkm-019 | invented distractor | "Cassidy and Biff" (Biff is not a character) → four plausible Pokémon duos, including the real Butch and Cassidy and Maxie/Archie |
| pokemon | pkm-020 | distractor quality | Distractors are now all real anime catchphrases instead of mixed fragments |
| pokemon | pkm-021 | distractor quality | "Poke Dollars / Trophies" → parallel item-style prizes (rare candy, trophy, Gym Badge, Poké Dollar prize) |
| pokemon | pkm-023 | giveaway + non-parallel | Key "Grass or Electric" (two types) vs single-type distractors → four single types (Electric/Fire/Rock/Ground), answer Electric |
| pokemon | pkm-024 | joke fillers | "The Almanac / The Pokebox" → four real Poké devices (Poké Gear, Poké Ball, Poké Flute, Pokédex) |
| pokemon | pkm-025 | giveaway wording | Key "Charmander / Charizard line" far longer than others → four parallel Kanto Fire-types (Vulpix, Charmander, Ponyta, Growlithe) |
| pokemon | pkm-026 | giveaway wording | Key "Normal, and it evolves many ways" → stem now asks Eevee's type; four single types |
| pokemon | pkm-027 | joke fillers | "Pikachu / Snorlax / Magikarp" as ghost distractors → four real Ghost-types (Gastly, Misdreavus, Duskull, Shuppet) |
| pokemon | pkm-028 | distractor quality | Psyduck → four sleepy-themed Pokémon (Slowpoke, Slakoth, Komala, Snorlax) |
| pokemon | pkm-032 | distractor quality | "Unown" was weak → four form-changing Pokémon (Kecleon, Zorua, Ditto, Castform). Mew deliberately **not** used as a distractor, since Mew can also Transform in some continuities |
| pokemon | pkm-034 | odd-one-out | "Pikachu" is not a starter and stood out → replaced with Chikorita, so all four options are starter Pokémon |
| pokemon | pkm-036 | **ambiguous / subjective** | "Pikachu's most famous electric attack" is arguable (Thunderbolt vs Thunder vs Volt Tackle) → rewritten as "which of these is an Electric-type attack Pikachu commonly uses", four parallel move names, single defensible answer |
| pokemon | pkm-037 | length giveaway | Key "Looks like Team Rocket's blasting off again!" was 44 chars vs ~20 → rewritten as a fill-in-the-blank word ("…blasting off ___!"), four one-word options |
| pokemon | pkm-038 | near-duplicate | Third "which Pokémon is number N in the Pokédex" question (#025) and duplicated the Pikachu-mascot answer → replaced with the Thunder Stone evolution question (four parallel stones) |

Wording-only edits (same fact, same choices): pkm-006, pkm-012, pkm-014, pkm-016, pkm-022, pkm-029, pkm-030 — tidied stems (e.g. "in the video games", "the small turtle Pokémon from Kanto") for clarity and to remove "which of the following"-style padding.

## Fact checks performed (web-verified)

- Pokémon Red & Green, the first games in the series, released in Japan on 27 Feb 1996 (corporate.pokemon.co.jp history page + Bulbapedia + jp.pokemon.co.jp) → pkm-001.
- Team Magma's goal in *Ruby* is to expand the world's landmass; Team Aqua wants more ocean (pokemon.com Hoenn feature, official Ruby/Sapphire player's guide, Bulbapedia) → pkm-018.
- Gastly is catchable in the Pokémon Tower, Lavender Town, in Red/Blue/Yellow (Bulbapedia, IGN Red/Blue/Yellow guide, GameFAQs encounter tables) → pkm-027.
- National Pokédex: #001 Bulbasaur (Grass/Poison), #150 Mewtwo (Psychic), #151 Mew; Pikachu #025 Electric, Raichu #026 (pokemon.com Pokédex) → pkm-015, pkm-022, pkm-034, pkm-035.

All remaining facts (Pikachu/Charmander/Squirtle/Mewtwo types, Professor Oak in Kanto, Ash from Pallet Town in Kanto, Jigglypuff's song, Snorlax blocking Kanto routes, Ditto's Transform, eight Kanto Gym Badges, Thunder Stone → Raichu, Team Rocket motto/catchphrases) are stable, well-documented franchise facts that I am confident about; nothing in the pack is time-sensitive, so no question needed a time-stabilising rewrite.

## Could not verify

None outstanding. No question in this pack required an unverifiable or opinion-based claim after the rewrite (the two opinion-based stems, pkm-002 "most famous" and pkm-036 "most famous attack", were replaced rather than guessed at).

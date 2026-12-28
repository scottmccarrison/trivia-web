# QA Report — how-to-train-your-dragon

Pack: `data/categories/how-to-train-your-dragon.json`
Reviewed: 37 | Edited: 30 | Deleted: 0 | Added: 0 (37 questions, within 25–80)

Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated**; this pack emits **no warnings** (fixed the correct-index distribution warning by reordering choices to `[6,14,8,9]`).

## Material changes

| Pack | qid | Issue type | What changed |
|---|---|---|---|
| httyd | hty-001 | Vague wording | "What is the hero's name?" → named the franchise in the question; choices now four Viking teens (Hiccup/Snotlout/Fishlegs/Tuffnut) instead of mixing dragon names. |
| httyd | hty-003 | Vague wording | "What island / Viking home is this?" → "What is the name of the Viking island that Hiccup calls home?" (Berk correct). |
| httyd | hty-004 | Implausible distractors | "Hiccup's dad" had Astrid/Snotlout as choices → four adult Viking men (Stoick correct). |
| httyd | hty-005 | Vague wording | Rewrote to identify Astrid as the answer via role; choices now four rider teens with full names. |
| httyd | hty-006 | Joke fillers + giveaway | "Hiccup's dream" (sleep/farm/cook) → factual: weapon used to bring down Toothless (bola launcher) with four plausible weapons. |
| httyd | hty-007 | Duplicate of hty-002 | "Big black dragon friend" → new fact: name of Gobber's dragon (Grump). |
| httyd | hty-008 | Joke fillers + giveaway | "Gobber's role" (judge/chef/pilot) → "What is Gobber's trade on Berk?" (Blacksmithing vs Baking/Fishing/Weaving). |
| httyd | hty-009 | Joke fillers + giveaway | "What is Berk like?" (desert/mall/boat) → book fact: snows nine months of the year (Three/Six/Nine/Twelve). |
| httyd | hty-010 | Joke fillers + giveaway | "What Hiccup makes" (cake/sock/hat) → prosthetic tail fin vs other plausible dragon gear. |
| httyd | hty-011 | Joke fillers | "Who is Fishlegs?" (pilot/coach/judge) → "What is the surname of Hiccup's friend Fishlegs?" (Ingerman vs three real Viking surnames). |
| httyd | hty-012 | Joke fillers + giveaway | "Stoick's fear" (cooking/sleeping/farming) → four plausible fears about Berk/Hiccup (dragons destroying Berk correct). |
| httyd | hty-013 | Duplicate of hty-008 | Second "blacksmith/mentor Gobber" question → new fact: village elder of Berk (Gothi). |
| httyd | hty-014 | Implausible distractors | Cocky rival question had Gobber/Hiccup as choices → four young Vikings (Snotlout Jorgensen correct); padded "Eret, Son of Eret" for length parity. |
| httyd | hty-015 | Duplicate of hty-011 | "Dragon-loving nerd friend" (same answer Fishlegs) → new fact: Valka's Stormcutter dragon (Cloudjumper). |
| httyd | hty-016 | Joke filler | "Snout and Snout" removed → four plausible Berk duos (Ruffnut and Tuffnut correct). |
| httyd | hty-017 | Joke fillers + giveaway | "Dragon training arena / school style" (Sword School/Cooking School) → release-year fact: first film released 2010 (2006/2008/2010/2012). |
| httyd | hty-018 | Implausible distractors | Giant dragon of film 2 had Toothless as a choice → four dragon species (The Bewilderbeast correct). |
| httyd | hty-019 | Vague wording | "Big nest queen dragon" → "name given to the giant dragon that rules the nest in the first film" (The Red Death). |
| httyd | hty-020 | Wording | Clarified to "white female dragon that Toothless falls for in The Hidden World" (The Light Fury); distractors kept as real franchise dragons. |
| httyd | hty-021 | Ambiguous/joke wording | "Sheep-eating big one" → "What kind of dragon is Fishlegs's dragon Meatlug?" (A Gronckle vs Hotburple/Nadder/Nightmare). |
| httyd | hty-024 | Duplicate of hty-021/024 pattern | Fishlegs's dragon name (Meatlug) duplicated hty-021's answer → replaced with voice cast: Craig Ferguson voices Gobber. |
| httyd | hty-025 | Wording | "Tiny and cute" → "tiny and mischievous" (Terrible Terror); choices unchanged, already parallel. |
| httyd | hty-026 | Ambiguous (two defensible answers) | "Dragon manual / book" had both "The Dragon Manual" and "The Book of Dragons" as choices → rewritten to unambiguous: 2010 short film presenting Berk's dragon lore (Book of Dragons). |
| httyd | hty-027 | Joke fillers + giveaway | "Flying scene style kids love" (Walking/Driving cars) → book fact: author of the series (Cressida Cowell vs three real children's authors). |
| httyd | hty-028 | Wording | Clarified to "...in the films"; choices unchanged, already parallel cast. |
| httyd | hty-029 | Giveaway layout | Correct choice was the full title (far longer) → "What was the subtitle of the third film, released in 2019?" with four parallel subtitles (The Hidden World). |
| httyd | hty-030 | Duplicate of hty-029 | Hidden dragon world repeated the subtitle → new fact: riders' outpost in Race to the Edge (Dragon's Edge). |
| httyd | hty-031 | Ambiguous + weak distractors | "Villain who hunts dragons" had Gobber/Stoick and competed with Drago → specified The Hidden World; choices now four franchise villains (Grimmel the Grisly). |
| httyd | hty-032 | Implausible distractors | "Villain of film 2" had Stoick/Gobber → four plausible franchise characters (Drago Bludvist correct). |
| httyd | hty-033 | Implausible distractors | "Hiccup's mom" had Stoick/Astrid → four Berk women (Valka correct). |
| httyd | hty-034 | Ambiguous/invented | "Dragon riders as a team" had no canonical answer → replaced with release fact: HTTYD 2 opened 2014 (2012/2014/2016/2018). |
| httyd | hty-035 | Invented fact | "Sheep/yak farm on Berk" had no canonical answer → replaced with voice cast: America Ferrera voices Astrid. |
| httyd | hty-036 | Wording | Clarified to "...in the films" (Jay Baruchel). |
| httyd | hty-037 | — | Kept as-is (Stormfly is a Deadly Nadder); choices already parallel. |
| httyd | all | Giveaway layout / index distribution | Reordered choices across the pack so the correct answer doesn't cluster at index 0 (was 20/9/6/2, now 6/14/8/9); removed remaining length giveaways. |

## Questions kept essentially unchanged (verified correct)
hty-002 (Night Fury), hty-022 (Stormfly), hty-023 (Hookfang), hty-028 (Gerard Butler), hty-036 (Jay Baruchel), hty-037 (Deadly Nadder) — all factually right and on-theme.

## Verification notes
Facts verified from established franchise knowledge (2010/2014/2019 release dates, voice cast Jay Baruchel / Gerard Butler / Craig Ferguson / America Ferrera / Cate Blanchett, Cressida Cowell as book author, Cloudjumper as Valka's Stormcutter, Grump as Gobber's Hotburple, Dragon's Edge in Race to the Edge, Book of Dragons 2010 short, bola used to down Toothless, "snows nine months of the year and hails the other three" from the books). No live web lookups were needed; nothing remains unverified to a doubtful level.

## Unresolved
None.

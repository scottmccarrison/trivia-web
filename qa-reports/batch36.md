# Trivia Pack QA — batch 36

Packs: `world-cuisines.json` (World Cuisines), `world-leaders.json` (World Leaders)
Method: every question read and checked for theme fit, factual correctness, and choice quality; web-verified the one claim I was not fully certain of. Question counts were held at 25 per pack because `data/categories.json` stores `questionCount` and that file is outside my exclusive edit rights — so all fixes were in-place rewrites keeping the original `id`s (no adds, no deletes).

## Per-pack totals

| pack | reviewed | edited | deleted | added |
|---|---|---|---|---|
| world-cuisines.json | 25 | 25 | 0 | 0 |
| world-leaders.json | 25 | 24 | 0 | 0 |

Note: `wld-011` (first Prime Minister of Israel → Ben-Gurion) was the only question that needed no change; its answer, index, and distractors were already correct.

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| world-cuisines | wcu-001 | choice quality / style | Reworded to "originally from"; distractors changed to East Asian neighbours (South Korea, Vietnam, China) instead of random countries. |
| world-cuisines | wcu-002 | low specificity | Replaced trivial "What country is known for pizza?" with "Pizza in its modern form developed in which Italian city?" (Naples / Rome / Florence / Palermo). |
| world-cuisines | wcu-003 | choice quality | Distractors now plausible Latin/Hispanic cuisines (Spain, Colombia, Puerto Rico) instead of Greece/Thailand/China. |
| world-cuisines | wcu-004 | choice quality | Distractors are now other guacamole-adjacent ingredients (tomatillo, lime, serrano chili). |
| world-cuisines | wcu-005 | correctness nuance / distractors | "Known for croissants" → "most closely associated with"; distractors now Austria (origin confusion), Belgium, Denmark. |
| world-cuisines | wcu-006 | choice quality | Rice/wheat filler replaced with lentils, eggplant (baba ganoush confusion), sesame seeds (tahini confusion). |
| world-cuisines | wcu-007 | ambiguity + absurd distractors | Peru/Canada fillers and a contestable "country known for curry" replaced with "In everyday English, the word 'curry' is most associated with the cuisine of which country?" (India) with Thailand/Indonesia/Jamaica as real curry-culture distractors. |
| world-cuisines | wcu-008 | choice quality | Corn/wheat filler → mung beans, chickpeas, rice. |
| world-cuisines | wcu-009 | style / distractors | Reworded; distractors now Portugal, Morocco, Italy. |
| world-cuisines | wcu-010 | choice quality | Wheat/corn/barley → buckwheat (soba confusion), barley, millet. |
| world-cuisines | wcu-011 | style / distractors | Reworded; distractors now Japan, China, Vietnam. |
| world-cuisines | wcu-012 | trivial edit | Content fine; correct index moved 1→3 and distractors reordered (penne/ravioli/lasagna) for balance. |
| world-cuisines | wcu-013 | choice quality | Cheddar/Swiss fillers → provolone, ricotta, parmesan (all real Italian pizza/cheese confusions). |
| world-cuisines | wcu-014 | style / distractors | "Known for fish and chips" → "classic takeaway dish from which country?"; distractors Ireland, Australia, United States. |
| world-cuisines | wcu-015 | giveaway answer | "Chickpeas or fava beans" (long, hedged) removed → new question: "Egyptian ta'amiya, a regional version of falafel, is made from which legume?" (fava beans; chickpeas kept as the tempting Levantine-falafel distractor). |
| world-cuisines | wcu-016 | ambiguity | Malaysia/Thailand as "known for dim sum" rivals removed by asking where dim sum *originated* → China (Vietnam/Japan/Thailand). |
| world-cuisines | wcu-017 | giveaway + joke fillers | "Nam prik, a chili paste" vs Ketchup/Mayonnaise/Mustard → "Which chili-based condiment is a staple of Thai cooking?" with gochujang, harissa, sambal oelek, nam prik — four real chili pastes. |
| world-cuisines | wcu-018 | style / distractors | Reworded; distractors France, Greece, Spain. |
| world-cuisines | wcu-019 | giveaway layout | Correct choice "Raw fish cured in citrus juice" was much longer → all four parallel ("A citrus-cured raw fish dish" / "A slow-cooked lamb stew" / "A fried pastry filled with meat" / "A sweet corn pudding"). |
| world-cuisines | wcu-020 | style / distractors | Reworded; distractors Thailand, Cambodia, China. |
| world-cuisines | wcu-021 | giveaway layout | "Naan or roti" vs "Baguette"/"Pita only" → "Which flatbread is traditionally baked on the wall of a tandoor oven in Indian cooking?" (naan / pita / focaccia / lavash). |
| world-cuisines | wcu-022 | giveaway layout | "Soybean paste (miso)" vs Tomato/Cheese/Cream → "What gives miso soup its characteristic base?" with four parallel plausible bases (fermented soybean paste, simmered pork bones, fermented cabbage brine, ground toasted sesame). |
| world-cuisines | wcu-023 | ambiguous answer | "What country is known for chocolate (high-quality bars)?" with "Belgium and Switzerland" as one option → "Which country is renowned for praline chocolates and the brands Godiva and Neuhaus?" (Belgium; Switzerland/Austria/Netherlands). |
| world-cuisines | wcu-024 | joke fillers | "A sandwich"/"A dessert" removed → four parallel dish descriptions, correct "A Japanese noodle soup". |
| world-cuisines | wcu-025 | choice quality | "Wheat flour only" filler → arepa, pupusa, gnocchi (real Latin/Italian dough confusions). |
| world-leaders | wld-001 | wrong answer index | `correct` was 0 (Indira Gandhi); answer is Jawaharlal Nehru → index 1; question made time-stable ("in 1947"). |
| world-leaders | wld-002 | wrong answer index | `correct` was 1 (Nehru); answer is Mahatma Gandhi → index 0. |
| world-leaders | wld-003 | wrong answer + intra-pack duplicate | "First black president of South Africa" pointed at F. W. de Klerk and duplicated wld-018 (Mandela). Rewritten to "Which apartheid-era president of South Africa shared the 1993 Nobel Peace Prize with Nelson Mandela?" (de Klerk; P. W. Botha/Mbeki/Tutu). |
| world-leaders | wld-004 | style | "during most of World War II" → "for most of the Second World War"; choices already good (Churchill, index 3, correct). |
| world-leaders | wld-005 | wrong answer index | `correct` was 0 (Stalin); Cuban Missile Crisis leader is Nikita Khrushchev → index 1; "1962" added. |
| world-leaders | wld-006 | wrong answer index + ambiguity | `correct` was 1 (Raúl); rewritten to "Who led the July 26 Movement that took power in Cuba in 1959?" → Fidel Castro, index 0. |
| world-leaders | wld-007 | choice quality / de-dup basis | Answer (Thatcher, index 1) was correct; distractors made UK-plausible (Theresa May, Angela Merkel, Barbara Castle). Duplicate wld-021 rewritten instead of this. |
| world-leaders | wld-008 | style | Added "in 1815"; Napoleon Bonaparte at index 3 confirmed correct. |
| world-leaders | wld-009 | style + length giveaway | "civil rights leader known for 'I Have a Dream'" → "Who delivered the 'I Have a Dream' speech at the 1963 March on Washington?"; correct choice shortened to "Martin Luther King" and distractor set rebalanced (A. Philip Randolph, John Lewis, Medgar Evers) so the answer no longer stands out by length. |
| world-leaders | wld-010 | wrong answer index | `correct` was 1 (Wilhelm I); first Chancellor of the German Empire from 1871 is Otto von Bismarck → index 1 after reordering; distractors now all German statesmen (Wilhelm I, Adenauer, Moltke — Hitler dropped as off-era filler). |
| world-leaders | wld-012 | style | "led China's Communist Party" → "led the Chinese Communist Party to power in 1949"; Mao at index 3 confirmed. |
| world-leaders | wld-013 | style | Added "elected in 1991"; Yeltsin at index 0 confirmed. |
| world-leaders | wld-014 | wrong answer index | `correct` was 1 (Janet Reno); first female U.S. Secretary of State is Madeleine Albright (1997) → index 2. |
| world-leaders | wld-015 | cross-pack duplicate | Was "first President of the United States" — identical to a question in `us-presidents.json`. Replaced with "Who led Ghana to independence in 1957 and became its first president?" (Kwame Nkrumah; Kenyatta/Nyerere/Senghor). |
| world-leaders | wld-016 | intra-pack duplicate | Duplicated wld-004 (Churchill in WWII). Replaced with "Which Labour leader defeated Winston Churchill in the 1945 British general election?" (Clement Attlee; Bevin/Morrison/Dalton). |
| world-leaders | wld-017 | ambiguity + giveaway | "Leader of the Soviet Union during much of the Cold War?" with "Joseph Stalin (then later leaders)" vs "Winston Churchill"/"Mao only" was unanswerable as written. Replaced with "Who led the Soviet Union from 1964 until his death in 1982?" (Leonid Brezhnev; Andropov/Kosygin/Khrushchev). |
| world-leaders | wld-018 | wrong answer index | `correct` was 1 (Cyril Ramaphosa); 1994 election answer is Nelson Mandela → index 2; wording clarified to "fully democratic national vote in 1994". |
| world-leaders | wld-019 | weak wording + duplicate figure | "French leader during the French Revolution era (later emperor)" (Napoleon, also the answer to wld-008) replaced with "Which French king was executed during the Revolution in 1793?" (Louis XVI; Louis XIV/Charles X/Napoleon III). |
| world-leaders | wld-020 | time-sensitive + giveaway | "Who is the head of state of the United Kingdom (as of recent years)?" with "The monarch (King Charles III as of 2022)" vs "The speaker" → time-stable "Which British monarch reigned from 1952 until 2022?" (Queen Elizabeth II; George VI/Victoria/Edward VII). |
| world-leaders | wld-021 | intra-pack duplicate | Duplicated wld-007 (first woman UK PM). Replaced with "Which British prime minister took the United Kingdom into the European Economic Community in 1973?" (Edward Heath; Wilson/Callaghan/Douglas-Home). |
| world-leaders | wld-022 | wrong answer index | `correct` was 1 (Nero); first Roman emperor is Augustus → index 3; "ruling from 27 BC" added to remove Julius Caesar ambiguity. |
| world-leaders | wld-023 | distractor quality | "Attila" as an outlier removed; now İsmet İnönü / Suleiman the Magnificent / Mustafa Kemal Atatürk / Abdülhamid II, question pinned to "founded in 1923". |
| world-leaders | wld-024 | style | Pinned to "became Germany's first female Chancellor in 2005"; Merkel index 1 confirmed. |
| world-leaders | wld-025 | intra-pack duplicate | Duplicated wld-001 (first PM of India). Replaced with "Who was the first President of India?" (Rajendra Prasad; Patel/Nehru/Ambedkar). |

## Verification

- Web-checked: Peru's 2004 declaration of ceviche as national cultural heritage (RDN N°241/INC, 23 March 2004) — confirmed, used as background for the ceviche question wording. All other facts are standard, non-contested history/cuisine knowledge (Nehru 1947, Mandela 1994, Albright 1997, Bismarck 1871, Attlee 1945, Heath/EEC 1973, Brezhnev 1964–82, Atatürk 1923, Rajendra Prasad, Nkrumah 1957, Louis XVI 1793, ta'amiya = fava beans, nam prik = Thai chili paste, masa, naan/tandoor, injera not used).
- `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated**, exit 0. The remaining 6 warnings (space, soccer, tennis, ted-lasso, the-big-bang-theory) belong to other batches; neither `world-cuisines` nor `world-leaders` produces any error or warning. Correct-index distribution after edits: world-cuisines [8, 6, 5, 6], world-leaders [7, 9, 4, 5].

## Could not confidently verify

None. Every answer in both packs is now a standard, well-documented fact. Two pre-existing time-sensitive/unanswerable stems (`wld-017`, `wld-020`) and one hedged answer (`wcu-015`) were removed rather than patched.

## Notes for the main agent

- I could not add or delete questions: `data/categories.json` carries `questionCount: 25` for both packs and is outside my exclusive edit rights, and the validator errors on any mismatch. Both packs therefore remain at exactly 25 questions (within the 25–80 policy). If more questions are wanted, the index entry must be updated in the same change.
- Mid-run the validator briefly failed on `scritts-creek.json is not listed in categories.json` — an unrelated, in-flight pack from another batch. It resolved itself; the final run is green.

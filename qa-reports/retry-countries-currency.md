# QA Report — countries-currency (Countries & Currency)

File: `trivia-web/data/categories/countries-currency.json`
Reviewed: 53 questions · Edited: 53 · Deleted: 0 · Added: 0 (ids `ccy-001`…`ccy-053` preserved; count kept at 53 because `validate-packs.js` cross-checks `questionCount` in `data/categories.json`, which I was not permitted to touch)
Validator: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated** — no errors, no warnings for `countries-currency`. Correct-index distribution now `[17, 13, 15, 8]`.

## Summary of the pack before review

The pack was on-theme throughout (all questions were about countries and currencies), but it failed on correctness and choice quality:

- **2 factually wrong answer keys** (ccy-004, ccy-005).
- **1 corrupted currency name** ("Samoan tl") appearing in 3 questions.
- **~11 giveaway/embedded answers** where the correct choice simply repeated the country name in the question.
- **Ambiguous wording** on the peso questions (multiple countries use a "peso").
- **Random-noise distractors** almost everywhere — e.g. the currency of France offered "Tuvaluan dollar / Serbian dinar / Solomon Islands dollar", the currency of Georgia offered "Samoan tl / North Korean won".
- **Severe repetition**: 23 of 53 questions had "euro" as the keyed answer, so a player who knew one fact could score half the pack.

## Verification sources used

- EU Interinstitutional Style Guide, Annex A5 (countries/territories/currencies) and Annex A7 (currency codes), page dated 2026-10-15 — used to confirm every country→currency pairing in the new pack (Georgia→lari, Armenia→dram, Azerbaijan→manat, Kazakhstan→tenge, PNG→kina, Vanuatu→vatu, Samoa→tala, Tonga→pa'anga, Kiribati/Nauru/Tuvalu→Australian dollar, Palau/Micronesia/Marshall Islands/Timor-Leste/Ecuador→US dollar, Liechtenstein→Swiss franc, Montenegro→euro, Zimbabwe→Zimbabwe Gold, etc.).
- ECB press release 1 Jan 2026 "Bulgaria introduces the euro" + European Commission/EUR-Lex COM(2026)175 — confirms Bulgaria adopted the euro on 1 January 2026 as the 21st euro-area member.
- Tuvalu Currency Act (Cap. 38.05) and IMF Article IV staff reports (2023, 2025) — Australian dollar is legal tender in Tuvalu alongside the Tuvaluan dollar.
- Government of Nauru (naoero.gov.nr) — Australian dollar is legal tender.
- Merriam-Webster / Wikipedia "Samoan tālā" — correct spelling and diacritic.

## Material changes

| Pack | qid | Issue type | What I changed |
|---|---|---|---|
| countries-currency | ccy-004 | Wrong answer key | Solomon Islands: key pointed at index 0 ("Kazakhstani tenge"); correct text sat at index 1. Rewrote question and set key to "Solomon Islands dollar" (index 2) with parallel Pacific distractors. |
| countries-currency | ccy-005 | Wrong answer key + junk distractors | Georgia: key pointed at index 3 ("North Korean won"); correct "Georgian lari" sat at index 1. Rewrote as "What is the official currency of Georgia?" → Lari, distractors Dram/Manat/Tenge. |
| countries-currency | ccy-002 | Corrupted answer text | "Samoan tl" → "Tālā" (correct: Samoan tālā). Distractors now Paʻanga/Vatu/Kina. |
| countries-currency | ccy-028, ccy-047 (old) | Corrupted answer text | Same "Samoan tl" string removed; those slots rewritten (now dram→Armenia; Croatia→Euro). |
| countries-currency | ccy-007 | Ambiguous answer | Mexico keyed as bare "peso" (many countries use a peso). Now parallel: Mexican/Colombian/Chilean/Argentine peso. |
| countries-currency | ccy-052 | Ambiguous question | "Which country uses the peso?" was unanswerable as written (Mexico, Chile, Philippines, Argentina…). Slot now: Morocco → Dirham, with Dinar/Riyal/Franc distractors. |
| countries-currency | ccy-047, ccy-048, ccy-046, ccy-049, ccy-050, ccy-051 (old) | Answer embedded in question | "Which country uses the Tuvaluan/Samoan/Fijian/Solomon Islands dollar, the Georgian lari, the Tongan paanga?" gave the answer away inside the currency name. Replaced with reverse questions whose currency names do not name the country: kip→Laos, riel→Cambodia, taka→Bangladesh, tenge→Kazakhstan, dram→Armenia, baht→Thailand, ringgit→Malaysia, birr→Ethiopia, sol→Peru, paʻanga→Tonga. |
| countries-currency | ccy-033 | Answer embedded in question | "Official currency of United States?" → "United States dollar". Replaced with a non-echo question (Ecuador adopted the US dollar in 2000). |
| countries-currency | ccy-040 | Giveaway layout | Switzerland: "Swiss franc" was the only detailed/long choice. Now bare "Franc" among Euro/Lira/Mark. |
| countries-currency | ccy-024 | Time-sensitive fact | Bulgaria: euro confirmed from 1 Jan 2026. Rewritten to the stable form "Which country became the 21st member of the eurozone on 1 January 2026?" → Bulgaria (Romania/Croatia/Poland distractors). |
| countries-currency | ccy-045 | Time-sensitive fact (updated) | Replaced with Zimbabwe → "Zimbabwe Gold" (ZiG, introduced 2024), verified current as of Oct 2026; "Zimbabwe dollar" kept as the tempting (now wrong) distractor. |
| countries-currency | ccy-001…ccy-053 (systemic) | Implausible/random distractors | Every question re-worked so all four choices are the same kind of thing and same region/class (Pacific island currencies together, post-Soviet currencies together, Central American currencies together, former national euro-zone currencies as historical traps). |
| countries-currency | ccy-009…ccy-032 (systemic) | Repetition | 23 questions previously keyed "euro". Now only 1 question has Euro as the keyed answer (Croatia); the rest became "which of these countries does not use the euro?" (→Sweden), "uses the euro without being in the EU?" (→Montenegro), "Swiss franc but not Switzerland?" (→Liechtenstein) and regionally varied currency questions. |
| countries-currency | ccy-042 | Giveaway layout (found by automated scan) | "Pound sterling" was much longer than Euro/Krone/Franc. Distractors replaced with Swiss franc / Danish krone / Swedish krona — all two-word, comparable length. |
| countries-currency | ccy-049 | Giveaway layout (found by automated scan) | "South Africa" was the only two-word choice. Question re-cut to "The South African rand is also legal tender in which of these countries?" → Namibia, with Botswana/Zimbabwe/Mozambique (all single-word neighbours with their own currencies). |
| countries-currency | all | Style | All stems end with "?"; no "which of the following"; no answer repeated inside the question (except ccy-045, see note below). |

## Deliberate ambiguity avoidance (facts I chose not to quiz on)

- **El Salvador** — EU style guide lists both US dollar and Salvadorian colón; skipped.
- **Panama** — balboa and US dollar both official/legal tender; skipped.
- **Tuvalu/Samoa "official currency"** — Australian dollar is legal tender in Tuvalu, so instead of asking for "the" official currency I asked which *other* currency is also legal tender there (ccy-006).
- **"Which country uses the leu?"** — both Romania and Moldova; narrowed the country list so only one is correct (ccy-034).
- **"Which country uses the won?"** — both Koreas; not used.
- **"Which country uses the manat?"** — Azerbaijan and Turkmenistan; asked as a forward question about Azerbaijan instead (ccy-029).
- **"Which country uses the rand?"** — also Lesotho/Eswatini/Namibia; rewritten as the legal-tender question above.

## Not confidently verifiable / judgement calls

- **ccy-045 (Zimbabwe)** is the only question whose answer changed within the last two years (ZiG replaced the Zimbabwe dollar in April 2024). Verified current against the EU style guide page dated 2026-10-15. It is inherently time-sensitive; if the Zimbabwean currency changes again, this question needs updating. It is also the one place where the answer word ("Zimbabwe Gold") overlaps the country name — kept because "Zimbabwe dollar" sits beside it as an equally long, plausible distractor, so it does not function as a length giveaway.
- **ccy-046** hard-codes "1 January 2026" and "21st"; verified against ECB and European Commission sources listed above. Stable going forward.
- No question was left unverified; every country→currency pairing in the final file was checked against the EU style guide annexes.

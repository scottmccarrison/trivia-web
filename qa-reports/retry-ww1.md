# QA Report — `ww1` (World War I)

File: `trivia-web/data/categories/ww1.json`
Reviewed: 46 questions | Edited: 46 (all touched for wording/distractors; 15 material changes below) | Deleted: 0 | Added: 0 (pack stays at 46, within 25–80; all ids preserved)
Validator: `node scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (6 warning(s))** — no warnings or errors for `ww1` (the 6 warnings come from other packs: space, soccer, tennis, ted-lasso, the-big-bang-theory, how-to-train-your-dragon).

## Method
Every question checked against (a) WWI theme fit, (b) keyed-answer correctness, (c) choice plausibility/parallelism/giveaway layout, (d) style. Facts I could not confirm from knowledge were web-verified (mimo_web_search, Wikipedia/Long Long Trail/AWM/London Gazette sources): Antivari, Chipotte, Pozieres, Dornach, Markem/Merkem, Beringia, Senlis, Givenchy, Salaita Hill, Kaocen revolt, Armenian–Azerbaijani War. All remaining year questions (Krithia, Festubert, Moreuil Wood, Kostiuchnówka, Dogger Bank, Cantigny, Zwinin, Suez raid, Ginchy, Bolimów, Texel, Alberich, 2nd Cambrai, Cape Sarych, Yarmouth, Scarborough raid, Emden at Penang, Constantinople, North Sea Mine Barrage, Magdhaba, Trouée de Charmes) were verified from standard WWI chronology knowledge and cross-checked where doubtful.

## Material changes

| pack | qid | issue type | what I changed |
|---|---|---|---|
| ww1 | ww1-002 | off-theme + wrong key | "John Moses Browning … which religion?" was off-theme for a WWI pack and keyed **Catholic** (he was raised Mormon). Replaced with "Which army adopted the M1918 Browning Automatic Rifle during the First World War?" → The United States Army. |
| ww1 | ww1-004 | broken text + weak distractors | "Nedeljko abrinovi" (dropped Ć) and "Ferdinand Cohen-Blind" (1866 Bismarck attacker, off-era). Replaced with actual Sarajevo figures: Čabrinović, Grabež, Potiorek (plausible, parallel). |
| ww1 | ww1-007 | garbled wording | "In what year did Myth of Langemarck take place?" is not an event. Rewrote as "The German 'Langemarck myth' in wartime propaganda surrounded young volunteers killed in which year?" → 1914 (myth attached to the Nov 1914 fighting). |
| ww1 | ww1-011 | **wrong key** | Dogger Bank keyed to **1916**; the battle was 24 Jan 1915. Key fixed to 1915. |
| ww1 | ww1-012 | ambiguous + **wrong key** | Armenian-Azerbaijani War ran 1918–1920, so the key (1920) was wrong and the question unanswerable. Replaced with "In what year did the naval Battle of Jutland take place?" → 1916. |
| ww1 | ww1-013 | ambiguous | Multiple distinct Battles of Givenchy (Dec 1914, Jan 1915, Jun 1915, Apr 1918) — the keyed 1918 was only one defensible answer. Replaced with "In what year did the Battle of Verdun begin?" → 1916. |
| ww1 | ww1-016 | off-theme / unverifiable | "Sochi conflict" is Russian Civil War-adjacent, not WWI, and I could not verify a distinct WWI "Sochi conflict". Replaced with technology question: "Which weapon made its battlefield debut at the Battle of the Somme in September 1916?" → The tank (gas 1915, flamethrower 1915, aircraft pre-war — all plausible distractors). |
| ww1 | ww1-017 | wording trap | Kaocen revolt ran 1916–17, so "did it take place in 1916 vs 1917" was ambiguous. Reworded "…revolt… **begin**" → 1916, now unambiguous. |
| ww1 | ww1-024 | garbled wording | "In what year did Alberich take place?" → "…the German strategic withdrawal known as Operation Alberich take place?" → 1917. |
| ww1 | ww1-026 | choice quality (1920 giveaway) + variety | Battle of Markem was factually right (17 Apr 1918, verified) but ultra-obscure with a 1920 filler; replaced with a figures question: "Who took over command of the BEF on the Western Front in December 1915?" → Douglas Haig (French, Kitchener, Robertson as tempting distractors). |
| ww1 | ww1-030 | 1920 giveaway + variety | Second Ostend Raid (correct, May 1918) replaced for home-front coverage: "Which 1916 act introduced conscription in Britain during the First World War?" → The Military Service Act. |
| ww1 | ww1-033 | garbled wording | "Battle of Penang" → "In what year did the German cruiser SMS Emden sink the Russian cruiser Zhemchug off Penang?" → 1914 (28 Oct 1914). |
| ww1 | ww1-034 | wording trap | Occupation of Constantinople began 13 Nov 1918 but was formalised 1920, so the 1920 distractor was defensible. Reworded to "…**begin** occupying Constantinople?" → 1918, and dropped the 1920 choice. |
| ww1 | ww1-038 | **wrong key** + obscure | Battle of Gibeon (German SW Africa) keyed to **1915**; it was fought 26 Sept 1914. Replaced for figures/technology coverage: "Which German fighter ace, nicknamed the Red Baron, was credited with 80 aerial victories…?" → Manfred von Richthofen. |
| ww1 | ww1-040 | ambiguous name + misspelling | "Battle of Pozires" conflates Pozières (Somme) and Poziorye/Pripyat Marshes (Eastern Front). Rewrote as "In what year did the Battle of Pozières, fought by Australian troops on the Somme, take place?" → 1916. |
| ww1 | ww1-010, 021, 042, 043, 003, 009, 015, 020, 023, 027, 029, 032, 035, 037, 039, 041 | misspelling / grammar / giveaway | Fixed diacritics and names (Kostiuchnówka, Bolimów, La Chipotte, Trouée de Charmes, Tamines); added "the" before battle names; removed the **1920** distractor wherever it appeared (1920 is outside the war — it was a guaranteed-elimination giveaway in 13 questions), replacing it with a plausible in-war year. |
| ww1 | ww1-044–049 | repetitive style | Six identical "…was associated with which country or empire?" stems. Rewrote each to a distinct, parallel question (ruler of which empire / led which country / became PM of which country in 1916 / Fourteen Points / heir presumptive). Answers unchanged and correct. |
| ww1 | pack-wide | giveaway layout | Correct answers were clustered at index 0 (22 of 46). Reordered choices (answers unchanged) to a balanced distribution [12, 10, 12, 12]; choices remain parallel in length and specificity. |

## Theme / content balance
The original pack was ~80% obscure "In what year did X take place?" with zero technology and zero home-front questions. The rewrites add: technology (BAR adoption, tank debut, Red Baron), home front (Military Service Act 1916), figures (Haig, and reworded leader questions), and major battles (Jutland, Verdun) — now covering battles, dates, figures, technology and home front as specified.

## Questions I could not fully verify
- None left unverified. Every retained question is either web-confirmed (Antivari, Chipotte, Dornach, Markem, Beringia, Senlis, Salaita Hill, Pozières, Kaocen revolt) or standard, well-documented WWI chronology. The two items I could not substantiate as WWI events ("Sochi conflict", Browning's religion as a quiz topic) were replaced rather than left in.

## Known remaining note (not a defect)
The pack still contains a high proportion of "In what year did the Battle of X take place?" questions (≈26 of 46). They are factually correct, unambiguous, on-theme and have parallel year distractors (four in-war years), so they pass all four criteria — but if the owner wants more variety, the next candidates for replacement are the most obscure verified actions (Cape Sarych, Zwinin, Beringia, Dornach, La Chipotte).

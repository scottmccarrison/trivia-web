# Trivia Pack QA Report — technology.json

## Summary
- Pack: `trivia-web/data/categories/technology.json`
- Questions reviewed: 38
- Edited: 17
- Deleted: 0
- Added: 0 (2 questions fully replaced in place, ids kept)
- Validator (`validate-packs.js`): GREEN — no warnings/errors for this pack

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| technology | tec-002 | wrong answer index + joke fillers | LTS keyed to "Ludicrous Transfer Speed" (idx 2); fixed to "Long Term Support" (idx 1), replaced joke distractors ("Long Taco Service", "Ludicrous…") with plausible ones; reworded question |
| technology | tec-004 | wrong answer index | BIOS chip keyed to "Graphics Processing Unit" (idx 3); fixed to "Motherboard" (idx 1) |
| technology | tec-007 | giveaway layout | Correct choice much longer/more specific than distractors; rewrote all 4 choices to parallel length/specificity |
| technology | tec-008 | factually wrong key / ambiguous | Original "Ron Rivest NOT famous for" question was wrong — Rivest created RC4, a stream cipher, so the keyed "Stream cipher" answer was false; replaced question (same id) with a clean, verifiable AES acronym question |
| technology | tec-009 | wrong answer index | Binary keyed to "Base 10" (idx 3); fixed to "Base 2" (idx 1) |
| technology | tec-012 | style | Statement, not question; reworded to "Which Microsoft operating system had the codename Whistler?" |
| technology | tec-016 | joke fillers + embedded answer | Replaced joke/nonsense distractors, removed "used for constructing integrated circuits" hint from question text, made choices parallel in length |
| technology | tec-020 | joke filler + ambiguity | "Router only" was an awkward filler; reworded question to target modulation/demodulation and normalized choices to Repeater/Switch/Router/Modem |
| technology | tec-022 | joke filler + style | Removed filler "Shellscript", replaced with plausible "POODLE"; reworded question; kept Heartbleed key (correct) |
| technology | tec-024 | ambiguity | "Added which additional bus?" was ambiguous (Harvard splits instruction/data buses; defensible answer not unique); rewrote to "separate buses for which two kinds of information?" with "Instructions and data" keyed |
| technology | tec-025 | joke fillers | Replaced "Universal Simtex Blot"/"Unityped Semtex Backer" with plausible acronym distractors |
| technology | tec-029 | choice specificity mismatch | "Microsoft Windows" stood out; normalized choices to Linux/Windows/Python/Wikipedia |
| technology | tec-031 | misspelled joke filler | "al-Khwrizm" (misspelled, absurd) removed; question reworded and choices normalized to language creators (Stroustrup/Gosling/Thompson/Ritchie) |
| technology | tec-034 | joke filler + precision | Removed "Counter Strike: Source"; corrected to standard "Cascading Style Sheets" (plural); plausible acronym distractors |
| technology | tec-035 | typo | "used to be be used" → "was once used" |
| technology | tec-037 | typo | "What is the main CPU is the Sega Mega Drive" → "What was the main CPU of the Sega Mega Drive, known as the Genesis in North America?" |
| technology | tec-038 | within-pack duplicate + typo | Exact duplicate of tec-005 (Windows developer) with typo "delevoped"; replaced in place (same id) with a new technology question: "What does LED stand for?" |

## Verified as correct and left unchanged (21)
tec-001, tec-003, tec-005, tec-006 (Nougat), tec-010 (Shamir), tec-011 (Steve Jobs), tec-013 (Google founded 1998; Yahoo 1994, AltaVista 1995, Bing 2009), tec-014 (SELECT), tec-015 (Blockchain), tec-017 (URL), tec-018 (RAM), tec-019 (AI), tec-021 (Google), tec-023 (Connection Layer is not an OSI layer — correct), tec-026 (Nvidia HQ Santa Clara), tec-027 (ITU Region 3 = Asia-Pacific), tec-028 (Lenovo–IBM PC deal, completed 2005), tec-030 (quantum teleportation), tec-032 (Peter Thiel), tec-033 (.rs = Serbia), tec-036 (Clevo is Taiwan-based).

## Could not confidently verify
None unresolved. All facts checked against established knowledge were high-confidence (acronyms, well-known tech history). Two fact-checks worth noting:
- tec-028: the Lenovo/IBM PC division acquisition was *announced* December 2004 and *completed* May 2005; "2005" is the standard keyed answer and unambiguous among the four year choices.
- tec-021: Android Inc. was founded by Andy Rubin et al. but the standard pub-quiz answer is "Google" (which developed/released it); kept as-is.

# Trivia Pack QA — batch 01 report

Packs owned and processed: `chemistry.json`, `music.json` (in place, ids preserved, 2-space pretty JSON kept).

## Per-pack totals

| pack | reviewed | edited | deleted | added |
|------|----------|--------|---------|-------|
| chemistry.json | 80 | 5 | 0 | 0 |
| music.json | 80 | 29 | 0 | 0 |

Total questions changed: 34. Validator: `node trivia-web/scripts/validate-packs.js` → **OK: 161 packs, 5566 questions validated (0 warning(s))**. Correct-index distribution after edits: chemistry [20, 21, 20, 19], music [21, 18, 22, 19].

All 160 questions in both packs were read and fact-checked (correct-answer choice verified for every question; web-verified where unsure — see "Verification" below). No off-theme questions in either pack; nothing deleted or added (both packs stay at 80, within the 25–80 policy).

## Material changes

| pack | qid | issue type | what changed |
|------|-----|------------|--------------|
| chemistry | chm-002 | absurd distractor | replaced out-of-range "35" with "4" (hydrogen atomic number; choices now 3/1/2/4, parallel) |
| chemistry | chm-067 | absurd distractor | replaced "H" with "S" (selenium symbol; "H" was random noise) |
| chemistry | chm-068 | absurd distractor | replaced "1" with "32" (selenium atomic number) |
| chemistry | chm-069 | absurd distractor | replaced "H" and "He" with "B" and "Sr" (bromine symbol; B/Sr are classic symbol confusions) |
| chemistry | chm-070 | absurd distractor | replaced "1" and "2" with "33" and "36" (bromine atomic number) |
| music | mus-001 | wrong answer index | violin has 4 strings, not 2; `correct` 0→2 ("4"), choices reordered to keep index balance |
| music | mus-002 | style | "Which of the music artists did NOT perform in the Live Aid concert in Wembley Stadium, London in 1985?" → "Which of these artists did not perform at the 1985 Live Aid concert at Wembley Stadium?" (answer The Rolling Stones is correct: Queen, Elton John, Bowie all played) |
| music | mus-006 | style | "What year was Min Yoongi from South Korea boy band \"BTS\" born in?" → "In what year was BTS member Min Yoongi (Suga) born?" (1993 verified) |
| music | mus-012 | wrong answer index | "Can't Stop This Thing We Started" (1991) was marked correct but IS a 90s song; "I Want It All" (Queen, released 2 May 1989) is the only non-90s song → `correct` 1→2, choices reordered; release years web-verified |
| music | mus-015 | wrong answer index | Queen's lead singer is Freddie Mercury, not Roger Taylor → `correct` 1→2, choices reordered |
| music | mus-016 | wrong answer index | "Lonely Boy" (1977) and "Never Let Her Slip Away" (1978) are both Andrew Gold hits (web-verified: Andrew Gold official bio, Guardian obituary, Official Charts); marked answer Barry White was wrong → `correct` 2→1, choices reordered |
| music | mus-021 | cross-pack duplicate | "Which Italian Baroque composer wrote The Four Seasons?" duplicated classical-music.json clm-004 "Who wrote The Four Seasons?" → rewritten to "Which Baroque composer wrote L'Orfeo, one of the earliest operas?" (Claudio Monteverdi; distractors Vivaldi/Handel/Purcell) |
| music | mus-024 | garbled question text | track title in stem was stripped to "420 / " → reframed: "What is the English title of the best-known track from Macintosh Plus (Vektroid)'s vaporwave album \"Floral Shoppe\"?" (answer "Lisa Frank 420 / Modern Computing" unchanged) |
| music | mus-028 | typo / style | "Jack (Skrillex and Diplo)" (mangled Jack Ü) → "Which rapper is featured on \"Febreze,\" a 2015 collaboration between Skrillex and Diplo?" (answer 2 Chainz unchanged) |
| music | mus-029 | weak distractors | Trombone/Oboe/Cello (none has frets or 6 strings) → Banjo/Mandolin/Ukulele, common fretted-string confusions |
| music | mus-033 | cross-pack duplicate | "Which composer wrote the opera The Magic Flute?" duplicated classical-music.json clm-002 → rewritten to "Which composer wrote the opera La bohème?" (Giacomo Puccini; distractors Verdi/Rossini/Bizet) |
| music | mus-036 | ambiguous fact | single "Smokin' in the Boys Room" released Oct 1973 but peaked Jan 1974, so "their 1974 hit" was debatable → "According to their 1970s hit, what were Brownsville Station doing \"In The Boys' Room\"?" (answer Smokin') |
| music | mus-038 | style | "What is the name of Death Grips Front Man, MC Ride?" → "What is the real name of Death Grips frontman MC Ride?" |
| music | mus-040 | ambiguous question | Pharrell Williams features on two Random Access Memories tracks ("Get Lucky" and "Lose Yourself to Dance") → "Which of these songs from Daft Punk's \"Random Access Memories\" features Pharrell Williams?" (unique within the choices) |
| music | mus-044 | style / wording | "The Who's eponymous line, \"Teenage Wasteland\"…" (wrong word "eponymous") → "The phrase \"teenage wasteland\" appears in which song by The Who?"; also fixed choice title "Baba O' Riley" → "Baba O'Riley" |
| music | mus-046 | style | "\"The Genius\" is the original and secondary name of which Wu-Tang Clan member?" → "Which Wu-Tang Clan member originally performed under the name \"The Genius\"?" (GZA) |
| music | mus-047 | giveaway layout | correct answer "Sung without instrumental accompaniment" far longer than the other three → all four choices now parallel ("Sung without instruments" / "Sung in a chapel" / "Played on a cello" / "Sung very softly") |
| music | mus-048 | style | "Which one of these Pink Floyd albums were also a movie?" → "Which of these Pink Floyd albums was also made into a movie?" |
| music | mus-054 | style | comma splice → "Although often mistaken for a Japanese song, what language is \"Caramelldansen\" actually sung in?" (Swedish confirmed) |
| music | mus-055 | typo + wrong song title | "Princess Diane's" → "Princess Diana's"; "Candles in the Wind" → "Candle in the Wind"; "Which of the following songs…" → "Which song did Elton John perform at Princess Diana's funeral in 1997?" |
| music | mus-056 | typo | "Lady Gaga & Beyonc" → "Lady Gaga & Beyoncé" |
| music | mus-057 | time-sensitive fact | "How many copies has The Black Album sold worldwide (in Millions)?" — sales figures vary by source and year → replaced with stable question "Which band's 1991 self-titled fifth album is commonly known as \"The Black Album\"?" (Metallica; distractors Megadeth/Slayer/Anthrax) |
| music | mus-058 | typo + style | "on it's cover" → "Which Beatles album cover does not feature any of the band members?" (White Album) |
| music | mus-060 | absurd distractor + typo | removed Wolfgang Amadeus Mozart (era outlier) and mangled "Sigur Rs"; new parallel distractors Brian Eno / John Cage / Karlheinz Stockhausen; stem rephrased "Who was a pioneer of minimal music in the 1960s?" (Steve Reich) |
| music | mus-063 | typo + weak distractors | "Adam lambert" → "Adam Lambert"; EDM-producer filler (Mitis, Koven) → pop peers Kelly Clarkson / Avril Lavigne; title punctuation "F**kin' Perfect" |
| music | mus-064 | ambiguous question | "Who was the original drummer for The Beatles?" is ambiguous (Tommy Moore drummed for the Silver Beetles in 1960, before Pete Best) → "Which drummer did The Beatles replace with Ringo Starr in 1962?" (Pete Best, `correct` 3→2) |
| music | mus-065 | weak distractors | Contrabass/Bassoon aren't brass → French horn / Trumpet; all four choices now in the brass family (Tuba correct) |
| music | mus-073 | garbled question text | "The key of sharps does the key of G# minor contain?" → "How many sharps does the key of G# minor contain?" (5) |
| music | mus-075 | joke distractor | John Major (politician, absurd outlier) → John Paul Jones / John Entwistle / John McVie, all famous rock bassists named John (John Deacon correct) |

## Verification notes

- Web-verified via search: mus-016 (Andrew Gold — fixed), mus-018 (Secret Wars Pt. 1 by The Last Emperor — correct), mus-020 (Pegboard Nerds discography: Swamp Thing/Emoji/BAMF are PN tracks, "WiFi Tears" is not — correct as-is), mus-036 (Brownsville Station single released Oct 1973, peaked Jan 1974 — neutral wording chosen), mus-069 (1989 DCI champion = Santa Clara Vanguard, confirmed via DCI official archive — correct), mus-078 (The Fat of the Land cover is a crab — correct), mus-012 (Queen "I Want It All" 1989, Bryan Adams 1991 — fixed), mus-002 (Live Aid Wembley 1985 lineup — correct).
- Remaining questions checked against own knowledge; standard, stable facts (element data, album/song credits, composers, instruments).
- Cross-pack scan (normalized exact match + token-overlap across all 159 other packs): zero exact duplicate question texts; the two near-duplicates with classical-music.json (clm-002 Magic Flute, clm-004 Four Seasons) resolved by rewriting mus-033/mus-021 (the two packs sit in different taxonomy topics — music=Entertainment, classical-music=Arts & Letters — but the same questions were duplicated, so I de-duplicated my side per the brief). Remaining same-form matches (chm-071…080 vs general-knowledge gkn-005 "Which element has the chemical symbol Fe?") test different elements — not duplicates.
- Within-pack note: chm-071…080 are the exact reverse of chm-001…020 (same symbol↔element facts, opposite direction). They are distinct, correctly-formed questions so I kept them; flagging as the one redundancy left in these packs (repetitive topic, but every question is valid and on-theme).

## Could not confidently verify

Nothing left unresolved. One item resolved by rewriting rather than by fact-checking:

- **mus-057 (original text)**: "How many copies has Metallica's *Metallica* (The Black Album) sold worldwide (in Millions of Copies)?" with "20.5" marked correct. World-sales totals for this album are cited anywhere from ~20M to 30M+ depending on source and year and are time-sensitive, so no single figure could be verified as stable. Tried: own knowledge (RIAA ~16M US / figures quoted 20–30M+ worldwide) and general reasoning; instead of asserting a number I rewrote the question to a stable, checkable fact (which band released the 1991 album known as The Black Album).

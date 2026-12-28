# QA Report — human-body (retry)

Pack: `trivia-web/data/categories/human-body.json` ("Human Body")

- Questions reviewed: 26
- Edited: 10
- Deleted: 0
- Added: 0
- Validator: `validate-packs.js` green (161 packs, 5566 questions); no warnings attributed to human-body (remaining 8 warnings are other packs, out of scope)

## Material changes

| pack | qid | issue type | what changed |
|---|---|---|---|
| human-body | hum-002 | giveaway layout + answer embedded in question | "extra Y chromosome (XYY)" + keyed choice "XYY syndrome (Jacobs syndrome)" was longest/most detailed choice and the question contained the answer cue. Rewrote question to "…born with an extra Y chromosome?" and made choices parallel syndrome names: Turner's / Down / Jacobs / Klinefelter (correct: Jacobs syndrome, idx 2 — unchanged). |
| human-body | hum-006 | ambiguity | "Human cells typically have how many copies of each gene?" (gametes are haploid). Tightened to "…each autosomal gene does a typical human body cell carry?" — keyed answer 2 (idx 1) unchanged, now unambiguous. |
| human-body | hum-008 | theme fit | "eukaryotic animal cell" → "human cell" to sit squarely in the Human Body theme. Keyed answer (mitochondria) unchanged. |
| human-body | hum-009 | joke/awkward filler + specificity mismatch | "Cerebellum only" filler → "Cerebellum"; "Heart" replaced with "Pituitary gland" so all 4 are parts of the nervous system/brain. Question tightened to "…of the human nervous system?". Keyed answer (Brain) unchanged. |
| human-body | hum-011 | awkward filler | "RNA only" → "RNA" (parallel short choices). Keyed answer (DNA) unchanged. |
| human-body | hum-014 | category mismatch in choices | "What blood cells primarily fight infection?" but choice "Plasma" isn't a cell. Reworded to "What component of human blood primarily fights infection?" so all 4 choices are parallel blood components. Keyed answer (White blood cells) unchanged. |
| human-body | hum-016 | giveaway-ish wording | "Bright blue" → "Blue" for parallel single/double-word color choices (Purple / Dark red / Blue / Green). Keyed answer (Dark red) unchanged; distractor Blue retained as the common misconception. |
| human-body | hum-019 | choice parallelism | Removed leading "The …" from all choices (Femur / Skull / Spine / Rib cage) and reworded question to "Which bony structure encloses and protects the brain?" Keyed answer (Skull) unchanged. |
| human-body | hum-020 | giveaway layout + minor ambiguity | Keyed choice "Cornea and lens" was the only two-part answer; cornea does most refraction so old wording was debatable. Reworded to "What part of the eye changes shape to focus light onto the retina?" with parallel choices Iris / Lens / Cornea / Pupil; keyed answer is now Lens (idx 1, same position). |
| human-body | hum-026 | choice parallelism | "The liver"/"The stomach" → "Liver"/"Stomach" to match "Small intestine"/"Large intestine". Keyed answer (Liver) unchanged. |

## Verified as correct without edits

hum-001 heart; hum-003 skin largest organ; hum-004 keratin; hum-005 lungs gas exchange; hum-007 kidneys; hum-012 right lung 3 lobes; hum-013 206 bones; hum-015 carbon dioxide; hum-017 pancreas/insulin; hum-018 tooth enamel; hum-021 cirrhosis/liver; hum-022 femur not in arm; hum-023 circulatory system; hum-024 femur largest bone; hum-025 ~24 h circadian. All on-theme (human anatomy/physiology/biology), parallel choices, keyed answers factually right.

Note: hum-003 (largest organ = skin) and hum-026 (largest internal organ = liver) are complementary, not duplicates — kept both.

## Not confidently verified

None — all facts are standard anatomy/physiology textbook items (diploid gene copies, lung lobes, bone count 206, dark-red deoxygenated blood, enamel hardness, XYY = Jacobs syndrome vs XXY = Klinefelter). No web checks were required; nothing time-sensitive in this pack.

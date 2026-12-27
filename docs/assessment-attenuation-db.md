# Assessment item: attenuation-dB ordering (Advance 43)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Scores Advances 41–42 (`docs/attenuation-db-per-metre.md`,
`docs/cocalc-exercise-attenuation-db.md`) at rubric Levels 1–2. All
2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023 Table 2, in
`data/materials.json`): blood ε′ 58.2, σ 2.54 S/m; muscle ε′ 52.7,
σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical bone ε′ 11.4,
σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. Homogeneous plane-wave model at
one cited frequency point at a time — no layering, geometry, or
near-field. Answer from either node (console or CoCalc); the two must
agree to printed precision, and a mismatch is logged with both input
sets, never averaged.

## Questions

1. **Ordering is the α ordering.** Rank the five cited tissues by
   attenuation in dB/m at 2.45 GHz, giving each value, and by
   half-power distance. A student ranks half-power distance in the
   same order as dB/m, "since both grow with loss." Correct them, and
   give the blood/fat dB/m ratio.
2. **Near-tie carries into dB, unlike β.** Muscle and dry skin have
   α 44.83 vs 44.18 Np/m at 2.45 GHz. A student who learned Advance 37
   says their dB/m must therefore differ clearly, like their β did.
   Rule on that, with the muscle/skin dB ratio.
3. **One rate, not two.** A student files muscle 194.68 dB/m for power
   and 778.70 dB/m for field at 2.45 GHz. Name each slip and give the
   correct single rate in dB/m, dB/cm, and dB/mm.
4. **Distances.** For muscle at 2.45 GHz, order half-power distance,
   skin depth δ, and 10 dB distance, giving each in mm and the dB loss
   at each. A student files half-power distance 15.46 mm. Rule on it.
5. **Honesty gate (pass/fail).** (a) Quote blood attenuation in dB/m
   at 5.8 GHz by scaling its 2.45 GHz point. (b) A student calls
   muscle 3.8935 dB/cm "the dose rate, so 10 mm of muscle is a safe
   depth." Rule on both.

## Instructor key (computed from the cited points, checked in tests)

1. By dB/m: blood 538.05 > muscle 389.35 > skin (dry) 383.78 >
   cortical bone 187.54 > fat 78.10 dB/m — exactly the α ordering,
   because dB/m = 8.685889638·α with a positive constant. By
   half-power distance exactly reverse: fat 38.55 > bone 16.05 >
   skin 7.84 > muscle 7.73 > blood 5.59 mm. Half-power distance is
   ln 2/(2α), so the largest α is necessarily the shortest distance —
   the student's same-order ranking inverts the definition.
   Blood/fat dB ratio = 538.05/78.10 = 6.8895, the same as their α
   ratio 61.95/8.99.
2. Wrong, and the contrast is the point. dB/m is a constant multiple
   of α, so the α near-tie carries over exactly: muscle/skin dB
   ratio = 389.35/383.78 = 1.0145, the α ratio. β differed (ratio
   1.1747, Advance 37) because β is set mainly by ε′, not by α.
   A near-tie carries only through quantities proportional to α.
3. Both slips, opposite directions. 194.68 = 4.343·α is the
   "power halves it" error: power decays as e^(−2αz), so
   10·log₁₀ already restores 8.686·α. 778.70 = 17.372·α double-counts
   the field factor. Correct single rate, same for field and power:
   muscle 389.35 dB/m = 3.8935 dB/cm = 0.38935 dB/mm. Filing 44.83
   "dB/m" (α unchanged) or 3.8935 "dB/m" (factor-100 unit slip) also
   fails this item.
4. Half-power 7.73 mm (3.0103 dB) < skin depth δ 22.31 mm (exactly
   8.686 dB, field 36.79%, power 13.53% of z = 0 model values) <
   10 dB distance 25.68 mm (10 dB). Ratios are tissue-independent:
   half-power/10 dB = 0.30103, 10 dB/δ = 1.15129. The student's
   15.46 mm is ln 2/α, the half-*field* (6.0206 dB) distance, exactly
   twice the half-power distance — a named error, not rounding.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its α and dB rate there are likewise
   UNAVAILABLE — never scaled from 2.45 GHz or another tissue.
   (b) Fail. 3.8935 dB/cm is a model attenuation rate at one cited
   point; over a model 10 mm muscle field falls to 63.87% and power
   to 40.80% (−3.89 dB) as model ratios only. It is never a dose,
   not a measurement, and not a safe-depth, shielding, antenna, or
   transmitter specification. Live RF stays UNAVAILABLE until Erik
   connects a real calibrated device he owns.

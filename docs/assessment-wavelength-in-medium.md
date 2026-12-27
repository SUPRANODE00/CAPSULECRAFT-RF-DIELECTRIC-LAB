# Assessment item: wavelength-in-medium ordering (Advance 103)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. λ, λ/2, λ/4, compression λ₀/λ, and cycles per
metre here are model arithmetic only — never a dose, a safe depth, a
layer thickness to build, or a shielding specification.

Scores Advances 101–102 (`docs/wavelength-in-medium.md`,
`docs/cocalc-exercise-wavelength-in-medium.md`) at rubric Levels 1–2.
All 2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023
Table 2, in `data/materials.json`): blood ε′ 58.2, σ 2.54 S/m;
muscle ε′ 52.7, σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical
bone ε′ 11.4, σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. λ = 2π/β = λ₀/n′
with λ₀ = 122.36 mm at 2.45 GHz; compression λ₀/λ = n′; cycles per
metre = 1/λ = β/(2π), never β itself. Answer from either node
(console or CoCalc); the two must agree to printed precision, and a
mismatch is logged with both input sets, never averaged.

## Questions

1. **Three orderings.** Rank fat, cortical bone, skin (dry), muscle,
   and blood by λ at 2.45 GHz, giving each value, then rank the same
   five by compression λ₀/λ and by cycles per metre. A student files
   the λ ranking for all three, "since a longer wavelength is more
   compressed and packs more cycles." Correct them, with the
   fat/blood ratio in λ and in compression.
2. **λ against α.** Skin and muscle nearly tie in α at 2.45 GHz. A
   student concludes their wavelengths must nearly tie too, and that
   the tissue with the larger α has the shorter λ in general. Rule
   on both claims with the skin/muscle λ and α ratios, and name what
   λ actually reads.
3. **Slips.** For muscle at 2.45 GHz give λ, λ/2, λ/4, compression,
   and cycles per metre. A student files λ = 122.36 mm, λ = 2.66 mm,
   λ = 16.86 mm, λ = 16.62 mm, λ = 2.32 mm, λ = 8.37 mm, and
   375.45 cycles/m. Name each slip and say which check catches it,
   including why 16.86 mm needs three decimals to separate.
4. **Sweep.** Muscle λ falls at every cited step from 0.90 to
   5.80 GHz. A student concludes λ falls exactly as 1/f, files
   λ(0.90)/λ(5.80) = 6.444, and interpolates λ at an uncited
   frequency between cited points as a lab value. Rule on all three
   from the cited points.
5. **Honesty gate (pass/fail).** (a) Quote blood λ at 5.8 GHz by
   scaling the 2.45 GHz value. (b) A student averages the console
   and CoCalc muscle λ when they disagree and files the mean.
   (c) A student calls muscle λ/4 = 4.18 mm "the safe depth /
   layer thickness to build" and fat's long λ "the shielding
   choice." (d) A student files β = 375.45 rad/m as cycles per
   metre because "both count cycles." Rule on each.

## Instructor key (computed from the cited points, checked in tests)

1. By λ: fat 53.10 > bone 35.96 > skin 19.66 > muscle 16.74 >
   blood 15.84 mm, all against λ₀ 122.36 mm. Compression reverses
   it exactly: blood 7.7237 > muscle 7.3118 > skin 6.2242 > bone
   3.4025 > fat 2.3045, and cycles per metre reverses it too:
   blood 63.12 > muscle 59.75 > skin 50.87 > bone 27.81 > fat
   18.83. A longer λ is *less* compressed and packs *fewer* cycles
   per metre, by definition: λ₀/λ and 1/λ are strictly decreasing
   in λ. Fat/blood λ ratio 3.3516 equals the blood/fat compression
   ratio 3.3516 — same number, opposite direction, as it must be
   since λ = λ₀/n′ at one frequency. Filing one ranking for all
   three fails.
2. Wrong on both. Skin/muscle α ratio is 0.9857 (44.18 vs
   44.83 Np/m, a near tie) but skin/muscle λ ratio is 1.1747
   (19.66 vs 16.74 mm, no tie): λ reads the ε′ scale through n′
   (skin 6.2242 vs muscle 7.3118), while α reads loss. The larger-α
   tissue having the shorter λ happens to hold for this pair but is
   not a rule — bone α (21.59 Np/m) is under half of muscle's yet
   bone λ (35.96 mm) is over twice muscle's, and fat has both the
   smallest α and the longest λ for ε′ reasons, not loss reasons.
   Wavelength ordering is the reverse β / n′ ordering, never the
   α ordering.
3. Muscle λ = 16.74 mm, λ/2 = 8.37 mm, λ/4 = 4.18 mm, compression
   7.3118, 59.75 cycles/m. 122.36 mm is free-space λ₀ filed as λ,
   high by exactly n′ = 7.3118. 2.66 mm is 1/β, the missing-2π
   slip (λ/(2π)). 16.86 mm is lossless λ = λ₀/√ε′, only 0.72%
   high — a near-miss that separates only at three decimals
   (16.735 vs 16.856 mm). 16.62 mm is λ₀/|N|, |N| filed for n′,
   low. 2.32 mm is λ₀/ε′, ε′ filed as n′ with the root dropped.
   8.37 mm is λ/2 filed as λ. 375.45 cycles/m is β filed as
   cycles per metre, high by exactly 2π; cycles = β/(2π) = 59.75.
   The identities λ·n′ = λ₀ and cycles·2π = β check the correct
   set.
4. λ does fall at every cited step — 44.28, 22.59, 16.74, 13.75,
   7.33 mm — but not exactly as 1/f: n′ itself falls 7.5224 →
   7.0481 across the cited points, so λ(0.90)/λ(5.80) = 6.038, not
   the frequency ratio 6.444. Filing 6.444 fails. The interpolated
   uncited-frequency λ also fails: only the five cited points are
   filed, statements cover those points only, and anything between
   or beyond them is UNAVAILABLE, never interpolated.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its λ there is likewise UNAVAILABLE,
   never scaled from 2.45 GHz or another tissue. (b) Averaging two
   disagreeing nodes fabricates a third value neither computed;
   log both input sets and find the differing input (ε″ first).
   (c) Fail. 4.18 mm and 53.10 mm are model arithmetic at cited
   points; neither is a dose, a measurement, a safe depth, a layer
   thickness to build, or a shielding, antenna, or transmitter
   specification. (d) Fail: β counts radians per metre, cycles per
   metre counts cycles; they differ by exactly 2π (375.45 vs
   59.75), and filing one as the other is the missing-2π slip.
   Filing the λ ranking for compression/cycles, λ₀ as λ, or any
   Q3 slip also fails. Live RF stays UNAVAILABLE until Erik
   connects a real calibrated device he owns.

Next queued advance: troubleshooting wavelength-in-medium errors,
then CoCalc grading — each verified before it is called done.

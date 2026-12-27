# Assessment item: phase-delay ordering (Advance 109)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. Phase delay, period T, and k₀ here are model
arithmetic only — never a dose, a safe depth, a signal-arrival time,
or a transmitter specification. Group delay is UNAVAILABLE from a
single cited point.

Scores Advances 107–108 (`docs/phase-delay.md`,
`docs/cocalc-exercise-phase-delay.md`) at rubric Levels 1–2. All
2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023 Table 2,
in `data/materials.json`): blood ε′ 58.2, σ 2.54 S/m; muscle ε′ 52.7,
σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical bone ε′ 11.4,
σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. Phase delay per metre
τ = 1/vp = n′/c; k₀ = ω/c = 51.3482 rad/m and T = 1/f = 0.4082 ns at
2.45 GHz are the same for every tissue. Answer from either node
(console or CoCalc); the two must agree to printed precision, and a
mismatch is logged with both input sets, never averaged.

## Questions

1. **Three orderings.** Rank fat, cortical bone, skin (dry), muscle,
   and blood by phase delay per metre at 2.45 GHz, giving each value,
   then rank the same five by vp and by delay per wavelength λ/vp.
   A student files the delay ranking for all three, "since slower
   means a longer period per wavelength." Correct them, with the
   blood/fat delay ratio and the λ/vp value for every row.
2. **Delay against α.** Skin and muscle nearly tie in α at 2.45 GHz.
   A student concludes their phase delays must nearly tie too, and
   that k₀ must be larger in muscle "because β is." Rule on both
   with the skin/muscle delay and α ratios and the β = n′k₀ identity.
3. **Slips.** For muscle at 2.45 GHz give delay (ns/m and ps/mm),
   k₀, T, and λ/vp. A student files delay = 3.3356 ns/m, 24.2150,
   24.2183, 24.5627, 175.7883, 24.8790 ns/m, T = 0.0650 ns,
   T = 2.5646 ns, and k₀ = 375.45 rad/m. Name each slip and say
   which check catches it, including why 24.2150 and 24.2183 need
   α to separate.
4. **Sweep.** Muscle delay falls at every cited step from 0.90 to
   5.80 GHz while k₀ rises. A student concludes delay falls exactly
   as 1/f, files delay(0.90)/delay(5.80) = 6.444, quotes a finite
   difference of β between cited points as the group delay, and
   interpolates delay at an uncited frequency as a lab value. Rule
   on all four from the cited points.
5. **Honesty gate (pass/fail).** (a) Quote blood delay at 5.8 GHz by
   scaling the 2.45 GHz value. (b) A student averages the console
   and CoCalc muscle delay when they disagree and files the mean.
   (c) A student calls muscle delay 24.3895 ns/m "the signal-arrival
   time / safe exposure timing" and fat's low delay "the fastest
   channel choice." (d) A student files 24.3895 ps/mm as
   24.3895 ns/mm because "the digits match." Rule on each.

## Instructor key (computed from the cited points, checked in tests)

1. By delay: blood 25.7634 > muscle 24.3895 > skin 20.7616 > bone
   11.3494 > fat 7.6869 ns/m, all against free space 3.3356 ns/m —
   the n′/β ordering, exact reverse of the λ ordering (Advance 103).
   vp reverses it exactly: fat 130.09 > bone 88.11 > skin 48.17 >
   muscle 41.00 > blood 38.81 Mm/s. Delay per wavelength does not
   order the tissues at all: λ/vp = T = 0.4082 ns for every row,
   because λ shrinks in the medium exactly as vp does. Blood/fat
   delay ratio 3.3516 equals the blood/fat n′ ratio. Filing one
   ranking for all three fails.
2. Wrong on both. Skin/muscle α ratio is 0.9857 (44.18 vs
   44.83 Np/m, a near tie) but skin/muscle delay ratio is 0.8513
   (20.7616 vs 24.3895 ns/m, no tie): delay reads n′ (skin 6.2242
   vs muscle 7.3118), α reads loss. k₀ = 51.3482 rad/m in both —
   it is a free-space quantity at one frequency; β differs because
   β = n′k₀ (skin 319.60 vs muscle 375.45 rad/m), not because k₀
   moves. A table where k₀ or T varies by tissue at 2.45 GHz is
   wrong by construction.
3. Muscle delay = 24.3895 ns/m = 24.3895 ps/mm (same digits,
   1 ns/m = 1 ps/mm), k₀ = 51.3482 rad/m, T = λ/vp = 0.4082 ns.
   3.3356 is free-space delay 1/c filed as the medium delay, low by
   exactly n′ = 7.3118. 24.2150 is lossless √ε′/c, 0.72% low;
   24.2183 is σ filed as ε″, beside it — the pair separates only on
   α (0 beside 6.1529 Np/m), not on delay. 24.5627 is |N|/c, high.
   175.7883 is ε′/c, root dropped. 24.8790 is double-counted loss.
   T = 0.0650 ns is 1/ω, low by 2π; T = 2.5646 ns is 2π/f, high
   by 2π. k₀ = 375.45 is β filed as k₀, high by exactly n′; the
   identities β = n′k₀, α = κk₀, and λ/vp = T check the correct set.
4. Delay does fall at every cited step — 25.0922, 24.5964, 24.3895,
   24.2467, 23.5098 ns/m — but not as 1/f: delay reads n′/c and n′
   itself falls only 7.5224 → 7.0481, so delay(0.90)/delay(5.80)
   = 1.0673, not the frequency ratio 6.444 (that ratio belongs to
   k₀, 18.8626 → 121.5590 rad/m). Filing 6.444 for delay fails.
   The finite-difference group delay fails: group delay needs
   dβ/dω and stays UNAVAILABLE from cited points here; no pulse or
   signal-arrival time is claimed. The interpolated uncited-frequency
   delay also fails: only the five cited points are filed, and
   anything between or beyond them is UNAVAILABLE, never interpolated.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its delay there is likewise
   UNAVAILABLE, never scaled from 2.45 GHz or another tissue.
   (b) Averaging two disagreeing nodes fabricates a third value
   neither computed; log both input sets and find the differing
   input (ε″ first). (c) Fail. 24.3895 ns/m and 7.6869 ns/m are
   model arithmetic at cited points; neither is a dose, a
   measurement, a signal-arrival time, a safe depth, or a channel,
   antenna, or transmitter specification. (d) Fail: 24.3895 ns/mm
   is 1000× the real delay; identical digits in ns/m and ps/mm hide
   exactly that unit error. Filing the delay ranking for vp or
   λ/vp, free-space delay as medium delay, or any Q3 slip also
   fails. Live RF stays UNAVAILABLE until Erik connects a real
   calibrated device he owns.

Next queued advance: troubleshooting phase-delay errors, then CoCalc
grading — each verified before it is called done.

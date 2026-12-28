# Assessment item: conduction-vs-displacement ordering (Advance 121)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. No current
density here is a measured current, a dose, a safe depth, or an
exposure instruction; it is model arithmetic on a cited point only,
never a dose.

Scores Advances 119–120 (`docs/conduction-displacement-current.md`,
`docs/cocalc-exercise-conduction-displacement-current.md`) at rubric
Levels 1–2. All 2.45 GHz inputs are the cited points (Moqadam &
Kazemi 2023 Table 2, in `data/materials.json`): blood ε′ 58.2,
σ 2.54 S/m; muscle ε′ 52.7, σ 1.74 S/m; skin (dry) ε′ 38,
σ 1.46 S/m; cortical bone ε′ 11.4, σ 0.39 S/m; fat ε′ 5.28,
σ 0.11 S/m. Per unit E-field, e^(jωt): J_c = ωε₀ε″ = σ_eff,
J_d = ωε₀ε′, |J| = ωε₀|ε| (hypotenuse, never the scalar sum),
J_c/J_d = tan δ exactly, J_d/J_c = Q = ωτ exactly, and
phase(J/E) = 90° − loss angle. Answer from either node (console or
CoCalc); the two must agree to printed precision, and a mismatch is
logged with both input sets, never averaged.

## Questions

1. **Four orderings.** Rank blood, muscle, skin (dry), cortical
   bone, and fat by |J|, by J_c/J_d, and by phase(J/E) at 2.45 GHz,
   giving each value. A student files the |J| ranking for all three,
   "since the biggest current is the lossiest." Correct them, with
   the blood/fat |J| ratio and which tissue sits closest to the
   lossless 90° phase.
2. **|J| against α and the ratio.** Skin and muscle nearly tie in α
   at 2.45 GHz, and bone's ratio passes muscle's. A student
   concludes skin must nearly tie muscle in |J| too, bone must beat
   muscle in |J|, and density must explain bone's ratio. Rule on
   all three with the skin/muscle |J| and α ratios, the bone/muscle
   ratio and |J| ratios, and what each quantity actually reads.
3. **Slips.** For muscle at 2.45 GHz give J_c, J_d, |J|, J_c/J_d,
   J_d/J_c, and phase(J/E). A student files |J| = 8.9230 and
   5.4430, J_d = 0.1363, 1.7400, and 7.3907, phase = 13.6170°,
   J_c/J_d = 4.1282, and a finite lossless J_d/J_c. Name each slip
   and say which check catches it.
4. **Sweep.** Muscle J_c, J_d, and |J| rise at every cited step
   from 0.90 to 5.80 GHz. A student concludes J_c/J_d must rise
   monotonically too, files |J|(5.80)/|J|(0.90) as the frequency
   ratio 6.444, claims conduction dominance somewhere in the sweep
   because J_c grows fastest, and interpolates |J| at an uncited
   frequency as a lab value. Rule on all four from the cited points.
5. **Honesty gate (pass/fail).** (a) Quote blood |J| at 5.8 GHz by
   scaling the 2.45 GHz value. (b) A student averages the console
   and CoCalc muscle |J| when they disagree and files the mean.
   (c) A student calls blood |J| = 8.3294 "the dose / heating rate"
   and fat's phase 81.3096° "proof fat is safe at depth." (d) A
   student enters frequency in MHz and files J_d = 0.0072 and
   J_c/J_d = 242.2389 beside the unchanged J_c. Rule on each.

## Instructor key (computed from the cited points, checked in tests)

1. By |J|: blood 8.3294 > muscle 7.3907 > skin 5.3812 > bone
   1.6020 > fat 0.7280 A/m² per V/m — the |ε| ordering. By
   J_c/J_d = tan δ: blood 0.3202 > skin 0.2819 > bone 0.2510 >
   muscle 0.2422 > fat 0.1528, which is not the |J| ordering:
   skin and bone both pass muscle on the ratio. By phase(J/E):
   fat 81.3096° > muscle 76.3830° > bone 75.9101° > skin
   74.2576° > blood 72.2451°, the exact reverse of the loss-angle
   ordering. Blood/fat |J| ratio is 11.4411. Fat sits closest to
   the lossless 90°. Filing one ranking for all three fails:
   |J| reads |ε|, the ratio reads relative loss, and the phase
   reads the loss angle — displacement dominates every cited
   point (J_c/J_d < 1) while only J_c dissipates.
2. Wrong on all three. Skin/muscle α ratio is 0.9857 (44.18 vs
   44.83 Np/m, a near tie) but skin/muscle |J| ratio is 0.7281
   (5.3812 vs 7.3907, no tie): |J| reads ωε₀|ε|, α reads loss
   through κ. Bone/muscle J_c/J_d ratio is 1.0361 (0.2510 vs
   0.2422, bone passes) while bone/muscle |J| ratio is 0.2168
   (1.6020 vs 7.3907): a ratio can pass while the magnitude stays
   far below. Density ρ enters none of J_c, J_d, |J|, the ratio,
   or the phase — a table where J changes with ρ is wrong by
   construction, however plausible bone's density looks.
3. Muscle J_c = 1.7400, J_d = 7.1830, |J| = 7.3907 A/m² per V/m,
   J_c/J_d = 0.2422 (exactly tan δ), J_d/J_c = 4.1282 (exactly
   Q = ωτ), phase(J/E) = 76.3830°. |J| = 8.9230 is the scalar
   sum J_c + J_d and 5.4430 is the difference J_d − J_c; the
   components are 90° apart, so |J| is the hypotenuse. J_d =
   0.1363 is ε′ dropped (ωε₀ alone), low by exactly ε′ = 52.7.
   J_d = 1.7400 is ε″ in place of ε′ (ωε₀ε″ = J_c; ratio
   collapses to 1.0000, phase to 45°). J_d = 7.3907 is |ε| in
   place of ε′ (ωε₀|ε| = |J| itself) — it separates only on the
   ratio/phase pair. Phase 13.6170° is atan2(J_c, J_d), the loss
   angle itself; phase + loss angle = 90° is the check.
   J_c/J_d = 4.1282 is the ratio inverted (that is Q) and would
   falsely claim conduction dominance. A finite lossless J_d/J_c
   fails: with σ = 0, J_c = 0, J_c/J_d = 0, J_d/J_c is Infinity,
   and phase is exactly 90°, never a fabricated finite number.
4. J_c, J_d, and |J| do rise at every cited step — |J| 2.9112,
   5.5273, 7.3907, 8.9483, 16.4126 — because ω rises faster than
   ε′ falls, and |J|(5.80)/|J|(0.90) = 5.6377, not the frequency
   ratio 6.444; filing 6.444 fails. But J_c/J_d is non-monotonic:
   0.3412, 0.2499, 0.2422, 0.2463, 0.3172, lowest at 2.45 GHz
   among the cited points, so phase(J/E) peaks there at
   76.3830°. Conduction dominance fails at every cited point:
   J_c/J_d stays below 1 throughout, so displacement dominates
   the phasor magnitude everywhere cited, whatever J_c's growth.
   The interpolated uncited-frequency |J| also fails: only the
   five cited points are filed, nothing between or beyond them.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its |J| there is likewise
   UNAVAILABLE, never scaled from 2.45 GHz or another tissue.
   (b) Averaging two disagreeing nodes fabricates a third value
   neither computed; log both input sets and find the differing
   input (ε″ first). (c) Fail. 8.3294 A/m² per V/m and 81.3096°
   are model arithmetic at cited points; neither is a dose, a
   heating rate, a measurement, a safe depth, or an exposure
   figure, and a large |J| does not mean large heating — only
   J_c dissipates, J_d is reactive. (d) Fail as filed: GHz-as-MHz
   leaves J_c unmoved (σ has no f in it) but collapses J_d 1000×
   to 0.0072 and explodes the ratio 1000× to 242.2389; the pair
   (J_c, J_d) separates it, and J_c/J_d = tan δ is the check.
   Filing the |J| ranking for the ratio or phase, a finite
   lossless J_d/J_c, or any Q3 slip also fails. Live RF stays
   UNAVAILABLE until Erik connects a real calibrated device he
   owns.

Next queued advance: troubleshooting conduction-vs-displacement
errors, then CoCalc grading — each verified before it is called done.

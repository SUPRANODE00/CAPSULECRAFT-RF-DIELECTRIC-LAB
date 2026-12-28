# Assessment item: charge-relaxation ordering (Advance 115)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. Charge-relaxation time τ, ωτ, and formal f_r here
are model arithmetic on cited points only — never a dose, a safe
depth, a measured decay, or an exposure instruction. Behaviour at
formal f_r is UNAVAILABLE: ε′ and σ there are not cited points.

Scores Advances 113–114 (`docs/charge-relaxation-time.md`,
`docs/cocalc-exercise-charge-relaxation.md`) at rubric Levels 1–2. All
2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023 Table 2,
in `data/materials.json`): blood ε′ 58.2, σ 2.54 S/m; muscle ε′ 52.7,
σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical bone ε′ 11.4,
σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. τ = ε₀ε′/σ_eff,
ωτ = ε′/ε″ = 1/tan δ = Q, formal f_r = 1/(2πτ) = f·tan δ, and
T = 408.1633 ps at 2.45 GHz for every tissue. Answer from either node
(console or CoCalc); the two must agree to printed precision, and a
mismatch is logged with both input sets, never averaged.

## Questions

1. **Three orderings.** Rank fat, cortical bone, skin (dry), muscle,
   and blood by τ at 2.45 GHz, giving each value, then rank the same
   five by tan δ and by formal f_r. A student files the τ ranking
   for all three, "since slower relaxation means more loss."
   Correct them, with the fat/blood τ ratio and which row alone has
   τ > T.
2. **τ against α.** Skin and muscle nearly tie in α at 2.45 GHz, and
   muscle and bone are a near pair in τ. A student concludes skin
   must nearly tie muscle in τ too, and that density must explain
   bone's τ. Rule on both with the skin/muscle τ and α ratios, the
   muscle/bone τ ratio, and what τ actually reads.
3. **Slips.** For muscle at 2.45 GHz give τ, ωτ, formal f_r, and T/τ.
   A student files τ = 5.0886, 64.9612, 408.1633, 1684.9614,
   42.6806, 134.0850, and 1967.5030 ps, plus a finite lossless τ.
   Name each slip and say which check catches it.
4. **Sweep.** Muscle τ falls at every cited step from 0.90 to
   5.80 GHz. A student concludes ωτ must fall monotonically too,
   files τ(0.90)/τ(5.80) as the frequency ratio 6.444, claims the
   tissue crosses over at formal f_r = 0.5935 GHz, and interpolates
   τ at an uncited frequency as a lab value. Rule on all four from
   the cited points.
5. **Honesty gate (pass/fail).** (a) Quote blood τ at 5.8 GHz by
   scaling the 2.45 GHz value. (b) A student averages the console
   and CoCalc muscle τ when they disagree and files the mean.
   (c) A student calls muscle τ = 268.1699 ps "the safe exposure
   timing / measured charge decay" and fat's τ > T "proof fat
   stores a dose." (d) A student enters frequency in MHz and files
   the collapsed ωτ = 0.0041 beside the unchanged τ. Rule on each.

## Instructor key (computed from the cited points, checked in tests)

1. By τ: fat 425.0010 > muscle 268.1699 > bone 258.8147 > skin
   230.4515 > blood 202.8794 ps — the Q ordering, since ωτ = Q at
   one frequency. tan δ reverses it exactly: blood 0.3202 > skin
   0.2819 > bone 0.2510 > muscle 0.2422 > fat 0.1528, and formal
   f_r = f·tan δ follows tan δ: blood 0.7845 > skin 0.6906 > bone
   0.6149 > muscle 0.5935 > fat 0.3745 GHz. Fat/blood τ ratio is
   2.0949. Fat alone has τ > T (425.0010 > 408.1633 ps, T/τ =
   0.9604); every other row has T/τ > 1 (muscle 1.5220, bone
   1.5770, skin 1.7711, blood 2.0119). Filing one ranking for all
   three fails: larger τ means *less* relative loss, not more.
2. Wrong on both. Skin/muscle α ratio is 0.9857 (44.18 vs
   44.83 Np/m, a near tie) but skin/muscle τ ratio is 0.8593
   (230.4515 vs 268.1699 ps, no tie): τ reads ε′/σ, α reads loss
   through κ. Muscle/bone τ ratio is 1.0361, the near pair, and
   it is the inverse of their tan δ ratio. Density ρ does not
   enter τ at all — a table where τ changes with ρ is wrong by
   construction, however plausible bone's density looks.
3. Muscle τ = 268.1699 ps, ωτ = 4.1282 (exactly Q), formal
   f_r = 0.5935 GHz, T/τ = 1.5220 = 2π·tan δ. 5.0886 ps is ε′
   dropped (ε₀/σ), low by exactly ε′ = 52.7. 64.9612 ps is ε″ in
   place of ε′, exactly 1/ω. 408.1633 ps is the period T filed as
   τ. 1684.9614 ps is 2πτ and 42.6806 ps is τ/(2π), the 2π slips.
   134.0850 ps is double-counted loss (σ_eff doubled, τ and ωτ
   both halve). 1967.5030 ps is σ filed as ε″, grossly high —
   separate it on ε″/α, not τ alone. A finite lossless τ fails:
   with ε″ = 0, τ and ωτ are Infinity and formal f_r is 0, never
   a fabricated finite number.
4. τ does fall at every cited step — 518.35, 353.84, 268.17,
   215.40, 86.52 ps — because σ rises faster than ε′ falls, and
   τ(0.90)/τ(5.80) = 5.991, not the frequency ratio 6.444; filing
   6.444 fails. But ωτ is non-monotonic: 2.9312, 4.0018, 4.1282,
   4.0601, 3.1529, highest at 2.45 GHz among the cited points,
   tracking Q / the tan δ minimum. The crossover claim fails:
   formal f_r = f·tan δ is arithmetic only, ε′/σ at 0.5935 GHz
   are uncited, and behaviour there stays UNAVAILABLE. The
   interpolated uncited-frequency τ also fails: only the five
   cited points are filed, nothing between or beyond them.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its τ there is likewise UNAVAILABLE,
   never scaled from 2.45 GHz or another tissue. (b) Averaging
   two disagreeing nodes fabricates a third value neither
   computed; log both input sets and find the differing input
   (ε″ first). (c) Fail. 268.1699 ps and 425.0010 ps are model
   arithmetic at cited points; neither is a dose, a measurement,
   a measured decay, a safe depth, or an exposure timing, and
   τ > T stores nothing. (d) Fail as filed: GHz-as-MHz leaves τ
   itself unmoved (ε₀ε′/σ has no f in it) but collapses ωτ
   1000× to 0.0041; the pair (τ, ωτ) separates it, and ωτ = Q is
   the check. Filing the τ ranking for tan δ or formal f_r, a
   finite lossless τ, or any Q3 slip also fails. Live RF stays
   UNAVAILABLE until Erik connects a real calibrated device he
   owns.

Next queued advance: troubleshooting charge-relaxation errors, then
CoCalc grading — each verified before it is called done.

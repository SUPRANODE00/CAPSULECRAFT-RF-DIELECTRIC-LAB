# Assessment item: intrinsic-impedance ordering (Advance 73)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Scores Advances 71–72 (`docs/intrinsic-impedance.md`,
`docs/cocalc-exercise-intrinsic-impedance.md`) at rubric Levels 1–2.
All 2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023
Table 2, in `data/materials.json`): blood ε′ 58.2, σ 2.54 S/m;
muscle ε′ 52.7, σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical
bone ε′ 11.4, σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. Homogeneous
plane-wave model at one cited frequency point at a time — no
layering, geometry, or near-field. η = η₀/√ε under the `e^(jωt)`
convention, μr = 1, ε = ε′ − jε″ with ε″ = σ/(ωε₀) and the tan δ
input left 0 for published σ; state the convention with any phase.
Answer from either node (console or CoCalc); the two must agree to
printed precision, and a mismatch is logged with both input sets,
never averaged.

## Questions

1. **Two parts, two orderings.** Rank the five cited tissues by |η|
   and by ∠η at 2.45 GHz, giving each value. A student ranks ∠η in
   the |η| order, "since both measure how strong η is." Correct
   them, and give the fat/blood |η| ratio.
2. **Bone/muscle swap, and Im(η).** Bone beats muscle on |η| by
   more than 2× and also on ∠η, yet muscle beats bone on |ε| by
   more than 4×. Explain with |η| ∝ 1/√|ε| and ∠η = −∠ε/2, and
   give the bone/muscle tan δ ratio. A student ranks tissues by
   Im(η) alone and calls bone "the most lossy." Rule on that.
3. **Scalar sum, lossless, sign flip.** For muscle at 2.45 GHz give
   η, |η|, and ∠η. A student files |η| 56.86 Ω, η = 51.90 + j0 Ω,
   and ∠η −6.81° with the same Re + j·Im parts. Name each slip.
4. **Sweep direction.** Muscle |η| across the cited points is 49.41
   (0.90 GHz), 50.71 (1.80), 51.16 (2.45), 51.45 (3.00), 52.82
   (5.80) Ω; ∠η is +9.42°, +7.02°, +6.81°, +6.92°, +8.80°. A
   student says ∠η must rise monotonically because |η| does, and
   quotes a ∠η minimum at an uncited frequency near 2.45 GHz.
   Rule on both.
5. **Honesty gate (pass/fail).** (a) Quote blood η at 5.8 GHz by
   scaling its 2.45 GHz point. (b) A student calls fat |η| 163.01 Ω
   "the safest tissue, so it is the safe depth / shielding choice."
   Rule on both. (c) A student averages +6.81° and −6.81° from the
   two time conventions and files ∠η 0°. Name the slip.

## Instructor key (computed from the cited points, checked in tests)

1. By |η|: fat 163.01 > cortical bone 109.89 > skin (dry) 59.96 >
   muscle 51.16 > blood 48.19 Ω — the exact reverse of the |ε|
   ordering (Advance 65), because |η| = η₀/√|ε|. By ∠η: blood
   +8.88° > skin +7.87° > bone +7.04° > muscle +6.81° > fat
   +4.35° — the tan δ ordering, because ∠η = −∠ε/2 measures the
   ε″/ε′ balance, not the size of η. Ranking ∠η with |η| fails
   this item. Fat/blood |η| ratio = 163.01/48.19 = 3.3825, the
   same number as the blood/fat |γ| ratio (Advance 61), since
   |γ| = ωμ/|η| at one frequency.
2. Not an error, and Im(η) alone is not a loss ranking. |η| tracks
   1/√|ε| (bone |ε| 11.75 ≪ muscle 54.22, so bone |η| is larger),
   while ∠η tracks tan δ = ε″/ε′: bone 0.2510 > muscle 0.2422,
   ratio 1.0361, so bone's ∠η (+7.04°) exceeds muscle's (+6.81°).
   Im(η) = |η|·sin(∠η) mixes both: bone 13.48 Ω > fat 12.35 >
   skin 8.21 > blood 7.44 > muscle 6.07 Ω — bone leads only
   because its |η| is large, while blood, the highest tan δ, sits
   fourth. Calling bone most lossy from Im(η) fails; loss balance
   is tan δ / ∠η, magnitude is |η|.
3. Muscle η = 50.80 + j6.07 Ω, |η| = √(Re² + Im²) = 51.16 Ω,
   ∠η = +6.81°. 56.86 Ω is the scalar sum Re + Im filed as |η|;
   η is complex and its parts are never added as scalars.
   51.90 + j0 Ω is the lossless η₀/√ε′ — overstates |η| by 0.73 Ω
   and drops the phase; σ filed as ε″ gives the near-lossless
   look-alike 51.87 + j0.86 Ω, ∠η +0.95°. −6.81° with Re + j·Im
   parts as above is the sign-flipped phase — opposite time
   convention or a dropped minus; under `e^(jωt)` passive loss
   gives ∠η positive. Identities η·N = η₀, ∠η = −∠ε/2, and
   ∠η = 90° − ∠γ check the correct pair. Double-counted loss
   (tan δ left non-zero on top of published σ) gives |η| 49.23 Ω,
   ∠η +12.92° and also fails.
4. Wrong on both. |η| rises at every cited step (ε′ falls), but
   ∠η is non-monotonic across the cited points — smallest +6.81°
   at 2.45 GHz **among the cited points**, mirroring the tan δ
   minimum there (Advance 47); Im(η) likewise dips to 6.07 Ω
   there. Each row is its own cited point; nothing between rows
   is interpolated, and no ∠η minimum at any uncited frequency
   may be quoted.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its η, |η|, and ∠η there are likewise
   UNAVAILABLE — never scaled from 2.45 GHz or another tissue.
   (b) Fail. 163.01 Ω is a model magnitude at one cited point; it
   is never a dose, not a measurement, and not a safe-depth,
   shielding, antenna, or transmitter specification. (c) Averaging
   phases across time conventions fabricates 0°; under `e^(jωt)`
   ∠η is +6.81°, under `e^(−jωt)` it conjugates to −6.81°, and
   the convention is stated, never averaged away. Filing scalar
   sum 56.86 Ω as |η|, lossless 51.90 + j0 Ω as η, or double-count
   49.23 Ω/+12.92° also fails. Live RF stays UNAVAILABLE until
   Erik connects a real calibrated device he owns.

Next queued advance: troubleshooting intrinsic-impedance errors,
then CoCalc grading — each verified before it is called done.

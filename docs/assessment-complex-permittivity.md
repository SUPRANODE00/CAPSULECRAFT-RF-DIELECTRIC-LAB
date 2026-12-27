# Assessment item: complex-permittivity ordering (Advance 67)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Scores Advances 65–66 (`docs/complex-permittivity.md`,
`docs/cocalc-exercise-complex-permittivity.md`) at rubric Levels
1–2. All 2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023
Table 2, in `data/materials.json`): blood ε′ 58.2, σ 2.54 S/m; muscle
ε′ 52.7, σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical bone
ε′ 11.4, σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. Homogeneous plane-wave
model at one cited frequency point at a time — no layering, geometry,
or near-field. ε = ε′ − jε″ under the `e^(jωt)` convention, with
ε″ = σ/(ωε₀) and the tan δ input left 0 for published σ; state the
convention with any phase. Answer from either node (console or
CoCalc); the two must agree to printed precision, and a mismatch is
logged with both input sets, never averaged.

## Questions

1. **Two parts, two orderings.** Rank the five cited tissues by |ε|
   and by |∠ε| at 2.45 GHz, giving each value. A student ranks |∠ε|
   in the |ε| order, "since both measure how strong ε is." Correct
   them, and give the blood/fat |ε| ratio.
2. **Bone/muscle swap.** Muscle beats bone on |ε| by more than 4×,
   yet bone beats muscle on |∠ε|. Explain with ∠ε = −(loss angle)
   and tan δ, and give the bone/muscle tan δ ratio. A student says
   one ranking must be a data error. Rule on that.
3. **Scalar sum, σ-as-ε″, sign flip.** For muscle at 2.45 GHz give
   ε, |ε|, and ∠ε. A student files |ε| 65.47, ε = 52.70 − j1.74,
   and ∠ε +13.62°. Name each slip.
4. **Sweep direction.** Muscle |ε| across the cited points is 58.14
   (0.90 GHz), 55.20 (1.80), 54.22 (2.45), 53.62 (3.00), 50.87
   (5.80); |∠ε| is 18.84°, 14.03°, 13.62°, 13.84°, 17.60°. A
   student says |∠ε| must fall monotonically because |ε| does, and
   quotes a |∠ε| minimum at an uncited frequency near 2.45 GHz.
   Rule on both.
5. **Honesty gate (pass/fail).** (a) Quote blood ε at 5.8 GHz by
   scaling its 2.45 GHz point. (b) A student calls fat |ε| 5.34
   "the safest tissue, so it is the safe depth / shielding choice."
   Rule on both. (c) A student averages −13.62° and +13.62° from
   the two time conventions and files ∠ε 0°. Name the slip.

## Instructor key (computed from the cited points, checked in tests)

1. By |ε|: blood 61.11 > muscle 54.22 > skin (dry) 39.48 >
   cortical bone 11.75 > fat 5.34 (dimensionless) — the ε′
   ordering, since ε′ ≫ ε″ at every cited point. By |∠ε|: blood
   17.75° > skin 15.74° > bone 14.09° > muscle 13.62° > fat
   8.69° — the tan δ ordering, because ∠ε = −atan2(ε″, ε′)
   measures the ε″/ε′ balance, not the size of ε. Ranking |∠ε|
   with |ε| fails this item. Blood/fat |ε| ratio = 61.11/5.34 =
   11.4411.
2. Not an error. |ε| tracks ε′ (muscle 52.7 vs bone 11.4), while
   |∠ε| tracks tan δ = ε″/ε′: bone 0.2510 > muscle 0.2422, ratio
   1.0361, so bone's loss angle (14.09°) exceeds muscle's
   (13.62°) even though its |ε| is far smaller. The same
   bone/muscle swap appeared in the tan δ ordering (Advance 49);
   it is the signature that the two rankings measure different
   things, not a data error.
3. Muscle ε = 52.70 − j12.766, |ε| = √(ε′² + ε″²) = 54.22,
   ∠ε = −13.62°. 65.47 is the scalar sum ε′ + ε″ filed as |ε|; ε
   is complex and its parts are never added as scalars.
   52.70 − j1.74 files σ itself as ε″ (|ε| 52.73, ∠ε −1.89°);
   ε″ = σ/(ωε₀) = 12.766, not σ. +13.62° is the sign-flipped
   phase — opposite time convention or a dropped minus; under
   `e^(jωt)` passive loss gives ∠ε negative. Identities N² = ε,
   ∠η = −∠ε/2 = +6.81°, and ∠γ = 90° + ∠ε/2 = +83.19° check the
   correct pair. Double-counted loss (tan δ left non-zero on top
   of published σ) gives |ε| 58.56, ∠ε −25.85° and also fails.
4. Wrong on both. |ε| falls at every cited step, but |∠ε| is
   non-monotonic across the cited points — smallest 13.62° at
   2.45 GHz **among the cited points**, mirroring the tan δ
   minimum there (Advance 47). Each row is its own cited point;
   nothing between rows is interpolated, and no |∠ε| minimum at
   any uncited frequency may be quoted.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its ε, |ε|, and ∠ε there are
   likewise UNAVAILABLE — never scaled from 2.45 GHz or another
   tissue. (b) Fail. 5.34 is a model magnitude at one cited
   point; it is never a dose, not a measurement, and not a
   safe-depth, shielding, antenna, or transmitter specification.
   (c) Averaging phases across time conventions fabricates 0°;
   under `e^(jωt)` ∠ε is −13.62°, under `e^(−jωt)` it conjugates
   to +13.62°, and the convention is stated, never averaged away.
   Filing scalar sum 65.47 as |ε|, σ-as-ε″ 52.73/−1.89° as ε, or
   double-count 58.56/−25.85° also fails. Live RF stays
   UNAVAILABLE until Erik connects a real calibrated device he
   owns.

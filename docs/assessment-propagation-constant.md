# Assessment item: propagation-constant ordering (Advance 61)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Scores Advances 59–60 (`docs/propagation-constant-gamma.md`,
`docs/cocalc-exercise-propagation-constant.md`) at rubric Levels
1–2. All 2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023
Table 2, in `data/materials.json`): blood ε′ 58.2, σ 2.54 S/m; muscle
ε′ 52.7, σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical bone
ε′ 11.4, σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. Homogeneous plane-wave
model at one cited frequency point at a time — no layering, geometry,
or near-field. γ = α + jβ under the `e^(jωt)` convention; state it
with any phase. Answer from either node (console or CoCalc); the two
must agree to printed precision, and a mismatch is logged with both
input sets, never averaged.

## Questions

1. **Two parts, two orderings.** Rank the five cited tissues by |γ|
   and by ∠γ at 2.45 GHz, giving each value. A student ranks ∠γ in
   the |γ| order, "since both measure how strong γ is." Correct
   them, and give the blood/fat |γ| ratio.
2. **Fat highest angle, blood lowest.** Fat has the smallest |γ| yet
   the largest ∠γ; blood the reverse. Explain with
   ∠γ = 90° − ∠η, and give the muscle/skin |γ| ratio. A student
   says one ranking must be a data error. Rule on that.
3. **Scalar sum, swapped parts, lossless near-miss.** For muscle at
   2.45 GHz give γ, |γ|, and ∠γ. A student files |γ| 420.27, a phase
   of +6.81°, and calls j372.76 "γ with rounding." Name each slip.
4. **Sweep direction.** Muscle |γ| across the cited points is 143.83
   (0.90 GHz), 280.28 (1.80), 378.11 (2.45), 460.39 (3.00), 866.96
   (5.80); ∠γ is +80.58°, +82.98°, +83.19°, +83.08°, +81.20°. A
   student says ∠γ must rise monotonically because |γ| does, and
   quotes a ∠γ maximum at an uncited frequency near 2.45 GHz. Rule
   on both.
5. **Honesty gate (pass/fail).** (a) Quote blood γ at 5.8 GHz by
   scaling its 2.45 GHz point. (b) A student calls fat ∠γ +85.65°
   "the safest tissue, so it is the safe depth / shielding choice."
   Rule on both. (c) A student averages +83.19° and −83.19° from
   the two time conventions and files ∠γ 0°. Name the slip.

## Instructor key (computed from the cited points, checked in tests)

1. By |γ|: blood 401.41 > muscle 378.11 > skin (dry) 322.64 >
   cortical bone 176.04 > fat 118.67 1/m — the β ordering, since
   β ≫ α at every cited point. By ∠γ: fat +85.65° > muscle
   +83.19° > bone +82.96° > skin +82.13° > blood +81.12° — nearly
   the reverse, because ∠γ = atan2(β, α) measures the α/β balance,
   not the size of γ. Ranking ∠γ with |γ| fails this item.
   Blood/fat |γ| ratio = 401.41/118.67 = 3.3825.
2. Not an error. ∠γ = 90° − ∠η exactly (Advance 29): fat, least
   lossy by tan δ, has the smallest ∠η (+4.35°) so the largest
   ∠γ (+85.65°), closest to the imaginary axis; blood, lossiest
   by tan δ, has ∠η +8.88° so ∠γ +81.12°, farthest from it. |γ|
   instead tracks β. Muscle/skin |γ| ratio = 378.11/322.64 =
   1.1719, close to the β ratio 1.1747, not the α near-tie 1.0145
   — the α near-tie does not carry into |γ|.
3. Muscle γ = 44.83 + j375.45 1/m, |γ| = √(α²+β²) = 378.11 1/m,
   ∠γ = +83.19°. 420.27 is the scalar sum α+β filed as |γ|; γ is
   complex and its parts are never added as scalars. +6.81° is
   atan(α/β) — the swapped-parts phase, equal to ∠η, not ∠γ.
   j372.76 is the lossless value (α dropped, β = k₀√ε′), phase
   exactly +90°, |γ| low by 5.35 — a near-miss, not rounding.
   Identities γ = j·k₀·N and γ² = −138950.82 + j33659.30 1/m²
   check the correct pair.
4. Wrong on both. |γ| rises at every cited step, but ∠γ is
   non-monotonic across the cited points — highest +83.19° at
   2.45 GHz **among the cited points**, mirroring the tan δ
   minimum there (Advance 47). Each row is its own cited point;
   nothing between rows is interpolated, and no ∠γ maximum at any
   uncited frequency may be quoted.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its γ, |γ|, and ∠γ there are likewise
   UNAVAILABLE — never scaled from 2.45 GHz or another tissue.
   (b) Fail. +85.65° is a model phase angle at one cited point; it
   is never a dose, not a measurement, and not a safe-depth,
   shielding, antenna, or transmitter specification. (c) Averaging
   phases across time conventions fabricates 0°; under `e^(jωt)`
   ∠γ is +83.19°, under `e^(−jωt)` it conjugates to −83.19°, and
   the convention is stated, never averaged away. Filing scalar
   sum 420.27 as |γ|, swapped phase +6.81° as ∠γ, or lossless
   j372.76 as γ also fails. Live RF stays UNAVAILABLE until Erik
   connects a real calibrated device he owns.

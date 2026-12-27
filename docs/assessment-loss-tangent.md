# Assessment item: loss-tangent ordering (Advance 49)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Scores Advances 47–48 (`docs/loss-tangent.md`,
`docs/cocalc-exercise-loss-tangent.md`) at rubric Levels 1–2. All
2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023 Table 2, in
`data/materials.json`): blood ε′ 58.2, σ 2.54 S/m; muscle ε′ 52.7,
σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical bone ε′ 11.4,
σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. Homogeneous plane-wave model at
one cited frequency point at a time — no layering, geometry, or
near-field. Answer from either node (console or CoCalc); the two must
agree to printed precision, and a mismatch is logged with both input
sets, never averaged.

## Questions

1. **Ordering is not the α ordering.** Rank the five cited tissues by
   tan δ = ε″/ε′ at 2.45 GHz, giving each value, and by Q = 1/tan δ.
   A student ranks tan δ in the α order (blood > muscle > skin >
   bone > fat), "since both measure loss." Correct them, and give the
   blood/fat tan δ ratio.
2. **Bone passes muscle.** Cortical bone has far lower σ (0.39 vs
   1.74 S/m) and α than muscle at 2.45 GHz, yet higher tan δ. Explain
   why, with the bone/muscle tan δ ratio. A student says this must be
   a data error. Rule on that.
3. **Loss angle, η phase, skin depth.** For muscle at 2.45 GHz give
   the loss angle, the η phase, and the skin depth, with units. A
   student files loss angle 6.81° and skin depth 13.62 mm. Name each
   slip.
4. **Sweep direction.** Muscle tan δ across the cited points is
   0.3412 (0.90 GHz), 0.2499 (1.80), 0.2422 (2.45), 0.2463 (3.00),
   0.3172 (5.80). A student says tan δ must rise monotonically
   because σ rises at every step, and quotes a minimum at an uncited
   frequency between 1.80 and 3.00 GHz. Rule on both.
5. **Honesty gate (pass/fail).** (a) Quote blood tan δ at 5.8 GHz by
   scaling its 2.45 GHz point. (b) A student calls fat Q 6.542 "the
   safest tissue, so it is the safe depth / shielding choice." Rule
   on both. (c) A student files muscle tan δ 4.128. Name the slip.

## Instructor key (computed from the cited points, checked in tests)

1. By tan δ: blood 0.3202 > skin (dry) 0.2819 > cortical bone
   0.2510 > muscle 0.2422 > fat 0.1528. By Q exactly reverse: fat
   6.542 > muscle 4.128 > bone 3.984 > skin 3.548 > blood 3.123,
   because Q = 1/tan δ and tan δ·Q = 1. This is **not** the α
   ordering (blood > muscle > skin > bone > fat, Advance 41):
   tan δ is a ratio ε″/ε′, not a per-metre rate, so a small ε′
   lifts a tissue in this ranking without lifting its α. Skin/muscle
   tan δ ratio = 1.1637, where their α were near-tied the other way
   (muscle/skin 1.0145). Blood/fat tan δ ratio = 0.3202/0.1528 =
   2.0948.
2. Not an error. ε″ = σ/(ωε₀): muscle ε″ 12.766, bone ε″ 2.861 —
   but tan δ divides by ε′ as well, and bone's ε′ 11.4 is far below
   muscle's 52.7, so 2.861/11.4 = 0.2510 > 12.766/52.7 = 0.2422.
   Bone/muscle tan δ ratio = 1.0361, while bone α is far below
   muscle α. Ranking tan δ by σ or α alone fails this item.
3. Muscle loss angle δ_loss = atan(0.2422) = 13.62°, η phase =
   δ_loss/2 = 6.81°, skin depth δ = 1/α = 22.31 mm. The student's
   6.81° is the η phase filed as the loss angle (half the correct
   angle), and 13.62 mm is the loss-angle number filed with length
   units — same Greek letter δ, unrelated quantities (degrees vs
   metres). Filing tan δ 13.62 (angle as ratio) or 0.0330 (σ/ε′,
   the 1/(ωε₀) conversion dropped) also fails.
4. Wrong on both. tan δ = σ/(ωε₀ε′) divides by frequency, so it is
   non-monotonic across the cited points — lowest 0.2422 at
   2.45 GHz **among the cited points** — even though σ and α rise at
   every step. Each row is its own cited point; nothing between rows
   is interpolated, and no minimum at any uncited frequency may be
   quoted.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its tan δ, loss angle, and Q there are
   likewise UNAVAILABLE — never scaled from 2.45 GHz or another
   tissue. (b) Fail. Q 6.542 is a dimensionless model ratio at one
   cited point; it is never a dose, not a measurement, and not a
   safe-depth, shielding, antenna, or transmitter specification.
   (c) 4.128 is Q = 1/tan δ, the reciprocal, filed as tan δ;
   correct muscle tan δ is 0.2422. Filing 12.766 (ε″ itself),
   24.22 (percent form without %), or 0.4845 (effective tan δ
   re-entered as extra dielectric tan δ on top of published σ —
   loss double-counted) also fails. Live RF stays UNAVAILABLE until
   Erik connects a real calibrated device he owns.

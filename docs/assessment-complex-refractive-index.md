# Assessment item: complex-refractive-index ordering (Advance 55)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Scores Advances 53–54 (`docs/complex-refractive-index.md`,
`docs/cocalc-exercise-complex-refractive-index.md`) at rubric Levels
1–2. All 2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023
Table 2, in `data/materials.json`): blood ε′ 58.2, σ 2.54 S/m; muscle
ε′ 52.7, σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical bone
ε′ 11.4, σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. Homogeneous plane-wave
model at one cited frequency point at a time — no layering, geometry,
or near-field. Answer from either node (console or CoCalc); the two
must agree to printed precision, and a mismatch is logged with both
input sets, never averaged.

## Questions

1. **Two parts, two orderings.** Rank the five cited tissues by n′
   and by κ at 2.45 GHz, giving each value. A student ranks κ in the
   tan δ order (blood > skin > bone > muscle > fat), "since κ is the
   loss part." Correct them, and give the blood/fat n′ ratio.
2. **Muscle passes skin on κ only.** Skin has higher tan δ than muscle
   (0.2819 vs 0.2422), yet lower κ. Explain why, with the muscle/skin
   κ ratio. A student says one of the two rankings must be a data
   error. Rule on that.
3. **κ/n′, |N|, and the lossless near-miss.** For muscle at 2.45 GHz
   give κ/n′, |N|, and √ε′, and state which is n′. A student files
   n′ 7.3637, κ/n′ 0.1211, and calls √ε′ 7.2595 "n′ with rounding."
   Name each slip.
4. **Sweep direction.** Muscle n′ across the cited points is 7.5224
   (0.90 GHz), 7.3738 (1.80), 7.3118 (2.45), 7.2690 (3.00), 7.0481
   (5.80); κ is 1.2479, 0.9074, 0.8730, 0.8820, 1.0909. A student
   says κ must fall monotonically because n′ does, and quotes a κ
   minimum at an uncited frequency near 2.45 GHz. Rule on both.
5. **Honesty gate (pass/fail).** (a) Quote blood n′ and κ at 5.8 GHz
   by scaling its 2.45 GHz point. (b) A student calls fat n′ 2.3045
   "the safest tissue, so it is the safe depth / shielding choice."
   Rule on both. (c) A student files muscle κ 0 (lossless) at
   2.45 GHz. Name the slip.

## Instructor key (computed from the cited points, checked in tests)

1. By n′: blood 7.7237 > muscle 7.3118 > skin (dry) 6.2242 >
   cortical bone 3.4025 > fat 2.3045 — the β / slowing-factor
   ordering, since n′ = β/k₀. By κ: blood 1.2064 > muscle 0.8730 >
   skin 0.8605 > bone 0.4205 > fat 0.1751 — the α ordering, since
   κ = α/k₀. This is **not** the tan δ ordering (blood > skin >
   bone > muscle > fat, Advance 49): κ is a per-wavelength rate
   scaled by k₀, not the ratio ε″/ε′, so a small ε′ lifts a tissue
   in the tan δ ranking without lifting its κ. Blood/fat n′ ratio =
   7.7237/2.3045 = 3.3516.
2. Not an error. κ follows α, and muscle α exceeds skin α at
   2.45 GHz (near-tied, muscle/skin κ ratio = 0.8730/0.8605 =
   1.0145, the same near-tie as α), while tan δ = ε″/ε′ divides by
   ε′ as well and skin's ε′ 38 is below muscle's 52.7, lifting skin
   in that ranking only. Both rankings are correct; ranking κ by
   tan δ alone fails this item.
3. Muscle κ/n′ = 0.8730/7.3118 = 0.1194 = tan(δ_loss/2), |N| =
   √(n′² + κ²) = 7.3637, √ε′ = 7.2595, and n′ itself is 7.3118.
   The student's 7.3637 is |N| filed as n′ — |N| is neither part.
   0.1211 is tan δ/2 filed as κ/n′; the exact relation is
   tan(δ_loss/2) = 0.1194, and the pair must not be merged.
   √ε′ 7.2595 is the lossless value (κ forced to 0), 0.0523 below
   n′ — a near-miss, not rounding. Identities n′² − κ² = ε′ and
   2n′κ = ε″ check the correct pair.
4. Wrong on both. n′ falls at every cited step, but κ is
   non-monotonic across the cited points — lowest 0.8730 at
   2.45 GHz **among the cited points** — because κ = α/k₀ and α
   rises slower than frequency below 2.45 GHz and faster above it.
   Each row is its own cited point; nothing between rows is
   interpolated, and no κ minimum at any uncited frequency may be
   quoted.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its n′, κ, and |N| there are likewise
   UNAVAILABLE — never scaled from 2.45 GHz or another tissue.
   (b) Fail. n′ 2.3045 is a dimensionless model ratio at one cited
   point; it is never a dose, not a measurement, and not a
   safe-depth, shielding, antenna, or transmitter specification.
   (c) κ 0 is the lossless assumption filed at a lossy cited point;
   correct muscle κ is 0.8730, and filing it as 0 also breaks
   2n′κ = ε″. Filing |N| 7.3637 as n′, √ε′ 7.2595 as n′, or
   κ/n′ 0.1211 also fails. Live RF stays UNAVAILABLE until Erik
   connects a real calibrated device he owns.

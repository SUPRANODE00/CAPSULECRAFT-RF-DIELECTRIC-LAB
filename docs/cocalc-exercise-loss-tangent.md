# CoCalc Exercise Q: loss tangent in Python (Advance 48)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Task

Second node for Advance 47 (`docs/loss-tangent.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `loss_angle_deg`
(atan(tan δ) in degrees) and `quality_factor` (Q = 1/tan δ) beside
the existing `effective_loss_tangent` (tan δ = ε″/ε′, with
ε″ = σ/(ωε₀) first), matching the browser console at the same cited
points. Lossless input (σ = 0) gives tan δ 0, loss angle 0°, and
Q = `math.inf` — never a fabricated large number.

Naming trap, again in Python: loss angle δ (degrees) is **not** skin
depth δ = 1/α (metres). Muscle at 2.45 GHz: loss angle 13.62°,
skin depth 22.31 mm. The η phase is exactly half the loss angle
(6.81° for muscle).

## Expected results (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

| Tissue | ε′ | σ (S/m) | ε″ | tan δ | δ_loss | Q = 1/tan δ |
|---|---|---|---|---|---|---|
| Blood | 58.2 | 2.54 | 18.635 | 0.3202 | 17.75° | 3.123 |
| Skin (dry) | 38 | 1.46 | 10.712 | 0.2819 | 15.74° | 3.548 |
| Cortical bone | 11.4 | 0.39 | 2.861 | 0.2510 | 14.09° | 3.984 |
| Muscle | 52.7 | 1.74 | 12.766 | 0.2422 | 13.62° | 4.128 |
| Fat (not infiltrated) | 5.28 | 0.11 | 0.807 | 0.1528 | 8.69° | 6.542 |

The self-check recomputes that tan δ ordering (blood > skin > bone >
muscle > fat) is **not** the α ordering — bone beats muscle on
tan δ while losing on α — that Q reverses tan δ exactly
(tan δ · Q = 1 at every row), and that tan(loss angle) returns
tan δ. Blood/fat tan δ ratio is 2.0948.

## Checks that must hold

- **0.0330** for muscle = σ/ε′: the 1/(ωε₀) conversion dropped.
  tan δ needs ε″ first, not σ directly.
- **12.766** filed as tan δ is ε″ itself; **24.22** is the percent
  form without the %; **4.128** filed as tan δ is Q, the reciprocal;
  **13.62** is the loss angle in degrees and **6.81** the η phase.
- **0.4845** (Q 2.064) is the double-count: effective tan δ re-entered
  as extra dielectric tan δ on top of published σ. For published
  points the extra-tan-δ input stays 0.
- Muscle cited sweep tan δ: 0.3412 → 0.2499 → 0.2422 → 0.2463 →
  0.3172 (0.90–5.80 GHz) — non-monotonic, lowest at 2.45 GHz among
  the cited points, even though σ and α rise at every step. Each row
  is its own cited point; nothing is interpolated, and no minimum is
  claimed at any uncited frequency.

## Honesty gates

- tan δ, loss angle, and Q are model quantities at one cited
  frequency point — never a dose, not a measurement, not a heating,
  safety, shielding, antenna, or transmitter specification.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency; its tan δ is likewise UNAVAILABLE.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

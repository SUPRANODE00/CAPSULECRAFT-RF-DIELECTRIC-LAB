# Loss tangent tan δ = ε″/ε′ from the cited points (Advance 47)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Model

Same homogeneous plane-wave lossy dielectric, one cited frequency point
at a time, as in `assets/calculator.js`. Published σ is effective
conductivity, so ε″ = σ/(ωε₀) and the **effective loss tangent** is

- tan δ = ε″/ε′ = σ/(ωε₀ε′) — dimensionless
- loss angle δ_loss = atan(tan δ), in degrees here
- quality factor Q = 1/tan δ = ε′/ε″ — dimensionless

Advance 47 adds `lossAngleDeg` and `qualityFactor` beside the existing
`effectiveLossTangent` (`qualityFactor` is `Infinity` for a lossless
input, tan δ = 0 — never a fabricated large number). All three are
arithmetic on the cited point only.

Naming trap: this δ (loss angle, degrees) is **not** skin depth
δ = 1/α (metres, Advance 41). Muscle at 2.45 GHz has loss angle
13.62° and skin depth 22.31 mm — same Greek letter, unrelated
quantities. The η phase from Advance 29 is exactly half the loss
angle: η phase = 0.5·atan(ε″/ε′) = δ_loss/2.

## Loss tangent per cited tissue (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

| Tissue | ε′ | σ (S/m) | ε″ | tan δ | δ_loss | Q = 1/tan δ | η phase |
|---|---|---|---|---|---|---|---|
| Blood | 58.2 | 2.54 | 18.635 | 0.3202 | 17.75° | 3.123 | 8.88° |
| Skin (dry) | 38 | 1.46 | 10.712 | 0.2819 | 15.74° | 3.548 | 7.87° |
| Cortical bone | 11.4 | 0.39 | 2.861 | 0.2510 | 14.09° | 3.984 | 7.04° |
| Muscle | 52.7 | 1.74 | 12.766 | 0.2422 | 13.62° | 4.128 | 6.81° |
| Fat (not infiltrated) | 5.28 | 0.11 | 0.807 | 0.1529 | 8.69° | 6.542 | 4.35° |

tan δ ordering (blood > skin > bone > muscle > fat) is **not** the α
ordering (blood > muscle > skin > bone > fat, Advance 41): tan δ is a
ratio ε″/ε′, so bone's small ε′ lifts it above muscle despite far
lower σ and α, and skin passes muscle (ratio 1.1637) where α had them
near-tied the other way (1.0145). Q reverses tan δ exactly (fat
6.542 highest, blood 3.123 lowest; blood/fat tan δ ratio 2.0948).
A table that ranks loss tangent by σ or α alone has an error.

## Muscle across the cited sweep (real points only)

| f (GHz) | ε′ | σ (S/m) | ε″ | tan δ | δ_loss | Q |
|---|---|---|---|---|---|---|
| 0.90 | 55.03 | 0.94 | 18.774 | 0.3412 | 18.84° | 2.931 |
| 1.80 | 53.55 | 1.34 | 13.382 | 0.2499 | 14.03° | 4.002 |
| 2.45 | 52.7 | 1.74 | 12.766 | 0.2422 | 13.62° | 4.128 |
| 3.00 | 52.06 | 2.14 | 12.822 | 0.2463 | 13.84° | 4.060 |
| 5.80 | 48.485 | 4.962 | 15.378 | 0.3172 | 17.60° | 3.153 |

tan δ is non-monotonic across the cited points — lowest at 2.45 GHz
among them — even though σ and α rise at every step, because
ε″ = σ/(ωε₀) divides by frequency. Each row is its own cited point;
nothing between rows is interpolated, and no minimum is claimed at any
uncited frequency.

## Error signatures to recognise (muscle, 2.45 GHz)

- **0.0330** = σ/ε′: the 1/(ωε₀) conversion dropped. tan δ needs
  ε″ first, not σ directly.
- **12.766** filed as tan δ: that is ε″ itself, before dividing by ε′.
- **24.22** filed as tan δ: the percent form (24.22%) without the %.
- **4.128** filed as tan δ: that is Q = 1/tan δ, the reciprocal.
- **13.62** filed as tan δ: that is the loss angle in degrees;
  **6.81** is the η phase, half the loss angle.
- **0.4845** (Q 2.064, angle 25.85°): the effective tan δ re-entered
  as *extra* dielectric tan δ on top of published σ — loss
  double-counted, ε″ doubled to 25.532. For published points the
  extra-tan-δ input stays 0.

## Honesty gates

- tan δ, loss angle, and Q are model quantities at one cited frequency
  point — never a dose, not a measurement, not a heating, safety,
  shielding, antenna, or transmitter specification.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency to fill a row, and its tan δ is likewise
  UNAVAILABLE.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

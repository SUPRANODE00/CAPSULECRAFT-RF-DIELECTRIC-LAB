# Phase constant β and phase velocity from the cited points (Advance 35)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Model

Same homogeneous plane-wave lossy dielectric, one cited frequency point
at a time, as in `assets/calculator.js` (`calculate(...)` returns
`phaseConstantRadPerM`, `phaseVelocityMPerS`, `wavelengthInMediumM`,
and, from Advance 35, `slowingFactor` = c/vp and
`phaseAdvanceDegPerMm` = β·(1 mm) in degrees). With
ε″ = σ/(ωε₀) and loss tangent ε″/ε′:

- **β** = ω·√[(με₀ε′/2)·(√(1+(ε″/ε′)²) + 1)] rad/m — the **+1** is
  β's; α takes the −1. Swapping them reports α (44.83 Np/m for muscle
  at 2.45 GHz) where β (375.45 rad/m) belongs.
- **λ in medium** = 2π/β, and **phase velocity** vp = ω/β = f·λ.
  vp is the speed of a constant-phase point of the model wave — not
  signal velocity, not energy velocity, not a delay in any real device.
- Identities that must hold at every cited point (recomputed in
  `tests/test_calculator.js`): β² − α² = k₀²ε′ and 2αβ = k₀²ε″,
  with k₀ = ω/c.
- **Group velocity is UNAVAILABLE from a single cited point.** It
  needs dω/dβ; a finite difference across the sparse cited points in
  `data/materials.json` is not a measured or cited group velocity and
  is not reported here.

## β and vp per cited tissue (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

Free-space λ₀ at 2.45 GHz is 122.36 mm; every tissue λ below is far
shorter, and every vp is well under c.

| Tissue | ε′ | σ (S/m) | α (Np/m) | β (rad/m) | λ (mm) | vp (Mm/s) | vp/c | c/vp | phase advance (°/mm) |
|---|---|---|---|---|---|---|---|---|---|
| Blood | 58.2 | 2.54 | 61.95 | 396.60 | 15.84 | 38.81 | 0.1295 | 7.724 | 22.72 |
| Muscle | 52.7 | 1.74 | 44.83 | 375.45 | 16.74 | 41.00 | 0.1368 | 7.312 | 21.51 |
| Skin (dry) | 38 | 1.46 | 44.18 | 319.60 | 19.66 | 48.17 | 0.1607 | 6.224 | 18.31 |
| Cortical bone | 11.4 | 0.39 | 21.59 | 174.71 | 35.96 | 88.11 | 0.2939 | 3.402 | 10.01 |
| Fat (not infiltrated) | 5.28 | 0.11 | 8.99 | 118.33 | 53.10 | 130.09 | 0.4339 | 2.304 | 6.78 |

β orders blood > muscle > skin > bone > fat, and vp orders exactly
in reverse: fat is fastest (130.09 Mm/s, 0.4339c) and blood slowest
(38.81 Mm/s, 0.1295c) — a 3.35× spread at one frequency, from the
cited ε′ spread, not from any device.

## Loss raises β above the lossless shortcut

β_lossless = k₀√ε′ (equivalently vp = c/√ε′) ignores σ. At 2.45 GHz
it under-reports β by 1.23% for blood (391.73 vs 396.60 rad/m),
0.96% for skin, 0.77% for bone, 0.72% for muscle (372.76 vs
375.45 rad/m), and 0.29% for fat — ordering by loss tangent ε″/ε′,
the same ordering as η phase (Advance 29). The shortcut is a
near-miss, not the result: filing 372.76 rad/m or vp = 41.30 Mm/s
for muscle means σ was dropped. The opposite shortcut errors are
gross, not near: β = k₀ε′ gives 2706.05 rad/m for muscle, and
vp = c/ε′ gives 5.69 Mm/s — both missing the square root.

## Muscle across the cited sweep (real points only)

| f (GHz) | ε′ | σ (S/m) | β (rad/m) | λ (mm) | vp (Mm/s) | vp/c |
|---|---|---|---|---|---|---|
| 0.90 | 55.03 | 0.94 | 141.89 | 44.28 | 39.85 | 0.1329 |
| 1.80 | 53.55 | 1.34 | 278.18 | 22.59 | 40.66 | 0.1356 |
| 2.45 | 52.7 | 1.74 | 375.45 | 16.74 | 41.00 | 0.1368 |
| 3.00 | 52.06 | 2.14 | 457.04 | 13.75 | 41.24 | 0.1376 |
| 5.80 | 48.485 | 4.962 | 856.76 | 7.33 | 42.54 | 0.1419 |

β rises with f but slower than proportionally (β/f falls as the
cited ε′ falls), λ shrinks 44.28 → 7.33 mm, and vp rises slowly
39.85 → 42.54 Mm/s as the cited ε′ falls with frequency
(dispersion in the published points). Each row is its own cited
point; nothing between rows is interpolated, and no group velocity
is read off this table.

## Honesty gates

- β, λ, and vp are model quantities at one cited frequency point —
  never a dose, not a measurement, not an antenna, transmitter, or
  delay-line specification. Phase advance per mm is arithmetic on
  β, not a measured phase in any tissue or device.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency to fill a row, and its β/vp are likewise
  UNAVAILABLE.
- vp < c at every cited point here; a vp ≥ c from these inputs means
  α and β were swapped or a square root was dropped, not a discovery.
  (Using α as β for muscle would report vp = 343.41 Mm/s > c.)
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

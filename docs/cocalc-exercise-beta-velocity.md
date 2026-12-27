# CoCalc Exercise M: β / phase velocity in Python (Advance 36)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Task

Second node for Advance 35 (`docs/phase-constant-velocity.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `phase_constant_rad_per_m` (β),
`phase_velocity_m_per_s` (vp = ω/β = f·λ), `slowing_factor` (c/vp),
and `phase_advance_deg_per_mm` (β·1 mm in degrees), matching the
browser console at the same cited points. β takes the **+1** root;
α takes the −1. vp is the speed of a constant-phase point of the
model wave — not signal velocity, not energy velocity, not a delay
in any real device.

## Expected results (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

| Tissue | β (rad/m) | vp (Mm/s) | vp/c | c/vp | phase advance (°/mm) |
|---|---|---|---|---|---|
| Blood | 396.60 | 38.81 | 0.1295 | 7.724 | 22.72 |
| Muscle | 375.45 | 41.00 | 0.1368 | 7.312 | 21.51 |
| Skin (dry) | 319.60 | 48.17 | 0.1607 | 6.224 | 18.31 |
| Cortical bone | 174.71 | 88.11 | 0.2939 | 3.402 | 10.01 |
| Fat (not infiltrated) | 118.33 | 130.09 | 0.4339 | 2.304 | 6.78 |

β orders blood > muscle > skin > bone > fat; vp orders exactly in
reverse (fat fastest, blood slowest, 3.35× spread). The self-check
recomputes the identities β² − α² = k₀²ε′ and 2αβ = k₀²ε″ at every
row, vp = f·λ, and vp < c.

## Checks that must hold

- Lossless β = k₀√ε′ under-reports muscle β: 372.76 vs 375.45 rad/m
  (−0.72%) — σ was dropped; it is a near-miss, not the result.
- Filing α as β for muscle gives vp = 343.41 Mm/s > c: an error
  signature (the −1 root was used), never a discovery.
- Muscle cited sweep: β 141.89 → 856.76 rad/m and vp 39.85 →
  42.54 Mm/s from 0.90 to 5.80 GHz, β/f falling as cited ε′ falls.
  Each row is its own cited point; nothing is interpolated.
- **Group velocity is UNAVAILABLE from a single cited point.** It
  needs dω/dβ; do not finite-difference the sparse cited points and
  report that as a group velocity.

## Honesty gates

- β, λ, vp, and phase advance per mm are model quantities at one
  cited frequency point — never a dose, not a measurement, not an
  antenna, transmitter, or delay-line specification.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency; its β/vp are likewise UNAVAILABLE.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

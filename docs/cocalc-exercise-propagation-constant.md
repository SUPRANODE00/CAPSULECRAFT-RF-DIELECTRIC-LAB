# CoCalc Exercise U: propagation constant γ in Python (Advance 60)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Task

Second node for Advance 59 (`docs/propagation-constant-gamma.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `propagation_constant_real` (= α),
`propagation_constant_imag` (= β),
`propagation_constant_magnitude_per_m` (= √(α²+β²)), and
`propagation_constant_phase_deg` (= atan2(β, α)) for γ = α + jβ under
e^(jωt), matching the browser console at the same cited points.
Lossless input (σ = 0) gives α = 0, γ = j372.76 for muscle ε′ = 52.7,
and phase exactly +90°.

Two identities check any row: γ = j·k₀·N with N = n′ − jκ (Exercise S),
and ∠γ = 90° − ∠η, since α/β = κ/n′ = tan(∠η). For muscle at 2.45 GHz,
γ² = −138950.82 + j33659.30 1/m², matching −ω²με₀(52.7 − j12.766).

## Expected results (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

| Tissue | γ = α + jβ (1/m) | \|γ\| (1/m) | ∠γ |
|---|---|---:|---:|
| Blood | 61.95 + j396.60 | 401.41 | +81.12° |
| Muscle | 44.83 + j375.45 | 378.11 | +83.19° |
| Skin, dry | 44.18 + j319.60 | 322.64 | +82.13° |
| Bone, cortical | 21.59 + j174.71 | 176.04 | +82.96° |
| Fat, not infiltrated | 8.99 + j118.33 | 118.67 | +85.65° |

The self-check recomputes that |γ| ordering matches β ordering
(blood > muscle > skin > bone > fat), while ∠γ runs the other way by
loss: fat highest (+85.65°, closest to the imaginary axis), blood
lowest (+81.12°). Ranking by ∠γ as if it were loss inverts the answer.

## Checks that must hold

- **420.27** for muscle is the scalar sum α+β, never |γ| 378.11;
  **330.62** is β−α. γ is complex — its parts are never added or
  subtracted as scalars.
- Swapped parts 375.45 + j44.83 keep |γ| but give phase **+6.81°**,
  which is ∠η, not ∠γ. A phase near 7° at a cited tissue point means
  the parts were swapped or atan(α/β) replaced atan2(β, α).
- **−83.19°** with α, β positive is the opposite time convention (or a
  backward wave): label it, never average it with +83.19° into a
  fabricated 0°.
- Muscle cited sweep: |γ| 143.83 → 280.28 → 378.11 → 460.39 → 866.96
  rises at every cited step; ∠γ 80.58° → 82.98° → 83.19° → 83.08° →
  81.20° is non-monotonic, highest at 2.45 GHz among the cited points
  only. Nothing between rows is interpolated.

## Honesty gates

- γ, |γ|, and ∠γ are model quantities at one cited frequency point —
  never a dose, a safe depth, a shielding specification, not a
  measurement, and not a heating, safety, antenna, or transmitter
  specification.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency; its γ is likewise UNAVAILABLE.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

# CoCalc Exercise S: complex refractive index in Python (Advance 54)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Task

Second node for Advance 53 (`docs/complex-refractive-index.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `refractive_index_real` (n′),
`extinction_coefficient` (κ), and `refractive_index_magnitude` (|N|)
for N = n′ − jκ = √(ε′ − jε″) at μr = 1 under e^(jωt), matching the
browser console at the same cited points. Lossless input (σ = 0) gives
κ = 0 and n′ = |N| = √ε′ exactly.

Two identities check any row: n′² − κ² = ε′ and 2n′κ = ε″. Squaring N
must return the cited complex permittivity. Also n′ = β/k₀ (the
slowing factor) and κ = α/k₀, so the Python row must agree with its
own β and α fields, not just with the browser.

## Expected results (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

| Tissue | ε′ | σ (S/m) | ε″ | n′ | κ | \|N\| |
|---|---|---|---|---|---|---|
| Blood | 58.2 | 2.54 | 18.635 | 7.7237 | 1.2064 | 7.8173 |
| Muscle | 52.7 | 1.74 | 12.766 | 7.3118 | 0.8730 | 7.3637 |
| Skin (dry) | 38 | 1.46 | 10.712 | 6.2242 | 0.8605 | 6.2834 |
| Cortical bone | 11.4 | 0.39 | 2.861 | 3.4025 | 0.4205 | 3.4284 |
| Fat (not infiltrated) | 5.28 | 0.11 | 0.807 | 2.3045 | 0.1751 | 2.3111 |

The self-check recomputes that the n′ ordering matches the β ordering
and the κ ordering matches the α ordering — muscle κ 0.8730 edges skin
0.8605 (ratio 1.0145), unlike tan δ where skin leads muscle — and that
every |N| sits above its n′, which sits above √ε′.

## Checks that must hold

- **7.2595** for muscle filed as n′ is √ε′, the lossless value;
  **7.3637** filed as n′ is |N| = √|ε|, which is neither part of N;
  **54.2242** filed as |N| is |ε| before the square root.
- **6.3830** filed as κ is ε″/2, before dividing by n′
  (κ = ε″/(2n′) at μr = 1).
- κ/n′ = tan(δ_loss/2) = **0.1194** for muscle, not tan δ/2 =
  **0.1211** — the half-angle near-miss pair from Advances 50–52.
- Muscle cited sweep: n′ 7.5224 → 7.3738 → 7.3118 → 7.2690 → 7.0481
  falls at every cited step; κ 1.2479 → 0.9074 → 0.8730 → 0.8820 →
  1.0909 is non-monotonic, lowest at 2.45 GHz among the cited points
  only. Nothing between rows is interpolated.

## Honesty gates

- N, n′, and κ are model quantities at one cited frequency point —
  never a dose, not a measurement, not an optical constant of a
  person, and not a heating, safety, shielding, antenna, or
  transmitter specification.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency; its N is likewise UNAVAILABLE.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

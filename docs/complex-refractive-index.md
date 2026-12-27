# Complex refractive index N = n′ − jκ from the cited points (Advance 53)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Model

Same homogeneous plane-wave lossy dielectric, one cited frequency point
at a time, as in `assets/calculator.js`, with the e^(jωt) convention
(ε = ε′ − jε″, ε″ = σ/(ωε₀) for published effective σ). The **complex
refractive index** is

- N = n′ − jκ = √(μr·(ε′ − jε″)) — dimensionless
- n′ = β/k₀ — the phase part; at μr = 1 this is exactly the slowing
  factor c/vp from Advance 35
- κ (extinction coefficient) = α/k₀ — the loss part, κ ≥ 0 for a
  passive lossy point, κ = 0 only when lossless
- |N| = √(μr·|ε|) — the magnitude, which is **neither** n′ nor κ

Advance 53 adds `refractiveIndexReal`, `extinctionCoefficient`, and
`refractiveIndexMagnitude` to `calculate()`. Two identities check any
row: n′² − κ² = μr·ε′ and 2n′κ = μr·ε″. Squaring N must return the
cited complex permittivity — that is the whole test.

## Complex refractive index per cited tissue (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

| Tissue | ε′ | σ (S/m) | ε″ | n′ | κ | \|N\| | √ε′ (lossless) |
|---|---|---|---|---|---|---|---|
| Blood | 58.2 | 2.54 | 18.635 | 7.7237 | 1.2064 | 7.8173 | 7.6289 |
| Muscle | 52.7 | 1.74 | 12.766 | 7.3118 | 0.8730 | 7.3637 | 7.2595 |
| Skin (dry) | 38 | 1.46 | 10.712 | 6.2242 | 0.8605 | 6.2834 | 6.1644 |
| Cortical bone | 11.4 | 0.39 | 2.861 | 3.4025 | 0.4205 | 3.4284 | 3.3764 |
| Fat (not infiltrated) | 5.28 | 0.11 | 0.807 | 2.3045 | 0.1751 | 2.3111 | 2.2978 |

n′ ordering (blood > muscle > skin > bone > fat) matches the β
ordering from Advance 35, because n′ = β/k₀ at one frequency. κ
ordering matches the α ordering (κ = α/k₀): muscle 0.8730 edges skin
0.8605, the same near-tie as α (ratio 1.0145), while tan δ had skin
ahead of muscle (Advance 47). κ/n′ = tan(δ_loss/2) — muscle 0.1194,
the half-angle value from Advances 50–52, not tan δ/2 = 0.1211.
Every |N| sits above its n′ (loss only adds magnitude here), and every
n′ sits above √ε′: ignoring loss under-reports n′ (muscle 7.2595 vs
7.3118, −0.72%, the same gap as lossless β in Advance 35).

## Muscle across the cited sweep (real points only)

| f (GHz) | ε′ | σ (S/m) | ε″ | n′ | κ | \|N\| |
|---|---|---|---|---|---|---|
| 0.90 | 55.03 | 0.94 | 18.774 | 7.5224 | 1.2479 | 7.6252 |
| 1.80 | 53.55 | 1.34 | 13.382 | 7.3738 | 0.9074 | 7.4294 |
| 2.45 | 52.7 | 1.74 | 12.766 | 7.3118 | 0.8730 | 7.3637 |
| 3.00 | 52.06 | 2.14 | 12.822 | 7.2690 | 0.8820 | 7.3223 |
| 5.80 | 48.485 | 4.962 | 15.378 | 7.0481 | 1.0909 | 7.1320 |

n′ falls at every cited step (ε′ falls), while κ is non-monotonic —
lowest at 2.45 GHz among the cited points, mirroring tan δ
(Advance 47) — even though α = κ·k₀ rises at every step because k₀
rises with frequency. Each row is its own cited point; nothing between
rows is interpolated, and no minimum is claimed at any uncited
frequency.

## Error signatures to recognise (muscle, 2.45 GHz)

- **7.2595** filed as n′: that is √ε′, the lossless value — κ dropped
  to 0 and n′ under-reported by 0.72%.
- **7.3637** filed as n′: that is |N| = √|ε|, the magnitude, which
  over-reports n′; |N| is neither part of N.
- **54.2242** filed as |N|: that is |ε| itself, before the square root.
- **6.3830** filed as κ: that is ε″/2, before dividing by n′
  (κ = ε″/(2n′) at μr = 1).
- **0.1211** filed as κ/n′: that is tan δ/2; the correct ratio is
  tan(δ_loss/2) = 0.1194.
- **7.4585 − j1.7116**: the effective tan δ re-entered as *extra*
  dielectric tan δ on top of published σ — loss double-counted, ε″
  doubled. For published points the extra-tan-δ input stays 0.
- **+j0.8730** (κ with the wrong sign): under e^(jωt) a passive lossy
  point is N = n′ − jκ; the plus sign belongs to the opposite time
  convention and must be declared, not mixed.

## Honesty gates

- N, n′, and κ are model quantities at one cited frequency point —
  never a dose, not a measurement, not an optical constant of a
  person, and not a heating, safety, shielding, antenna, or
  transmitter specification.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency to fill a row, and its N is likewise
  UNAVAILABLE.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

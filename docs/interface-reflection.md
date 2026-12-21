# Interface reflection between two cited tissues (Advance 11)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

## Model

Normal-incidence plane wave at a flat interface between two homogeneous
tissues at **one** frequency (2.45 GHz, Moqadam & Kazemi 2023 Table 2
points in `data/materials.json`). Complex intrinsic impedance

η = √( μ₀ / (ε₀(ε′ − jε″)) ),  ε″ = σ/(ωε₀),  μᵣ = 1

Γ = (η₂ − η₁)/(η₂ + η₁). Reflected power fraction = |Γ|²; power crossing
into medium 2 at the interface = 1 − |Γ|², before attenuation inside
medium 2. Flat infinite interface only — no layering, geometry, or
near-field. Computed in `assets/calculator.js` as
`interfaceReflection(...)`; every number below is recomputed in
`tests/test_calculator.js`.

## Complex η at 2.45 GHz (cited inputs)

| Tissue | ε′ | σ (S/m) | ε″ | η (Ω) | \|η\| (Ω) |
|---|---|---|---|---|---|
| Muscle | 52.7 | 1.74 | 12.766 | 50.80 + 6.07j | 51.16 |
| Skin, dry | 38 | 1.46 | 10.712 | 59.39 + 8.21j | 59.96 |
| Fat, not infiltrated | 5.28 | 0.11 | 0.807 | 162.54 + 12.35j | 163.01 |
| Blood | 58.2 | 2.54 | 18.635 | 47.61 + 7.44j | 48.19 |
| Bone, cortical | 11.4 | 0.39 | 2.861 | 109.06 + 13.48j | 109.89 |

## Interface results (medium 1 → medium 2)

| Interface | Γ | \|Γ\| | Phase | Power reflected | Power crossing |
|---|---|---|---|---|---|
| Fat → muscle | −0.5224 + 0.0156j | 0.5226 | 178.3° | 27.32% | 72.68% |
| Muscle → fat | 0.5224 − 0.0156j | 0.5226 | −1.7° | 27.32% | 72.68% |
| Skin (dry) → fat | 0.4625 − 0.0242j | 0.4632 | −3.0° | 21.45% | 78.55% |
| Skin (dry) → muscle | −0.0792 − 0.0092j | 0.0797 | −173.4° | 0.64% | 99.36% |
| Muscle → cortical bone | 0.3647 + 0.0018j | 0.3647 | 0.3° | 13.30% | 86.70% |
| Fat → cortical bone | −0.1948 + 0.0227j | 0.1961 | 173.4° | 3.84% | 96.16% |
| Blood → muscle | 0.0299 − 0.0180j | 0.0349 | −31.1° | 0.12% | 99.88% |

## Reading it

- Direction flips Γ's sign (phase ≈180° shift) but not |Γ| or the power
  fractions — fat↔muscle is the check: 0.5226 and 27.32% both ways.
- Similar η means a quiet interface: blood→muscle reflects only 0.12%;
  skin→muscle 0.64%. Fat's high η against muscle/skin is the loud one.
- Crossing power is at the interface only; once inside medium 2 it then
  attenuates at that tissue's α (muscle 44.83 Np/m at 2.45 GHz). Do not
  add the two losses into one number without saying so.
- Using |η| alone (dropping the phase) is an approximation; the complex
  form above is what the tests verify.

## Honesty gates

- Both sides must be cited points at the same frequency; a missing point
  (blood 5.8 GHz) stays UNAVAILABLE — never scaled from another frequency.
- No transmission, no exposure procedure, no device: live RF UNAVAILABLE
  until Erik connects a real calibrated device he owns.

# CoCalc Exercise E: compute interface Γ in Python (Advance 12)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

## Task

Advance 11 computed interface reflection in the browser
(`docs/interface-reflection.md`, `interfaceReflection(...)` in
`assets/calculator.js`). Exercise E is the second node: recompute the
same Γ in CoCalc/Python (`interface_reflection(...)` in
`notebooks/cocalc_exercises.py`, standard library `cmath` only) from the
same cited 2.45 GHz points (Moqadam & Kazemi 2023 Table 2, in
`data/materials.json`) and require agreement to the printed precision.
A mismatch is logged with both input sets — never averaged, never
edited to fit.

η = √( μ₀ / (ε₀(ε′ − jε″)) ),  ε″ = σ/(ωε₀),  μᵣ = 1
Γ = (η₂ − η₁)/(η₂ + η₁); reflected power = |Γ|²; crossing power at the
interface = 1 − |Γ|², before attenuation inside medium 2. Flat infinite
interface only — no layering, geometry, or near-field.

## Expected results (self-checked in the notebook)

| Interface (2.45 GHz) | Γ | \|Γ\| | Power reflected | VSWR |
|---|---|---|---|---|
| Fat → muscle | −0.522414 + 0.015634j | 0.5226 | 27.32% | 3.190 |
| Muscle → fat | 0.522414 − 0.015634j | 0.5226 | 27.32% | 3.190 |
| Skin (dry) → muscle | −0.079168 − 0.009216j | 0.0797 | 0.64% | 1.173 |
| Blood → muscle | 0.029891 − 0.018041j | 0.0349 | 0.12% | 1.072 |
| Muscle → cortical bone | 0.364654 + 0.001789j | 0.3647 | 13.30% | 2.148 |
| Skin (dry) → fat | 0.462529 − 0.024200j | 0.4632 | 21.45% | 2.726 |

Worked η check: fat η = 162.54 + 12.35j Ω (|η| 163.01 Ω), muscle
η = 50.80 + 6.07j Ω (|η| 51.16 Ω).

## Checks that must hold

1. Direction flips Γ's sign, not |Γ|: fat→muscle and muscle→fat both
   give |Γ| 0.5226 and 27.32% reflected.
2. Reflected + crossing = 100% at the interface (27.32% + 72.68% for
   fat→muscle); attenuation inside medium 2 is a separate step.
3. Same medium both sides gives Γ = 0 exactly — if your code does not,
   the bug is in the code, not the data.
4. Both sides must be cited points at the same frequency. A missing
   point (blood 5.8 GHz) stays UNAVAILABLE — never scaled from another
   frequency, never interpolated.

## Honesty gates

- No transmission, no exposure procedure, no device: live RF UNAVAILABLE
  until Erik connects a real calibrated device he owns.
- Erik signs in to CoCalc himself; no credentials in this repo.

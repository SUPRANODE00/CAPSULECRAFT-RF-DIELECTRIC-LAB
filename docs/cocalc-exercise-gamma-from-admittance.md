# CoCalc Exercise AC: Γ from admittances in Python (Advance 84)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance. Γ here is arithmetic only — never a dose or
safe-depth.

## Task

Second node for Advance 83 (`docs/interface-gamma-from-admittance.md`):
run `notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`interface_reflection(...)` now also returns `y1`/`y2` (siemens,
Y = 1/η), `gamma_from_admittance`, and `tau_from_admittance`, where

**Γ = (Y₁−Y₂)/(Y₁+Y₂)** and **τ = 2Y₁/(Y₁+Y₂)**,

numerator order opposite the η form Γ = (η₂−η₁)/(η₂+η₁). The Python
node must match the browser console at the same cited points
(Moqadam & Kazemi 2023 Table 2, 2.45 GHz, μr = 1, e^(jωt)) to
floating-point round-off (< 1e-12 in the self-check): the identity
(Y₁−Y₂)/(Y₁+Y₂) = (η₂−η₁)/(η₂+η₁), not a new measurement, is the check.

## Expected results (2.45 GHz, cited points)

| Interface | Γ = (Y₁−Y₂)/(Y₁+Y₂) | \|Γ\| | Phase | Reflected |
|---|---|---|---|---|
| Fat → muscle | −0.522414 + j0.015634 | 0.5226 | 178.29° | 27.32% |
| Muscle → fat | 0.522414 − j0.015634 | 0.5226 | −1.71° | 27.32% |
| Blood → muscle | 0.029891 − j0.018041 | 0.0349 | −31.11° | 0.12% |
| Muscle → muscle | 0 + j0 | 0 | undefined (NaN) | 0% |

Fat Y₁ = 6.12 − j0.46 mS, muscle Y₂ = 19.41 − j2.32 mS;
τ fat→muscle = 2Y₁/(Y₁+Y₂) = 0.477586 + j0.015634 = 1 + Γ.
|τ| is a field ratio, never a power fraction.

## Checks that must hold

- **η order copied into Y:** (Y₂−Y₁)/(Y₂+Y₁) fat→muscle gives
  0.522414 − j0.015634 (phase −1.71°) — exactly −Γ, muscle→fat's
  value. |Γ| 0.5226 and 27.32% still look right, so magnitude-only
  checking cannot catch it; check sign/phase against direction.
- **|Y| only (phase dropped):** (6.13−19.55)/(6.13+19.55) =
  −0.522239, purely real — close to −0.522414 but the +j0.015634
  and 178.29° are lost. Blood→muscle magnitude-only 0.029881 vs
  true 0.029891 − j0.018041 misses most of −31.11°.
- **τ numerator slip:** 2Y₂/(Y₁+Y₂) fat→muscle =
  1.522414 − j0.015634, which is muscle→fat's τ; correct is
  2Y₁/(Y₁+Y₂) = 0.477586 + j0.015634.
- **Same medium:** Γ = 0 exactly in both forms and its phase is
  undefined (NaN), never a fabricated 0°; τ = 1.
- **Direction:** reversing the interface negates Γ from Y exactly
  as it negates Γ from η; reflected power 27.32% is unchanged.

## Honesty gates

- Both sides must be cited points at the same frequency; a missing
  point (blood 5.8 GHz) stays UNAVAILABLE — never scaled from
  another frequency, and Y for blood at 5.8 GHz is likewise
  UNAVAILABLE.
- Crossing power 1 − |Γ|² is at the interface only, before
  attenuation inside medium 2; do not read Γ, τ, or Y as a dose,
  safe-depth, or shielding specification.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

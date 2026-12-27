# CoCalc Exercise AE: Γ from refractive indices in Python (Advance 90)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance. Γ here is arithmetic only — never a dose or
safe-depth.

## Task

Second node for Advance 89 (`docs/interface-gamma-from-refractive-index.md`):
run `notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`interface_reflection(...)` now also returns `n1`/`n2` (dimensionless,
N = n′ − jκ = √(ε′ − jε″) at μr = 1), `gamma_from_refractive_index`,
and `tau_from_refractive_index`, where

**Γ = (N₁−N₂)/(N₁+N₂)** and **τ = 2N₁/(N₁+N₂)**,

numerator order matching the Y form (Advance 84), opposite the η form
Γ = (η₂−η₁)/(η₂+η₁). The Python node must match the browser console at
the same cited points (Moqadam & Kazemi 2023 Table 2, 2.45 GHz, μr = 1,
e^(jωt)) to floating-point round-off (< 1e-12 in the self-check): the
identity (N₁−N₂)/(N₁+N₂) = (Y₁−Y₂)/(Y₁+Y₂) = (η₂−η₁)/(η₂+η₁) at
equal μr, not a new measurement, is the check. With unequal μr the N
form alone is wrong (Advance 89: same ε, μr₂ = 4 gives −1/3 from N vs
+1/3 from η) — use the η or Y form there.

## Expected results (2.45 GHz, cited points)

| Interface | Γ = (N₁−N₂)/(N₁+N₂) | \|Γ\| | Phase | Reflected |
|---|---|---|---|---|
| Fat → muscle | −0.522414 + j0.015634 | 0.5226 | 178.29° | 27.32% |
| Muscle → fat | 0.522414 − j0.015634 | 0.5226 | −1.71° | 27.32% |
| Blood → muscle | 0.029891 − j0.018041 | 0.0349 | −31.11° | 0.12% |
| Muscle → muscle | 0 + j0 | 0 | undefined (NaN) | 0% |

Fat N₁ = 2.3045 − j0.1751, muscle N₂ = 7.3118 − j0.8730;
τ fat→muscle = 2N₁/(N₁+N₂) = 0.477586 + j0.015634 = 1 + Γ.
|τ| is a field ratio, never a power fraction.

## Checks that must hold

- **η order copied into N:** (N₂−N₁)/(N₂+N₁) fat→muscle gives
  0.522414 − j0.015634 (phase −1.71°) — exactly −Γ, muscle→fat's
  value. |Γ| 0.5226 and 27.32% still look right, so magnitude-only
  checking cannot catch it; check sign/phase against direction.
- **|N| only (phase dropped):** (2.3111−7.3637)/(2.3111+7.3637) =
  −0.522239, purely real — the |Y|-only value from Advance 84. The
  +j0.015634 and 178.29° are lost. Blood→muscle magnitude-only
  0.029881 vs true 0.029891 − j0.018041 misses most of −31.11°.
- **n′ only (κ dropped):** (2.3045−7.3118)/(2.3045+7.3118) =
  −0.520711 — the G-only value from Advance 84.
- **κ only:** (0.1751−0.8730)/(0.1751+0.8730) = −0.665859 — the
  B-only value; loss parts alone overstate the mismatch.
- **Conjugated N (n′ + jκ, wrong convention):** Γ conjugates too,
  −0.522414 − j0.015634 at −178.29°; only the phase sign exposes it.
- **τ numerator slip:** 2N₂/(N₁+N₂) fat→muscle =
  1.522414 − j0.015634, which is muscle→fat's τ; correct is
  2N₁/(N₁+N₂) = 0.477586 + j0.015634.
- **Same medium:** Γ = 0 exactly in all three forms and its phase is
  undefined (NaN), never a fabricated 0°; τ = 1.
- **Direction:** reversing the interface negates Γ from N exactly
  as it negates Γ from η and Y; reflected power 27.32% is unchanged.

## Honesty gates

- Both sides must be cited points at the same frequency with equal
  μr; a missing point (blood 5.8 GHz) stays UNAVAILABLE — never
  scaled from another frequency, and N for blood at 5.8 GHz is
  likewise UNAVAILABLE.
- Crossing power 1 − |Γ|² is at the interface only, before
  attenuation inside medium 2; do not read Γ, τ, or N as a dose,
  safe-depth, or shielding specification.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

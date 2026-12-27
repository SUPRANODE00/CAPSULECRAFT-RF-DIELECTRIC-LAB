# Interface reflection Γ from admittances (Advance 83)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.
Γ here is arithmetic only — never a dose or safe-depth.

## Why the numerator flips

Advance 11 computed, at one frequency between two cited tissues,

Γ = (η₂ − η₁)/(η₂ + η₁).

With intrinsic admittance Y = 1/η (Advance 77) the same Γ is

**Γ = (Y₁ − Y₂)/(Y₁ + Y₂)**,

note Y₁ first, opposite order to η. Proof in one line:
(Y₁−Y₂)/(Y₁+Y₂)
= (1/η₁ − 1/η₂)/(1/η₁ + 1/η₂)
= (η₂−η₁)/(η₂+η₁).
Copying the η order into Y, (Y₂−Y₁)/(Y₂+Y₁),
gives exactly −Γ: same |Γ| and reflected power, phase wrong
by 180°. Likewise τ = 1+Γ = 2Y₁/(Y₁+Y₂)
(Y₁ in the numerator, not 2Y₂).

`assets/calculator.js` `interfaceReflection(...)` now also returns
`y1`/`y2` (siemens), `gammaFromAdmittanceReal/Imag/Magnitude`, and
`tauFromAdmittanceReal/Imag`; every number below is recomputed in
`tests/test_calculator.js`. Flat infinite interface, normal incidence,
homogeneous tissues at 2.45 GHz (Moqadam & Kazemi 2023 Table 2 points
in `data/materials.json`), μᵣ = 1, e^(jωt). No layering,
geometry, or near-field.

## Y at 2.45 GHz (cited inputs)

| Tissue | ε′ | σ (S/m) | Y (mS) | \|Y\| (mS) |
|---|---|---|---|---|
| Muscle | 52.7 | 1.74 | 19.41 − j2.32 | 19.55 |
| Skin, dry | 38 | 1.46 | 16.52 − j2.28 | 16.68 |
| Fat, not infiltrated | 5.28 | 0.11 | 6.12 − j0.46 | 6.13 |
| Blood | 58.2 | 2.54 | 20.50 − j3.20 | 20.75 |
| Bone, cortical | 11.4 | 0.39 | 9.03 − j1.12 | 9.10 |

## Γ from Y vs Γ from η (medium 1 → medium 2)

| Interface | Γ = (Y₁−Y₂)/(Y₁+Y₂) | \|Γ\| | Phase | Reflected |
|---|---|---|---|---|
| Fat → muscle | −0.522414 + j0.015634 | 0.5226 | 178.29° | 27.32% |
| Muscle → fat | 0.522414 − j0.015634 | 0.5226 | −1.71° | 27.32% |
| Skin (dry) → fat | 0.462529 − j0.024200 | 0.4632 | −3.00° | 21.45% |
| Skin (dry) → muscle | −0.079168 − j0.009216 | 0.0797 | −173.36° | 0.64% |
| Muscle → cortical bone | 0.364654 + j0.001789 | 0.3647 | 0.28° | 13.30% |
| Fat → cortical bone | −0.194760 + j0.022671 | 0.1961 | 173.36° | 3.84% |
| Blood → muscle | 0.029891 − j0.018041 | 0.0349 | −31.11° | 0.12% |
| Muscle → muscle | 0 + j0 | 0 | undefined (NaN) | 0% |

The Y form and the η form agree to floating-point round-off
(< 1e-12 in the tests) on every row — that identity, not a new
measurement, is the check.

## Error signatures

- **η order copied into Y:** fat→muscle gives
  0.522414 − j0.015634 (phase −1.71°) — that is
  muscle→fat's Γ, sign-flipped. |Γ| 0.5226 and 27.32%
  still look right, so magnitude-only checking cannot catch it;
  check the phase/sign against direction.
- **|Y| only (phase dropped):** fat→muscle
  (6.13−19.55)/(6.13+19.55) = −0.522239, purely real —
  close to −0.522414 but the +j0.015634 and 178.29° are
  lost. Blood→muscle magnitude-only 0.029881 vs true
  0.029891 − j0.018041 misses most of the phase (−31.11°).
- **τ numerator slip:** 2Y₂/(Y₁+Y₂) fat→muscle
  = 1.522414 − j0.015634, which is muscle→fat's τ;
  correct fat→muscle τ = 2Y₁/(Y₁+Y₂)
  = 0.477586 + j0.015634. |τ| is a field ratio, never a power
  fraction.
- **Same medium:** Γ = 0 exactly and its phase is undefined
  (NaN), never a fabricated 0° — in both forms.

## Honesty gates

- Both sides must be cited points at the same frequency; a missing
  point (blood 5.8 GHz) stays UNAVAILABLE — never scaled from
  another frequency, and Y at 5.8 GHz for blood is likewise
  UNAVAILABLE.
- Crossing power 1 − |Γ|² is at the interface only,
  before attenuation inside medium 2; do not read Γ, τ, or
  Y as a dose, safe-depth, or shielding specification.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

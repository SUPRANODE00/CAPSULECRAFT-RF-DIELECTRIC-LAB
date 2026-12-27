# Interface reflection Γ from refractive indices (Advance 89)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.
Γ here is arithmetic only — never a dose or safe-depth.

## The third form of the same Γ

Advance 11 computed Γ = (η₂ − η₁)/(η₂ + η₁) and Advance 83 the
admittance form Γ = (Y₁ − Y₂)/(Y₁ + Y₂). With the complex
refractive index N = n′ − jκ = √(μᵣ(ε′ − jε″)) (Advance 53),
η = η₀√μᵣ/N, so when **μᵣ₁ = μᵣ₂** — true for every cited
tissue point here, μᵣ = 1 — the same Γ is

**Γ = (N₁ − N₂)/(N₁ + N₂)**, and τ = 1 + Γ = 2N₁/(N₁ + N₂).

Numerator order matches the Y form (medium 1 first), opposite
the η form, because both Y and N grow as η shrinks. Copying the
η order, (N₂−N₁)/(N₂+N₁), gives exactly −Γ: same |Γ| and
reflected power, phase wrong by 180°.

The equal-μᵣ condition is real, not decoration. Pure arithmetic
check (not a tissue): same ε both sides but μᵣ₂ = 4 doubles N₂,
so the N form gives (N − 2N)/(N + 2N) = −1/3, while η₂ also
doubles and the η form gives (2η − η)/(2η + η) = +1/3. With
unequal μᵣ use the η or Y form; the N form alone is wrong.

`assets/calculator.js` `interfaceReflection(...)` now also returns
`n1`/`n2` (dimensionless), `gammaFromRefractiveIndexReal/Imag/
Magnitude`, and `tauFromRefractiveIndexReal/Imag`; every number
below is recomputed in `tests/test_calculator.js`. Flat infinite
interface, normal incidence, homogeneous tissues at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 points in `data/materials.json`),
μᵣ = 1, e^(jωt). No layering, geometry, or near-field.

## N at 2.45 GHz (cited inputs)

| Tissue | ε′ | σ (S/m) | N = n′ − jκ | \|N\| | ∠N |
|---|---|---|---|---|---|
| Muscle | 52.7 | 1.74 | 7.3118 − j0.8730 | 7.3637 | −6.81° |
| Skin, dry | 38 | 1.46 | 6.2242 − j0.8605 | 6.2834 | −7.87° |
| Fat, not infiltrated | 5.28 | 0.11 | 2.3045 − j0.1751 | 2.3111 | −4.35° |
| Blood | 58.2 | 2.54 | 7.7237 − j1.2064 | 7.8173 | −8.88° |
| Bone, cortical | 11.4 | 0.39 | 3.4025 − j0.4205 | 3.4284 | −7.04° |

∠N = −∠η exactly: N leans below the real axis where η leans
above it, under e^(jωt).

## Γ from N vs Γ from η and Y (medium 1 → medium 2)

| Interface | Γ = (N₁−N₂)/(N₁+N₂) | \|Γ\| | Phase | Reflected |
|---|---|---|---|---|
| Fat → muscle | −0.522414 + j0.015634 | 0.5226 | 178.29° | 27.32% |
| Muscle → fat | 0.522414 − j0.015634 | 0.5226 | −1.71° | 27.32% |
| Skin (dry) → fat | 0.462529 − j0.024200 | 0.4632 | −3.00° | 21.45% |
| Skin (dry) → muscle | −0.079168 − j0.009216 | 0.0797 | −173.36° | 0.64% |
| Muscle → cortical bone | 0.364654 + j0.001789 | 0.3647 | 0.28° | 13.30% |
| Fat → cortical bone | −0.194760 + j0.022671 | 0.1961 | 173.36° | 3.84% |
| Blood → muscle | 0.029891 − j0.018041 | 0.0349 | −31.11° | 0.12% |
| Muscle → muscle | 0 + j0 | 0 | undefined (NaN) | 0% |

All three forms — η, Y, N — agree to floating-point round-off
(< 1e-12 in the tests) on every row at μᵣ = 1. That identity,
not a new measurement, is the check.

## Error signatures

- **η order copied into N:** fat→muscle gives
  0.522414 − j0.015634 (phase −1.71°) — muscle→fat's Γ,
  sign-flipped. |Γ| 0.5226 and 27.32% still look right;
  check the phase/sign against direction.
- **|N| only (phase dropped):** fat→muscle
  (2.3111−7.3637)/(2.3111+7.3637) = −0.522239, purely real —
  the same value as |Y|-only in Advance 83, because |Y| ∝ |N|
  at μᵣ = 1. The +j0.015634 and 178.29° are lost.
  Blood→muscle |N|-only 0.029881 vs true
  0.029891 − j0.018041 misses most of the −31.11° phase.
- **n′ only (κ dropped):** fat→muscle
  (2.3045−7.3118)/(2.3045+7.3118) = −0.520711 — the same value
  as G-only in Advance 83, because G = n′/η₀ at μᵣ = 1.
- **κ only:** (0.1751−0.8730)/(0.1751+0.8730) = −0.665859 —
  the B-only value from Advance 83; loss parts alone wildly
  overstate the mismatch.
- **Lossless √ε′ only:** (√5.28−√52.7)/(√5.28+√52.7)
  = −0.519148, on-axis; close to |N|-only but a different slip.
- **Conjugated N (n′ + jκ, wrong convention):** Γ conjugates
  too, −0.522414 − j0.015634 at −178.29°; magnitudes unchanged,
  so only the phase sign exposes it.
- **τ numerator slip:** 2N₂/(N₁+N₂) fat→muscle
  = 1.522414 − j0.015634, which is muscle→fat's τ; correct
  fat→muscle τ = 2N₁/(N₁+N₂) = 0.477586 + j0.015634.
  |τ| is a field ratio, never a power fraction.
- **Same medium:** Γ = 0 exactly and its phase is undefined
  (NaN), never a fabricated 0° — in all three forms.

## Honesty gates

- Both sides must be cited points at the same frequency with
  equal μᵣ; a missing point (blood 5.8 GHz) stays UNAVAILABLE —
  never scaled from another frequency, and N at 5.8 GHz for
  blood is likewise UNAVAILABLE.
- Crossing power 1 − |Γ|² is at the interface only, before
  attenuation inside medium 2; do not read Γ, τ, or N as a
  dose, safe-depth, or shielding specification.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

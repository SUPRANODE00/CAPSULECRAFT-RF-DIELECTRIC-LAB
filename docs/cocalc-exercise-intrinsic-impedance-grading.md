# CoCalc Exercise Z: grade intrinsic-impedance signatures (Advance 75)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not graded here. SAR
anywhere in this lab is a computed estimate from an entered E-field
— not a measurement, not compliance, never a dose, and this page is
not exposure guidance.

Reference case (Advances 71–74): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ 12.766. Correct under `e^(jωt)`, μr = 1:
η = η₀/√ε = **50.80 + j6.07 Ω**, |η| **51.16 Ω**, ∠η **+6.81°**.
Grade a reported (η real Ω, η imag Ω, |η| Ω, ∠η) quadruple with
`grade_intrinsic_impedance(...)` in `notebooks/cocalc_exercises.py`.
Every signature is a wrong-method diagnostic recomputed from that
cited point (Advance 74), not data; |η| and ∠η in a wrong-part
signature are the ones the filed pair implies, so a wrong part
beside the correct |η| is mixed and stays UNKNOWN (scalar-sum,
difference, dropped-half, phase-sign, and radians signatures
excepted: correct pair, wrong derived field). Tolerances are
absolute: parts and |η| ±0.05 Ω, ∠η ±0.05°, except a signature
field under 0.5 (tan δ-as-ε″ imag, admittance) uses ±0.005 so a
zero report cannot grade as admittance.

## Signatures

| Label | η real Ω | η imag Ω | \|η\| Ω | ∠η |
|---|---|---|---|---|
| CORRECT | 50.80 | 6.07 | 51.16 | +6.81° |
| SCALAR_SUM_MAGNITUDE | 50.80 | 6.07 | 56.86 | +6.81° |
| DIFFERENCE_MAGNITUDE | 50.80 | 6.07 | 44.73 | +6.81° |
| MAGNITUDE_ONLY | 51.16 | 0 | 51.16 | 0° |
| LOSSLESS | 51.90 | 0 | 51.90 | 0° |
| SIGMA_AS_EPS_PP | 51.87 | 0.86 | 51.88 | +0.95° |
| TAN_DELTA_AS_EPS_PP | 51.89 | 0.12 | 51.89 | +0.13° |
| DOUBLE_COUNT | 47.98 | 11.01 | 49.23 | +12.92° |
| MISSING_ROOT_EPS_PRIME | 7.15 | 0 | 7.15 | 0° |
| MISSING_ROOT_ABS_EPS | 6.95 | 0 | 6.95 | 0° |
| PARTS_SWAPPED | 40.21 | 31.63 | 51.16 | +38.19° |
| DROPPED_HALF_PHASE | 50.80 | 6.07 | 51.16 | +13.62° |
| PHASE_SIGN_FLIPPED | 50.80 | 6.07 | 51.16 | −6.81° |
| RADIANS_AS_DEGREES | 50.80 | 6.07 | 51.16 | +0.1188° |
| INVERTED_ROOT | 2754.57 | −328.88 | 2774.13 | −6.81° |
| ADMITTANCE_AS_ETA | 0.0194 | −0.0023 | 0.0195 | −6.81° |
| GHZ_AS_MHZ | 2.36 | 2.35 | 3.33 | +44.88° |
| WRONG_POINT_1_8GHZ | 50.33 | 6.19 | 50.71 | +7.02° |
| WRONG_POINT_3GHZ | 51.08 | 6.20 | 51.45 | +6.92° |

The full quadruple separates the near-miss cluster near 51.9 Ω:
MAGNITUDE_ONLY (51.16, 0, 0°) from LOSSLESS (51.90, 0, 0°) on
real/|η|, from TAN_DELTA_AS_EPS_PP (51.89, 0.12, +0.13°) on
imag/phase, and from SIGMA_AS_EPS_PP (51.87, 0.86, +0.95°) on
imag/phase though |η| agrees within 0.03 Ω; PARTS_SWAPPED shares
|η| 51.16 Ω with CORRECT but ∠η +38.19°; the two missing-root
forms 7.15 and 6.95 Ω separate on real/|η|; ADMITTANCE_AS_ETA is
in siemens, not ohms, and its −6.81° phase matches
PHASE_SIGN_FLIPPED and INVERTED_ROOT only in phase. Rounding
(50.8, 6.1, 51.2, +6.8°) grades CORRECT. A mixed quadruple
(scalar-sum |η| 56.86 Ω beside swapped parts), an averaged
CORRECT/LOSSLESS quadruple (51.35, 3.04, 51.53, +3.40°), a
near-miss, a zero report at −6.81°, or a `nan` field returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`: log both input sets, never force a
diagnosis, never average the nodes.

## Honesty gates

- A scaled or interpolated blood 5.8 GHz η is fabricated —
  UNAVAILABLE, never graded, never filled in to complete a table.
- No η, |η|, or ∠η here is a dose, a safe depth, a shielding or
  device specification, or exposure guidance. No transmission, no
  exposure procedure, no device: live RF UNAVAILABLE until Erik
  connects a real calibrated device he owns.

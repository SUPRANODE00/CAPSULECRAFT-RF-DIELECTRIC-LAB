# CoCalc Exercise X: grade complex-permittivity signatures (Advance 69)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not graded here. SAR
anywhere in this lab is a computed estimate from an entered E-field
— not a measurement, not compliance, never a dose, and this page is
not exposure guidance.

Reference case (Advances 65–68): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ 12.766. Correct under `e^(jωt)`:
ε = **52.70 − j12.766**, |ε| **54.22**, ∠ε **−13.62°**. Grade a
reported (ε real, ε imag, |ε|, ∠ε) quadruple — imag negative —
with `grade_complex_permittivity(...)` in
`notebooks/cocalc_exercises.py`. Every signature is a wrong-method
diagnostic recomputed from that cited point (Advance 68), not data;
|ε| and ∠ε in a wrong-part signature are the ones the filed pair
implies, so a wrong part beside the correct |ε| is mixed and stays
UNKNOWN (scalar-sum, difference, phase-sign, and radians signatures
excepted: correct pair, wrong derived field). Tolerances are
absolute: parts and |ε| ±0.05, ∠ε ±0.05°.

## Signatures

| Label | ε real | ε imag | \|ε\| | ∠ε |
|---|---|---|---|---|
| CORRECT | 52.70 | −12.766 | 54.22 | −13.62° |
| SCALAR_SUM_MAGNITUDE | 52.70 | −12.766 | 65.47 | −13.62° |
| DIFFERENCE_MAGNITUDE | 52.70 | −12.766 | 39.93 | −13.62° |
| SIGMA_AS_EPS_PP | 52.70 | −1.74 | 52.73 | −1.89° |
| LOSSLESS | 52.70 | 0 | 52.70 | 0° |
| DOUBLE_COUNT | 52.70 | −25.532 | 58.56 | −25.85° |
| PARTS_SWAPPED | 12.766 | −52.70 | 54.22 | −76.38° |
| PHASE_SIGN_FLIPPED | 52.70 | −12.766 | 54.22 | +13.62° |
| RADIANS_AS_DEGREES | 52.70 | −12.766 | 54.22 | −0.2377° |
| TAN_DELTA_AS_EPS_PP | 52.70 | −0.2422 | 52.70 | −0.26° |
| N_AS_EPS | 7.3118 | −0.8730 | 7.3637 | −6.81° |
| EPS_SQUARED_AS_EPS | 2614.32 | −1345.54 | 2940.26 | −27.23° |
| ABSOLUTE_PERMITTIVITY | 4.67×10⁻¹⁰ | −1.13×10⁻¹⁰ | 4.80×10⁻¹⁰ | −13.62° |
| GHZ_AS_MHZ | 52.70 | −12765.99 | 12766.10 | −89.76° |
| WRONG_POINT_1_8GHZ | 53.55 | −13.382 | 55.20 | −14.03° |
| WRONG_POINT_3GHZ | 52.06 | −12.822 | 53.62 | −13.84° |

The full quadruple separates the near-miss trio at |ε| ≈ 52.70:
LOSSLESS (imag 0, ∠ε 0°) from TAN_DELTA_AS_EPS_PP (−0.2422,
−0.26°) from SIGMA_AS_EPS_PP (−1.74, 52.73, −1.89°) on imag and
phase, though |ε| agrees within 0.03; PARTS_SWAPPED shares
|ε| 54.22 with CORRECT but ∠ε −76.38°; ABSOLUTE_PERMITTIVITY
keeps ∠ε −13.62° while its parts sit near 10⁻¹⁰. Rounding
(52.7, −12.77, 54.2, −13.6°) grades CORRECT. A mixed quadruple
(scalar-sum |ε| 65.47 beside swapped parts), an averaged
CORRECT/LOSSLESS quadruple (52.70, −6.383, 53.46, −6.81°), a
near-miss, or a `nan` field returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`: log both input sets, never force a
diagnosis, never average the nodes.

## Honesty gates

- A scaled or interpolated blood 5.8 GHz ε is fabricated —
  UNAVAILABLE, never graded, never filled in to complete a table.
- No ε, |ε|, or ∠ε here is a dose, a safe depth, a shielding or
  device specification, or exposure guidance. No transmission, no
  exposure procedure, no device: live RF UNAVAILABLE until Erik
  connects a real calibrated device he owns.

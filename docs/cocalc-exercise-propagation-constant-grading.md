# CoCalc Exercise V: grade propagation-constant signatures (Advance 63)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not graded here. SAR
anywhere in this lab is a computed estimate from an entered
E-field — not a measurement, not compliance, never a dose, and
this page is not exposure guidance.

Reference case (Advances 59–62): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ 12.766. Correct under `e^(jωt)`:
γ = α + jβ = **44.83 + j375.45 1/m**, |γ| **378.11 1/m**,
∠γ **+83.19°**. Grade a reported (α, β, |γ|, ∠γ) quadruple with
`grade_propagation_constant(...)` in `notebooks/cocalc_exercises.py`. Every
signature is a wrong-method diagnostic recomputed from that cited
point (Advance 62), not data; |γ| and ∠γ in a wrong-part signature
are the ones the filed pair implies, so a wrong part beside the
correct |γ| is mixed and stays UNKNOWN (scalar-sum, difference,
and phase-sign signatures excepted: correct pair, wrong derived
field). Tolerances are absolute: α, β, |γ| ±0.05 1/m, ∠γ ±0.05°.

## Signatures

| Label | α | β | \|γ\| | ∠γ |
|---|---|---|---|---|
| CORRECT | 44.83 | 375.45 | 378.11 | +83.19° |
| SCALAR_SUM_MAGNITUDE | 44.83 | 375.45 | 420.27 | +83.19° |
| DIFFERENCE_MAGNITUDE | 44.83 | 375.45 | 330.62 | +83.19° |
| PARTS_SWAPPED | 375.45 | 44.83 | 378.11 | +6.81° |
| MAGNITUDE_AS_ALPHA | 378.11 | 375.45 | 532.85 | +44.80° |
| MAGNITUDE_AS_BETA | 44.83 | 378.11 | 380.76 | +83.24° |
| LOSSLESS | 0 | 372.76 | 372.76 | +90.00° |
| SIGMA_AS_EPS_PP | 6.15 | 372.81 | 372.86 | +89.05° |
| DOUBLE_COUNT | 87.89 | 382.98 | 392.94 | +77.08° |
| DB_PER_M_AS_ALPHA | 389.35 | 375.45 | 540.88 | +43.96° |
| N_AS_GAMMA | 7.3118 | −0.8730 | 7.3637 | −6.81° |
| PER_MM_RATES | 0.0448 | 0.3754 | 0.3781 | +83.19° |
| GHZ_AS_MHZ | 4.09 | 4.11 | 5.80 | +45.12° |
| WRONG_POINT_1_8GHZ | 34.23 | 278.18 | 280.28 | +82.98° |
| WRONG_POINT_3GHZ | 55.46 | 457.04 | 460.39 | +83.08° |
| PHASE_SIGN_FLIPPED | 44.83 | 375.45 | 378.11 | −83.19° |
| GAMMA_SQUARED_AS_GAMMA | −138950.82 | 33659.30 | 142969.50 | +166.38° |

The full quadruple separates the near-miss pairs: LOSSLESS
(0, 372.76, +90.00°) from SIGMA_AS_EPS_PP (6.15, 372.81,
+89.05°) on α and phase, though β differs by only 0.05;
PARTS_SWAPPED shares |γ| 378.11 with CORRECT but ∠γ +6.81° is
∠η; MAGNITUDE_AS_BETA keeps ∠γ within 0.05° of correct while β
is high by 2.67. Rounding (44.8, 375.46, 378.1, +83.2°) grades
CORRECT. A mixed quadruple (scalar-sum |γ| 420.27 beside swapped
parts), an averaged CORRECT/LOSSLESS quadruple (22.41, 374.10,
374.77, +86.60°), a near-miss, or a `nan` field returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`: log both input sets, never force
a diagnosis, never average the nodes.

## Honesty gates

- A scaled or interpolated blood 5.8 GHz γ is fabricated —
  UNAVAILABLE, never graded, never filled in to complete a table.
- No γ, |γ|, or ∠γ here is a dose, a safe depth, a shielding or
  device specification, or exposure guidance. No transmission,
  no exposure procedure, no device: live RF UNAVAILABLE until
  Erik connects a real calibrated device he owns.

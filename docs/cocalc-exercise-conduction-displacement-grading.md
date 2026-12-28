# CoCalc Exercise AP: grade conduction-vs-displacement signatures (Advance 123)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not graded here. No
current density here is a measured current, a dose, a safe depth,
or an exposure instruction; it is model arithmetic on a cited
point only, never a dose.

Grade a reported conduction-vs-displacement quintuple
(J_c, J_d, |J| A/m² per V/m, J_c/J_d, phase(J/E) degrees) for the
cited muscle point at 2.45 GHz (Moqadam & Kazemi 2023 Table 2 in
`data/materials.json`: ε′ 52.7, σ 1.74 S/m, extra tan δ 0) with
`grade_conduction_displacement(...)` in
`notebooks/cocalc_exercises.py`. Correct: J_c = σ = **1.7400**,
J_d = ωε₀ε′ = **7.1830**, |J| = **7.3907** (hypotenuse, never
the scalar sum 8.9230), J_c/J_d = tan δ = **0.2422**, phase =
90° − loss angle = **76.3830°**. Every signature below is
recomputed from the cited point in the notebook self-checks and
`tests/test_calculator.js`; each carries the quintuple its filed
error implies, except the one-field slips (SCALAR_SUM, DIFFERENCE,
PHASE_SWAPPED, RATIO_INVERTED), which keep the correct set with
one wrong field. GHZ_AS_MHZ is the trap Advance 122 named: J_c
does not move (1.7400) while J_d collapses to 0.0072 and the
ratio explodes to 242.2389, so J_c alone grades it
CORRECT-looking and the full quintuple is required.

## Signatures (J_c, J_d, |J|, J_c/J_d, phase°)

| Signature | J_c | J_d | \|J\| | J_c/J_d | phase° |
|---|---:|---:|---:|---:|---:|
| CORRECT | 1.7400 | 7.1830 | 7.3907 | 0.2422 | 76.3830 |
| SCALAR_SUM | 1.7400 | 7.1830 | 8.9230 | 0.2422 | 76.3830 |
| DIFFERENCE | 1.7400 | 7.1830 | 5.4430 | 0.2422 | 76.3830 |
| EPS_PRIME_DROPPED | 1.7400 | 0.1363 | 1.7453 | 12.7660 | 4.4790 |
| EPS_PP_FOR_EPS_PRIME | 1.7400 | 1.7400 | 2.4607 | 1.0000 | 45.0000 |
| MAGNITUDE_EPS | 1.7400 | 7.3907 | 7.5928 | 0.2354 | 76.7521 |
| SQRT_EPS_PRIME | 1.7400 | 0.9895 | 2.0017 | 1.7585 | 29.6250 |
| F_FOR_OMEGA | 1.7400 | 1.1432 | 2.0820 | 1.5220 | 33.3056 |
| TWO_PI_TWICE | 1.7400 | 45.1321 | 45.1656 | 0.0386 | 87.7921 |
| SIGMA_AS_EPS_PP | 0.2372 | 7.1830 | 7.1869 | 0.0330 | 88.1089 |
| DOUBLE_COUNT | 3.4800 | 7.1830 | 7.9816 | 0.4845 | 64.1508 |
| PHASE_SWAPPED | 1.7400 | 7.1830 | 7.3907 | 0.2422 | 13.6170 |
| RATIO_INVERTED | 1.7400 | 7.1830 | 7.3907 | 4.1282 | 76.3830 |
| WRONG_POINT_0_90_GHZ | 0.9400 | 2.7553 | 2.9112 | 0.3412 | 71.1624 |
| WRONG_POINT_1_80_GHZ | 1.3400 | 5.3624 | 5.5273 | 0.2499 | 75.9698 |
| WRONG_POINT_3_00_GHZ | 2.1400 | 8.6887 | 8.9483 | 0.2463 | 76.1636 |
| WRONG_POINT_5_80_GHZ | 4.9620 | 15.6446 | 16.4126 | 0.3172 | 72.4025 |
| WRONG_TISSUE_BLOOD | 2.5400 | 7.9326 | 8.3294 | 0.3202 | 72.2451 |
| WRONG_TISSUE_SKIN | 1.4600 | 5.1794 | 5.3812 | 0.2819 | 74.2576 |
| WRONG_TISSUE_BONE | 0.3900 | 1.5538 | 1.6020 | 0.2510 | 75.9101 |
| WRONG_TISSUE_FAT | 0.1100 | 0.7197 | 0.7280 | 0.1528 | 81.3096 |
| GHZ_AS_MHZ | 1.7400 | 0.0072 | 1.7400 | 242.2389 | 0.2365 |
| LOSSLESS | 0.0000 | 7.1830 | 7.1830 | 0.0000 | 90.0000 |

Tolerances are absolute on every field: currents ±0.005 A/m² per
V/m, ratio ±0.0005, phase ±0.05°. Rounding (1.74, 7.18, 7.39,
0.242, 76.38) still grades CORRECT. The near pairs separate only
on the full quintuple: MAGNITUDE_EPS files J_d = 7.3907, exactly
|J| itself, and separates on ratio 0.2354 and phase 76.7521°
beside the correct 0.2422 and 76.3830°; WRONG_POINT_3_00_GHZ
ratio 0.2463 and WRONG_TISSUE_BONE ratio 0.2510 both pass
muscle's 0.2422 (bone/muscle 1.0361) and separate on the
currents; SIGMA_AS_EPS_PP |J| 7.1869 sits beside J_d 7.1830 and
separates on J_c 0.2372; PHASE_SWAPPED 13.6170° is the loss
angle itself (phase + loss angle = 90° is the check);
RATIO_INVERTED 4.1282 is Q = ωτ, never J_c/J_d. Widening
tolerances to force a match fails the exercise. A finite
lossless J_c never grades LOSSLESS — only J_c = 0 with ratio 0
and phase exactly 90° does.

## UNKNOWN gate

Anything else returns `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed
quintuple (the |ε| J_d 7.3907 beside the correct |J|, ratio, and
phase), an averaged quintuple — the CORRECT/SCALAR_SUM midpoint
|J| 8.1569 is no cited point and no single slip — a near-miss
outside every window, or a nan field. Log both input sets
(tissue, frequency, ε′, σ, extra tan δ) and recompute; never
average two nodes, never widen a window, and never grade a
scaled or interpolated blood 5.8 GHz current, a
displacement-dominance-as-no-dissipation claim, or a
dose/heating/safe-depth claim as a signature — those stay
UNAVAILABLE or fail outright. Only J_c dissipates; J_d is
reactive and averages zero power.

Next queued advance: assessment Exercise AP UNKNOWN cases, then
the next real quantity — each verified before it is called done.

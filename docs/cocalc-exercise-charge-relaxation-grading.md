# CoCalc Exercise AN: grade charge-relaxation signatures (Advance 117)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not graded here. SAR
anywhere in this lab is a computed estimate from an entered
E-field — not a measurement, not compliance, never a dose, and this
page is not exposure guidance. Charge-relaxation time τ, ωτ, and
formal f_r here are model arithmetic on cited points only — never
a dose, a safe depth, a measured decay, or an exposure
instruction. Behaviour at formal f_r is UNAVAILABLE: ε′ and σ
there are not cited points, and no signature below grades a
crossover claim as correct.

Grade a reported charge-relaxation triple (τ ps, ωτ, formal
f_r GHz) for the cited muscle point at 2.45 GHz (Moqadam &
Kazemi 2023 Table 2 in `data/materials.json`: ε′ 52.7,
σ 1.74 S/m, extra tan δ 0) with `grade_charge_relaxation(...)`
in `notebooks/cocalc_exercises.py`. Correct: τ = ε₀ε′/σ =
**268.1699 ps**, ωτ = ε′/ε″ = Q = **4.1282**, formal
f_r = f·tan δ = **0.5935 GHz** (arithmetic only). Every signature
below is recomputed from the cited point in the notebook
self-checks and `tests/test_calculator.js`; each carries the
triple its filed error implies, except the one-field slips
(OMEGA_TAU_INVERTED, FR_MISSING_2PI), which keep the correct set
with one wrong field. GHZ_AS_MHZ is the trap Advance 116 named:
τ and formal f_r do not move, only ωτ collapses to 0.0041, so τ
alone grades it CORRECT-looking and the full triple is required.

## Signatures (τ ps, ωτ, formal f_r GHz)

| Signature | τ ps | ωτ | formal f_r GHz |
|---|---:|---:|---:|
| CORRECT | 268.1699 | 4.1282 | 0.5935 |
| EPS_PRIME_DROPPED | 5.0886 | 0.0783 | 31.2767 |
| EPS_PP_FOR_EPS_PRIME | 64.9612 | 1.0000 | 2.4500 |
| PERIOD_AS_TAU | 408.1633 | 6.2832 | 0.3899 |
| TWO_PI_HIGH | 1684.9614 | 25.9380 | 0.0945 |
| TWO_PI_LOW | 42.6806 | 0.6570 | 3.7290 |
| DOUBLE_COUNT | 134.0850 | 2.0641 | 1.1870 |
| SIGMA_AS_EPS_PP | 1967.5030 | 30.2874 | 0.0809 |
| MAGNITUDE_EPS | 275.9259 | 4.2475 | 0.5768 |
| SQRT_EPS_PRIME | 36.9407 | 0.5687 | 4.3084 |
| EPS0_DROPPED | 30.2874 | 0.4662 | 5.2548 |
| OMEGA_TAU_INVERTED | 268.1699 | 0.2422 | 0.5935 |
| FR_MISSING_2PI | 268.1699 | 4.1282 | 3.7290 |
| TAU_NS_DIGITS_AS_PS | 0.2682 | 0.0041 | 593.4854 |
| TAU_PS_AS_NS | 268169.9412 | 4128.1555 | 0.0006 |
| WRONG_POINT_0_90_GHZ | 518.3468 | 2.9312 | 0.3070 |
| WRONG_POINT_5_80_GHZ | 86.5166 | 3.1529 | 1.8396 |
| WRONG_TISSUE_FAT | 425.0010 | 6.5424 | 0.3745 |
| WRONG_TISSUE_BONE | 258.8147 | 3.9841 | 0.6149 |
| WRONG_TISSUE_BLOOD | 202.8794 | 3.1231 | 0.7845 |
| GHZ_AS_MHZ | 268.1699 | 0.0041 | 0.5935 |
| LOSSLESS | Infinity | Infinity | 0.0000 |

Tolerances are absolute on every field: τ ±0.05 ps, ωτ ±0.005,
formal f_r ±0.005 GHz. Rounding (268.17, 4.13, 0.594) still
grades CORRECT. The near pairs separate only on the full triple:
MAGNITUDE_EPS 275.9259 ps is 2.9% high and breaks ωτ = Q
(4.2475 beside 4.1282); WRONG_TISSUE_BONE 258.8147 ps is the
closest wrong tissue (muscle/bone ratio 1.0361) and separates on
all three fields; TWO_PI_LOW and FR_MISSING_2PI share formal
f_r 3.7290 GHz and separate on τ and ωτ; GHZ_AS_MHZ and
TAU_NS_DIGITS_AS_PS share ωτ 0.0041 and separate on τ and
formal f_r; OMEGA_TAU_INVERTED and GHZ_AS_MHZ share the correct
τ and formal f_r and separate only on ωτ (0.2422 beside 0.0041).
Widening tolerances to force a match fails the exercise. A
finite lossless τ never grades LOSSLESS — only Infinity does.

## UNKNOWN gate

Anything else returns `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed
triple (the |ε| τ 275.9259 beside the correct ωτ and formal
f_r), an averaged triple — the CORRECT/DOUBLE_COUNT midpoint
(201.1275, 3.0961, 0.8902) is no cited point and no single
slip — a near-miss outside every window, or a nan field. Log
both input sets (tissue, frequency, ε′, σ, extra tan δ) and
recompute; never average two nodes, never widen a window, and
never grade a scaled or interpolated blood 5.8 GHz τ, a
crossover at formal f_r, or a dose/decay/safe-depth claim as a
signature — those stay UNAVAILABLE or fail outright.

Next queued advance: assessment Exercise AN UNKNOWN cases, then
the next real quantity — each verified before it is called done.

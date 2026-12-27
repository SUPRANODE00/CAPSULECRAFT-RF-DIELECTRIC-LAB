# CoCalc Exercise AF: grade Γ-from-refractive-indices signatures (Advance 93)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not graded here. SAR
anywhere in this lab is a computed estimate from an entered
E-field — not a measurement, not compliance, never a dose, and this
page is not exposure guidance. Γ here is arithmetic only — never a
dose or safe-depth.

Grade a reported Γ-from-refractive-indices quadruple
(Re Γ, Im Γ, reflected %, ∠Γ°) for the cited fat→muscle interface
at 2.45 GHz (Moqadam & Kazemi 2023 Table 2 in
`data/materials.json`: fat ε′ 5.28, σ 0.11 S/m; muscle ε′ 52.7,
σ 1.74 S/m; μr = 1 both sides, `e^(jωt)`) with
`grade_gamma_from_refractive_index(...)` in
`notebooks/cocalc_exercises.py`. Correct:
Γ = (N₁−N₂)/(N₁+N₂) = **−0.522414 + j0.015634**, reflected
**27.32%**, ∠Γ **178.29°**. Every signature below is recomputed
from the cited points in the notebook self-checks and
`tests/test_calculator.js`; at μr = 1 several values repeat the
Advance 87 Y-form signatures exactly — that agreement is the
identity check, not a second measurement. The one signature unique
to the N form is EPSILON_AS_N (root dropped).

## Signatures (Re Γ, Im Γ, reflected %, ∠Γ°)

| Signature | Re Γ | Im Γ | Reflected % | ∠Γ° |
|---|---:|---:|---:|---:|
| CORRECT | −0.522414 | +0.015634 | 27.32 | 178.29 |
| ETA_ORDER_COPY | +0.522414 | −0.015634 | 27.32 | −1.71 |
| MAGNITUDE_N_ONLY | −0.522239 | 0 | 27.27 | 180.00 |
| N_PRIME_ONLY | −0.520711 | 0 | 27.11 | 180.00 |
| KAPPA_ONLY | −0.665859 | 0 | 44.34 | 180.00 |
| LOSSLESS | −0.519148 | 0 | 26.95 | 180.00 |
| SIGMA_AS_EPS_PP | −0.519211 | +0.002223 | 26.96 | 179.75 |
| EPSILON_AS_N | −0.821152 | +0.014029 | 67.45 | 179.02 |
| CONJUGATED | −0.522414 | −0.015634 | 27.32 | −178.29 |
| ATAN_QUADRANT_LOSS | −0.522414 | +0.015634 | 27.32 | −1.71 |
| RADIANS_AS_DEGREES | −0.522414 | +0.015634 | 27.32 | 3.1117 |
| RECIPROCAL_SUM_DIFFERENCE | −1.912476 | −0.057234 | 366.08 | −178.29 |
| FIELD_AS_POWER | −0.522414 | +0.015634 | 52.26 | 178.29 |
| TAU_AS_GAMMA | +0.477586 | +0.015634 | 22.83 | 1.87 |
| DIRECTION_AVERAGED | 0 | 0 | 0.00 | 0.00 |
| WRONG_INTERFACE_BLOOD_MUSCLE | +0.029891 | −0.018041 | 0.12 | −31.11 |

Tolerances are absolute on every field: parts ±0.0005, reflected
±0.05 percentage points, phase ±0.05°. Rounding
(−0.522, +0.016, 27.3, 178.3) still grades CORRECT. The on-axis
near cluster — MAGNITUDE_N_ONLY −0.522239, N_PRIME_ONLY −0.520711,
LOSSLESS −0.519148, SIGMA_AS_EPS_PP −0.519211 + j0.002223 at
179.75° — separates only on the full quadruple; widening the
tolerances to force a match fails the exercise. EPSILON_AS_N at
−0.821152 sits far from that cluster: a Γ near −0.82 means the
square root itself was dropped, (ε₁−ε₂)/(ε₁+ε₂).

## UNKNOWN gate

Anything else returns `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed
quadruple (correct pair beside another signature's reflected % or
phase), an averaged pair, a near-miss outside tolerance, or a
`nan` field. UNKNOWN means log both input sets and recompute from
the cited points — never force a diagnosis, never average the two
nodes, and never widen tolerances until something matches. A
scaled or interpolated blood 5.8 GHz Γ is fabricated: UNAVAILABLE,
not graded.

Next queued advance: assessment Exercise AF UNKNOWN cases, then
the next real quantity — each verified before it is called done.

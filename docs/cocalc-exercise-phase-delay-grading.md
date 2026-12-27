# CoCalc Exercise AL: grade phase-delay signatures (Advance 111)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not graded here. SAR
anywhere in this lab is a computed estimate from an entered
E-field — not a measurement, not compliance, never a dose, and this
page is not exposure guidance. Phase delay, period T, and k₀ here
are model arithmetic only — never a dose, a safe depth, a
signal-arrival time, or a transmitter specification. Group delay
is UNAVAILABLE from a single cited point and is not graded.

Grade a reported phase-delay sextuple (delay ns/m, delay ps/mm,
k₀ rad/m, period T ns, delay per wavelength λ/vp ns, α Np/m) for
the cited muscle point at 2.45 GHz (Moqadam & Kazemi 2023 Table 2
in `data/materials.json`: ε′ 52.7, σ 1.74 S/m, extra tan δ 0) with
`grade_phase_delay(...)` in `notebooks/cocalc_exercises.py`.
Correct: τ = n′/c = **24.3895 ns/m** = **24.3895 ps/mm** (identical
digits, 1 ns/m = 1 ps/mm), k₀ = ω/c = **51.3482 rad/m**,
T = 1/f = **0.4082 ns**, λ/vp = T = **0.4082 ns**,
α **44.8257 Np/m**. Every signature below is recomputed from the
cited point in the notebook self-checks and
`tests/test_calculator.js`; each carries the fields its filed
error implies, except the one-field slips
(PER_WAVELENGTH_AS_PER_METRE, PERIOD_MISSING_2PI,
PERIOD_EXTRA_2PI, BETA_AS_K0, CYCLES_AS_K0, PS_PER_CM_AS_NS_PER_M,
PS_PER_MM_1000X), which keep the correct set with one wrong field.
α is in the sextuple because the near pair LOSSLESS_DELAY
24.2150 ns/m beside SIGMA_AS_EPS_PP 24.2183 ns/m (0.0033 ns/m
apart) separates only on α (0 beside 6.1529 Np/m) — never on delay
alone (Advance 110).

## Signatures (delay ns/m, delay ps/mm, k₀ rad/m, T ns, λ/vp ns, α Np/m)

| Signature | Delay ns/m | Delay ps/mm | k₀ rad/m | T ns | λ/vp ns | α Np/m |
|---|---:|---:|---:|---:|---:|---:|
| CORRECT | 24.3895 | 24.3895 | 51.3482 | 0.4082 | 0.4082 | 44.8257 |
| FREE_SPACE_DELAY | 3.3356 | 3.3356 | 51.3482 | 0.4082 | 0.4082 | 44.8257 |
| LOSSLESS_DELAY | 24.2150 | 24.2150 | 51.3482 | 0.4082 | 0.4082 | 0.0000 |
| SIGMA_AS_EPS_PP | 24.2183 | 24.2183 | 51.3482 | 0.4082 | 0.4082 | 6.1529 |
| MAGNITUDE_N | 24.5627 | 24.5627 | 51.3482 | 0.4082 | 0.4082 | 44.8257 |
| DOUBLE_COUNT | 24.8790 | 24.8790 | 51.3482 | 0.4082 | 0.4082 | 87.8875 |
| EPS_PRIME_AS_N | 175.7883 | 175.7883 | 51.3482 | 0.4082 | 0.4082 | 44.8257 |
| KAPPA_AS_N | 2.9119 | 2.9119 | 51.3482 | 0.4082 | 0.4082 | 44.8257 |
| INVERTED_N | 0.4562 | 0.4562 | 51.3482 | 0.4082 | 0.4082 | 44.8257 |
| PER_WAVELENGTH_AS_PER_METRE | 0.4082 | 24.3895 | 51.3482 | 0.4082 | 0.4082 | 44.8257 |
| PERIOD_MISSING_2PI | 24.3895 | 24.3895 | 51.3482 | 0.0650 | 0.4082 | 44.8257 |
| PERIOD_EXTRA_2PI | 24.3895 | 24.3895 | 51.3482 | 2.5646 | 0.4082 | 44.8257 |
| BETA_AS_K0 | 24.3895 | 24.3895 | 375.4466 | 0.4082 | 0.4082 | 44.8257 |
| CYCLES_AS_K0 | 24.3895 | 24.3895 | 8.1723 | 0.4082 | 0.4082 | 44.8257 |
| PS_PER_CM_AS_NS_PER_M | 243.8946 | 24.3895 | 51.3482 | 0.4082 | 0.4082 | 44.8257 |
| PS_PER_MM_1000X | 24.3895 | 24389.4632 | 51.3482 | 0.4082 | 0.4082 | 44.8257 |
| WRONG_POINT_0_90_GHZ | 25.0922 | 25.0922 | 18.8626 | 1.1111 | 1.1111 | 23.5380 |
| WRONG_POINT_5_80_GHZ | 23.5098 | 23.5098 | 121.5590 | 0.1724 | 0.1724 | 132.6135 |
| WRONG_TISSUE_SKIN | 20.7616 | 20.7616 | 51.3482 | 0.4082 | 0.4082 | 44.1846 |
| WRONG_TISSUE_BLOOD | 25.7634 | 25.7634 | 51.3482 | 0.4082 | 0.4082 | 61.9455 |
| GHZ_AS_MHZ | 267.0472 | 267.0472 | 0.0513 | 408.1633 | 408.1633 | 4.0939 |

Tolerances are absolute on every field: delay ns/m and ps/mm
±0.01, k₀ ±0.05 rad/m, T and λ/vp ±0.005 ns, α ±0.05 Np/m.
Rounding (24.39, 24.39, 51.35, 0.41, 0.41, 44.83) still grades
CORRECT. The near pairs — LOSSLESS_DELAY beside SIGMA_AS_EPS_PP
(delay 0.0033 ns/m apart, α 0 beside 6.1529), LOSSLESS_DELAY
beside CORRECT (delay only 0.72% low, α 0 beside 44.8257),
KAPPA_AS_N 2.9119 beside FREE_SPACE_DELAY 3.3356 (both under the
correct delay, only one under free space), INVERTED_N 0.4562
beside PER_WAVELENGTH_AS_PER_METRE 0.4082 (separate on ps/mm) —
separate only on the full sextuple; widening the delay tolerance
alone cannot merge LOSSLESS_DELAY into CORRECT while α is filed,
and widening tolerances to force a match fails the exercise.
k₀ and T cannot catch a wrong tissue — they are tissue-invariant
at 2.45 GHz; the filed delay and α can.

## UNKNOWN gate

Anything else returns `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed
sextuple (a wrong delay beside the correct derived fields, or the
correct delay beside another signature's k₀, T, λ/vp, or α), an
averaged sextuple — the CORRECT/LOSSLESS_DELAY midpoint
(24.3023, 24.3023, 51.3482, 0.4082, 0.4082, 22.4129) included —
or a `nan` field. UNKNOWN means log both input sets and recompute
from the cited point — never force a diagnosis, never average the
two nodes, and never widen tolerances until something matches. A
scaled or interpolated blood 5.8 GHz delay, or any group delay
from one cited point, is fabricated: UNAVAILABLE, not graded.

Next queued advance: assessment Exercise AL UNKNOWN cases, then
the next real quantity — each verified before it is called done.

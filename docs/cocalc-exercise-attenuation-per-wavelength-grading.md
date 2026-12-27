# CoCalc Exercise AH: grade attenuation-per-wavelength signatures (Advance 99)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not graded here. SAR
anywhere in this lab is a computed estimate from an entered
E-field — not a measurement, not compliance, never a dose, and this
page is not exposure guidance. α·λ, dB/λ, remaining fractions, and
δ/λ here are arithmetic only — never a dose or safe-depth.

Grade a reported attenuation-per-wavelength quintuple
(Np/λ, dB/λ, field-left %, power-left %, δ/λ) for the cited muscle
point at 2.45 GHz (Moqadam & Kazemi 2023 Table 2 in
`data/materials.json`: ε′ 52.7, σ 1.74 S/m, extra tan δ 0) with
`grade_attenuation_per_wavelength(...)` in
`notebooks/cocalc_exercises.py`. Correct:
α·λ = 2πκ/n′ = **0.7502 Np/λ**, **6.52 dB/λ**, field left
**47.23%**, power left **22.31%**, δ/λ **1.333**. Every signature
below is recomputed from the cited point in the notebook
self-checks and `tests/test_calculator.js`; each carries the
derived fields its filed α·λ implies, except the one-field slips
(half/double/ln-10 dB rate, field/power swapped, half-wavelength
field, lost-as-remaining, δ/λ inverted), which keep the correct
α·λ with one wrong derived field.

## Signatures (Np/λ, dB/λ, field-left %, power-left %, δ/λ)

| Signature | Np/λ | dB/λ | Field-left % | Power-left % | δ/λ |
|---|---:|---:|---:|---:|---:|
| CORRECT | 0.7502 | 6.52 | 47.23 | 22.31 | 1.333 |
| FREE_SPACE_LAMBDA | 5.4851 | 47.64 | 0.41 | 0.00 | 0.182 |
| MISSING_2PI | 0.1194 | 1.04 | 88.75 | 78.76 | 8.376 |
| TAN_DELTA_FOR_HALF | 1.5220 | 13.22 | 21.83 | 4.76 | 0.657 |
| HALF_DB_RATE | 0.7502 | 3.26 | 47.23 | 22.31 | 1.333 |
| DOUBLE_DB_RATE | 0.7502 | 13.03 | 47.23 | 22.31 | 1.333 |
| LN10_DB_RATE | 0.7502 | 1.73 | 47.23 | 22.31 | 1.333 |
| LOSSLESS_LAMBDA | 0.7556 | 6.56 | 46.97 | 22.07 | 1.323 |
| SIGMA_AS_EPS_PP | 0.1037 | 0.90 | 90.15 | 81.27 | 9.643 |
| DOUBLE_COUNT | 1.4419 | 12.52 | 23.65 | 5.59 | 0.694 |
| PER_METRE_FILED | 44.8257 | 389.35 | 0.00 | 0.00 | 0.022 |
| LAMBDA_MM_AS_M | 750.168 | 6515.88 | 0.00 | 0.00 | 0.001 |
| FIELD_POWER_SWAPPED | 0.7502 | 6.52 | 22.31 | 47.23 | 1.333 |
| HALF_WAVELENGTH_FIELD | 0.7502 | 6.52 | 68.72 | 22.31 | 1.333 |
| LOST_AS_REMAINING | 0.7502 | 6.52 | 52.77 | 77.69 | 1.333 |
| DELTA_INVERTED | 0.7502 | 6.52 | 47.23 | 22.31 | 0.750 |
| WRONG_POINT_0_90_GHZ | 1.0423 | 9.05 | 35.26 | 12.44 | 0.959 |
| WRONG_POINT_5_80_GHZ | 0.9725 | 8.45 | 37.81 | 14.30 | 1.028 |
| GHZ_AS_MHZ | 6.2573 | 54.35 | 0.19 | 0.00 | 0.160 |
| LOSSLESS | 0.0000 | 0.00 | 100.00 | 100.00 | ∞ |

Tolerances are absolute on every field: Np/λ ±0.0005, dB/λ ±0.05,
field/power ±0.05 percentage points, δ/λ ±0.005. Rounding
(0.750, 6.52, 47.2, 22.3, 1.333) still grades CORRECT. The near
pairs — LOSSLESS_LAMBDA 0.7556 beside CORRECT 0.7502 (only 0.72%
high), SIGMA_AS_EPS_PP 0.1037 beside MISSING_2PI 0.1194,
DOUBLE_COUNT 1.4419 beside TAN_DELTA_FOR_HALF 1.5220 — separate
only on the full quintuple; widening the tolerances to force a
match fails the exercise. LOSSLESS δ/λ = ∞ matches only ∞, never
a large finite stand-in such as 999.

## UNKNOWN gate

Anything else returns `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed
quintuple (a wrong α·λ beside the correct derived fields, or the
correct α·λ beside another signature's dB/λ or fractions), an
averaged quintuple, a near-miss outside tolerance — the
CORRECT/LOSSLESS_LAMBDA midpoint (0.7529, 6.54, 47.10, 22.19,
1.328) included — or a `nan` field. UNKNOWN means log both input
sets and recompute from the cited point — never force a diagnosis,
never average the two nodes, and never widen tolerances until
something matches. A scaled or interpolated blood 5.8 GHz α·λ is
fabricated: UNAVAILABLE, not graded.

Next queued advance: assessment Exercise AH UNKNOWN cases, then
the next real quantity — each verified before it is called done.

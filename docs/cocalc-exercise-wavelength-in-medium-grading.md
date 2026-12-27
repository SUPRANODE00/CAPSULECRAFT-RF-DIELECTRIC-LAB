# CoCalc Exercise AJ: grade wavelength-in-medium signatures (Advance 105)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not graded here. SAR
anywhere in this lab is a computed estimate from an entered
E-field — not a measurement, not compliance, never a dose, and this
page is not exposure guidance. λ, λ/2, λ/4, compression λ₀/λ, and
cycles per metre here are model arithmetic only — never a dose, a
safe depth, a layer thickness to build, or a shielding
specification.

Grade a reported wavelength sextuple (λ mm, λ/2 mm, λ/4 mm,
compression λ₀/λ, cycles/m, α Np/m) for the cited muscle point at
2.45 GHz (Moqadam & Kazemi 2023 Table 2 in `data/materials.json`:
ε′ 52.7, σ 1.74 S/m, extra tan δ 0) with
`grade_wavelength_in_medium(...)` in `notebooks/cocalc_exercises.py`.
Correct: λ = 2π/β = λ₀/n′ = **16.7352 mm** (λ₀ 122.3643 mm),
λ/2 **8.3676 mm**, λ/4 **4.1838 mm**, compression **7.3118**,
**59.7542 cycles/m**, α **44.8257 Np/m**. Every signature below is
recomputed from the cited point in the notebook self-checks and
`tests/test_calculator.js`; each carries the λ/2, λ/4, compression,
and cycles/m its filed λ implies and the α its filed loss model
implies, except the one-field slips (BETA_AS_CYCLES,
COMPRESSION_INVERTED, COMPRESSION_CYCLES_SWAPPED), which keep the
correct λ set with one wrong derived field. α is in the sextuple
because the near pair LOSSLESS_LAMBDA λ 16.8558 mm beside
SIGMA_AS_EPS_PP λ 16.8535 mm (0.0023 mm apart) separates only on
α (0 beside 6.1529 Np/m) — never on λ alone (Advance 104).

## Signatures (λ mm, λ/2 mm, λ/4 mm, compression, cycles/m, α Np/m)

| Signature | λ mm | λ/2 mm | λ/4 mm | Compression | Cycles/m | α Np/m |
|---|---:|---:|---:|---:|---:|---:|
| CORRECT | 16.7352 | 8.3676 | 4.1838 | 7.3118 | 59.7542 | 44.8257 |
| FREE_SPACE_LAMBDA | 122.3643 | 61.1821 | 30.5911 | 1.0000 | 8.1723 | 44.8257 |
| MISSING_2PI | 2.6635 | 1.3317 | 0.6659 | 45.9413 | 375.4466 | 44.8257 |
| EXTRA_2PI | 105.1505 | 52.5753 | 26.2876 | 1.1637 | 9.5102 | 44.8257 |
| LOSSLESS_LAMBDA | 16.8558 | 8.4279 | 4.2139 | 7.2595 | 59.3268 | 0.0000 |
| SIGMA_AS_EPS_PP | 16.8535 | 8.4268 | 4.2134 | 7.2605 | 59.3348 | 6.1529 |
| DOUBLE_COUNT | 16.4060 | 8.2030 | 4.1015 | 7.4585 | 60.9534 | 87.8875 |
| MAGNITUDE_N | 16.6172 | 8.3086 | 4.1543 | 7.3637 | 60.1786 | 44.8257 |
| EPS_PRIME_AS_N | 2.3219 | 1.1610 | 0.5805 | 52.7000 | 430.6813 | 44.8257 |
| KAPPA_AS_N | 140.1693 | 70.0847 | 35.0423 | 0.8730 | 7.1342 | 44.8257 |
| HALF_AS_LAMBDA | 8.3676 | 4.1838 | 2.0919 | 14.6236 | 119.5084 | 44.8257 |
| QUARTER_AS_LAMBDA | 4.1838 | 2.0919 | 1.0460 | 29.2471 | 239.0167 | 44.8257 |
| DELTA_AS_LAMBDA | 22.3086 | 11.1543 | 5.5772 | 5.4851 | 44.8257 | 44.8257 |
| BETA_AS_CYCLES | 16.7352 | 8.3676 | 4.1838 | 7.3118 | 375.4466 | 44.8257 |
| COMPRESSION_INVERTED | 16.7352 | 8.3676 | 4.1838 | 0.1368 | 59.7542 | 44.8257 |
| COMPRESSION_CYCLES_SWAPPED | 16.7352 | 8.3676 | 4.1838 | 59.7542 | 7.3118 | 44.8257 |
| CM_AS_MM | 1.6735 | 0.8368 | 0.4184 | 73.1178 | 597.5418 | 44.8257 |
| LAMBDA_MM_AS_M | 16735.2296 | 8367.6148 | 4183.8074 | 0.0073 | 0.0598 | 44.8257 |
| WRONG_POINT_0_90_GHZ | 44.2812 | 22.1406 | 11.0703 | 7.5224 | 22.5830 | 23.5380 |
| WRONG_POINT_5_80_GHZ | 7.3337 | 3.6668 | 1.8334 | 7.0481 | 136.3568 | 132.6135 |
| WRONG_TISSUE_SKIN | 19.6595 | 9.8297 | 4.9149 | 6.2242 | 50.8660 | 44.1846 |
| WRONG_TISSUE_BLOOD | 15.8427 | 7.9214 | 3.9607 | 7.7237 | 63.1205 | 61.9455 |
| GHZ_AS_MHZ | 1528.4313 | 764.2156 | 382.1078 | 80.0587 | 0.6543 | 4.0939 |

Tolerances are absolute on every field: λ, λ/2, λ/4 ±0.01 mm,
compression ±0.005, cycles/m ±0.05, α ±0.05 Np/m. Rounding
(16.74, 8.37, 4.18, 7.31, 59.75, 44.83) still grades CORRECT. The
near pairs — LOSSLESS_LAMBDA beside SIGMA_AS_EPS_PP (λ 0.0023 mm
apart, α 0 beside 6.1529), LOSSLESS_LAMBDA beside CORRECT (λ only
0.72% high, α 0 beside 44.8257), MISSING_2PI 2.6635 beside
EPS_PRIME_AS_N 2.3219, MISSING_2PI cycles 375.4466 shared with
BETA_AS_CYCLES — separate only on the full sextuple; widening the
λ tolerance alone cannot merge LOSSLESS_LAMBDA into CORRECT while
α is filed, and widening tolerances to force a match fails the
exercise.

## UNKNOWN gate

Anything else returns `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed
sextuple (a wrong λ beside the correct derived fields, or the
correct λ beside another signature's compression, cycles/m, or α),
an averaged sextuple — the CORRECT/LOSSLESS_LAMBDA midpoint
(16.7955, 8.3978, 4.1989, 7.2857, 59.5405, 22.4129) included — or a
`nan` field. UNKNOWN means log both input sets and recompute from
the cited point — never force a diagnosis, never average the two
nodes, and never widen tolerances until something matches. A scaled
or interpolated blood 5.8 GHz λ is fabricated: UNAVAILABLE, not
graded.

Next queued advance: assessment Exercise AJ UNKNOWN cases, then
the next real quantity — each verified before it is called done.

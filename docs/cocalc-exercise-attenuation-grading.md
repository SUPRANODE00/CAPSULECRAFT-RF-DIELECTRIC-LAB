# CoCalc Exercise P: grade attenuation-dB signatures (Advance 45)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation, real endpoint checks.
`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE
(no device connected; opens only when Erik connects a real, calibrated
device he owns). Blood at 5.8 GHz is `UNAVAILABLE` in the verified
sources and is never interpolated, scaled, or substituted. SAR anywhere
in this lab is a computed estimate σ|E|²/ρ from an entered E-field —
not a measurement, not compliance, and never a dose.

## Task

In CoCalc (cocalc.ai, Erik signs in himself), run
`notebooks/cocalc_exercises.py`, then grade a reported
(dB/m, half-power mm, 10 dB mm) triple for muscle at the cited
2.45 GHz point (ε′ 52.7, σ 1.74 S/m — Moqadam & Kazemi 2023
Table 2) with
`grade_attenuation(db_per_m, half_power_mm, ten_db_mm)`.
State the cited point as a pair first — tissue and frequency —
because several signatures are a correct number from the wrong
point, the wrong unit, or the wrong distance (Advance 44), not
bad arithmetic. Distances in each wrong-rate signature are the
ones that wrong rate implies (3.0103 dB and 10 dB divided by it),
so the triple is internally consistent with its own error.

## Signatures (diagnostics recomputed from the cited point, Advance 44)

| Grade | dB/m | Half-power (mm) | 10 dB (mm) | Meaning |
|---|---|---|---|---|
| CORRECT | 389.35 | 7.73 | 25.68 | 8.685889638·α; half-power is 3.0103 dB |
| HALF_RATE | 194.68 | 15.46 | 51.37 | 4.343·α, "power halves it"; distances double |
| DOUBLE_RATE | 778.70 | 3.87 | 12.84 | 17.372·α, 20·log₁₀ on the power ratio |
| ALPHA_AS_DB | 44.83 | 67.16 | 223.09 | α in Np/m filed as dB/m; 10 dB filed as 10/α |
| DB_PER_CM_AS_DB_PER_M | 3.8935 | 773.16 | 2568.38 | dB/cm digits, dB/m unit; distances ×100 |
| LN10_SLIP | 103.21 | 29.17 | 96.89 | α·ln 10 instead of 20·log₁₀(e)·α |
| BETA_AS_ALPHA | 3261.09 | 0.92 | 3.07 | β 375.45 rad/m converted as if it were α |
| SIGMA_AS_ALPHA | 15.11 | 199.18 | 661.66 | σ 1.74 S/m converted as if it were α |
| WRONG_POINT_3GHZ | 481.68 | 6.25 | 20.76 | correct rate at muscle 3.00 GHz, wrong row |
| WRONG_POINT_1_8GHZ | 297.32 | 10.12 | 33.63 | correct rate at muscle 1.80 GHz, wrong row |
| SIGN_DROPPED_RATE | −389.35 | 7.73 | 25.68 | signed level change filed as the rate |
| HALF_FIELD_AS_HALF_POWER | 389.35 | 15.46 | 25.68 | ln 2/α (6.0206 dB) filed as half-power |
| THREE_DB_NEAR_MISS | 389.35 | 7.71 | 25.68 | 3 dB used in place of 3.0103 dB |
| SKIN_DEPTH_AS_HALF_POWER | 389.35 | 22.31 | 25.68 | δ (8.686 dB) mislabelled half-power |
| TEN_OVER_ALPHA_AS_TEN_DB | 389.35 | 7.73 | 223.09 | 10/α filed as the 10 dB distance |
| ONE_DB_AS_TEN_DB | 389.35 | 7.73 | 2.57 | 1 dB distance filed as 10 dB, ×10 short |

The distance fields earn their place: SIGN_DROPPED_RATE,
HALF_FIELD_AS_HALF_POWER, THREE_DB_NEAR_MISS,
SKIN_DEPTH_AS_HALF_POWER, TEN_OVER_ALPHA_AS_TEN_DB, and
ONE_DB_AS_TEN_DB all sit at or beside the correct rate 389.35,
and only the distance pair separates a sign slip from a
half-field, 3 dB, skin-depth, or 10 dB-distance slip. Likewise
HALF_RATE's half-power 15.46 mm equals the half-field distance —
the rate field (194.68 vs 389.35) is what separates them.

## Tolerances and the UNKNOWN gate

Absolute tolerances: dB/m ±0.50, half-power ±0.005 mm,
10 dB ±0.05 mm on every field. Rounding still grades CORRECT:
(389.4, 7.73, 25.7) → CORRECT. The half-power window is
deliberately far below the 0.02 mm gap to THREE_DB_NEAR_MISS
(7.71 mm) — widening it merges that near-miss into CORRECT.

Anything else is `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed triple
(half-rate 194.68 with correct distances 7.73 / 25.68), an
averaged CORRECT/HALF_RATE triple (292.02, 11.60, 38.53), a
near-miss 10 dB distance (389.35, 7.73, 30.00), or a `nan`
rate must stay UNKNOWN here. Log both input sets in the lab
notebook (Advance 3); never average, scale, widen tolerances, or
force a diagnosis. A scaled blood 5.8 GHz dB rate, or any dB
rate or distance presented as a dose, a safe depth, or a
shielding specification, fails the honesty gate outright: blood
5.8 GHz stays UNAVAILABLE, and no attenuation quantity here is
ever a dose.

Boundaries: authorized equipment/services only (Erik's own
GitHub/CoCalc/endpoints); no RF jamming, no intercepting
communications, no targeting, no RF transmission or tissue-exposure
instructions; sponsor amounts UNSET, nothing collected.

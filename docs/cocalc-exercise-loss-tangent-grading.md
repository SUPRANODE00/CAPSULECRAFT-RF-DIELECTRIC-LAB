# CoCalc Exercise R: grade loss-tangent signatures (Advance 51)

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
(tan δ, loss angle °, Q) triple for muscle at the cited
2.45 GHz point (ε′ 52.7, σ 1.74 S/m — Moqadam & Kazemi 2023
Table 2) with
`grade_loss_tangent(tan_delta, loss_angle_deg, quality_factor)`.
State the cited point as a pair first — tissue and frequency —
because several signatures are a correct number from the wrong
point, the wrong form, or the wrong quantity (Advance 50), not
bad arithmetic. In each wrong-tan signature the angle and Q are
the ones that filed tan δ implies (atan and reciprocal), so the
triple is internally consistent with its own error; a wrong tan δ
filed beside the correct angle and Q is a mixed triple and stays
UNKNOWN.

## Signatures (diagnostics recomputed from the cited point, Advance 50)

| Grade | tan δ | Loss angle (°) | Q | Meaning |
|---|---|---|---|---|
| CORRECT | 0.2422 | 13.62 | 4.128 | ε″/ε′ = 12.766/52.7; tan δ·Q = 1 |
| SIGMA_OVER_EPS_PRIME | 0.0330 | 1.89 | 30.287 | σ/ε′ = 1.74/52.7; ωε₀ conversion missing |
| EPS_DOUBLE_PRIME_AS_TAN | 12.766 | 85.52 | 0.078 | ε″ itself filed as the ratio |
| PERCENT_AS_RATIO | 24.2239 | 87.64 | 0.041 | 100·tan δ filed as tan δ |
| Q_AS_TAN | 4.128 | 76.38 | 0.242 | Q (or ε′/ε″) filed as tan δ |
| DOUBLE_COUNT | 0.4845 | 25.85 | 2.064 | extra tan δ left on published σ; Q halves |
| SQRT_TAN | 0.4922 | 26.21 | 2.032 | √tan δ filed as tan δ, near double-count |
| ANGLE_AS_TAN | 13.617 | 85.80 | 0.073 | loss angle in degrees filed as the ratio |
| RADIANS_AS_TAN | 0.2377 | 13.37 | 4.208 | loss angle in radians filed as tan δ |
| TAN_HALF_ANGLE | 0.1194 | 6.81 | 8.376 | tan(δ/2), the η-phase tangent |
| TAN_HALVED | 0.1211 | 6.91 | 8.256 | tan δ/2, near-miss pair with tan(δ/2) |
| SIN_DELTA_AS_TAN | 0.2354 | 13.25 | 4.248 | sin δ filed as tan δ, close at small δ |
| GHZ_AS_MHZ | 242.2389 | 89.76 | 0.004 | GHz typed as MHz in ε″ = σ/(ωε₀), ×1000 |
| WRONG_POINT_1_8GHZ | 0.2499 | 14.03 | 4.002 | correct tan δ at muscle 1.80 GHz, wrong row |
| WRONG_POINT_3GHZ | 0.2463 | 13.84 | 4.060 | correct tan δ at muscle 3.00 GHz, wrong row |
| SIGN_CARRIED | −0.2422 | −13.62 | −4.128 | minus from ε = ε′ − jε″ carried into the ratio |
| DB_AS_TAN | −6.1576 | −80.78 | −0.162 | 10·log₁₀(tan δ) level filed as the ratio |

The angle and Q fields earn their place: DOUBLE_COUNT (0.4845)
and SQRT_TAN (0.4922) differ by only 0.0077 in tan δ, TAN_HALF_ANGLE
(0.1194) and TAN_HALVED (0.1211) by 0.0017, and the wrong-point
pair 0.2499 / 0.2463 sits just above CORRECT 0.2422 — the full
triple, not tan δ alone, separates each near-miss pair. Likewise
RADIANS_AS_TAN (0.2377) and SIN_DELTA_AS_TAN (0.2354) bracket
nothing: both are below CORRECT and neither is rounding.

## Tolerances and the UNKNOWN gate

Absolute tolerances: tan δ ±0.0005, loss angle ±0.05°,
Q ±0.015 on every field. Rounding still grades CORRECT:
(0.242, 13.6, 4.13) → CORRECT. The tan δ window is deliberately
far below the 0.0017 gap in the half-angle pair and the 0.0036
gap between the wrong-point rows — widening it merges near-miss
signatures into each other or into CORRECT.

Anything else is `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed triple
(σ/ε′ 0.0330 with correct angle 13.62° and Q 4.128), an averaged
CORRECT/DOUBLE_COUNT triple (0.3634, 19.97, 2.752), a near-miss
Q (0.2422, 13.62, 4.50), or a `nan` tan δ must stay UNKNOWN here.
Log both input sets in the lab notebook (Advance 3); never average,
scale, widen tolerances, or force a diagnosis. A scaled blood
5.8 GHz tan δ, or any tan δ, loss angle, or Q presented as a dose,
a safe depth, or a shielding specification, fails the honesty gate
outright: blood 5.8 GHz stays UNAVAILABLE, and no loss-tangent
quantity here is ever a dose.

Boundaries: authorized equipment/services only (Erik's own
GitHub/CoCalc/endpoints); no RF jamming, no intercepting
communications, no targeting, no RF transmission or tissue-exposure
instructions; sponsor amounts UNSET, nothing collected.

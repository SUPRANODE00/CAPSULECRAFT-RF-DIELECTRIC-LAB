# CoCalc Exercise N: grade β / phase-velocity signatures (Advance 39)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation, real endpoint checks.
`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE
(no device connected; opens only when Erik connects a real, calibrated
device he owns). Blood at 5.8 GHz is `UNAVAILABLE` in the verified
sources and is never interpolated, scaled, or substituted. SAR anywhere
in this lab is a computed estimate σ|E|²/ρ from an entered E-field —
not a measurement, not compliance, and never a dose. Group velocity is
UNAVAILABLE from a single cited point and is not graded here.

## Task

In CoCalc (cocalc.ai, Erik signs in himself), run
`notebooks/cocalc_exercises.py`, then grade a reported
(β rad/m, vp Mm/s, slowing factor c/vp) triple for muscle at the
cited 2.45 GHz point (ε′ 52.7, σ 1.74 S/m — Moqadam & Kazemi 2023
Table 2) with `grade_beta(beta_rad_per_m, vp_mm_per_s, slowing_factor)`.
State the cited point as a pair first — tissue and frequency — because
half these signatures are a correct number from the wrong point or the
wrong quantity (Advance 38), not bad arithmetic.

## Signatures (diagnostics recomputed from the cited point, Advance 38)

| Grade | β (rad/m) | vp (Mm/s) | Slowing | Meaning |
|---|---|---|---|---|
| CORRECT | 375.45 | 41.00 | 7.312 | +1 root; vp = ω/β = f·λ < c |
| ALPHA_AS_BETA | 44.83 | 343.41 | 0.873 | α filed as β; vp = 1.1455c, an error, never a discovery |
| LOSSLESS_BETA | 372.76 | 41.30 | 7.259 | β = k₀√ε′, σ dropped; errs low (−0.72%) |
| MAGNITUDE_BETA | 378.11 | 40.71 | 7.364 | β = k₀√\|ε\|; errs high (+0.71%), bracketing CORRECT with LOSSLESS_BETA |
| NO_SQRT_EPS_PRIME | 2706.05 | 5.69 | 52.700 | β = k₀ε′; slowing factor lands on ε′ itself |
| SQRT_EPS_DOUBLE_PRIME | 183.46 | 83.91 | 3.573 | β = k₀√ε″, loss part rooted instead of ε′ |
| ONE_OVER_LAMBDA | 59.75 | 257.62 | 1.164 | β = 1/λ, the 2π dropped (cycles/m, not rad/m) |
| FREE_SPACE_K0 | 51.35 | 299.79 | 1.000 | k₀ reported as in-medium β; vp exactly c |
| DEG_PER_MM_AS_BETA | 21.51 | 715.61 | 0.419 | phase advance °/mm filed as rad/m; vp = 2.387c |
| BETA_IN_DEGREES | 21511.51 | 0.72 | 418.934 | β converted to degrees per metre, filed as rad/m |
| MISSING_2PI_VP | 375.45 | 6.53 | 45.941 | vp = f/β instead of ω/β; β right, vp 2π low |
| INVERTED_SLOWING | 375.45 | 2192.02 | 7.312 | vp = c·7.312 instead of c/7.312; triple internally inconsistent on purpose |
| SLOWING_AS_VP | 375.45 | 7.312 | 7.312 | dimensionless slowing factor filed as a velocity in Mm/s |
| WRONG_POINT_3GHZ_MIXED | 457.04 | 33.68 | 8.901 | 3.00 GHz β divided into 2.45 GHz ω; vp at the true 3.00 GHz point (41.24) would hide it |

The third field earns its place: MISSING_2PI_VP, INVERTED_SLOWING, and
SLOWING_AS_VP all report the correct β 375.45, and only the vp/slowing
pair separates a dropped 2π from an inverted division from a unitless
number filed as a velocity. Likewise LOSSLESS_BETA and MAGNITUDE_BETA
bracket CORRECT from below and above — direction of the miss is part
of the diagnosis, so the windows below must stay narrow enough not to
merge the bracket into CORRECT.

## Tolerances and the UNKNOWN gate

Absolute tolerances: β ±0.50 rad/m, vp ±0.05 Mm/s, slowing ±0.010 on
every field. Rounding still grades CORRECT: (375.5, 41.0, 7.31) →
CORRECT. The β window is deliberately far below the 2.69/2.66 rad/m
gaps to the lossless/magnitude near-misses.

Anything else is `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed triple
(α-as-β 44.83 with correct vp 41.00 and slowing 7.312), an averaged
CORRECT/LOSSLESS_BETA triple (374.11, 41.15, 7.286), a near-miss
slowing factor (375.45, 41.00, 7.50), or a `nan` β must stay UNKNOWN
here. Log both input sets in the lab notebook (Advance 3); never
average, scale, widen tolerances, or force a diagnosis. A scaled blood
5.8 GHz β/vp, a finite-difference group velocity, or any vp presented
as a signal delay or a dose fails the honesty gate outright: blood
5.8 GHz stays UNAVAILABLE, group velocity stays UNAVAILABLE, and no
phase velocity here is ever a dose.

Boundaries: authorized equipment/services only (Erik's own
GitHub/CoCalc/endpoints); no RF jamming, no intercepting
communications, no targeting, no RF transmission or tissue-exposure
instructions; sponsor amounts UNSET, nothing collected.

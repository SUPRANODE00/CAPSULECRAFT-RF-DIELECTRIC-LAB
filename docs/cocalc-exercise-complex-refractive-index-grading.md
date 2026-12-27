# CoCalc Exercise T: grade complex-refractive-index signatures (Advance 57)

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
(n′, κ, |N|) triple for muscle at the cited 2.45 GHz point
(ε′ 52.7, σ 1.74 S/m — Moqadam & Kazemi 2023 Table 2) with
`grade_refractive_index(n_prime, kappa, magnitude)`. State the
cited point as a pair first — tissue and frequency — because
several signatures are a correct number from the wrong point, the
wrong quantity, or the wrong convention (Advance 56), not bad
arithmetic. In each wrong-part signature the |N| field is the one
the filed pair implies, √(n′² + κ²), so the triple is internally
consistent with its own error; a wrong n′ or κ filed beside the
correct |N| is a mixed triple and stays UNKNOWN. The one
exception is EPS_MAG_AS_MAGNITUDE, where |ε| itself is filed as
|N| beside the correct pair.

## Signatures (diagnostics recomputed from the cited point, Advance 56)

| Grade | n′ | κ | \|N\| | Meaning |
|---|---|---|---|---|
| CORRECT | 7.3118 | 0.8730 | 7.3637 | N = 7.3118 − j0.8730; n′² − κ² = ε′ 52.7 |
| MAGNITUDE_AS_N | 7.3637 | 0.8730 | 7.4153 | \|N\| filed as n′; implied \|N\| then overshoots |
| LOSSLESS_SQRT_EPS | 7.2595 | 0 | 7.2595 | √ε′ at a lossy point; κ forced to 0 |
| PARTS_SWAPPED | 0.8730 | 7.3118 | 7.3637 | κ and n′ exchanged; \|N\| unchanged, identity fails |
| TAN_DELTA_AS_KAPPA | 7.3118 | 0.2422 | 7.3158 | tan δ filed as κ |
| SIGMA_AS_KAPPA | 7.3118 | 1.74 | 7.5160 | σ (S/m) filed as dimensionless κ |
| EPS_PP_AS_KAPPA | 7.3118 | 12.766 | 14.7117 | ε″ itself filed as κ |
| SQRT_EPS_PP_AS_KAPPA | 7.3118 | 3.5730 | 8.1381 | √ε″ filed as κ |
| SIGMA_AS_EPS_PP | 7.2605 | 0.1198 | 7.2615 | σ filed as ε″; ωε₀ conversion skipped |
| DOUBLE_COUNT | 7.4585 | 1.7116 | 7.6524 | extra tan δ left on published σ; ε″ doubled |
| ALPHA_AS_KAPPA | 7.3118 | 44.83 | 45.4224 | α (Np/m) filed without dividing by k₀ |
| BETA_AS_N | 375.45 | 0.8730 | 375.4510 | β (rad/m) filed without dividing by k₀ |
| N_SQUARED_AS_N | 53.4621 | 0.8730 | 53.4692 | n′² filed as n′; square root not taken |
| EPS_MAG_AS_MAGNITUDE | 7.3118 | 0.8730 | 54.2242 | \|ε\| filed as \|N\| beside the correct pair |
| RECIPROCAL_AS_N | 0.1368 | 0.8730 | 0.8837 | 1/n′ = v_p/c filed as n′ |
| GHZ_AS_MHZ | 80.0587 | 79.7289 | 112.9871 | GHz typed as MHz in ε″ = σ/(ωε₀) |
| WRONG_POINT_1_8GHZ | 7.3738 | 0.9074 | 7.4294 | correct pair at muscle 1.80 GHz, wrong row |
| WRONG_POINT_3GHZ | 7.2690 | 0.8820 | 7.3223 | correct pair at muscle 3.00 GHz, wrong row |
| SIGN_FLIPPED | 7.3118 | −0.8730 | 7.3637 | e^(−jωt) sign filed under this lab's e^(jωt) |

The κ and |N| fields earn their place: LOSSLESS_SQRT_EPS
(n′ 7.2595) and SIGMA_AS_EPS_PP (n′ 7.2605) differ by only
0.0010 in n′ and separate only on κ (0 vs 0.1198); PARTS_SWAPPED
and SIGN_FLIPPED share the correct |N| 7.3637 and separate only
on the parts; WRONG_POINT_3GHZ κ 0.8820 sits 0.0090 above
CORRECT κ while its n′ sits 0.0428 below — the full triple, not
any single field, separates each near-miss pair.

## Tolerances and the UNKNOWN gate

Absolute tolerances: n′ ±0.002, κ ±0.002, |N| ±0.002 on every
field. Rounding still grades CORRECT: (7.312, 0.873, 7.364) →
CORRECT. The n′ window deliberately spans the 0.0010 gap in the
lossless/σ-as-ε″ pair because κ separates that pair by 0.1198;
widening κ toward 0.0090 would merge WRONG_POINT_3GHZ into
CORRECT.

Anything else is `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed triple
(|N| 7.3637 filed as n′ beside the correct |N| 7.3637), an
averaged CORRECT/DOUBLE_COUNT triple (7.3851, 1.2923, 7.5081),
a near-miss κ (7.3118, 0.95, 7.3733), or a `nan` n′ must stay
UNKNOWN here. Log both input sets in the lab notebook
(Advance 3); never average, scale, widen tolerances, or force a
diagnosis. A scaled blood 5.8 GHz n′ or κ, or any n′, κ, or |N|
presented as a dose, a safe depth, or a shielding specification,
fails the honesty gate outright: blood 5.8 GHz stays
UNAVAILABLE, and no refractive-index quantity here is ever a
dose.

Boundaries: authorized equipment/services only (Erik's own
GitHub/CoCalc/endpoints); no RF jamming, no intercepting
communications, no targeting, no RF transmission or tissue-exposure
instructions; sponsor amounts UNSET, nothing collected.

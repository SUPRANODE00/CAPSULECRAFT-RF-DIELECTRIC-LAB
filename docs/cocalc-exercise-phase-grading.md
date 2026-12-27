# CoCalc Exercise L: grade Γ / η phase signatures (Advance 33)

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
(Γ phase, η₁ phase, η₂ phase) degree triple for fat → muscle at the
cited 2.45 GHz points (fat ε′ 5.28, σ 0.11 S/m; muscle ε′ 52.7,
σ 1.74 S/m — Moqadam & Kazemi 2023 Table 2) with
`grade_phase(gamma_phase_deg, eta1_phase_deg, eta2_phase_deg)`.
State the convention first: e^(jωt), phases wrapped to (−180°, +180°].
A phase triple without its convention and direction is not a result.

## Signatures (diagnostics recomputed from the cited points, Advance 32)

| Grade | Γ phase | η₁ (fat) | η₂ (muscle) | Meaning |
|---|---|---|---|---|
| CORRECT | +178.29° | +4.35° | +6.81° | atan2 quadrant II; η phase = ½·atan(ε″/ε′) |
| QUADRANT_LOSS_ATAN | −1.71° | +4.35° | +6.81° | atan(Im Γ / Re Γ) lost quadrant II; η order unchanged |
| DIRECTION_FLIPPED | −1.71° | +6.81° | +4.35° | muscle → fat reported as fat → muscle; η order swapped |
| MAGNITUDE_ONLY_OR_LOSSLESS_ETA | 180.00° | 0.00° | 0.00° | real η erases the 1.71° departure; phase alone cannot tell magnitude-only from lossless |
| DROPPED_HALF_ETA_PHASE | +178.29° | 8.69° | 13.62° | η phases doubled — angle of ε, not of η = √(μ/ε) |
| RADIANS_AS_DEGREES | 3.112 | 0.076 | 0.119 | radian values filed as degrees |
| OPPOSITE_CONVENTION_NEGATED | −178.29° | −4.35° | −6.81° | e^(−iωt) values; same physics only if labelled, an error unlabelled here |
| UNWRAPPED_PHASE | −181.71° | +4.35° | +6.81° | same angle as +178.29°, outside (−180°, +180°]; add 360° |
| TAU_PHASE_AS_GAMMA | +1.87° | +4.35° | +6.81° | τ phase filed as Γ phase; τ does not shift 180° on reversal |

The η fields earn their place: QUADRANT_LOSS_ATAN and
DIRECTION_FLIPPED report the identical Γ phase −1.71°, and only the
η order (fat +4.35° first vs muscle +6.81° first) tells a quadrant
bug from a direction swap. Grading Γ phase alone cannot separate
them — and Γ phase alone would also merge CORRECT +178.29° toward
the magnitude-only 180.00° if its window were widened past 0.86°.

## Tolerances and the UNKNOWN gate

Absolute tolerance ±0.10° on every field. Rounding still grades
CORRECT: (178.3, 4.4, 6.8) → CORRECT.

Anything else is `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed triple
(quadrant-loss Γ −1.71° with doubled η 8.69°/13.62°), an averaged
CORRECT/MAGNITUDE_ONLY_OR_LOSSLESS_ETA triple (179.14, 2.17, 3.40),
averaged conventions (0, 0, 0) — which fabricates an angle neither
convention gives — a near-miss (178.29, 4.35, 7.50), a fabricated
same-medium Γ phase (0, 6.81, 6.81), or a `nan` Γ phase must stay
UNKNOWN here. Log both input sets in the lab notebook (Advance 3);
never average, scale, widen tolerances, or force a diagnosis.
Same-medium Γ phase is undefined (`math.nan`, Advance 30), not
triple-gradable; score that case with Advance 31. A scaled blood
5.8 GHz phase, or any angle presented as a dose, fails the honesty
gate outright: blood 5.8 GHz stays UNAVAILABLE and no angle here is
ever a dose.

Boundaries: authorized equipment/services only (Erik's own
GitHub/CoCalc/endpoints); no RF jamming, no intercepting
communications, no targeting, no RF transmission or tissue-exposure
instructions; sponsor amounts UNSET, nothing collected.

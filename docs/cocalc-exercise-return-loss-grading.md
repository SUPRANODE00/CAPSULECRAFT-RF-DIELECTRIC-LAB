# CoCalc Exercise J: grade return-loss / VSWR / mismatch-loss signatures (Advance 27)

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
(VSWR, return loss dB, mismatch loss dB) triple for fat ↔ muscle at
the cited 2.45 GHz points (fat ε′ 5.28, σ 0.11 S/m; muscle ε′ 52.7,
σ 1.74 S/m — Moqadam & Kazemi 2023 Table 2) with
`grade_return_loss(vswr, return_loss_db, mismatch_loss_db)`.
All three quantities depend on |Γ| alone, so the triple is
direction-symmetric — the same grade must come back fat → muscle and
muscle → fat, unlike τ (Advance 21).

## Signatures (diagnostics recomputed from the cited points, Advance 26)

| Grade | VSWR | RL (dB) | ML (dB) | Meaning |
|---|---|---|---|---|
| CORRECT | 3.190 | 5.64 | 1.39 | complex η, 20·log field / 10·log power |
| INVERTED_VSWR | 0.314 | 5.64 | 1.39 | (1 − \|Γ\|)/(1 + \|Γ\|); VSWR < 1 is impossible |
| POWER_RATIO_VSWR | 1.752 | 5.64 | 1.39 | (1 + \|Γ\|²)/(1 − \|Γ\|²) |
| HALF_RETURN_LOSS_10LOG_FIELD | 3.190 | 2.82 | 1.39 | 10·log on the field ratio \|Γ\| |
| DOUBLE_RETURN_LOSS_20LOG_POWER | 3.190 | 11.27 | 1.39 | 20·log on the power fraction \|Γ\|² |
| SIGN_DROPPED_RETURN_LOSS | 3.190 | −5.64 | 1.39 | reflected level reported as RL |
| SIGN_DROPPED_MISMATCH_LOSS | 3.190 | 5.64 | −1.39 | crossing level reported as ML |
| RETURN_LOSS_AS_MISMATCH_LOSS | 3.190 | 5.64 | 5.64 | −10·log₁₀(\|Γ\|²) filed as ML |
| DOUBLE_MISMATCH_LOSS | 3.190 | 5.64 | 2.77 | −20·log₁₀(1 − \|Γ\|²) |
| TAU_AS_GAMMA | 2.830 | 6.41 | 1.13 | \|τ\| 0.4778 fed into Γ formulas (fat → muscle; reverse gives RL −3.65 dB, the tell) |
| LOSSLESS_ETA | 3.159 | 5.69 | 1.36 | upstream Γ error, \|Γ\| 0.519148 |
| MAGNITUDE_ONLY_ETA | 3.186 | 5.64 | 1.38 | upstream Γ error, \|Γ\| 0.522239; RL rounds to correct |

## Tolerances and the UNKNOWN gate

Absolute tolerances: VSWR ±0.002, each dB field ±0.05. The VSWR
window is deliberately tight: CORRECT 3.190 and MAGNITUDE_ONLY_ETA
3.186 are only 0.004 apart, and their RL values both print as
5.64 dB — widening the window merges a wrong-Γ triple into CORRECT.
Rounding still grades CORRECT: (3.19, 5.6, 1.4) → CORRECT.

Anything else is `UNKNOWN_LOG_BOTH_INPUT_SETS`: a mixed triple
(inverted VSWR 0.314 with half RL 2.82), an averaged
CORRECT/TAU_AS_GAMMA triple (3.010, 6.03, 1.26), or a near-miss
(3.190, 6.00, 1.39) must stay UNKNOWN. Log both input sets in the lab
notebook (Advance 3); never average, scale, widen tolerances, or
force a diagnosis. Ordering claims ("29.14 dB is worst") and the
same-medium RL ∞ case are not triple-gradable here — score those
with Advance 25. A scaled blood 5.8 GHz triple, or mismatch loss
presented as a dose, fails the honesty gate outright: blood 5.8 GHz
stays UNAVAILABLE and mismatch loss is never a dose.

Boundaries: authorized equipment/services only (Erik's own
GitHub/CoCalc/endpoints); no RF jamming, no intercepting
communications, no targeting, no RF transmission or tissue-exposure
instructions; sponsor amounts UNSET, nothing collected.

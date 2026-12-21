# CoCalc Exercise F: grade interface-Γ signatures (Advance 15)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real published
data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE (no device connected; never faked).
Blood at 5.8 GHz is `UNAVAILABLE` in the verified sources and is not
graded or interpolated. Literature reference values — not a measurement
of any person, not medical, safety, or compliance data, and not exposure
guidance. SAR, where mentioned elsewhere in this lab, is a computed
estimate — not a measurement, not compliance.

## Task

Advance 14 named the interface-Γ error signatures in prose. This exercise
makes CoCalc grade them. In `notebooks/cocalc_exercises.py`,
`grade_gamma(gamma_real, gamma_imag, reflected_power_percent)` classifies
a reported fat→muscle triple at the cited 2.45 GHz points (Moqadam &
Kazemi, *Scientific Reports* 2023, Table 2: fat ε′ 5.28, σ 0.11 S/m;
muscle ε′ 52.7, σ 1.74 S/m) against five signatures recomputed from those
points. Wrong-method values are diagnostics, not data.

| Signature | Re Γ | Im Γ | Reflected power | What went wrong |
|---|---:|---:|---:|---|
| CORRECT | −0.522414 | +0.015634 | 27.32% | Complex η both sides; power = \|Γ\|² |
| DIRECTION_FLIPPED | +0.522414 | −0.015634 | 27.32% | Muscle→fat computed, fat→muscle reported |
| MAGNITUDE_ONLY_ETA | −0.522239 | 0 | 27.27% | \|η\| used as a real η; phase discarded |
| LOSSLESS_ETA | −0.519148 | 0 | 26.95% | η = √(μ₀/(ε₀ε′)); σ ignored |
| FIELD_AS_POWER | −0.522414 | +0.015634 | 52.26% | \|Γ\| reported as power instead of \|Γ\|² |

## Tolerances, and why they are absolute

Γ components match within 0.001 and reflected power within 0.15
percentage points, on every field. Relative tolerance would fail here:
Im Γ is exactly 0 in two signatures, and the magnitude-only and lossless
signatures sit only 0.0031 apart in Re Γ and 0.32 points apart in power.
The absolute windows separate them without overlap, while ordinary
rounding still grades CORRECT: (−0.522, +0.016, 27.3) → CORRECT.

## UNKNOWN is a result, not a failure of the grader

- Between signatures: (−0.5207, 0, 27.11) sits midway between
  magnitude-only and lossless → `UNKNOWN_LOG_BOTH_INPUT_SETS`.
- Mixed triple: correct Γ with lossless power
  (−0.522414, +0.015634, 26.95) → `UNKNOWN_LOG_BOTH_INPUT_SETS`.

UNKNOWN means log both input sets in the lab notebook and compare ε″
first (Advance 14 procedure). Never average signatures, never edit cited
values to force a match, and never grade a scaled or interpolated blood
5.8 GHz interface — that point is UNAVAILABLE.

## Run it

Paste `notebooks/cocalc_exercises.py` into a CoCalc Python notebook
(cocalc.ai in the phone browser; Erik signs in himself) or run
`python3 notebooks/cocalc_exercises.py`. The self-check grades all five
signatures, the rounding case, and both UNKNOWN cases, and prints
`exercise F Gamma grading self-check PASS (5 signatures + UNKNOWN gate)`.

## Boundaries

Authorized equipment and Erik's own services only. No RF jamming, no
intercepting communications, no targeting, no RF transmission
instructions, no tissue-exposure procedure. No credentials in this repo.
Sponsor amounts: UNSET — nothing is collected here.

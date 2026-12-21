# CoCalc Exercise H: grade τ signatures (Advance 21)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real published
data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE (no device connected; never faked).
Blood at 5.8 GHz is `UNAVAILABLE` in the verified sources and is not
graded or interpolated. Literature reference values — not a measurement
of any person, not medical, safety, or compliance data, and not exposure
guidance. SAR, where mentioned elsewhere in this lab, is a computed
estimate — not a measurement, not compliance.

## Task

Advance 20 named the τ error signatures in prose. This exercise makes
CoCalc grade them. In `notebooks/cocalc_exercises.py`,
`grade_tau(tau_real, tau_imag, transmitted_poynting_percent)` classifies
a reported fat→muscle triple at the cited 2.45 GHz points (Moqadam &
Kazemi, *Scientific Reports* 2023, Table 2: fat ε′ 5.28, σ 0.11 S/m;
muscle ε′ 52.7, σ 1.74 S/m) against seven signatures recomputed from
those points. The third field is the transmitted Poynting ratio in
percent (Advance 17 definition), kept distinct from the 1 − |Γ|²
crossing convention. Wrong-method values are diagnostics, not data.

| Signature | Re τ | Im τ | Transmitted Poynting | What went wrong |
|---|---:|---:|---:|---|
| CORRECT | 0.477586 | +0.015634 | 72.45% | τ = 1 + Γ; Poynting ratio, not \|τ\|² |
| NEGATED_TAU | −0.477586 | −0.015634 | 72.45% | τ negated as if reversing negated τ (it negates Γ) |
| SIGN_ERROR_1_MINUS_GAMMA | 1.522414 | −0.015634 | 72.45% | τ = 1 − Γ; this is the reverse direction's τ |
| TAU_SQUARED_AS_POWER | 0.477586 | +0.015634 | 22.83% | \|τ\|² reported as transmitted power |
| TAU_MAGNITUDE_AS_POWER | 0.477586 | +0.015634 | 47.78% | \|τ\| reported as transmitted power |
| MAGNITUDE_ONLY_TAU | 0.477761 | 0 | 72.42% | \|η\| used as a real η; phase discarded |
| MIXED_POWER_DEFINITIONS | 0.477586 | +0.015634 | 72.68% | 1 − \|Γ\|² crossing reported as the Poynting ratio |

The seventh Advance 20 signature — blood→muscle Poynting 100.44%
misread as amplification — is not a fat→muscle triple and is not
graded here; it stays a reading check, never amplification and never
a dose.

## Tolerances, and why they are absolute

τ components match within 0.001 and transmitted power within 0.10
percentage points, on every field. The tight power window is what
separates CORRECT (72.45%) from MIXED_POWER_DEFINITIONS (72.68%): the
two definitions sit only 0.23 points apart, so the ±0.10 windows do
not overlap. Magnitude-only τ is separated by Im τ (0 vs +0.015634),
not by its near-identical power. Ordinary rounding still grades
CORRECT: (0.478, +0.016, 72.5) → CORRECT.

## UNKNOWN is a result, not a failure of the grader

- Between definitions: (0.477586, +0.015634, 72.565) sits midway
  between the Poynting and crossing values →
  `UNKNOWN_LOG_BOTH_INPUT_SETS`.
- Mixed triple: negated τ with |τ|²-as-power
  (−0.477586, −0.015634, 22.83) → `UNKNOWN_LOG_BOTH_INPUT_SETS`.
- Averaged signatures: (0.477674, +0.007817, 72.435), the mean of
  CORRECT and MAGNITUDE_ONLY_TAU → `UNKNOWN_LOG_BOTH_INPUT_SETS`.

UNKNOWN means log both input sets in the lab notebook and compare ε″
first (Advance 20 procedure). Never average signatures, never edit
cited values to force a match, and never grade a scaled or
interpolated blood 5.8 GHz interface — that point is UNAVAILABLE.

## Run it

Paste `notebooks/cocalc_exercises.py` into a CoCalc Python notebook
(cocalc.ai in the phone browser; Erik signs in himself) or run
`python3 notebooks/cocalc_exercises.py`. The self-check grades all
seven signatures, the rounding case, and all three UNKNOWN cases, and
prints `exercise H tau grading self-check PASS (7 signatures + UNKNOWN gate)`.

## Boundaries

Authorized equipment and Erik's own services only. No RF jamming, no
intercepting communications, no targeting, no RF transmission
instructions, no tissue-exposure procedure. No credentials in this repo.
Sponsor amounts: UNSET — nothing is collected here.

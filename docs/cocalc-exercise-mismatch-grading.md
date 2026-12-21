# CoCalc Exercise D — grade the mismatch signatures (Advance 9)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE (no device connected). SAR anywhere in this lab is a computed estimate from an entered
E-field — not a measurement, not compliance.

## Task

In CoCalc (cocalc.ai in the phone browser; Erik signs in himself), run
`notebooks/cocalc_exercises.py`. Exercise D adds
`grade_mismatch(eps_double_prime, alpha_np_per_m, lambda_medium_mm)`,
which grades a reported dual-node triple against the mismatch signatures
from Advance 8 (`docs/troubleshooting-dual-node-mismatch.md`). The
reference is the cited muscle 2.45 GHz point (Moqadam & Kazemi 2023
Table 2: ε′ 52.7, σ 1.74 S/m). Wrong-input signatures are diagnostics
recomputed from that cited point, not data.

| Grade | ε″ | α (Np/m) | λ medium (mm) | Meaning |
|---|---|---|---|---|
| `CORRECT` | 12.766 | 44.83 | 16.74 | Both nodes agree on the cited point |
| `TAN_DELTA_DOUBLE_COUNT` | 25.532 | 87.89 | 16.41 | Extra tan δ double-counted published σ loss |
| `GHZ_AS_MHZ` | 12765.992 | 4.09 | 1528.43 | Frequency entered 1000× too small |
| `WRONG_POINT_3GHZ` | 12.822 | 55.46 | 13.75 | 3.0 GHz muscle point read instead of 2.45 GHz |
| `UNKNOWN_LOG_BOTH_INPUT_SETS` | — | — | — | No signature matches within 1%: log both input sets |

## Rules

1. A grade requires all three fields within 1% of a signature. Compare
   ε″ first — it separates the double-count and unit errors immediately.
2. `UNKNOWN_LOG_BOTH_INPUT_SETS` is a valid result, not a failure to
   force: record both nodes' full input sets in the lab notebook, fix
   only a diagnosed input, and never average the two answers or edit a
   cited value to make them agree.
3. Blood at 5.8 GHz is `UNAVAILABLE` and is never graded, scaled, or
   interpolated. A missing point stays missing.
4. No RF transmission, no tissue-exposure procedure, no live RF claim:
   this exercise grades arithmetic on published values only.

## Self-check

Running the notebook prints
`exercise D grading self-check PASS (4 signatures + UNKNOWN gate)` —
each signature grades to itself, and an in-between report
(ε″ 12.766, α 60.0, λ 16.74 mm) grades
`UNKNOWN_LOG_BOTH_INPUT_SETS`, proving the grader does not force a
diagnosis.

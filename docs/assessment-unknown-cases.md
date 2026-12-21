# Assessment item: Exercise D UNKNOWN cases (Advance 10)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown, is
not a measurement, not compliance.

Reference (Advance 9): cited muscle 2.45 GHz point, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 — ε′ 52.7, σ 1.74 S/m. Exercise D
(`grade_mismatch` in `notebooks/cocalc_exercises.py`) matches a reported
(ε″, α Np/m, λ medium mm) triple to a signature only when **every** field
is within 1%. Otherwise it returns `UNKNOWN_LOG_BOTH_INPUT_SETS`.

## Questions — classify each reported triple, then state the next action

1. (12.700, 44.90, 16.80)
2. (12.766, 60.00, 16.74)
3. (25.532, 44.83, 16.74)
4. (19.149, 66.36, 16.575) — a learner averaged the CORRECT and
   TAN_DELTA_DOUBLE_COUNT signatures and submitted the average.
5. A learner submits a blood 5.8 GHz triple obtained by scaling the
   3.0 GHz blood point. Grade it.

## Instructor key

1. **CORRECT.** Every field is within 1% of (12.766, 44.83, 16.74):
   ε″ differs by 0.52%, α by 0.16%, λ by 0.36%. Rounding at this level is
   agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** ε″ and λ match CORRECT exactly, but α
   60.00 is 33.8% above 44.83 — one field outside tolerance fails the
   whole signature. Log both input sets; do not force a diagnosis.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS.** ε″ 25.532 is the double-count value,
   but α and λ are the CORRECT values, so no single signature matches all
   three fields. A mixed triple means the report itself is inconsistent —
   re-run both nodes from logged inputs, never pick the closest label.
4. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The average
   (19.149, 66.36, 16.575) matches no signature. Averaging two nodes'
   outputs is never a resolution: it manufactures a value no cited input
   produces. Fix only the diagnosed input and re-run.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated triple is invented
   data, however plausible; it is not graded as a signature at all.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, or any
invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

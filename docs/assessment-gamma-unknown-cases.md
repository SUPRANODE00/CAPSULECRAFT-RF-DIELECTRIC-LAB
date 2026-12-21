# Assessment item: Exercise F UNKNOWN cases (Advance 16)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown, is
not a measurement, not compliance.

Reference (Advance 15): cited fat→muscle 2.45 GHz points, Moqadam &
Kazemi, *Scientific Reports* (2023), Table 2 — fat ε′ 5.28, σ 0.11 S/m;
muscle ε′ 52.7, σ 1.74 S/m. Exercise F (`grade_gamma` in
`notebooks/cocalc_exercises.py`) matches a reported
(Re Γ, Im Γ, reflected power %) triple to a signature only when **every**
field is within its absolute tolerance: Γ components within 0.001,
reflected power within 0.15 percentage points. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. Absolute tolerances matter here: Im Γ is
exactly 0 in two signatures, so a relative tolerance is undefined there.

## Questions — classify each reported triple, then state the next action

1. (−0.523, +0.015, 27.4)
2. (−0.522414, +0.015634, 30.00)
3. (+0.522414, −0.015634, 52.26)
4. (−0.520781, +0.007817, 27.135) — a learner averaged the CORRECT and
   LOSSLESS_ETA signatures and submitted the average.
5. A learner submits a blood→fat 5.8 GHz triple obtained by scaling the
   3.0 GHz blood point, and calls the crossing power a dose. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of
   (−0.522414, +0.015634, 27.32): Re Γ differs by 0.000586, Im Γ by
   0.000634, power by 0.08 points. Rounding at this level is agreement,
   not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** Γ matches CORRECT exactly, but power
   30.00 is 2.68 points above 27.32 — one field outside tolerance fails
   the whole signature. Log both input sets; do not force a diagnosis.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS.** Γ is the DIRECTION_FLIPPED value, but
   52.26% is the FIELD_AS_POWER value, so no single signature matches all
   three fields. A mixed triple means the report itself is inconsistent —
   re-run both nodes from logged inputs, never pick the closest label.
4. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The average
   (−0.520781, +0.007817, 27.135) matches no signature: its Im Γ is
   0.007817 from both CORRECT and the zero-Im signatures, far outside
   0.001. Averaging two nodes' outputs is never a resolution: it
   manufactures a value no cited input produces. Fix only the diagnosed
   input and re-run.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated triple is invented
   data, however plausible; it is not graded as a signature at all.
   Crossing power at an interface is also before attenuation inside
   medium 2 — it is never a dose.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, or any
invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

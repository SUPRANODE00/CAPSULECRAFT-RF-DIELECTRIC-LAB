# Assessment item: Exercise H UNKNOWN cases (Advance 22)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown, is
not a measurement, not compliance.

Reference (Advance 21): cited fat→muscle 2.45 GHz points, Moqadam &
Kazemi, *Scientific Reports* (2023), Table 2 — fat ε′ 5.28, σ 0.11 S/m;
muscle ε′ 52.7, σ 1.74 S/m. Exercise H (`grade_tau` in
`notebooks/cocalc_exercises.py`) matches a reported
(Re τ, Im τ, transmitted Poynting %) triple to a signature only when
**every** field is within its absolute tolerance: τ components within
0.001, transmitted power within 0.10 percentage points. Otherwise it
returns `UNKNOWN_LOG_BOTH_INPUT_SETS`. The tight power window is
deliberate: CORRECT (72.45% Poynting) and MIXED_POWER_DEFINITIONS
(72.68% crossing) sit only 0.23 points apart, so their ±0.10 windows
must not overlap.

## Questions — classify each reported triple, then state the next action

1. (0.478, +0.016, 72.5)
2. (0.477586, +0.015634, 72.565)
3. (1.522414, −0.015634, 22.83)
4. (0, 0, 72.45) — a learner averaged the CORRECT and NEGATED_TAU
   signatures and submitted the average.
5. A learner submits a blood→muscle 5.8 GHz τ triple obtained by scaling
   the 3.0 GHz blood point, and calls the transmitted Poynting ratio a
   dose. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of
   (0.477586, +0.015634, 72.45): Re τ differs by 0.000414, Im τ by
   0.000366, power by 0.05 points. Rounding at this level is agreement,
   not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** τ matches CORRECT exactly, but
   72.565 sits midway between the two power definitions — 0.115 points
   from both 72.45 (Poynting) and 72.68 (crossing), just outside the
   ±0.10 window of each. It is evidence for neither definition. Log
   both input sets and state which definition was computed; do not
   widen the tolerance to force a match, because widening it would merge
   the two definitions the exercise exists to separate.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS.** τ is the SIGN_ERROR_1_MINUS_GAMMA
   value (the reverse direction's τ), but 22.83% is the
   TAU_SQUARED_AS_POWER value, so no single signature matches all three
   fields. A mixed triple means the report itself is inconsistent —
   re-run both nodes from logged inputs, never pick the closest label.
4. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The average
   (0, 0, 72.45) matches no signature: Re τ is 0.477586 from both
   CORRECT and NEGATED_TAU, far outside 0.001. τ = 0 would also mean
   Γ = −1, total reflection, which contradicts the 72.45% transmitted
   power in the same triple. Averaging two nodes' outputs is never a
   resolution: it manufactures a value no cited input produces. Fix only
   the diagnosed input and re-run.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated triple is invented
   data, however plausible; it is not graded as a signature at all. The
   transmitted Poynting ratio at an interface is also before attenuation
   inside medium 2 — it is never a dose.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any widened
tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

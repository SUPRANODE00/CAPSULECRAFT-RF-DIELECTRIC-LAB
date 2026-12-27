# Assessment item: Exercise L UNKNOWN cases (Advance 34)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown, is
not a measurement, not compliance, and never a dose.

Reference (Advance 33): cited fat → muscle 2.45 GHz points, Moqadam &
Kazemi, *Scientific Reports* (2023), Table 2 — fat ε′ 5.28, σ 0.11 S/m;
muscle ε′ 52.7, σ 1.74 S/m, under e^(jωt), phases wrapped to
(−180°, +180°]. Exercise L (`grade_phase` in
`notebooks/cocalc_exercises.py`) matches a reported
(Γ phase, η₁ phase, η₂ phase) degree triple to a signature only when
**every** field is within ±0.10°. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. The η fields matter: CORRECT
(+178.29°, +4.35°, +6.81°) and MAGNITUDE_ONLY_OR_LOSSLESS_ETA
(180.00°, 0.00°, 0.00°) are only 1.71° apart in Γ phase, so a Γ-only
window widened past 0.86° would merge them; the η phases (4.35° and
6.81° vs 0.00°) keep them apart.

## Questions — classify each reported triple, then state the next action

1. (178.3, 4.4, 6.8)
2. (−1.71, 8.69, 13.62)
3. (0, 0, 0) — a learner averaged the e^(jωt) CORRECT triple and the
   e^(−iωt) OPPOSITE_CONVENTION_NEGATED triple and submitted the average.
4. (180.00, 0.00, 0.00) — a learner calls this CORRECT because 180.00°
   is "close to" +178.29°, and proposes widening the tolerance to
   ±7.00° on every field so it passes. Grade the triple and the proposal.
5. A learner submits a blood → muscle 5.8 GHz phase triple obtained by
   scaling the 3.0 GHz blood point, and calls the Γ phase a dose.
   Grade it.

## Instructor key

1. **CORRECT.** Every field is within ±0.10° of (+178.29, +4.35, +6.81):
   Γ phase differs by 0.01°, η₁ by 0.05°, η₂ by 0.01°. Rounding at this
   level is agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** Γ phase −1.71° is the
   QUADRANT_LOSS_ATAN value, but η 8.69°/13.62° are the
   DROPPED_HALF_ETA_PHASE values; no single signature carries both, so
   no label matches all three fields. A mixed triple means the report
   itself is inconsistent — log both input sets and re-run both nodes
   from logged inputs, never pick the closest label.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The average
   (0, 0, 0) matches no signature: it is 178.29° from CORRECT in Γ phase
   and 180.00° from MAGNITUDE_ONLY_OR_LOSSLESS_ETA, far outside ±0.10°.
   Neither convention gives 0° here — averaging e^(jωt) and e^(−iωt)
   phases fabricates an angle no cited input produces. State one
   convention, convert by negation if needed, and re-run; never average.
4. **MAGNITUDE_ONLY_OR_LOSSLESS_ETA, and the proposal fails.** Γ phase
   180.00° is 1.71° from CORRECT — outside ±0.10° — and η phases
   0.00°/0.00° are exactly the magnitude-only/lossless signature, which
   phase alone cannot separate further. Widening every field to ±7.00°
   would grade this triple CORRECT (differences 1.71°, 4.35°, 6.81° all
   inside ±7.00°) and merge the signatures the exercise exists to
   separate. Diagnose the upstream real-η error instead; never widen a
   tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated triple is invented
   data, however plausible; it is not graded as a signature at all.
   A phase angle is a direction of a complex ratio at an interface —
   it is never a dose.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any widened
tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

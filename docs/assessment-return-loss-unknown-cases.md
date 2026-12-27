# Assessment item: Exercise J UNKNOWN cases (Advance 28)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown, is
not a measurement, not compliance.

Reference (Advance 27): cited fat ↔ muscle 2.45 GHz points, Moqadam &
Kazemi, *Scientific Reports* (2023), Table 2 — fat ε′ 5.28, σ 0.11 S/m;
muscle ε′ 52.7, σ 1.74 S/m. Exercise J (`grade_return_loss` in
`notebooks/cocalc_exercises.py`) matches a reported
(VSWR, return loss dB, mismatch loss dB) triple to a signature only when
**every** field is within its absolute tolerance: VSWR within 0.002, each
dB field within 0.05. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. The tight VSWR window is deliberate:
CORRECT (3.190) and MAGNITUDE_ONLY_ETA (3.186) sit only 0.004 apart and
their return losses both print as 5.64 dB, so the ±0.002 windows must not
be widened into each other.

## Questions — classify each reported triple, then state the next action

1. (3.191, 5.66, 1.38)
2. (0.314, 5.64, 2.77)
3. (3.190, 0, 1.39) — a learner averaged the CORRECT and
   SIGN_DROPPED_RETURN_LOSS signatures and submitted the average.
4. (3.186, 5.64, 1.38) — a learner calls this CORRECT because the return
   loss prints as 5.64 dB, and proposes widening the VSWR tolerance to
   ±0.005 so it passes. Grade the triple and the proposal.
5. A learner submits a blood ↔ muscle 5.8 GHz return-loss triple obtained
   by scaling the 3.0 GHz blood point, and calls mismatch loss a dose.
   Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (3.190, 5.64, 1.39):
   VSWR differs by 0.001, return loss by 0.02 dB, mismatch loss by
   0.01 dB. Rounding at this level is agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** VSWR 0.314 is the INVERTED_VSWR value
   and 2.77 dB is the DOUBLE_MISMATCH_LOSS value, but no single signature
   carries both, so no label matches all three fields. A mixed triple
   means the report itself is inconsistent — log both input sets and
   re-run both nodes from logged inputs, never pick the closest label.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The average
   (3.190, 0, 1.39) matches no signature: return loss 0 dB is 5.64 dB from
   both CORRECT and SIGN_DROPPED_RETURN_LOSS, far outside 0.05. It is
   also internally impossible — RL 0 dB means |Γ| = 1, total reflection,
   which contradicts VSWR 3.190 and mismatch loss 1.39 dB in the same
   triple. Averaging two nodes' outputs is never a resolution: it
   manufactures a value no cited input produces. Fix only the diagnosed
   input (the dropped sign) and re-run.
4. **MAGNITUDE_ONLY_ETA, and the proposal fails.** VSWR 3.186 is 0.004
   from CORRECT — outside ±0.002 — and exactly the magnitude-only-η
   signature, whose return loss happens to round to the correct 5.64 dB.
   That coincidence is why VSWR, not return loss, separates the two.
   Widening the window to ±0.005 would grade this wrong-Γ triple CORRECT
   and merge the two signatures the exercise exists to separate. Diagnose
   the upstream η error instead; never widen a tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated triple is invented
   data, however plausible; it is not graded as a signature at all.
   Mismatch loss is a power-ratio bookkeeping term at an interface,
   before attenuation inside medium 2 — it is never a dose.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any widened
tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

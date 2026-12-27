# Assessment item: Exercise AB UNKNOWN cases (Advance 82)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown,
is not a measurement, not compliance, and never a dose; no Y, |Y|, or ∠Y
here is a dose, a safe depth, or a shielding specification either.

Reference (Advance 81): cited muscle 2.45 GHz point, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 — ε′ 52.7, σ 1.74 S/m. Exercise AB
(`grade_intrinsic_admittance` in `notebooks/cocalc_exercises.py`) matches
a reported (G mS, B mS, |Y| mS, ∠Y) quadruple to a signature only when
**every** field is within its absolute tolerance: parts and |Y|
±0.05 mS, ∠Y ±0.05°, except a signature field under 0.5 uses ±0.005 so a
zero report cannot grade as a small-field error. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. The full quadruple matters:
MAGNITUDE_ONLY (19.55, 0, 19.55, 0°) and LOSSLESS (19.27, 0, 19.27, 0°)
share B and phase exactly and separate only on G/|Y| (0.28 mS apart),
while TAN_DELTA_AS_EPS_PP (19.27, −0.04, 19.27, −0.13°) shares G/|Y|
with LOSSLESS exactly and separates only on B/phase, so widened windows
would merge the near-miss pairs the exercise exists to separate.

## Questions — classify each reported quadruple, then state the next action

1. (19.4, −2.3, 19.5, −6.8°)
2. (15.36, −12.09, 17.09, −38.19°)
3. (19.34, −1.16, 19.41, −3.40°) — a learner averaged the CORRECT
   quadruple (19.41, −2.32, 19.55, −6.81°) and the LOSSLESS quadruple
   (19.27, 0, 19.27, 0°) field by field and submitted the result.
4. (19.27, 0, 19.27, 0°) — a learner calls this MAGNITUDE_ONLY because
   B and phase are both exactly zero, and proposes widening the
   tolerances to parts and |Y| ±0.30 mS so it passes as that label.
   Grade the quadruple and the proposal.
5. A learner submits a blood 5.8 GHz (G, B, |Y|, ∠Y) quadruple obtained
   by scaling a lower-frequency blood point, and calls |Y| a safe-depth /
   shielding choice. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (19.41, −2.32, 19.55,
   −6.81°): G differs by 0.01 mS, B by 0.02 mS, |Y| by 0.05 mS (at the
   boundary), and ∠Y by 0.01°, all inside ±0.05. Rounding at this level
   is agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** The parts (15.36, −12.09) and phase
   −38.19° are the PARTS_SWAPPED error, but that signature's own |Y| is
   19.55 mS — swapping the ε parts does not change |Y| — not the filed
   17.09 mS, which is the scalar sum G + B from the unswapped pair. No
   single signature carries both: the quadruple is internally
   inconsistent (its own parts imply |Y| 19.55 mS, 2.46 mS above the
   filed |Y|). A mixed quadruple means the report itself is inconsistent
   — log both input sets and re-run both nodes from logged inputs, never
   pick the closest label.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   G 19.34 mS sits 0.07 mS from both CORRECT and LOSSLESS, B −1.16 mS
   sits 1.16 mS from both, |Y| 19.41 mS sits 0.14 mS from both, and
   ∠Y −3.40° sits about 3.40° from both — outside ±0.05 from both
   signatures on every field. It is not even self-consistent: its own
   parts imply |Y| 19.37 mS and ∠Y −3.43°, not the filed 19.41 mS and
   −3.40°. Neither method gives this quadruple: averaging the correct Y
   with the lossless Y fabricates a number no cited input produces.
   State one method, recompute from the cited point, and re-run; never
   average.
4. **LOSSLESS, and the proposal fails.** The quadruple is exactly loss
   dropped (ε″ set to zero, Y = √ε′/η₀): B and phase agree with
   MAGNITUDE_ONLY to the printed digit, so G and |Y| (19.27 vs 19.55 mS,
   0.28 mS apart) are the only fields separating the pair. Widening
   parts and |Y| to ±0.30 mS would put this quadruple inside the
   MAGNITUDE_ONLY window on every field — the grader then returns that
   label for it — and merge the near-miss pair, erasing the difference
   between "loss dropped" and "|Y| filed as the real part." Diagnose
   which error was actually made instead; never widen a tolerance to
   force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated quadruple is
   invented data, however plausible; it is not graded as a signature
   at all. |Y| is the magnitude of a computed intrinsic admittance —
   it is never a safe depth or a shielding specification.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any
widened tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

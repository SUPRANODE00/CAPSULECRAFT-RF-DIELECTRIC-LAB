# Assessment item: Exercise X UNKNOWN cases (Advance 70)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown,
is not a measurement, not compliance, and never a dose; no ε, |ε|, or ∠ε
here is a dose, a safe depth, or a shielding specification either.

Reference (Advance 69): cited muscle 2.45 GHz point, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 — ε′ 52.7, σ 1.74 S/m. Exercise X
(`grade_complex_permittivity` in `notebooks/cocalc_exercises.py`) matches
a reported (ε real, ε imag, |ε|, ∠ε) quadruple to a signature only when
**every** field is within its absolute tolerance: parts and |ε| ±0.05,
∠ε ±0.05°. Otherwise it returns `UNKNOWN_LOG_BOTH_INPUT_SETS`. The full
quadruple matters: LOSSLESS (52.70, 0, 52.70, 0°) and
TAN_DELTA_AS_EPS_PP (52.70, −0.2422, 52.70, −0.26°) share |ε| 52.70
exactly and separate only on imag (0.2422 apart) and phase (0.26°
apart), so widened windows would merge the near-miss pair the exercise
exists to separate.

## Questions — classify each reported quadruple, then state the next action

1. (52.7, −12.77, 54.2, −13.6°)
2. (12.766, −52.70, 65.47, −76.38°)
3. (52.70, −6.383, 53.46, −6.81°) — a learner averaged the CORRECT
   quadruple (52.70, −12.766, 54.22, −13.62°) and the LOSSLESS
   quadruple (52.70, 0, 52.70, 0°) field by field and submitted the
   result.
4. (52.70, −0.2422, 52.70, −0.26°) — a learner calls this LOSSLESS
   because |ε| 52.70 matches exactly, and proposes widening the
   tolerances to parts ±0.25 and ∠ε ±0.27° so it passes as that label.
   Grade the quadruple and the proposal.
5. A learner submits a blood 5.8 GHz (ε real, ε imag, |ε|, ∠ε)
   quadruple obtained by scaling a lower-frequency blood point, and
   calls |ε| a safe-depth / shielding choice. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (52.70, −12.766,
   54.22, −13.62°): real differs by 0, imag by 0.004, |ε| by 0.02, and
   ∠ε by 0.02°, all inside ±0.05. Rounding at this level is agreement,
   not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** The parts (12.766, −52.70) and
   phase −76.38° are the PARTS_SWAPPED error, but that signature's own
   |ε| is 54.22 — swapping parts does not change the magnitude — not
   the filed 65.47, which is the scalar sum ε′ + ε″ from the unswapped
   pair. No single signature carries both: the quadruple is internally
   inconsistent (its own parts imply |ε| 54.22, 11.25 below the filed
   |ε|). A mixed quadruple means the report itself is inconsistent —
   log both input sets and re-run both nodes from logged inputs, never
   pick the closest label.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   imag −6.383 sits 6.383 from both CORRECT and LOSSLESS, |ε| 53.46
   sits 0.76 from both, and ∠ε −6.81° sits 6.81° from both — far
   outside ±0.05 from both signatures. It is not even self-consistent:
   its own parts imply |ε| 53.09 and ∠ε −6.91°, not the filed 53.46
   and −6.81°. Neither method gives this quadruple: averaging the
   correct ε with the lossless ε fabricates a number no cited input
   produces. State one method, recompute from the cited point, and
   re-run; never average.
4. **TAN_DELTA_AS_EPS_PP, and the proposal fails.** The quadruple is
   exactly tan δ filed as ε″ (the ωε₀ε′ factor skipped): |ε| agrees
   with LOSSLESS to the printed digit, so imag (−0.2422 vs 0) and
   phase (−0.26° vs 0°) are the only fields separating the pair.
   Widening parts to ±0.25 and phase to ±0.27° would put this
   quadruple inside the LOSSLESS window on every field and merge the
   near-miss pair, erasing the difference between "loss dropped" and
   "tan δ filed as ε″." Diagnose which error was actually made
   instead; never widen a tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated quadruple is
   invented data, however plausible; it is not graded as a signature
   at all. |ε| is the magnitude of a computed complex permittivity —
   it is never a safe depth or a shielding specification.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any
widened tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

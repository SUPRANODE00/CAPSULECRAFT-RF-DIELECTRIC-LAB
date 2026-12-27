# Assessment item: Exercise AD UNKNOWN cases (Advance 88)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. Γ, reflected %, and ∠Γ here are arithmetic only — never a dose, a safe
depth, a shielding specification, or exposure guidance.

Reference (Advance 87): cited fat→muscle at 2.45 GHz, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 in `data/materials.json`,
Γ = (Y₁−Y₂)/(Y₁+Y₂), `e^(jωt)`. Exercise AD
(`grade_gamma_from_admittance` in `notebooks/cocalc_exercises.py`) matches
a reported (Re Γ, Im Γ, reflected %, ∠Γ°) quadruple to a signature only
when **every** field is within its absolute tolerance: parts ±0.0005,
reflected ±0.05 percentage points, phase ±0.05°. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. The full quadruple matters: the on-axis
near cluster MAGNITUDE_Y_ONLY (−0.522239, 0, 27.27%, 180°) and G_ONLY
(−0.520711, 0, 27.11%, 180°) share Im Γ and phase exactly and separate
only on Re Γ (0.001528 apart) and reflected % (0.16 points apart), so
widened windows would merge the near-miss pair the exercise exists to
separate.

## Questions — classify each reported quadruple, then state the next action

1. (−0.522, +0.016, 27.3%, 178.3°)
2. (+0.522414, −0.015634, 27.32%, 178.29°)
3. (−0.520781, +0.007817, 27.135%, 179.145°) — a learner averaged the
   CORRECT quadruple (−0.522414, +0.015634, 27.32%, 178.29°) and the
   LOSSLESS quadruple (−0.519148, 0, 26.95%, 180°) field by field and
   submitted the result.
4. (−0.520711, 0, 27.11%, 180°) — a learner calls this MAGNITUDE_Y_ONLY
   because Im Γ is zero and the phase sits on the 180° axis, and proposes
   widening the tolerances to parts ±0.002 and reflected ±0.20 points so
   it passes as that label. Grade the quadruple and the proposal.
5. A learner submits a blood 5.8 GHz Γ quadruple obtained by scaling a
   lower-frequency blood point, and calls the reflected % a safe-depth /
   shielding choice. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (−0.522414, +0.015634,
   27.32%, 178.29°): Re Γ differs by 0.000414, Im Γ by 0.000366,
   reflected % by 0.02 points, and ∠Γ by 0.01°, all inside ±0.0005 /
   ±0.05 / ±0.05°. Rounding at this level is agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** The pair (+0.522414, −0.015634) and
   reflected 27.32% are the ETA_ORDER_COPY error — the η-form numerator
   order copied into the Y form, giving −Γ — but that signature's own
   phase is −1.71°, not the filed 178.29°, which belongs to CORRECT.
   The filed pair itself implies ∠Γ −1.71°, exactly 180° from the filed
   phase. No single signature carries both: a mixed quadruple means the
   report itself is inconsistent — log both input sets and re-run both
   nodes from logged inputs, never pick the closest label and never
   average directions.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   Re Γ −0.520781 sits 0.001633 from both CORRECT and LOSSLESS, Im Γ
   +0.007817 sits 0.007817 from both, reflected 27.135% sits 0.185
   points from both, and ∠Γ 179.145° sits 0.855° from both — outside
   tolerance from both signatures on every field. It is not even
   self-consistent: its own pair implies reflected 27.13% and ∠Γ
   179.14°, not the filed 27.135% and 179.145°. Neither method gives
   this quadruple: averaging the correct Γ with the lossless Γ
   fabricates a number no cited input produces. State one method,
   recompute from the cited points, and re-run; never average.
4. **G_ONLY, and the proposal fails.** The quadruple is exactly the
   conductance-only error (susceptance dropped from both admittances):
   Im Γ and phase agree with MAGNITUDE_Y_ONLY to the printed digit, so
   Re Γ (−0.520711 vs −0.522239, 0.001528 apart) and reflected %
   (27.11% vs 27.27%, 0.16 points apart) are the only fields separating
   the pair. Widening parts to ±0.002 and reflected to ±0.20 points puts
   this quadruple inside the MAGNITUDE_Y_ONLY window on every field —
   the grader then returns that label for it — and merges the near-miss
   pair, erasing the difference between "susceptance dropped" and
   "|Y| magnitudes only." Diagnose which error was actually made
   instead; never widen a tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated quadruple is
   invented data, however plausible; it is not graded as a signature at
   all. Reflected % is the magnitude of a computed interface reflection
   — it is never a safe depth or a shielding specification.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any widened
tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

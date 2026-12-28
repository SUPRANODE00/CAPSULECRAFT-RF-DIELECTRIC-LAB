# Assessment item: Exercise AP UNKNOWN cases (Advance 124)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. No current density here is a
measured current, a dose, a heating rate, a safe depth, or an exposure
instruction; it is model arithmetic on a cited point only, never a dose.
Only J_c dissipates; J_d is reactive and averages zero power, so
displacement dominance is never a no-dissipation claim.

Reference (Advance 123): cited muscle at 2.45 GHz, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 in `data/materials.json`
(ε′ 52.7, σ 1.74 S/m, extra tan δ 0). Exercise AP
(`grade_conduction_displacement` in `notebooks/cocalc_exercises.py`)
matches a reported (J_c, J_d, |J| A/m² per V/m, J_c/J_d, phase(J/E)
degrees) quintuple to a signature only when **every** field is within
its absolute tolerance: currents ±0.005, ratio ±0.0005, phase ±0.05°.
Otherwise it returns `UNKNOWN_LOG_BOTH_INPUT_SETS`. Two separations
carry this item: MAGNITUDE_EPS files J_d 7.3907 — exactly |J| itself —
only 0.2077 above CORRECT J_d 7.1830, separating on ratio 0.2354 and
phase 76.7521° beside 0.2422 and 76.3830°, and GHZ_AS_MHZ shares the
correct J_c 1.7400 exactly, separating only on J_d collapsing to
0.0072 and the ratio exploding to 242.2389. J_c alone grades both
CORRECT-looking; the full quintuple is required.

## Questions — classify each reported quintuple, then state the next action

1. (1.74, 7.18, 7.39, 0.242, 76.38)
2. (1.7400, 7.3907, 7.3907, 0.2422, 76.3830)
3. (1.7400, 7.1830, 8.1569, 0.2422, 76.3830) — a learner averaged the
   CORRECT |J| 7.3907 and the SCALAR_SUM |J| 8.9230 and submitted the
   midpoint with the rest of the correct quintuple.
4. (1.7400, 7.3907, 7.5928, 0.2354, 76.7521) — a learner calls this
   CORRECT because J_d is within 3% of the correct value, and proposes
   widening the current tolerance to ±0.25 so it passes as CORRECT.
   Grade the quintuple and the proposal.
5. A learner submits a blood 5.8 GHz conduction-vs-displacement
   quintuple obtained by scaling a lower-frequency blood point, claims
   displacement dominance means no dissipation, and calls |J| a dose.
   Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of
   (1.7400, 7.1830, 7.3907, 0.2422, 76.3830): J_d differs by 0.0030,
   |J| by 0.0007, ratio by 0.0002, and phase by 0.0030° — all inside
   ±0.005 / ±0.0005 / ±0.05°. Rounding at this level is agreement, not
   a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** The filed J_d 7.3907 is
   MAGNITUDE_EPS's — ωε₀|ε| instead of ωε₀ε′, and exactly |J| itself —
   but |J| 7.3907, ratio 0.2422, and phase 76.3830° are CORRECT's;
   that signature's own |J|, ratio, and phase are 7.5928, 0.2354, and
   76.7521°, which are 0.2021, 0.0068, and 0.3691° away, far outside
   the windows. No single signature carries both: a mixed quintuple
   means the report itself is inconsistent — log both input sets and
   recompute from logged inputs, never pick the closest label. (Had
   |J|, ratio, and phase been filed as 7.5928, 0.2354, and 76.7521°,
   the same J_d would grade MAGNITUDE_EPS exactly; had J_d, |J|,
   ratio, and phase been 0.0072, 1.7400, 242.2389, and 0.2365°, the
   same J_c would grade GHZ_AS_MHZ: the diagnosis is available only
   when the whole quintuple agrees, and J_c alone cannot tell those
   apart.)
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   |J| 8.1569 sits 0.7662 from both CORRECT 7.3907 and SCALAR_SUM
   8.9230 — more than 150 times the ±0.005 window. Neither method
   gives this quintuple: |J| is the hypotenuse √(J_c² + J_d²), never
   the scalar sum, and averaging the hypotenuse with the scalar sum
   fabricates a number no cited input produces. State one method,
   recompute from the cited point, and re-run; never average.
4. **MAGNITUDE_EPS, and the proposal fails.** The quintuple is exactly
   the |ε|-for-ε′ error: J_d 0.2077 high, |J| 7.5928 beside 7.3907,
   ratio 0.2354 beside 0.2422, phase 76.7521° beside 76.3830° — close
   on J_d, which is precisely why it must be diagnosed, not absorbed.
   Widening currents alone to ±0.25 still cannot merge it into CORRECT
   while ratio and phase are filed: the grader still returns
   MAGNITUDE_EPS. Widening every field until it passes (ratio ±0.01,
   phase ±0.4°) would erase the ratio/phase check that separates this
   error — and a ±0.01 ratio window alone would already reach
   WRONG_TISSUE_BONE's ratio 0.2510 (0.0088 from muscle's 0.2422) and
   WRONG_POINT_3_00_GHZ's 0.2463 (0.0041 away). Diagnose which error
   was actually made instead; never widen a tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated quintuple is
   invented data, however plausible; it is not graded as a signature
   at all. Displacement dominance never means no dissipation — only
   J_c dissipates and J_d averages zero power, at every cited point.
   Current density per unit E-field is a computed model quantity — it
   is never a dose or a heating rate.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any widened
tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

Next queued advance: the next real quantity — each verified before it is
called done.

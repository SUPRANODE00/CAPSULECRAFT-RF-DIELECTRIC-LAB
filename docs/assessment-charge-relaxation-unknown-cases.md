# Assessment item: Exercise AN UNKNOWN cases (Advance 118)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. Behaviour at formal f_r is
UNAVAILABLE: ε′ and σ there are not cited points, so no crossover claim
is ever graded correct. Charge-relaxation time τ, ωτ, and formal f_r
here are model arithmetic only — never a dose, a safe depth, a measured
decay, or an exposure instruction.

Reference (Advance 117): cited muscle at 2.45 GHz, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 in `data/materials.json`
(ε′ 52.7, σ 1.74 S/m, μr = 1, extra tan δ 0). Exercise AN
(`grade_charge_relaxation` in `notebooks/cocalc_exercises.py`) matches a
reported (τ ps, ωτ, formal f_r GHz) triple to a signature only when
**every** field is within its absolute tolerance: τ ±0.05 ps,
ωτ ±0.005, formal f_r ±0.005 GHz. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. Two separations carry this item:
MAGNITUDE_EPS 275.9259 ps sits only 2.9% above CORRECT 268.1699 ps and
separates only through ωτ = Q (4.2475 beside 4.1282), and GHZ_AS_MHZ
shares the correct τ and formal f_r exactly, separating only on ωτ
collapsing to 0.0041. τ alone grades both CORRECT-looking; the full
triple is required.

## Questions — classify each reported triple, then state the next action

1. (268.17, 4.13, 0.594)
2. (275.9259, 4.1282, 0.5935)
3. (201.1275, 3.0961, 0.8902) — a learner averaged the CORRECT triple
   (268.1699, 4.1282, 0.5935) and the DOUBLE_COUNT triple
   (134.0850, 2.0641, 1.1870) field by field and submitted the result.
4. (275.9259, 4.2475, 0.5768) — a learner calls this CORRECT because τ
   is within 3% of the correct value, and proposes widening the τ
   tolerance to ±8 ps so it passes as CORRECT. Grade the triple and
   the proposal.
5. A learner submits a blood 5.8 GHz charge-relaxation triple obtained
   by scaling a lower-frequency blood point, claims a measured
   crossover at the formal f_r, and calls τ a dose/decay time. Grade
   it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of
   (268.1699, 4.1282, 0.5935): τ differs by 0.0001 ps, ωτ by 0.0018,
   and formal f_r by 0.0005 GHz — all inside ±0.05 / ±0.005 / ±0.005.
   Rounding at this level is agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** The filed τ 275.9259 ps is
   MAGNITUDE_EPS's — ε₀|ε|/σ instead of ε₀ε′/σ — but ωτ 4.1282 and
   formal f_r 0.5935 GHz are CORRECT's; that signature's own ωτ and
   formal f_r are 4.2475 and 0.5768, which are 0.1193 and 0.0167 away,
   far outside the windows. No single signature carries both: a mixed
   triple means the report itself is inconsistent — log both input sets
   and recompute from logged inputs, never pick the closest label.
   (Had ωτ and formal f_r been filed as 4.2475 and 0.5768, the same τ
   would grade MAGNITUDE_EPS exactly; had τ and formal f_r been
   correct with ωτ 0.0041, it would grade GHZ_AS_MHZ: the diagnosis is
   available only when the whole triple agrees, and τ alone cannot
   tell those apart.)
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   τ 201.1275 ps sits 67.0424 ps from both CORRECT and DOUBLE_COUNT —
   more than a thousand times the ±0.05 ps window — and ωτ 3.0961 sits
   about 1.032 from both parents. Neither method gives this triple:
   averaging the correct result with the double-counted result
   fabricates a number no cited input produces. State one method,
   recompute from the cited point, and re-run; never average.
4. **MAGNITUDE_EPS, and the proposal fails.** The triple is exactly the
   |ε|-for-ε′ error: τ 7.7560 ps high, ωτ 4.2475 beside 4.1282 —
   close on τ, which is precisely why it must be diagnosed, not
   absorbed. Widening τ alone to ±8 ps still cannot merge it into
   CORRECT while ωτ and formal f_r are filed: the grader still returns
   MAGNITUDE_EPS. Widening every field until it passes (ωτ ±0.13,
   formal f_r ±0.02) would erase the ωτ = Q check that separates this
   error — and would come within reach of WRONG_TISSUE_BONE, whose τ
   is only 9.3552 ps away. Diagnose which error was actually made
   instead; never widen a tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated triple is invented
   data, however plausible; it is not graded as a signature at all.
   Behaviour at formal f_r is UNAVAILABLE — ε′ and σ there are not
   cited points, so a crossover claim there is never correct.
   Charge-relaxation time is a computed model quantity — it is never a
   dose or a measured decay time.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any widened
tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

Next queued advance: the next real quantity — each verified before it is
called done.

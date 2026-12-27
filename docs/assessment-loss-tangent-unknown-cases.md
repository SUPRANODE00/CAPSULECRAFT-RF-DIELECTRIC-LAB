# Assessment item: Exercise R UNKNOWN cases (Advance 52)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown,
is not a measurement, not compliance, and never a dose; no tan δ, loss
angle, or Q here is a dose, a safe depth, or a shielding specification
either.

Reference (Advance 51): cited muscle 2.45 GHz point, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 — ε′ 52.7, σ 1.74 S/m. Exercise R
(`grade_loss_tangent` in `notebooks/cocalc_exercises.py`) matches a
reported (tan δ, loss angle °, Q) triple to a signature only when
**every** field is within its absolute tolerance: tan δ ±0.0005,
loss angle ±0.05°, Q ±0.015. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. The full triple matters: TAN_HALF_ANGLE
(0.1194, 6.81, 8.376) and TAN_HALVED (0.1211, 6.91, 8.256) sit only
0.0017 / 0.10° / 0.120 apart, and DOUBLE_COUNT (0.4845, 25.85, 2.064)
and SQRT_TAN (0.4922, 26.21, 2.032) only 0.0077 / 0.36° / 0.032 apart,
so widened windows would merge the near-miss pairs the exercise exists
to separate.

## Questions — classify each reported triple, then state the next action

1. (0.242, 13.6, 4.13)
2. (0.0330, 13.62, 4.128)
3. (0.3634, 19.97, 2.752) — a learner averaged the CORRECT tan δ
   0.2422 and the DOUBLE_COUNT tan δ 0.4845, then filed the angle and
   Q that averaged tan δ implies, and submitted the triple.
4. (0.1211, 6.91, 8.256) — a learner calls this TAN_HALF_ANGLE because
   0.1211 is "close to" 0.1194, and proposes widening the tolerances
   to tan δ ±0.002, angle ±0.11°, Q ±0.13 so it passes as that label.
   Grade the triple and the proposal.
5. A learner submits a blood 5.8 GHz tan δ triple obtained by scaling
   a lower-frequency blood point, and calls Q a safe-depth / shielding
   choice. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (0.2422, 13.62,
   4.128): tan δ differs by 0.0002 (window ±0.0005), angle by 0.02°
   (±0.05°), Q by 0.002 (±0.015). Rounding at this level is agreement,
   not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** 0.0330 is the SIGMA_OVER_EPS_PRIME
   value (σ/ε′ = 1.74/52.7, ωε₀ conversion missing), but 13.62° and
   4.128 are the CORRECT angle and Q; no single signature carries both
   — a 0.0330 tan δ implies its own angle 1.89° and Q 30.287. A mixed
   triple means the report itself is inconsistent — log both input
   sets and re-run both nodes from logged inputs, never pick the
   closest label.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   tan δ 0.3634 sits 0.1212 above CORRECT and 0.1211 below
   DOUBLE_COUNT, far outside ±0.0005 from both, and its derived angle
   19.97° / Q 2.752 match neither signature either. Neither method
   gives this triple — averaging the correct ε″/ε′ with the
   double-counted value fabricates a number no cited input produces,
   even when the angle and Q are then derived consistently from it.
   State one method, recompute from the cited point, and re-run; never
   average.
4. **TAN_HALVED, and the proposal fails.** The triple is exactly
   tan δ/2 with its own angle and Q — a different error from
   tan(δ/2), the η-phase tangent, however close the pair sits
   (0.0017 / 0.10° / 0.120 apart). Widening to ±0.002 / ±0.11° / ±0.13
   would put this triple inside the TAN_HALF_ANGLE window on every
   field and merge the near-miss pair. Diagnose which halving was
   actually done instead; never widen a tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated triple is
   invented data, however plausible; it is not graded as a signature
   at all. Q = 1/tan δ is a dimensionless ratio — it is never a safe
   depth or a shielding specification.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any
widened tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

# Assessment item: Exercise N UNKNOWN cases (Advance 40)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. Group velocity is UNAVAILABLE
from a single cited point. A computed SAR value, if shown, is not a
measurement, not compliance, and never a dose; no phase velocity here is
a signal delay or a dose either.

Reference (Advance 39): cited muscle 2.45 GHz point, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 — ε′ 52.7, σ 1.74 S/m. Exercise N
(`grade_beta` in `notebooks/cocalc_exercises.py`) matches a reported
(β rad/m, vp Mm/s, slowing factor c/vp) triple to a signature only when
**every** field is within its absolute tolerance: β ±0.50 rad/m,
vp ±0.05 Mm/s, slowing ±0.010. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. The vp/slowing fields matter: CORRECT
(375.45, 41.00, 7.312) and LOSSLESS_BETA (372.76, 41.30, 7.259) are
only 2.69 rad/m apart in β, so a β-only window widened past 1.35 rad/m
would merge them; vp (41.00 vs 41.30 Mm/s) and slowing (7.312 vs 7.259)
keep them apart, and MAGNITUDE_BETA (378.11, 40.71, 7.364) brackets
CORRECT from the other side.

## Questions — classify each reported triple, then state the next action

1. (375.5, 41.0, 7.31)
2. (44.83, 41.00, 7.312)
3. (374.11, 41.15, 7.286) — a learner averaged the CORRECT triple and
   the LOSSLESS_BETA triple and submitted the average.
4. (372.76, 41.30, 7.259) — a learner calls this CORRECT because
   372.76 rad/m is "close to" 375.45 rad/m, and proposes widening the
   tolerances to β ±3.00 rad/m, vp ±0.35 Mm/s, slowing ±0.060 so it
   passes. Grade the triple and the proposal.
5. A learner submits a blood 5.8 GHz β/vp triple obtained by scaling
   the 3.0 GHz blood point, finite-differences two sweep points into a
   group velocity, and calls vp a dose. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (375.45, 41.00,
   7.312): β differs by 0.05 rad/m (window ±0.50), vp by 0.00 Mm/s
   (±0.05), slowing by 0.002 (±0.010). Rounding at this level is
   agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** β 44.83 rad/m is the ALPHA_AS_BETA
   value, but vp 41.00 Mm/s and slowing 7.312 are the CORRECT values;
   no single signature carries both — α filed as β would give
   vp 343.41 Mm/s = 1.1455c and slowing 0.873. A mixed triple means the
   report itself is inconsistent — log both input sets and re-run both
   nodes from logged inputs, never pick the closest label.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The average
   (374.11, 41.15, 7.286) matches no signature: it sits 1.34 rad/m
   below CORRECT and 1.35 rad/m above LOSSLESS_BETA in β, outside
   ±0.50 from both, with vp and slowing likewise between the two.
   Neither method gives this triple — averaging a correct β with a
   σ-dropped β fabricates a number no cited input produces. State one
   method, recompute β from the cited point, and re-run; never average.
4. **LOSSLESS_BETA, and the proposal fails.** β 372.76 rad/m is
   2.69 rad/m from CORRECT — outside ±0.50 — and vp 41.30 Mm/s /
   slowing 7.259 are exactly the lossless k₀√ε′ signature, σ dropped.
   Widening to β ±3.00, vp ±0.35, slowing ±0.060 would grade this
   triple CORRECT (differences 2.69, 0.30, 0.053 all inside the widened
   windows) and merge the bracket the exercise exists to separate —
   MAGNITUDE_BETA at 378.11 rad/m would merge from the other side too.
   Diagnose the upstream dropped-σ error instead; never widen a
   tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated triple is invented
   data, however plausible; it is not graded as a signature at all.
   Group velocity stays UNAVAILABLE from a single cited point and is
   never finite-differenced into existence. A phase velocity is the
   speed of a phase front in the model — it is never a signal delay
   and never a dose.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any widened
tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

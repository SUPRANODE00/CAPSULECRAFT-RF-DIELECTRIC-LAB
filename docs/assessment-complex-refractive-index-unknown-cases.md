# Assessment item: Exercise T UNKNOWN cases (Advance 58)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown,
is not a measurement, not compliance, and never a dose; no n′, κ, or |N|
here is a dose, a safe depth, or a shielding specification either.

Reference (Advance 57): cited muscle 2.45 GHz point, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 — ε′ 52.7, σ 1.74 S/m. Exercise T
(`grade_refractive_index` in `notebooks/cocalc_exercises.py`) matches a
reported (n′, κ, |N|) triple to a signature only when **every** field is
within its absolute tolerance: n′ ±0.002, κ ±0.002, |N| ±0.002.
Otherwise it returns `UNKNOWN_LOG_BOTH_INPUT_SETS`. The full triple
matters: LOSSLESS_SQRT_EPS (7.2595, 0, 7.2595) and SIGMA_AS_EPS_PP
(7.2605, 0.1198, 7.2615) sit only 0.0010 apart in n′ and 0.0020 apart
in |N| — both inside the ±0.002 windows — and separate **only** on κ,
0 vs 0.1198, so a widened κ window would merge the near-miss pair the
exercise exists to separate.

## Questions — classify each reported triple, then state the next action

1. (7.312, 0.873, 7.364)
2. (7.3637, 0.8730, 7.3637)
3. (7.3851, 1.2923, 7.5081) — a learner averaged the CORRECT triple
   (7.3118, 0.8730, 7.3637) and the DOUBLE_COUNT triple
   (7.4585, 1.7116, 7.6524) field by field and submitted the result.
4. (7.2605, 0.1198, 7.2615) — a learner calls this LOSSLESS_SQRT_EPS
   because 7.2605 is "close to" √ε′ 7.2595, and proposes widening the
   κ tolerance to ±0.12 so it passes as that label. Grade the triple
   and the proposal.
5. A learner submits a blood 5.8 GHz (n′, κ, |N|) triple obtained by
   scaling a lower-frequency blood point, and calls n′ a safe-depth /
   shielding choice. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (7.3118, 0.8730,
   7.3637): n′ differs by 0.0002, κ by 0.0000, |N| by 0.0003, all
   inside ±0.002. Rounding at this level is agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** 7.3637 in the n′ field is the
   MAGNITUDE_AS_N error (|N| filed as n′), but that signature's own
   implied |N| is √(7.3637² + 0.8730²) = 7.4153, not the filed
   7.3637; and CORRECT carries n′ 7.3118, not 7.3637. No single
   signature carries both — the triple is internally inconsistent
   (its own parts imply |N| 7.4153, 0.0516 above the filed |N|).
   A mixed triple means the report itself is inconsistent — log both
   input sets and re-run both nodes from logged inputs, never pick
   the closest label.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   n′ 7.3851 sits 0.0733 above CORRECT and 0.0734 below DOUBLE_COUNT,
   κ 1.2923 sits 0.4193 above and 0.4193 below, and |N| 7.5081 sits
   0.1444 above and 0.1443 below — far outside ±0.002 from both
   signatures on every field. Neither method gives this triple:
   averaging the correct N with the double-counted N fabricates a
   number no cited input produces, and it does not even satisfy
   n′² − κ² = ε′ for the cited point. State one method, recompute
   from the cited point, and re-run; never average.
4. **SIGMA_AS_EPS_PP, and the proposal fails.** The triple is exactly
   σ filed as ε″ (ωε₀ conversion skipped): its n′ 7.2605 and |N|
   7.2615 already sit inside the LOSSLESS_SQRT_EPS windows (0.0010
   and 0.0020 from 7.2595), so κ — 0.1198 vs 0 — is the only field
   separating the pair. Widening κ to ±0.12 would put this triple
   inside the LOSSLESS_SQRT_EPS window on every field and merge the
   near-miss pair, erasing the difference between "loss dropped"
   and "conversion skipped." Diagnose which error was actually made
   instead; never widen a tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated triple is
   invented data, however plausible; it is not graded as a signature
   at all. n′ is a dimensionless slowing factor — it is never a safe
   depth or a shielding specification.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any
widened tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

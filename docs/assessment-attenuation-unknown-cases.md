# Assessment item: Exercise P UNKNOWN cases (Advance 46)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown,
is not a measurement, not compliance, and never a dose; no attenuation
rate or distance here is a dose, a safe depth, or a shielding
specification either.

Reference (Advance 45): cited muscle 2.45 GHz point, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 — ε′ 52.7, σ 1.74 S/m. Exercise P
(`grade_attenuation` in `notebooks/cocalc_exercises.py`) matches a
reported (dB/m, half-power mm, 10 dB mm) triple to a signature only
when **every** field is within its absolute tolerance: dB/m ±0.50,
half-power ±0.005 mm, 10 dB ±0.05 mm. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. The distance fields matter: CORRECT
(389.35, 7.73, 25.68) and THREE_DB_NEAR_MISS (389.35, 7.71, 25.68)
share the rate and the 10 dB distance and sit only 0.02 mm apart in
half-power distance, so a half-power window widened past 0.01 mm would
merge them; five other correct-rate slips (sign, half-field, skin
depth, 10/α, 1 dB-as-10 dB) are separated the same way.

## Questions — classify each reported triple, then state the next action

1. (389.4, 7.73, 25.7)
2. (194.68, 7.73, 25.68)
3. (292.02, 11.60, 38.53) — a learner averaged the CORRECT triple and
   the HALF_RATE triple and submitted the average.
4. (389.35, 7.71, 25.68) — a learner calls this CORRECT because
   7.71 mm is "close to" 7.73 mm, and proposes widening the half-power
   tolerance to ±0.025 mm so it passes. Grade the triple and the
   proposal.
5. A learner submits a blood 5.8 GHz attenuation triple obtained by
   scaling a lower-frequency blood point, and calls the half-power
   distance a safe depth and the dB/cm rate a dose. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (389.35, 7.73,
   25.68): dB/m differs by 0.05 (window ±0.50), half-power by 0.00 mm
   (±0.005), 10 dB by 0.02 mm (±0.05). Rounding at this level is
   agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** 194.68 dB/m is the HALF_RATE value
   (4.343·α), but 7.73 / 25.68 mm are the CORRECT distances; no single
   signature carries both — a half rate would double its own distances
   to 15.46 / 51.37 mm. A mixed triple means the report itself is
   inconsistent — log both input sets and re-run both nodes from
   logged inputs, never pick the closest label.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The average
   (292.02, 11.60, 38.53) matches no signature: it sits 97.33 dB/m
   below CORRECT and 97.34 dB/m above HALF_RATE, far outside ±0.50
   from both, with both distances likewise between the two. Neither
   method gives this triple — averaging the correct 8.686·α rate with
   the half rate fabricates a number no cited input produces. State
   one method, recompute from the cited point, and re-run; never
   average.
4. **THREE_DB_NEAR_MISS, and the proposal fails.** 7.71 mm is 0.02 mm
   from CORRECT — outside ±0.005 mm — and is exactly the 3 dB distance
   (3 / 389.35 dB/m) filed where the 3.0103 dB half-power distance
   belongs. Widening to ±0.025 mm would grade this triple CORRECT
   (difference 0.02 mm inside the widened window) and merge the
   near-miss the exercise exists to separate. Diagnose the upstream
   3-vs-3.0103 dB error instead; never widen a tolerance to force a
   match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated triple is
   invented data, however plausible; it is not graded as a signature
   at all. A half-power distance is where the model power falls by
   3.0103 dB — it is never a safe depth, and a dB/cm rate is never a
   dose.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any
widened tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

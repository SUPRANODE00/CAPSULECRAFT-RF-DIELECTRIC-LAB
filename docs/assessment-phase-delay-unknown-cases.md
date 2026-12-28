# Assessment item: Exercise AL UNKNOWN cases (Advance 112)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. Group delay is UNAVAILABLE from a
single cited point and is never graded. Phase delay, period T, and k₀ here
are model arithmetic only — never a dose, a safe depth, a signal-arrival
time, a safe timing, or a transmitter specification.

Reference (Advance 111): cited muscle at 2.45 GHz, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 in `data/materials.json`
(ε′ 52.7, σ 1.74 S/m, μr = 1, extra tan δ 0). Exercise AL
(`grade_phase_delay` in `notebooks/cocalc_exercises.py`) matches a reported
(delay ns/m, delay ps/mm, k₀ rad/m, period T ns, delay per wavelength
λ/vp ns, α Np/m) sextuple to a signature only when **every** field is
within its absolute tolerance: delay ns/m and ps/mm ±0.01, k₀ ±0.05 rad/m,
T and λ/vp ±0.005 ns, α ±0.05 Np/m. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. Two separations carry this item:
LOSSLESS_DELAY 24.2150 ns/m sits only 0.72% below CORRECT 24.3895 ns/m,
and beside SIGMA_AS_EPS_PP 24.2183 ns/m — 0.0033 ns/m apart, inside the
delay tolerance — separating only on α (0 beside 6.1529 Np/m). α is in
the sextuple for exactly that reason; k₀ and T cannot separate tissues at
2.45 GHz because they are tissue-invariant.

## Questions — classify each reported sextuple, then state the next action

1. (24.39, 24.39, 51.35, 0.41, 0.41, 44.83)
2. (24.2150, 24.3895, 51.3482, 0.4082, 0.4082, 44.8257)
3. (24.3023, 24.3023, 51.3482, 0.4082, 0.4082, 22.4129) — a learner
   averaged the CORRECT sextuple (24.3895, 24.3895, 51.3482, 0.4082,
   0.4082, 44.8257) and the LOSSLESS_DELAY sextuple (24.2150, 24.2150,
   51.3482, 0.4082, 0.4082, 0) field by field and submitted the result.
4. (24.2150, 24.2150, 51.3482, 0.4082, 0.4082, 0) — a learner calls
   this CORRECT because delay is within 1% of the correct value, and
   proposes widening the delay tolerance to ±0.20 ns/m so it passes as
   CORRECT. Grade the sextuple and the proposal.
5. A learner submits a blood 5.8 GHz delay sextuple obtained by scaling a
   lower-frequency blood point, adds a group delay from the same single
   point, and calls the delay a signal-arrival / safe timing. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (24.3895, 24.3895,
   51.3482, 0.4082, 0.4082, 44.8257): delay differs by 0.0005 ns/m and
   ps/mm, k₀ by 0.0018 rad/m, T and λ/vp by 0.0018 ns, and α by
   0.0043 Np/m — all inside ±0.01 / ±0.05 / ±0.005 / ±0.05. Rounding at
   this level is agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** The filed delay 24.2150 ns/m is
   LOSSLESS_DELAY's — √ε′/c instead of the lossy n′/c — but every other
   field (24.3895 ps/mm, 51.3482, 0.4082, 0.4082, 44.8257) is
   CORRECT's; that signature's own ps/mm and α are 24.2150 and 0, which
   are 0.1745 and 44.8257 away, far outside the windows. No single
   signature carries both: a mixed sextuple means the report itself is
   inconsistent — log both input sets and re-run both nodes from logged
   inputs, never pick the closest label. (Had ps/mm and α been filed as
   24.2150 and 0, the same delay would grade LOSSLESS_DELAY exactly; had
   delay been 24.2183 with α 6.1529, it would grade SIGMA_AS_EPS_PP:
   the diagnosis is available only when the whole sextuple agrees, and
   delay alone cannot tell those two apart.)
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   delay 24.3023 ns/m sits about 0.087 ns/m from both CORRECT and
   LOSSLESS_DELAY — more than eight times the ±0.01 window — and α
   22.4129 sits 22.4128 from both parents. Neither method gives this
   sextuple: averaging the lossy-delay result with the lossless-delay
   result fabricates a number no cited input produces. State one method,
   recompute from the cited point, and re-run; never average.
4. **LOSSLESS_DELAY, and the proposal fails.** The sextuple is exactly
   the lossless-delay error (delay = √ε′/c with no loss): delay
   0.1745 ns/m low, α 0 beside 44.8257 Np/m — close on delay, which is
   precisely why it must be diagnosed, not absorbed. Widening delay
   alone to ±0.20 ns/m still cannot merge it into CORRECT while α is
   filed: the grader still returns LOSSLESS_DELAY. Widening every field
   until it passes would erase the difference between "lossy delay" and
   "lossless delay" — and would also merge SIGMA_AS_EPS_PP, whose delay
   is only 0.0033 ns/m away. Diagnose which error was actually made
   instead; never widen a tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated sextuple is invented
   data, however plausible; it is not graded as a signature at all.
   Group delay is UNAVAILABLE from a single cited point. Phase delay is
   a computed model quantity — it is never a signal-arrival time or a
   safe timing.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any widened
tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

Next queued advance: the next real quantity — each verified before it is
called done.

# Assessment item: Exercise AH UNKNOWN cases (Advance 100)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. α·λ, dB/λ, remaining fractions,
and δ/λ here are arithmetic only — never a dose, a safe depth, a shielding
specification, or exposure guidance.

Reference (Advance 99): cited muscle at 2.45 GHz, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 in `data/materials.json`
(ε′ 52.7, σ 1.74 S/m, μr = 1, extra tan δ 0). Exercise AH
(`grade_attenuation_per_wavelength` in `notebooks/cocalc_exercises.py`)
matches a reported (Np/λ, dB/λ, field-left %, power-left %, δ/λ)
quintuple to a signature only when **every** field is within its absolute
tolerance: Np/λ ±0.0005, dB/λ ±0.05, field/power ±0.05 percentage points,
δ/λ ±0.005. Otherwise it returns `UNKNOWN_LOG_BOTH_INPUT_SETS`. One
separation carries this item: LOSSLESS_LAMBDA (0.7556, 6.56, 46.97%,
22.07%, 1.323) — λ taken as the lossless λ₀/√ε′ — sits only 0.72% high
beside CORRECT (0.7502, 6.52, 47.23%, 22.31%, 1.333), so widened windows
would merge the near-miss pair the exercise exists to separate.

## Questions — classify each reported quintuple, then state the next action

1. (0.750, 6.52, 47.2%, 22.3%, 1.333)
2. (0.7556, 6.52, 47.23%, 22.31%, 1.333)
3. (0.7529, 6.54, 47.10%, 22.19%, 1.328) — a learner averaged the
   CORRECT quintuple (0.7502, 6.52, 47.23%, 22.31%, 1.333) and the
   LOSSLESS_LAMBDA quintuple (0.7556, 6.56, 46.97%, 22.07%, 1.323)
   field by field and submitted the result.
4. (0.7556, 6.56, 46.97%, 22.07%, 1.323) — a learner calls this CORRECT
   because every field is within 1% of the correct value, and proposes
   widening the tolerances to Np/λ ±0.006, dB/λ ±0.10, field/power
   ±0.30 points, and δ/λ ±0.015 so it passes as CORRECT. Grade the
   quintuple and the proposal.
5. A learner submits a blood 5.8 GHz α·λ quintuple obtained by scaling a
   lower-frequency blood point, and calls the field-left % a safe-depth /
   shielding choice. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (0.7502, 6.52, 47.23%,
   22.31%, 1.333): Np/λ differs by 0.0002, dB/λ by 0.00, field-left by
   0.03 points, power-left by 0.01 points, and δ/λ by 0.000 — all inside
   ±0.0005 / ±0.05 / ±0.05 / ±0.005. Rounding at this level is agreement,
   not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** The filed α·λ 0.7556 is
   LOSSLESS_LAMBDA's — λ₀/√ε′ instead of the lossy λ — but the derived
   fields (6.52, 47.23%, 22.31%, 1.333) are CORRECT's; that signature's
   own fields are 6.56, 46.97%, 22.07%, 1.323, which are 0.26 and 0.24
   points and 0.010 away, far outside the ±0.05 / ±0.005 windows. No
   single signature carries both: a mixed quintuple means the report
   itself is inconsistent — log both input sets and re-run both nodes
   from logged inputs, never pick the closest label. (Had the derived
   fields been filed as 6.56, 46.97%, 22.07%, 1.323, the same α·λ would
   grade LOSSLESS_LAMBDA exactly: the diagnosis is available only when
   the whole quintuple agrees.)
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   α·λ 0.7529 sits 0.0027 from both CORRECT and LOSSLESS_LAMBDA — over
   five times the ±0.0005 window — and field-left 47.10% sits 0.13
   points from both, outside ±0.05. It is barely self-consistent only by
   accident of nearness: its own α·λ implies 6.54 dB/λ, field-left
   47.10%, power-left 22.18%, δ/λ 1.328, yet neither method gives this
   quintuple: averaging the lossy-λ result with the lossless-λ result
   fabricates a number no cited input produces. State one method,
   recompute from the cited point, and re-run; never average.
4. **LOSSLESS_LAMBDA, and the proposal fails.** The quintuple is exactly
   the lossless-wavelength error (λ = λ₀/√ε′ with the lossy α): every
   field is close to CORRECT — Np/λ 0.0054 high, dB/λ 0.04 high,
   field/power-left 0.26/0.24 points low, δ/λ 0.010 low — which is
   precisely why it must be diagnosed, not absorbed. Widening to
   Np/λ ±0.006, dB/λ ±0.10, field/power ±0.30 points, δ/λ ±0.015 puts
   this quintuple inside the CORRECT window on every field — the grader
   then returns CORRECT for it — and merges the near-miss pair, erasing
   the difference between "lossy λ" and "lossless λ." Diagnose which
   error was actually made instead; never widen a tolerance to force a
   match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated quintuple is
   invented data, however plausible; it is not graded as a signature at
   all. Field-left % is the remaining fraction of a computed plane-wave
   attenuation — it is never a safe depth or a shielding specification.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any widened
tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

Next queued advance: the next real quantity — each verified before it is
called done.

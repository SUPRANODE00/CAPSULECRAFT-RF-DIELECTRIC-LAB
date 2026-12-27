# Assessment item: Exercise Z UNKNOWN cases (Advance 76)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown,
is not a measurement, not compliance, and never a dose; no η, |η|, or ∠η
here is a dose, a safe depth, or a shielding specification either.

Reference (Advance 75): cited muscle 2.45 GHz point, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 — ε′ 52.7, σ 1.74 S/m. Exercise Z
(`grade_intrinsic_impedance` in `notebooks/cocalc_exercises.py`) matches
a reported (η real Ω, η imag Ω, |η| Ω, ∠η) quadruple to a signature only
when **every** field is within its absolute tolerance: parts and |η|
±0.05 Ω, ∠η ±0.05°, except a signature field under 0.5 uses ±0.005 so a
zero report cannot grade as admittance. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. The full quadruple matters:
MAGNITUDE_ONLY (51.16, 0, 51.16, 0°) and LOSSLESS (51.90, 0, 51.90, 0°)
share imag and phase exactly and separate only on real/|η| (0.74 Ω
apart), while TAN_DELTA_AS_EPS_PP (51.89, 0.12, 51.89, +0.13°) sits
0.01 Ω from LOSSLESS on real/|η| and separates only on imag/phase, so
widened windows would merge the near-miss pairs the exercise exists to
separate.

## Questions — classify each reported quadruple, then state the next action

1. (50.8, 6.1, 51.2, +6.8°)
2. (40.21, 31.63, 56.86, +38.19°)
3. (51.35, 3.04, 51.53, +3.40°) — a learner averaged the CORRECT
   quadruple (50.80, 6.07, 51.16, +6.81°) and the LOSSLESS quadruple
   (51.90, 0, 51.90, 0°) field by field and submitted the result.
4. (51.90, 0, 51.90, 0°) — a learner calls this MAGNITUDE_ONLY because
   imag and phase are both exactly zero, and proposes widening the
   tolerances to parts and |η| ±0.75 Ω so it passes as that label.
   Grade the quadruple and the proposal.
5. A learner submits a blood 5.8 GHz (η real, η imag, |η|, ∠η)
   quadruple obtained by scaling a lower-frequency blood point, and
   calls |η| a safe-depth / shielding choice. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (50.80, 6.07, 51.16,
   +6.81°): real differs by 0, imag by 0.03 Ω, |η| by 0.04 Ω, and ∠η by
   0.01°, all inside ±0.05. Rounding at this level is agreement, not a
   mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** The parts (40.21, 31.63) and phase
   +38.19° are the PARTS_SWAPPED error, but that signature's own |η| is
   51.16 Ω — swapping the ε parts does not change |η| — not the filed
   56.86 Ω, which is the scalar sum Re(η) + Im(η) from the unswapped
   pair. No single signature carries both: the quadruple is internally
   inconsistent (its own parts imply |η| 51.16 Ω, 5.70 Ω below the filed
   |η|). A mixed quadruple means the report itself is inconsistent —
   log both input sets and re-run both nodes from logged inputs, never
   pick the closest label.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   real 51.35 Ω sits 0.55 Ω from both CORRECT and LOSSLESS, imag
   3.04 Ω sits about 3.04 Ω from both, |η| 51.53 Ω sits 0.37 Ω from
   both, and ∠η +3.40° sits 3.40° from both — far outside ±0.05 from
   both signatures. It is not even self-consistent: its own parts imply
   |η| 51.44 Ω and ∠η +3.39°, not the filed 51.53 Ω and +3.40°.
   Neither method gives this quadruple: averaging the correct η with
   the lossless η fabricates a number no cited input produces. State
   one method, recompute from the cited point, and re-run; never
   average.
4. **LOSSLESS, and the proposal fails.** The quadruple is exactly loss
   dropped (ε″ set to zero, η = η₀/√ε′): imag and phase agree with
   MAGNITUDE_ONLY to the printed digit, so real and |η| (51.90 vs
   51.16 Ω, 0.74 Ω apart) are the only fields separating the pair.
   Widening parts and |η| to ±0.75 Ω would put this quadruple inside
   the MAGNITUDE_ONLY window on every field — the grader then returns
   that label for it — and merge the near-miss pair, erasing the
   difference between "loss dropped" and "|η| filed as the real part."
   Diagnose which error was actually made instead; never widen a
   tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated quadruple is
   invented data, however plausible; it is not graded as a signature
   at all. |η| is the magnitude of a computed intrinsic impedance —
   it is never a safe depth or a shielding specification.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any
widened tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

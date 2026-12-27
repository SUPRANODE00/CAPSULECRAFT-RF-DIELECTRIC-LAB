# Assessment item: Exercise V UNKNOWN cases (Advance 64)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. A computed SAR value, if shown,
is not a measurement, not compliance, and never a dose; no γ, |γ|, or ∠γ
here is a dose, a safe depth, or a shielding specification either.

Reference (Advance 63): cited muscle 2.45 GHz point, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 — ε′ 52.7, σ 1.74 S/m. Exercise V
(`grade_propagation_constant` in `notebooks/cocalc_exercises.py`) matches a
reported (α, β, |γ|, ∠γ) quadruple to a signature only when **every**
field is within its absolute tolerance: α, β, |γ| ±0.05 1/m, ∠γ ±0.05°.
Otherwise it returns `UNKNOWN_LOG_BOTH_INPUT_SETS`. The full quadruple
matters: LOSSLESS (0, 372.76, 372.76, +90.00°) and SIGMA_AS_EPS_PP
(6.15, 372.81, 372.86, +89.05°) sit only 0.05 apart in β — already at the
tolerance boundary — and separate on α (6.15 apart), |γ| (0.10 apart),
and phase (0.95° apart), so widened windows would merge the near-miss
pair the exercise exists to separate.

## Questions — classify each reported quadruple, then state the next action

1. (44.8, 375.46, 378.1, +83.2°)
2. (375.45, 44.83, 420.27, +6.81°)
3. (22.41, 374.10, 374.77, +86.60°) — a learner averaged the CORRECT
   quadruple (44.83, 375.45, 378.11, +83.19°) and the LOSSLESS quadruple
   (0, 372.76, 372.76, +90.00°) field by field and submitted the result.
4. (6.15, 372.81, 372.86, +89.05°) — a learner calls this LOSSLESS
   because β 372.81 is "close to" 372.76, and proposes widening the
   tolerances to α ±6.20, |γ| ±0.11, and ∠γ ±1.00° so it passes as
   that label. Grade the quadruple and the proposal.
5. A learner submits a blood 5.8 GHz (α, β, |γ|, ∠γ) quadruple obtained
   by scaling a lower-frequency blood point, and calls ∠γ a safe-depth /
   shielding choice. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (44.83, 375.45,
   378.11, +83.19°): α differs by 0.03, β by 0.01, |γ| by 0.01, and
   ∠γ by 0.01°, all inside ±0.05. Rounding at this level is agreement,
   not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** The parts (375.45, 44.83) and phase
   +6.81° are the PARTS_SWAPPED error, but that signature's own |γ| is
   378.11 — swapping parts does not change the magnitude — not the
   filed 420.27, which is the scalar sum α + β from the unswapped pair.
   No single signature carries both: the quadruple is internally
   inconsistent (its own parts imply |γ| 378.12, 42.15 below the filed
   |γ|). A mixed quadruple means the report itself is inconsistent —
   log both input sets and re-run both nodes from logged inputs, never
   pick the closest label.
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   α 22.41 sits 22.42 below CORRECT and 22.41 above LOSSLESS, β 374.10
   sits 1.35 below and 1.34 above, |γ| 374.77 sits 3.34 below and 2.01
   above, and ∠γ +86.60° sits 3.41° above and 3.40° below — far
   outside ±0.05 from both signatures on every field. Neither method
   gives this quadruple: averaging the correct γ with the lossless γ
   fabricates a number no cited input produces. State one method,
   recompute from the cited point, and re-run; never average.
4. **SIGMA_AS_EPS_PP, and the proposal fails.** The quadruple is exactly
   σ filed as ε″ (ωε₀ conversion skipped): its β already sits at the
   LOSSLESS tolerance boundary (0.05 from 372.76), so α (6.15 vs 0),
   |γ| (372.86 vs 372.76), and phase (+89.05° vs +90.00°) are the
   fields separating the pair. Widening α to ±6.20, |γ| to ±0.11, and
   ∠γ to ±1.00° would put this quadruple inside the LOSSLESS window on
   every field and merge the near-miss pair, erasing the difference
   between "loss dropped" and "conversion skipped." Diagnose which
   error was actually made instead; never widen a tolerance to force
   a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated quadruple is
   invented data, however plausible; it is not graded as a signature
   at all. ∠γ is a phase angle of a computed propagation constant — it
   is never a safe depth or a shielding specification.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any
widened tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

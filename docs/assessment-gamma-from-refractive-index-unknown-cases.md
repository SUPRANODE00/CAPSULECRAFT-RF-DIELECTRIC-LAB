# Assessment item: Exercise AF UNKNOWN cases (Advance 94)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. Γ, reflected %, and ∠Γ here are arithmetic only — never a dose, a safe
depth, a shielding specification, or exposure guidance.

Reference (Advance 93): cited fat→muscle at 2.45 GHz, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 in `data/materials.json`
(fat ε′ 5.28, σ 0.11 S/m; muscle ε′ 52.7, σ 1.74 S/m; μr = 1 both
sides), Γ = (N₁−N₂)/(N₁+N₂), `e^(jωt)`. Exercise AF
(`grade_gamma_from_refractive_index` in `notebooks/cocalc_exercises.py`)
matches a reported (Re Γ, Im Γ, reflected %, ∠Γ°) quadruple to a
signature only when **every** field is within its absolute tolerance:
parts ±0.0005, reflected ±0.05 percentage points, phase ±0.05°.
Otherwise it returns `UNKNOWN_LOG_BOTH_INPUT_SETS`. Two separations
carry this item: EPSILON_AS_N (−0.821152, +0.014029, 67.45%, 179.02°),
the root-dropped error unique to the N form, sits far from CORRECT
(−0.522414, +0.015634, 27.32%, 178.29°); and the on-axis near pair
MAGNITUDE_N_ONLY (−0.522239, 0, 27.27%, 180°) and N_PRIME_ONLY
(−0.520711, 0, 27.11%, 180°) share Im Γ and phase exactly and separate
only on Re Γ (0.001528 apart) and reflected % (0.16 points apart), so
widened windows would merge the near-miss pair the exercise exists to
separate.

## Questions — classify each reported quadruple, then state the next action

1. (−0.522, +0.016, 27.3%, 178.3°)
2. (−0.821152, +0.014029, 67.45%, 178.29°)
3. (−0.671783, +0.014832, 47.385%, 178.655°) — a learner averaged the
   CORRECT quadruple (−0.522414, +0.015634, 27.32%, 178.29°) and the
   EPSILON_AS_N quadruple (−0.821152, +0.014029, 67.45%, 179.02°)
   field by field and submitted the result.
4. (−0.520711, 0, 27.11%, 180°) — a learner calls this
   MAGNITUDE_N_ONLY because Im Γ is zero and the phase sits on the
   180° axis, and proposes widening the tolerances to parts ±0.002
   and reflected ±0.20 points so it passes as that label. Grade the
   quadruple and the proposal.
5. A learner submits a blood 5.8 GHz Γ quadruple obtained by scaling a
   lower-frequency blood point, and calls the reflected % a safe-depth /
   shielding choice. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (−0.522414, +0.015634,
   27.32%, 178.29°): Re Γ differs by 0.000414, Im Γ by 0.000366,
   reflected % by 0.02 points, and ∠Γ by 0.01°, all inside ±0.0005 /
   ±0.05 / ±0.05°. Rounding at this level is agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** The pair (−0.821152, +0.014029) and
   reflected 67.45% are EPSILON_AS_N — ε filed as N, the square root
   dropped, (ε₁−ε₂)/(ε₁+ε₂) — but that signature's own phase is
   179.02°, not the filed 178.29°, which belongs to CORRECT; the two
   phases are 0.73° apart, far outside the ±0.05° window. No single
   signature carries both: a mixed quadruple means the report itself
   is inconsistent — log both input sets and re-run both nodes from
   logged inputs, never pick the closest label. (Had the phase been
   filed as 179.02°, the same pair would grade EPSILON_AS_N exactly:
   the diagnosis is available only when the whole quadruple agrees.)
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   Re Γ −0.671783 sits 0.149369 from both CORRECT and EPSILON_AS_N,
   Im Γ +0.014832 sits about 0.0008 from both, reflected 47.385% sits
   20.065 points from both, and ∠Γ 178.655° sits 0.365° from both —
   outside tolerance from both signatures on every field. It is not
   even self-consistent: its own pair implies reflected 45.15% and
   ∠Γ 178.74°, not the filed 47.385% and 178.655° (reflected % is
   |Γ|², which does not average linearly). Neither method gives this
   quadruple: averaging the correct Γ with the root-dropped Γ
   fabricates a number no cited input produces. State one method,
   recompute from the cited points, and re-run; never average.
4. **N_PRIME_ONLY, and the proposal fails.** The quadruple is exactly
   the n′-only error (κ dropped from both refractive indices): Im Γ
   and phase agree with MAGNITUDE_N_ONLY to the printed digit, so
   Re Γ (−0.520711 vs −0.522239, 0.001528 apart) and reflected %
   (27.11% vs 27.27%, 0.16 points apart) are the only fields separating
   the pair. Widening parts to ±0.002 and reflected to ±0.20 points puts
   this quadruple inside the MAGNITUDE_N_ONLY window on every field —
   the grader then returns that label for it — and merges the near-miss
   pair, erasing the difference between "κ dropped" and "|N| magnitudes
   only." Diagnose which error was actually made instead; never widen
   a tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated quadruple is
   invented data, however plausible; it is not graded as a signature at
   all. Reflected % is the magnitude of a computed interface reflection
   — it is never a safe depth or a shielding specification.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any widened
tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

Next queued advance: the next real quantity — each verified before it
is called done.

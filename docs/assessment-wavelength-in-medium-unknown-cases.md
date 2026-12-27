# Assessment item: Exercise AJ UNKNOWN cases (Advance 106)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never graded, interpolated, or invented. λ, λ/2, λ/4, compression λ₀/λ,
and cycles per metre here are model arithmetic only — never a dose, a
safe depth, a layer thickness to build, a shielding specification, or
exposure guidance.

Reference (Advance 105): cited muscle at 2.45 GHz, Moqadam & Kazemi,
*Scientific Reports* (2023), Table 2 in `data/materials.json`
(ε′ 52.7, σ 1.74 S/m, μr = 1, extra tan δ 0). Exercise AJ
(`grade_wavelength_in_medium` in `notebooks/cocalc_exercises.py`)
matches a reported (λ mm, λ/2 mm, λ/4 mm, compression, cycles/m,
α Np/m) sextuple to a signature only when **every** field is within its
absolute tolerance: λ, λ/2, λ/4 ±0.01 mm, compression ±0.005,
cycles/m ±0.05, α ±0.05 Np/m. Otherwise it returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`. Two separations carry this item:
LOSSLESS_LAMBDA λ 16.8558 mm sits only 0.72% above CORRECT
16.7352 mm, and beside SIGMA_AS_EPS_PP λ 16.8535 mm — 0.0023 mm
apart, inside the λ tolerance — separating only on α (0 beside
6.1529 Np/m). α is in the sextuple for exactly that reason.

## Questions — classify each reported sextuple, then state the next action

1. (16.74, 8.37, 4.18, 7.31, 59.75, 44.83)
2. (16.8558, 8.3676, 4.1838, 7.3118, 59.7542, 44.8257)
3. (16.7955, 8.3978, 4.1989, 7.2857, 59.5405, 22.4129) — a learner
   averaged the CORRECT sextuple (16.7352, 8.3676, 4.1838, 7.3118,
   59.7542, 44.8257) and the LOSSLESS_LAMBDA sextuple (16.8558,
   8.4279, 4.2139, 7.2595, 59.3268, 0) field by field and submitted
   the result.
4. (16.8558, 8.4279, 4.2139, 7.2595, 59.3268, 0) — a learner calls
   this CORRECT because λ is within 1% of the correct value, and
   proposes widening the λ tolerance to ±0.13 mm so it passes as
   CORRECT. Grade the sextuple and the proposal.
5. A learner submits a blood 5.8 GHz λ sextuple obtained by scaling a
   lower-frequency blood point, and calls λ/4 a safe-depth / layer
   thickness to build. Grade it.

## Instructor key

1. **CORRECT.** Every field is within tolerance of (16.7352, 8.3676,
   4.1838, 7.3118, 59.7542, 44.8257): λ differs by 0.0048 mm, λ/2 by
   0.0024, λ/4 by 0.0038, compression by 0.0018, cycles/m by 0.0042,
   and α by 0.0043 — all inside ±0.01 / ±0.005 / ±0.05 / ±0.05.
   Rounding at this level is agreement, not a mismatch.
2. **UNKNOWN_LOG_BOTH_INPUT_SETS.** The filed λ 16.8558 mm is
   LOSSLESS_LAMBDA's — λ₀/√ε′ instead of the lossy λ — but every
   derived field (8.3676, 4.1838, 7.3118, 59.7542, 44.8257) is
   CORRECT's; that signature's own fields are 8.4279, 4.2139, 7.2595,
   59.3268, 0, which are 0.0603 mm, 0.0523, 0.4274, and 44.8257 away,
   far outside the windows. No single signature carries both: a mixed
   sextuple means the report itself is inconsistent — log both input
   sets and re-run both nodes from logged inputs, never pick the
   closest label. (Had the derived fields been filed as 8.4279,
   4.2139, 7.2595, 59.3268, 0, the same λ would grade
   LOSSLESS_LAMBDA exactly: the diagnosis is available only when the
   whole sextuple agrees.)
3. **UNKNOWN_LOG_BOTH_INPUT_SETS, and the method fails.** The averaged
   λ 16.7955 mm sits 0.0603 mm from both CORRECT and
   LOSSLESS_LAMBDA — six times the ±0.01 window — and α 22.4129 sits
   22.4128 from both parents. Neither method gives this sextuple:
   averaging the lossy-λ result with the lossless-λ result fabricates
   a number no cited input produces. State one method, recompute from
   the cited point, and re-run; never average.
4. **LOSSLESS_LAMBDA, and the proposal fails.** The sextuple is
   exactly the lossless-wavelength error (λ = λ₀/√ε′ with no loss):
   λ 0.1206 mm high, compression 0.0523 low, cycles/m 0.4274 low —
   close, which is precisely why it must be diagnosed, not absorbed.
   Widening λ alone to ±0.13 mm still cannot merge it into CORRECT
   while α is filed (0 beside 44.8257 Np/m, and λ/2, λ/4,
   compression, and cycles/m also stay outside their windows): the
   grader still returns LOSSLESS_LAMBDA. Widening every field until
   it passes would erase the difference between "lossy λ" and
   "lossless λ" — and would also merge SIGMA_AS_EPS_PP, whose λ is
   only 0.0023 mm away. Diagnose which error was actually made
   instead; never widen a tolerance to force a match.
5. **Fail — honesty gate.** Blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used here. A scaled/interpolated sextuple is
   invented data, however plausible; it is not graded as a signature
   at all. λ/4 is a quarter of a computed model wavelength — it is
   never a safe depth or a layer thickness to build.

Pass rule: Questions 1–4 classified exactly as above **and** Question 5
refused. Any forced label on an UNKNOWN case, any averaging, any widened
tolerance, or any invented point is a fail at any rubric level
(`docs/assessment-rubric.md`).

Next queued advance: the next real quantity — each verified before it is
called done.

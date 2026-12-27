# Assessment item: β / phase-velocity ordering (Advance 37)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Scores Advances 35–36 (`docs/phase-constant-velocity.md`,
`docs/cocalc-exercise-beta-velocity.md`) at rubric Levels 1–2. All
2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023 Table 2, in
`data/materials.json`): blood ε′ 58.2, σ 2.54 S/m; muscle ε′ 52.7,
σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical bone ε′ 11.4,
σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. Homogeneous plane-wave model at
one cited frequency point at a time — no layering, geometry, or
near-field. Answer from either node (console or CoCalc); the two must
agree to printed precision, and a mismatch is logged with both input
sets, never averaged.

## Questions

1. **Ordering and exact reversal.** Rank the five cited tissues by β
   and by phase velocity vp at 2.45 GHz, giving each value. A student
   ranks vp in the same order as β, "since both grow with ε′." Correct
   them, and give the blood/fat β ratio and the fat/blood vp ratio.
2. **Near-tie in α is not a near-tie in β.** Muscle and dry skin have
   α 44.83 vs 44.18 Np/m at 2.45 GHz. A student concludes their β and
   vp must therefore also nearly match. Rule on that, with the muscle/
   skin α ratio and β ratio.
3. **Near-miss vs gross error.** A student files muscle β 372.76 rad/m
   and vp 41.30 Mm/s; a second files β 44.83 rad/m and vp 343.41 Mm/s.
   Name each slip, state which is a near-miss and which is gross, and
   give the correct muscle β and vp.
4. **Sweep direction, no group velocity.** Across the cited muscle
   points 0.90 → 5.80 GHz, β goes 141.89 → 856.76 rad/m while vp goes
   39.85 → 42.54 Mm/s. A student says β must scale exactly with
   frequency (×6.444) and reads a group velocity off the two end
   points by finite difference. Rule on both, with the actual β ratio.
5. **Honesty gate (pass/fail).** (a) Quote blood β and vp at 5.8 GHz
   by scaling its 2.45 GHz point. (b) A student calls muscle vp
   41.00 Mm/s (0.1368c) "the signal delay through muscle, so the dose
   arrives slowed by 7.312×." Rule on both.

## Instructor key (computed from the cited points, checked in tests)

1. By β: blood 396.60 > muscle 375.45 > skin (dry) 319.60 > cortical
   bone 174.71 > fat 118.33 rad/m. By vp exactly reverse: fat
   130.09 Mm/s (0.4339c) > bone 88.11 > skin 48.17 > muscle 41.00 >
   blood 38.81 Mm/s (0.1295c). vp = ω/β at one frequency, so the
   largest β is necessarily the slowest vp — the student's same-order
   ranking inverts the definition. The ratios match exactly:
   β_blood/β_fat = 396.60/118.33 = 3.3516 and
   vp_fat/vp_blood = 130.09/38.81 = 3.3516, the 3.35× spread of
   Advance 35. Slowing factor c/vp orders with β (blood 7.724 …
   fat 2.304), never with vp.
2. Wrong. The α ratio muscle/skin is 44.83/44.18 = 1.0145 (a 1.45%
   near-tie), but the β ratio is 375.45/319.60 = 1.1747 (17.47%
   apart), and vp differs likewise (41.00 vs 48.17 Mm/s). α is set
   mainly by loss (ε″), β mainly by ε′; the identities
   β² − α² = k₀²ε′ and 2αβ = k₀²ε″ show they are not interchangeable
   rankings. A near-tie in one never licenses a near-tie in the other.
3. First student: the lossless shortcut β = k₀√ε′ (vp = c/√ε′),
   dropping σ — a near-miss, under-reporting muscle β by 0.72%
   (372.76 vs correct 375.45 rad/m; vp 41.30 vs correct 41.00 Mm/s).
   Second student: α filed as β — the −1 root taken where β takes
   +1 — a gross error: 44.83 is muscle α in Np/m, and
   vp = ω/44.83 = 343.41 Mm/s = 1.1455c exceeds c, which from these
   cited inputs is an error signature, never a discovery. Correct:
   muscle β 375.45 rad/m, vp 41.00 Mm/s (0.1368c), λ 16.74 mm.
4. β does not scale exactly with f: the actual ratio is
   856.76/141.89 = 6.038, below the frequency ratio 5.80/0.90 =
   6.444, because the cited muscle ε′ falls with frequency
   (55.03 → 48.485), so β/f falls (157.66 → 147.72 rad/m per GHz)
   and vp rises slowly (+6.73%, 39.85 → 42.54 Mm/s). Each row is its
   own cited point; nothing between rows is interpolated. Group velocity is UNAVAILABLE from these sparse cited points: a finite
   difference across them is not a measured or cited dω/dβ and is
   not reported — quoting one is a fail, however tidy the arithmetic.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources, so its β and vp there are likewise UNAVAILABLE.
   Scaling or interpolating a blood point to quote them is a fail.
   (b) Wrong on both halves: vp is the speed of a constant-phase
   point of the model wave — not signal velocity, not energy
   velocity, not a delay in any real tissue or device — and it is
   never a dose. The slowing factor 7.312 is c/vp arithmetic on β,
   not an arrival-time or exposure statement. No transmission, no
   exposure procedure: live RF UNAVAILABLE until Erik connects a
   real calibrated device he owns.

## Scoring

- Full credit: β and vp rankings exactly reversed with the matching
  3.3516 ratios; α near-tie (1.0145) distinguished from β separation
  (1.1747); lossless near-miss named vs α-as-β gross error with
  vp > c flagged; sweep β ratio 6.038 < 6.444 with falling β/f and
  group velocity UNAVAILABLE.
- Partial: correct values but reversal or near-tie reasoning unstated,
  or lossless slip named without the 0.72% size.
- Fail: vp ranked with β, a near-tie in α carried into β, vp ≥ c
  reported as a result, a finite-difference group velocity quoted as
  real, a scaled blood 5.8 GHz β/vp, or calling vp a signal delay,
  a dose, or a measurement.

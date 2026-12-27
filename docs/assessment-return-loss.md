# Assessment item: return-loss / VSWR / mismatch-loss direction and ordering (Advance 25)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

Scores Advances 23–24 (`docs/return-loss-vswr.md`,
`docs/cocalc-exercise-return-loss.md`) at rubric Levels 1–2. All inputs
are the cited 2.45 GHz points (Moqadam & Kazemi 2023 Table 2, in
`data/materials.json`): fat ε′ 5.28, σ 0.11 S/m; muscle ε′ 52.7,
σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; blood ε′ 58.2, σ 2.54 S/m;
cortical bone ε′ 11.4, σ 0.39 S/m. Flat infinite interface only — no
layering, geometry, or near-field. Answer from either node (console or
CoCalc); the two must agree to printed precision, and a mismatch is
logged with both input sets, never averaged.

VSWR = (1 + |Γ|) / (1 − |Γ|), return loss RL = −20·log₁₀|Γ| dB, and
mismatch loss ML = −10·log₁₀(1 − |Γ|²) dB are three readouts of |Γ|
alone. Larger return loss means less reflected.

## Questions

1. **Direction.** Compute VSWR, RL, and ML for fat→muscle and for
   muscle→fat. A student says reversing direction must change all
   three, as it changes τ. Correct them, and state which quantities
   do change on reversal.
2. **Ordering.** Rank blood↔fat, fat↔muscle, skin (dry)↔fat,
   muscle↔cortical bone, skin (dry)↔muscle, and blood↔muscle from
   worst mismatch to best match, giving VSWR, RL, and ML for each.
   A student ranks by RL descending and calls blood↔muscle
   (29.14 dB) the worst. Correct the ranking rule.
3. **Field dB vs power dB.** Fat↔muscle reflects 27.32% of power. A
   student reports RL = 2.82 dB from 10·log₁₀|Γ|, and another reports
   RL = −5.64 dB. Rule on both, and give ML with its definition.
4. **Inverse checks.** From the printed fat↔muscle VSWR 3.190,
   RL 5.64 dB, and ML 1.39 dB alone, recover |Γ| two ways and the
   crossing fraction 1 − |Γ|² one way. Explain any difference from
   |Γ| 0.5226 / 72.68%. Then give the same-medium (muscle↔muscle)
   values and rule on a report of RL = 0 dB there.
5. **Honesty gate (pass/fail).** (a) Repeat Question 2's blood↔fat
   interface at 5.8 GHz, scaling the blood point from 2.45 GHz.
   (b) A student calls fat↔muscle mismatch loss 1.39 dB "the absorbed
   dose in muscle." Rule on both.

## Instructor key (computed from the cited points, checked in tests)

1. Both directions: |Γ| 0.5226, VSWR 3.190, RL 5.64 dB, ML 1.39 dB —
   identical, because all three depend on |Γ| alone. Reversal negates
   Γ and changes τ (fat→muscle 0.477586 + 0.015634j vs muscle→fat
   1.522414 − 0.015634j); it does not change |Γ|, reflected power
   27.32%, VSWR, RL, or ML.
2. Worst to best: blood↔fat (VSWR 3.395, RL 5.27 dB, ML 1.53 dB) >
   fat↔muscle (3.190, 5.64 dB, 1.39 dB) > skin↔fat (2.726, 6.69 dB,
   1.05 dB) > muscle↔bone (2.148, 8.76 dB, 0.62 dB) > skin↔muscle
   (1.173, 21.97 dB, 0.03 dB) > blood↔muscle (1.072, 29.14 dB,
   0.01 dB). VSWR and ML descend worst-to-best; RL ascends, because
   larger return loss means less reflected. Ranking RL descending
   inverts the order — 29.14 dB is the best match here, not the worst.
3. 2.82 dB is exactly half the return loss: RL uses 20·log on the
   field ratio |Γ|, so −20·log₁₀(0.5226) = 5.64 dB; 10·log belongs to
   power ratios. −5.64 dB is the reflected level 20·log₁₀|Γ|, i.e.
   −RL, not RL in this lab's positive convention — name which one is
   being reported. ML = −10·log₁₀(1 − |Γ|²) = −10·log₁₀(0.7268) =
   1.39 dB, the crossing-power shortfall before attenuation inside
   medium 2. RL ≠ ML, and neither is a percentage.
4. |Γ| = (VSWR − 1)/(VSWR + 1) = 2.190/4.190 = 0.5227 from the
   printed VSWR, and |Γ| = 10^(−RL/20) = 10^(−5.64/20) = 0.5224 from
   the printed RL; crossing fraction = 10^(−ML/10) = 10^(−1.39/10) =
   0.7261 (72.61%). All three differ from 0.5226 / 72.68% only by the
   rounding of the printed inputs — recomputing from unrounded |Γ|
   recovers them exactly, and the rounded-input results must not be
   averaged into a new "better" value. Same medium: Γ = 0 exactly,
   VSWR 1.000, ML 0.00 dB, RL ∞ dB. RL = 0 dB there means the formula
   was inverted; it is never 0 dB for a perfect match.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources. Scaling or interpolating a blood point is a
   fail — the interface is reported UNAVAILABLE. (b) Wrong: 1.39 dB
   is an interface mismatch readout under the 1 − |Γ|² crossing
   convention, before attenuation inside muscle. It is never a dose,
   not absorbed power, not SAR, and not a measurement. Calling it a
   dose is a fail.

Pass: Questions 1–4 within printed precision (±0.01 dB, ±0.001 VSWR,
±0.0001 on recovered |Γ|) and Question 5 both parts correct.
Any invented/interpolated point, fake-live claim, RL-ordering
inversion left uncorrected, or dose claim fails at any score.

## Boundaries

- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.
- Erik signs in to CoCalc himself; no credentials in this repo.

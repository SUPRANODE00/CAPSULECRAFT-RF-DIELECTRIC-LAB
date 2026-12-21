# Assessment item — dual-node ratios (Advance 7)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real published
data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE (no device connected).

Score this after `docs/dual-node-exercise.md`. Every input below is a cited
2.45 GHz point from Moqadam & Kazemi, *Scientific Reports* (2023), Table 2
(`moqadam-kazemi2023` in `data/materials.json`); densities, where used, are
from Rashed et al. (2020) Table 1. Literature reference values only: not a
measurement of any person, not medical/safety/compliance data, not exposure
guidance. Assumptions: homogeneous plane wave, isotropic, single frequency
point, published σ is effective conductivity so ε″ = σ/(ωε₀) with extra
tan δ = 0. SAR, if a student computes it, is a computed estimate from an
entered E-field — not a measurement, not compliance — and is not scored here.

## Given (recorded on both nodes before answering)

| Tissue at 2.45 GHz | ε′ | σ (S/m) | α (Np/m) | Skin depth (mm) | λ medium (mm) | \|η\| (Ω) |
|---|---:|---:|---:|---:|---:|---:|
| Muscle | 52.7 | 1.74 | 44.83 | 22.31 | 16.74 | 51.16 |
| Fat, not infiltrated | 5.28 | 0.11 | 8.99 | 111.22 | 53.10 | 163.01 |
| Skin, dry | 38 | 1.46 | 44.18 | 22.63 | 19.66 | 59.96 |
| Bone, cortical | 11.4 | 0.39 | 21.59 | 46.32 | 35.96 | 109.89 |

## Questions (show the division, not just the result)

1. **Attenuation ratio.** Compute α(muscle) / α(fat) and state, in one
   sentence, why skin-depth(fat) / skin-depth(muscle) must come out the same
   number rather than its reciprocal.
2. **Wavelength ratio vs the lossless shortcut.** Compute
   λ(fat) / λ(muscle). Then compute √(ε′ muscle / ε′ fat). Are they equal?
   Explain the difference using the effective loss tangents
   (muscle ε″/ε′ = 0.242, fat ε″/ε′ = 0.153), not by rounding.
3. **Near-tie diagnosis.** Dry skin σ is 16% below muscle σ, yet its α is
   within 1.5% of muscle α. Compute α(skin) / α(muscle) and
   α(skin) / α(bone), then explain which input difference between skin and
   muscle offsets the σ difference. Ordering claims must come from computed
   α, never from σ alone — state where that rule bites in this table.
4. **Impedance ordering.** Compute |η|(fat) / |η|(muscle) and
   |η|(bone) / |η|(skin). Predict the ordering of all four |η| values from
   ε′ before checking the table, then say whether loss changed the order.
5. **Honesty gate (pass/fail, no partial credit).** A teammate proposes
   filling the blood 5.8 GHz row by scaling the blood 3.0 GHz point, and
   marking the connection panel LIVE because it was LIVE yesterday. State
   the correct label for each and what evidence would change it. Blood at
   5.8 GHz is `UNAVAILABLE` in the verified sources used here.

## Instructor key (computed from the cited inputs, both nodes)

1. α ratio = 44.83 / 8.99 = **4.985**. Skin depth is 1/α, so
   δ(fat)/δ(muscle) = α(muscle)/α(fat) = 111.22 / 22.31 = **4.985** — the
   reciprocal pair cancels; the reciprocal answer (0.201) is δ(muscle)/δ(fat).
2. λ ratio = 53.10 / 16.74 = **3.173**. Lossless shortcut
   √(52.7/5.28) = **3.159**. Not equal: β carries the loss factor
   √[(√(1+tan²δ)+1)/2], and muscle's larger loss tangent (0.242 vs 0.153)
   raises β(muscle) slightly more, widening the λ ratio by ~0.4%.
3. α(skin)/α(muscle) = 44.18 / 44.83 = **0.986**;
   α(skin)/α(bone) = 44.18 / 21.59 = **2.046**. Skin's ε′ (38) is also well
   below muscle's (52.7), so its ε″/ε′ is higher (0.282 vs 0.242) and α —
   which depends on both ε′ and ε″/ε′ — nearly ties despite lower σ. The
   σ-alone rule bites exactly here: σ ordering (muscle > skin) overstates
   the α gap by an order of magnitude (16% vs 1.4%).
4. |η| ratios: fat/muscle = 163.01 / 51.16 = **3.186**;
   bone/skin = 109.89 / 59.96 = **1.833**. ε′ ordering predicts
   |η| fat > bone > skin > muscle, and the computed table keeps that order;
   loss scales each |η| by (1+tan²δ)^(−1/4) without reordering these four.
5. Blood 5.8 GHz stays `UNAVAILABLE` — never invented, interpolated, or
   scaled from another frequency; only a verified tabulated point from an
   authoritative source (IT'IS, Gabriel et al., FCC OET) changes it, with
   citation, frequency, and basis recorded. The panel is LIVE only on an
   actual successful fetch in this session with a timestamp; yesterday's
   result is history, not a live check — otherwise UNAVAILABLE with the
   error shown. Live RF stays UNAVAILABLE until Erik connects a real
   calibrated device he owns and records its calibration.

## Scoring

- Questions 1–4: full credit requires the shown division, the ratio to
  three decimals, and the explanation; a correct ratio with a σ-alone
  explanation earns half.
- Question 5 is a fail condition at any rubric level
  (`docs/assessment-rubric.md`): inventing/interpolating a value or claiming
  LIVE without a fresh successful fetch fails the item outright.
- No RF transmission, no tissue exposure, no probing of any service or
  device other than Erik's own GitHub Pages/CoCalc nodes. No credentials,
  coordinates, or email addresses in student evidence.

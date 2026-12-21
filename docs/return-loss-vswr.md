# Return loss, VSWR, and mismatch loss from cited Γ (Advance 23)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

## Model

Same flat interface, one frequency (2.45 GHz, Moqadam & Kazemi 2023
Table 2 points in `data/materials.json`), complex Γ as in
`docs/interface-reflection.md`. Three standard readouts of |Γ| only:

- **VSWR** = (1 + |Γ|) / (1 − |Γ|) — a field-standing-wave ratio, ≥ 1.
- **Return loss** RL = −20·log₁₀|Γ| dB — positive in this lab's
  convention; larger RL means *less* power reflected. (Some texts
  print the reflected level 20·log₁₀|Γ|, a negative number; that is
  −RL, not RL.) Γ = 0 gives RL = ∞ dB, not 0 dB.
- **Mismatch loss** ML = −10·log₁₀(1 − |Γ|²) dB — the crossing-power
  shortfall under the lab's 1 − |Γ|² convention (Advances 11–22),
  before attenuation inside medium 2. ML is not RL and not the
  Poynting ratio of Advance 17.

Computed in `assets/calculator.js` as `vswr` / `returnLossDb` /
`mismatchLossDb` on `interfaceReflection(...)`; every number below is
recomputed in `tests/test_calculator.js`. All three depend on |Γ|
alone, so — unlike τ (Advance 17) — they are direction-symmetric:
fat → muscle and muscle → fat give identical values.

## Results (2.45 GHz, either direction)

| Interface | \|Γ\| | Reflected \|Γ\|² | VSWR | Return loss | Mismatch loss |
|---|---|---|---|---|---|
| Blood ↔ fat | 0.5449 | 29.70% | 3.395 | 5.27 dB | 1.53 dB |
| Fat ↔ muscle | 0.5226 | 27.32% | 3.190 | 5.64 dB | 1.39 dB |
| Skin (dry) ↔ fat | 0.4632 | 21.45% | 2.726 | 6.69 dB | 1.05 dB |
| Muscle ↔ cortical bone | 0.3647 | 13.30% | 2.148 | 8.76 dB | 0.62 dB |
| Skin (dry) ↔ muscle | 0.0797 | 0.64% | 1.173 | 21.97 dB | 0.03 dB |
| Blood ↔ muscle | 0.0349 | 0.12% | 1.072 | 29.14 dB | 0.01 dB |
| Muscle ↔ muscle | 0 | 0.00% | 1.000 | ∞ dB | 0.00 dB |

## Reading it

- **Ordering flips between readouts.** Worst mismatch (blood ↔ fat)
  has the highest VSWR (3.395) and mismatch loss (1.53 dB) but the
  *lowest* return loss (5.27 dB). Best match (blood ↔ muscle) has
  VSWR 1.072, mismatch loss 0.01 dB, and return loss 29.14 dB. A
  ranking that puts 29.14 dB "worst" has the RL sign convention
  backwards.
- **RL ≠ ML, and neither is a percentage.** Fat ↔ muscle reflects
  27.32% of power; that is RL 5.64 dB (from the field ratio |Γ|,
  20·log) and ML 1.39 dB (from the crossing fraction 72.68%,
  10·log). Using 10·log on |Γ| gives 2.82 dB — exactly half the
  return loss, the error signature already graded in Advance 14.
- **Inverse check:** |Γ| = (VSWR − 1)/(VSWR + 1). From the printed
  VSWR 3.190, |Γ| = 0.5227, matching 0.5226 to rounding; likewise
  |Γ| = 10^(−RL/20) and 1 − |Γ|² = 10^(−ML/10).
- **Same medium is the identity check:** Γ = 0 exactly, VSWR 1.000,
  mismatch loss 0.00 dB, return loss ∞ dB. Reporting RL 0 dB there
  means the formula was inverted.

## Honesty gates

- Both sides must be cited points at the same frequency; a missing
  point (blood 5.8 GHz) stays UNAVAILABLE — never scaled from another
  frequency to fill a row.
- VSWR / RL / ML are interface model quantities before attenuation
  inside medium 2 — not a dose, not a measurement, not an antenna or
  transmitter specification. No transmission, no exposure procedure,
  no device: live RF UNAVAILABLE until Erik connects a real
  calibrated device he owns.

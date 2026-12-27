# CoCalc Exercise I: return loss / VSWR / mismatch loss in Python (Advance 24)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

## Task (second node for Advance 23)

In CoCalc, run `notebooks/cocalc_exercises.py`. `interface_reflection(...)`
now also returns `return_loss_db` = −20·log₁₀|Γ| and
`mismatch_loss_db` = −10·log₁₀(1 − |Γ|²), alongside the existing
`vswr` = (1 + |Γ|)/(1 − |Γ|). Same cited 2.45 GHz points (Moqadam &
Kazemi 2023 Table 2, in `data/materials.json`) as the browser node in
`docs/return-loss-vswr.md`; the two nodes must agree to the printed
precision. No new data point is introduced.

## Expected results (2.45 GHz, either direction)

| Interface | VSWR | Return loss | Mismatch loss |
|---|---|---|---|
| Blood ↔ fat | 3.395 | 5.27 dB | 1.53 dB |
| Fat ↔ muscle | 3.190 | 5.64 dB | 1.39 dB |
| Skin (dry) ↔ fat | 2.726 | 6.69 dB | 1.05 dB |
| Muscle ↔ cortical bone | 2.148 | 8.76 dB | 0.62 dB |
| Skin (dry) ↔ muscle | 1.173 | 21.97 dB | 0.03 dB |
| Blood ↔ muscle | 1.072 | 29.14 dB | 0.01 dB |
| Muscle ↔ muscle | 1.000 | ∞ dB | 0.00 dB |

## Checks that must hold in Python

- **Direction symmetry, unlike τ:** fat→muscle and muscle→fat give
  identical VSWR / return loss / mismatch loss (all depend on |Γ|
  alone), while τ differs by direction (Advance 18).
- **Ordering flips:** blood ↔ fat is the worst mismatch — highest
  VSWR (3.395) and mismatch loss (1.53 dB) but *lowest* return loss
  (5.27 dB); larger return loss means less reflected. Blood ↔ muscle
  is the best match (1.072 / 29.14 dB / 0.01 dB).
- **Inverse checks:** |Γ| = (VSWR − 1)/(VSWR + 1) = 10^(−RL/20), and
  1 − |Γ|² = 10^(−ML/10). From printed VSWR 3.190, |Γ| = 0.5227,
  matching 0.5226 to rounding.
- **Half-return-loss signature:** 10·log₁₀ on the field ratio |Γ|
  gives 2.82 dB for fat ↔ muscle — exactly half the 5.64 dB return
  loss (Advance 14 signature). Return loss uses 20·log because |Γ|
  is a field ratio; mismatch loss uses 10·log because 1 − |Γ|² is a
  power fraction.
- **Same medium identity:** Γ = 0 exactly, VSWR 1.000, mismatch loss
  0.00 dB, return loss ∞ dB (`math.inf` in Python) — never 0 dB.

## Honesty gates

- Both sides must be cited points at the same frequency; a missing
  point (blood 5.8 GHz) stays UNAVAILABLE — never scaled from another
  frequency to fill a row.
- VSWR / return loss / mismatch loss are interface model quantities
  before attenuation inside medium 2 — not a dose, not a measurement,
  not an antenna or transmitter specification. No transmission, no
  exposure procedure, no device: live RF UNAVAILABLE until Erik
  connects a real calibrated device he owns.
- If the Python node disagrees with the browser node, log both input
  sets in the lab notebook; never force agreement by editing a cited
  value.

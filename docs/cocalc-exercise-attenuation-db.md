# CoCalc Exercise O: attenuation in dB in Python (Advance 42)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Task

Second node for Advance 41 (`docs/attenuation-db-per-metre.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `attenuation_db_per_m`
(8.685889638·α), `attenuation_db_per_cm` (÷100),
`attenuation_db_per_mm` (÷1000), `half_power_distance_m`
(ln 2/(2α), the 3.0103 dB distance), and `ten_db_distance_m`
(10/(8.685889638·α)), matching the browser console at the same cited
points. Field 20·log₁₀(e^(−αz)) and power 10·log₁₀(e^(−2αz)) give the
**same** dB rate — one rate, not two.

## Expected results (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

| Tissue | α (Np/m) | dB/m | dB/cm | half-power (mm) | 10 dB (mm) |
|---|---|---|---|---|---|
| Blood | 61.95 | 538.05 | 5.3805 | 5.60 | 18.59 |
| Muscle | 44.83 | 389.35 | 3.8935 | 7.73 | 25.68 |
| Skin (dry) | 44.18 | 383.78 | 3.8378 | 7.84 | 26.06 |
| Cortical bone | 21.59 | 187.54 | 1.8754 | 16.05 | 53.32 |
| Fat (not infiltrated) | 8.99 | 78.10 | 0.7810 | 38.55 | 128.05 |

The dB ordering is exactly the α ordering (blood > muscle > skin >
bone > fat); muscle/skin stay a near-tie (ratio 1.0145). The
self-check recomputes that skin depth δ = 1/α is exactly the
8.686 dB distance, half-power is exactly 3.0103 dB and shorter than
δ, and the 10 dB distance is longer than δ, at every row.

## Checks that must hold

- **194.68 dB/m** for muscle = 4.343·α, the "power halves it" error;
  **778.70 dB/m** = 17.372·α, the double-count. Neither is the rate.
- **44.83 "dB/m"** is α filed unchanged — nepers are not decibels;
  **3.8935** is dB/cm and **0.38935** is dB/mm, never dB/m.
- Half-power **15.46 mm** (= ln 2/α) is the half-*field* (6.0206 dB)
  distance, not half-power (7.73 mm).
- Over a model 10 mm, muscle field falls to 63.87% and power to
  40.80% (−3.89 dB) — model ratios at the cited point, not measured
  losses.
- Muscle cited sweep: 204.45 → 1151.87 dB/m from 0.90 to 5.80 GHz.
  Each row is its own cited point; nothing is interpolated.

## Honesty gates

- dB/m, dB/cm, half-power and 10 dB distances are model quantities at
  one cited frequency point — never a dose, not a measurement, not a
  safe-depth, shielding, antenna, or transmitter specification.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency; its dB rate is likewise UNAVAILABLE.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

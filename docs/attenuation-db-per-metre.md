# Attenuation in dB per metre from the cited α values (Advance 41)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Model

Same homogeneous plane-wave lossy dielectric, one cited frequency point
at a time, as in `assets/calculator.js`. The field amplitude decays as
e^(−αz) and power (∝ |E|²) as e^(−2αz), so both give the **same**
decibel rate:

- field: 20·log₁₀(e^(−αz)) = −8.685889638·αz dB
- power: 10·log₁₀(e^(−2αz)) = −8.685889638·αz dB

So `attenuationDbPerM` = 8.685889638·α — one rate, not two. Using
4.343·α for "power" halves the rate and is wrong; using 17.372·α for
"field" doubles it. Advance 41 adds `attenuationDbPerCm` (÷100),
`attenuationDbPerMm` (÷1000), `halfPowerDistanceM` = ln 2/(2α)
(the 3.0103 dB distance), and `tenDbDistanceM` = 10/(8.685889638·α).
All are arithmetic on the cited-point α only — not a measured depth,
not a penetration claim in any real body or device, and never a dose.

Skin depth δ = 1/α is the field 1/e distance, which is exactly
8.686 dB of loss: at z = δ the field is 36.79% and the power 13.53%
of their z = 0 model values. Half-power distance (3.0103 dB) is
shorter than δ; the 10 dB distance is longer than δ.

## dB rate per cited tissue (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

| Tissue | ε′ | σ (S/m) | α (Np/m) | dB/m | dB/cm | dB/mm | δ (mm) | half-power (mm) | 10 dB (mm) |
|---|---|---|---|---|---|---|---|---|---|
| Blood | 58.2 | 2.54 | 61.95 | 538.05 | 5.3805 | 0.53805 | 16.14 | 5.60 | 18.59 |
| Muscle | 52.7 | 1.74 | 44.83 | 389.35 | 3.8935 | 0.38935 | 22.31 | 7.73 | 25.68 |
| Skin (dry) | 38 | 1.46 | 44.18 | 383.78 | 3.8378 | 0.38378 | 22.63 | 7.84 | 26.06 |
| Cortical bone | 11.4 | 0.39 | 21.59 | 187.54 | 1.8754 | 0.18754 | 46.32 | 16.05 | 53.32 |
| Fat (not infiltrated) | 5.28 | 0.11 | 8.99 | 78.10 | 0.7810 | 0.07810 | 111.22 | 38.55 | 128.05 |

The dB ordering is exactly the α ordering (blood > muscle > skin >
bone > fat) because 8.686 is a positive constant — a dB table that
reorders tissues has an arithmetic error, not a new effect. Muscle
and skin stay a near-tie in dB (389.35 vs 383.78, ratio 1.0145, the
same as their α ratio), even though their β values differ clearly
(Advance 35). Over a model 10 mm, muscle field falls to 63.87% and
power to 40.80% (−3.89 dB); fat field to 91.40% and power to 83.54%
(−0.78 dB). Those are model ratios at the cited point, not measured
losses.

## Muscle across the cited sweep (real points only)

| f (GHz) | ε′ | σ (S/m) | α (Np/m) | dB/m | dB/cm | half-power (mm) | 10 dB (mm) |
|---|---|---|---|---|---|---|---|
| 0.90 | 55.03 | 0.94 | 23.54 | 204.45 | 2.0445 | 14.72 | 48.91 |
| 1.80 | 53.55 | 1.34 | 34.23 | 297.32 | 2.9732 | 10.13 | 33.63 |
| 2.45 | 52.7 | 1.74 | 44.83 | 389.35 | 3.8935 | 7.73 | 25.68 |
| 3.00 | 52.06 | 2.14 | 55.46 | 481.68 | 4.8168 | 6.25 | 20.76 |
| 5.80 | 48.485 | 4.962 | 132.61 | 1151.87 | 11.5187 | 2.61 | 8.68 |

Each row is its own cited point; nothing between rows is interpolated.
The dB rate rises with f because the cited σ (hence α) rises — do not
read a rate at an uncited frequency off this table.

## Error signatures to recognise (muscle, 2.45 GHz)

- **194.68 dB/m** = 4.343·α: the "power halves it" error. Power
  already carries the factor 2 in e^(−2αz); 10·log₁₀ restores 8.686·α.
- **778.70 dB/m** = 17.372·α: double-counting the field factor.
- **44.83 "dB/m"**: α filed unchanged — nepers are not decibels.
- **3.8935 "dB/m"** or **389.35 "dB/cm"**: a factor-of-100 unit slip
  between dB/m and dB/cm; **0.38935** is dB/mm.
- Half-power distance **15.46 mm** (= ln 2/α) is the half-*field*
  (6.0206 dB) distance, not half-power (7.73 mm).

## Honesty gates

- dB/m, dB/cm, half-power and 10 dB distances are model quantities at
  one cited frequency point — never a dose, not a measurement, not a
  safe-depth, shielding, antenna, or transmitter specification.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency to fill a row, and its dB rate is likewise
  UNAVAILABLE.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

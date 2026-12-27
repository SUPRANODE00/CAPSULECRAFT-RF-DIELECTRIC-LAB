# Troubleshooting attenuation-per-wavelength errors by signature (Advance 98)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. α·λ, dB/λ, remaining field/power fractions, and
δ/λ here are arithmetic only — never a dose or safe-depth.

Reference case (Advances 95–97): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`), ε′ 52.7,
σ 1.74 S/m, extra tan δ 0. Then ε″ = σ/(ωε₀) = 12.766,
tan δ = 0.2422, α = 44.83 Np/m, β = 375.45 rad/m,
λ = 2π/β = 16.74 mm in the medium (λ₀ = 122.36 mm in free space),
and

    α·λ = 2π·α/β = 2π·κ/n′ = 2π·tan(δ/2) = **0.7502 Np/λ**
    dB/λ = 8.685889638 · α·λ = **6.52 dB/λ** (one rate, field and power)
    field left after one λ = exp(−α·λ) = **47.23%**
    power left after one λ = exp(−2α·λ) = **22.31%** (the square)
    δ/λ = 1/(α·λ) = **1.333**

Every signature below is recomputed in `tests/test_calculator.js`.
Diagnose by the number you got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| α·λ = **5.4851 Np**, **47.64 dB**, field left **0.41%** | Free-space λ₀ filed for λ in the medium | α·λ₀ is high by exactly the slowing factor n′ = 7.3118 (5.4851 / 0.7502). λ = 16.74 mm, not 122.36 mm, catches it; 2πκ = 5.4851 is the same slip in N form (n′ dropped). |
| α·λ = **0.1194 Np/λ**, **1.04 dB/λ** | Missing 2π: α/β filed as α·λ | α/β = κ/n′ = tan(δ/2) = 0.1194 (Advance 53), low by exactly 2π. It is a ratio of constants, not loss over one cycle. |
| α·λ = **1.5220 Np/λ**, **13.22 dB/λ** | tan δ filed for tan(δ/2): 2π·tan δ | About double the correct 0.7502, the dropped-half family of Advances 47–52. The half belongs to the loss angle δ = 13.62°, not to α·λ after it. |
| **3.26 dB/λ** or **13.03 dB/λ** beside correct 0.7502 Np/λ | Half / double dB rate | Field and power share one rate 8.685889638·α·λ = 6.52 dB/λ (Advance 41). 3.26 halves it, 13.03 doubles it; neither pairs with 47.23% / 22.31%. |
| **1.73 dB/λ** | ln 10 filed for 8.685889638 | 0.7502 · ln 10 = 1.7273. Converting nepers to decibels multiplies by 20·log₁₀(e) = 8.685889638, never by ln 10 (Advance 44's slip, per wavelength). |
| α·λ = **0.7556 Np/λ**, **6.56 dB/λ** | Lossless λ = λ₀/√ε′ = 16.86 mm | Only 0.72% high — a near-miss, like lossless β (Advance 35). It does not separate from 0.7502 at two decimals (0.76 vs 0.75), so file three; λ must come from the lossy β. |
| α·λ = **0.1037 Np/λ**, **0.90 dB/λ** | σ filed as ε″ (ωε₀ conversion skipped) | tan δ collapses to σ/ε′ = 0.0330, so 2π·tan(δ/2) = 0.1037. Near the missing-2π 0.1194 but separable; ε″ = 12.766, not 1.74, catches it. |
| α·λ = **1.4419 Np/λ**, **12.52 dB/λ** | Loss double-counted: extra tan δ left on beside published σ | tan δ doubles to 0.4845, so α·λ nearly doubles but not exactly (1.4419, not 1.5003) because tan(δ/2) is nonlinear. Set extra tan δ to 0 for published points. Near the tan-δ-for-tan(δ/2) 1.5220, but the filed tan δ separates them. |
| α·λ = **44.83** or **389.35 dB/λ** | Per-metre value filed per wavelength | 44.83 Np/m and 389.35 dB/m are Advance 41 quantities. Dividing by λ's metres was skipped; α·λ is dimensionless and, at these cited points, below 1. |
| α·λ = **750.17** | λ in millimetres filed as metres | 44.83 · 16.74 = 750.17, high by exactly 1000. The mirror unit slip of dB/m ↔ dB/cm; λ = 0.01674 m in the product. |
| Power left **47.23%**, or field left **22.31%** | Field-left and power-left swapped | Power-left is the square: 22.31% = 47.23%², always the smaller here. They share the dB rate, never the remaining fraction. |
| Field left **68.72%** | exp(−α·λ/2) filed as field-left | That is the field after half a wavelength. One full λ is exp(−0.7502) = 47.23%; the exponent carries the whole α·λ, unhalved. |
| "Loss" **52.77%** or **77.69%** filed as remaining | Remaining fraction inverted to lost fraction | 52.77% = 1 − 47.23% is field lost, 77.69% = 1 − 22.31% is power lost. Label remaining vs lost; the two pairs sum to 100% only within their own kind. |
| δ/λ = **0.7502** | δ/λ inverted: λ/δ filed | δ/λ = 1/(α·λ) = 1.333; 0.7502 is α·λ itself. The identity (δ/λ)·(α·λ) = 1 catches it — 0.7502 · 0.7502 ≠ 1. |
| Tissues ranked muscle above skin and bone per wavelength | α (per-metre) ranking filed per wavelength (Advance 97) | α·λ follows tan δ: blood 0.9814 > skin 0.8686 > bone 0.7765 > muscle 0.7502 > fat 0.4774, even though α ranks muscle (44.83) above skin (44.18) and bone (21.59). Skin/muscle α·λ ratio 1.1579 against α ratio 0.9857 is the tell. |
| Muscle α·λ **1.0423 / 0.7732 / 0.7624 / 0.9725** at "2.45 GHz" | Wrong cited point filed (0.90 / 1.80 / 3.00 / 5.80 GHz) | Each is a correct value at its own cited frequency, wrong at 2.45 GHz. The sweep is non-monotonic with its lowest cited value at 2.45 GHz, so no neighbouring point approximates it by trend. |
| α·λ = **6.2573 Np/λ**, **54.35 dB/λ** | GHz filed as MHz (2.45 MHz entered) | ε″ inflates 1000×, tan δ = 242.24, and α·λ saturates toward 2π as δ → 90°. A per-wavelength loss near 2π at a tissue point names the frequency unit, not the tissue. |
| α·λ = **0**, field/power left **100%**, δ/λ **∞** at a cited tissue point | Lossless inputs loaded (σ = 0 and tan δ = 0) | That triple is correct only for the lossless limit. No cited tissue point here is lossless; reload the published ε′ and σ. |
| A blood α·λ quoted at 5.8 GHz, or muscle α·λ at an uncited frequency | Scaled / interpolated missing point | Blood at 5.8 GHz is UNAVAILABLE in the verified sources used, so its α·λ there is likewise UNAVAILABLE. Only cited points are filed; interpolation fabricates a lab value. |

## Resolution procedure

1. State the point first: tissue, frequency, ε′, σ, extra tan δ
   (0 for published σ), and source. Wrong-point and GHz-as-MHz
   signatures are correct arithmetic at the wrong input.
2. Recompute in order: ε″ = σ/(ωε₀), tan δ = ε″/ε′, α and β from
   the lossy-dielectric equations, λ = 2π/β in the medium, then
   α·λ = α·λ. Each signature above breaks exactly one step —
   λ₀ for λ, tan δ for tan(δ/2), σ for ε″, or a unit in λ.
3. Check the identities: α·λ = 2π·κ/n′ = 2π·tan(δ/2),
   dB/λ = 8.685889638·α·λ, power-left = (field-left)², and
   (δ/λ)·(α·λ) = 1. A result failing an identity names its error;
   the near-misses (lossless λ 0.7556, σ-as-ε″ 0.1037 beside
   missing-2π 0.1194, double-count 1.4419 beside tan-δ 1.5220)
   separate only on the full filed set, so file three decimals.
4. Check ordering sanity: α·λ ranks with tan δ, field-left,
   power-left and δ/λ rank exactly against it. Muscle above
   skin/bone per wavelength, or field-left ranked with α·λ,
   names the ranking slip without any recomputation.
5. Confirm on the second node (Advance 96, Exercise AG): console
   and CoCalc α·λ, dB/λ, both remaining fractions and δ/λ must
   match to printed precision on the same cited point. Log both
   input sets on a mismatch; never average them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz α·λ is fabricated — UNAVAILABLE, never filled in to
  complete a table, and "lowest at 2.45 GHz" claims only the
  lowest of the five cited muscle points.
- No α·λ, dB/λ, remaining fraction, or δ/λ here is a dose, a
  safe depth, a shielding or device specification, or exposure
  guidance; they are model quantities at one cited frequency
  point. No transmission, no exposure procedure, no device:
  live RF UNAVAILABLE until Erik connects a real calibrated
  device he owns.

Next queued advance: CoCalc Exercise AH grading
attenuation-per-wavelength signatures, then assessment UNKNOWN
cases — each verified before it is called done.

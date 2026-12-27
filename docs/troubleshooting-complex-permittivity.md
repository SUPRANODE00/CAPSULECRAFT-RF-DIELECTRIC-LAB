# Troubleshooting complex-permittivity errors by signature (Advance 68)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Reference case (Advances 65–67): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ = σ/(ωε₀) **12.766**. Correct under `e^(jωt)`:
ε = **52.70 − j12.766** (dimensionless), |ε| **54.22**,
∠ε **−13.62°** (= −loss angle; ∠η = −∠ε/2 = +6.81°,
∠γ = 90° + ∠ε/2 = +83.19°, N² = ε). Every signature below is
recomputed in `tests/test_calculator.js`. Diagnose by the number you
got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| \|ε\| **65.47** | Scalar sum ε′ + ε″ filed as \|ε\| | 52.70 + 12.766 = 65.47. ε is complex; \|ε\| = √(ε′² + ε″²) = 54.22. Its parts are never added as scalars. |
| \|ε\| **39.93** | Difference ε′ − ε″ filed as \|ε\| | 52.70 − 12.766 = 39.93. Subtraction is no more \|ε\| than addition is; only the hypotenuse 54.22 is. |
| ε = **52.70 − j1.74**, \|ε\| **52.73**, ∠ε **−1.89°** | σ filed as ε″ (ωε₀ conversion skipped) | 1.74 is σ in S/m, not ε″. ε″ = σ/(ωε₀) = 12.766, dimensionless. The near-lossless phase −1.89° names the skipped conversion. |
| ε = **52.70**, \|ε\| **52.70**, ∠ε exactly **0°** | Lossless ε filed at a lossy point | ε″ dropped entirely. \|ε\| is low by 1.52 and ∠ε 0° breaks N² = ε's imaginary part (2n′κ = 12.766 ≠ 0). Near the σ-as-ε″ 52.73/−1.89°, but exactly 0° separates them. |
| \|ε\| **58.56**, ∠ε **−25.85°** | Double-count: extra tan δ left non-zero on published σ | Published σ already carries the loss; adding tan δ again doubles ε″ to 25.532. Set extra tan δ to 0 for published points. |
| ε = **12.766 − j52.70**, ∠ε **−76.38°** | Parts swapped | Same \|ε\| 54.22, but −76.38° = −(90° − 13.62°). ε′ is the real part and ε″ the imaginary magnitude; a phase beyond −45° at a cited tissue point names the swap. |
| ∠ε **+13.62°** with ε′ , ε″ positive | Sign convention flipped, or minus dropped | This lab files ε = ε′ − jε″ under e^(jωt), so passive loss gives ∠ε negative. The positive phase belongs to e^(−jωt) (ε conjugates); magnitudes agree — label the convention, never average −13.62° and +13.62° into a fabricated 0°. |
| ∠ε **−0.2377°** | Radians filed as degrees | 0.2377 is the loss angle in radians (13.62° × π/180). Convert before filing; a sub-degree phase at a lossy cited point is the tell. |
| ε = **52.70 − j0.2422**, \|ε\| **52.70**, ∠ε **−0.26°** | tan δ filed as ε″ | 0.2422 = ε″/ε′ is a ratio, not ε″ itself. It sits near lossless 52.70/0°, but the −0.26° phase separates them at printed precision. |
| ε = **7.3118 − j0.8730**, \|ε\| **7.3637**, ∠ε **−6.81°** | N filed as ε (square skipped) | 7.3118 − j0.8730 is N (Advance 53) and −6.81° is −∠η. ε = N², so \|ε\| = \|N\|² = 54.22 and ∠ε = 2∠N = −13.62°. An \|ε\| under 10 at this point missed the square. |
| \|ε\| **2940.26**, ∠ε **−27.23°** | ε² filed as ε | (52.70 − j12.766)² = 2614.32 − j1345.54, in no units this lab files. Magnitudes in the thousands and a doubled phase mean a square was not rooted, or ε² was copied into ε's row. |
| ε ≈ **4.67×10⁻¹⁰ − j1.13×10⁻¹⁰** | Absolute permittivity filed as relative | Those are ε₀ε′ and ε₀ε″ in F/m. This lab files relative ε (dimensionless, 52.70 − j12.766); state which one every ε is. |
| ε = **52.70 − j12765.99**, \|ε\| **12766.10**, ∠ε **−89.76°** | GHz typed as MHz | ω 1000× too small makes ε″ 1000× too large, so ε is nearly pure imaginary. Frequency in Hz in code (2.45 GHz = 2450000000). |
| ε = **53.55 − j13.382** (\|ε\| 55.20, −14.03°), or **52.06 − j12.822** (53.62, −13.84°) | Wrong cited point: muscle 1.80 GHz, or 3.00 GHz | Both are correct at their own cited points (Advance 65 sweep: \|ε\| falls every cited step, \|∠ε\| smallest 13.62° at 2.45 GHz among cited points). State tissue *and* frequency as a pair. |
| \|∠ε\| ranked in \|ε\| order | Ordering error (Advance 67) | \|ε\| blood 61.11 > muscle 54.22 > skin 39.48 > bone 11.75 > fat 5.34 follows ε′; \|∠ε\| blood 17.75° > skin 15.74° > bone 14.09° > muscle 13.62° > fat 8.69° follows tan δ (bone/muscle swap). A reordered table is a definition error, not a new effect. |

## Resolution procedure

1. State the cited point as a pair first: tissue, frequency, ε′, σ,
   and source. Wrong-row signatures (53.55 − j13.382,
   52.06 − j12.822) are correct numbers from the wrong point.
2. Recompute in order: ε″ = σ/(ωε₀) with ω in rad/s and extra
   tan δ 0, then ε = ε′ − jε″, |ε| = √(ε′² + ε″²),
   ∠ε = atan2(−ε″, ε′). Each signature above breaks exactly one of
   these steps.
3. Check the identities: N² = ε (n′² − κ² = 52.7,
   2n′κ = 12.766), ∠ε = −(loss angle), ∠η = −∠ε/2 = +6.81°,
   ∠γ = 90° + ∠ε/2 = +83.19°. A result failing an identity names
   its own error.
4. Check magnitude sanity: ε′ ≫ ε″ and ∠ε between −18° and −8° at
   every cited 2.45 GHz point; ∠ε near 0°, −76°, or −90°, or |ε|
   under 10 or in the thousands, names a lossless/σ/tan δ
   substitution, a swap, a frequency-unit slip, or a missed square.
5. Confirm on the second node (Advance 66, Exercise W): console and
   CoCalc ε, |ε|, and ∠ε must match to printed precision on the same
   cited point. Log both input sets on a mismatch; never average
   them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz ε is fabricated — UNAVAILABLE, never filled in to complete
  a table.
- No ε, |ε|, or ∠ε here is a dose, a safe depth, a shielding or
  device specification, or exposure guidance; they are model
  quantities at one cited frequency point. No transmission, no
  exposure procedure, no device: live RF UNAVAILABLE until Erik
  connects a real calibrated device he owns.

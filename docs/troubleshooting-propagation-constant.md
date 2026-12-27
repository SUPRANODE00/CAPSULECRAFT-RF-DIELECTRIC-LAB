# Troubleshooting propagation-constant errors by signature (Advance 62)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Reference case (Advances 59–61): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ = σ/(ωε₀) **12.766**. Correct under `e^(jωt)`:
γ = α + jβ = **44.83 + j375.45 1/m**, |γ| **378.11 1/m**,
∠γ **+83.19°** (= 90° − ∠η, ∠η +6.81°), k₀ **51.3482 rad/m**,
γ = j·k₀·N with N = 7.3118 − j0.8730. Every signature below is
recomputed in `tests/test_calculator.js`. Diagnose by the number you
got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| \|γ\| **420.27** | Scalar sum α + β filed as \|γ\| | 44.83 + 375.45 = 420.27. γ is complex; \|γ\| = √(α² + β²) = 378.11. Its parts are never added as scalars. |
| \|γ\| **330.62** | Difference β − α filed as \|γ\| | 375.45 − 44.83 = 330.62. Subtraction is no more \|γ\| than addition is; only the hypotenuse 378.11 is. |
| α **378.11**, or β **378.11** | \|γ\| filed as a part | 378.11 exceeds β by 2.67 and α by 333.29. Attenuation uses α 44.83 alone; phase advance uses β 375.45 alone. |
| γ = **375.45 + j44.83**, ∠γ **+6.81°** | Parts swapped, or atan(α/β) taken | Same \|γ\| 378.11, but +6.81° is ∠η, not ∠γ. ∠γ = atan2(β, α) = +83.19°; a phase near 7° at a cited tissue point names the swap. |
| γ = **j372.76**, ∠γ exactly **+90°** | Lossless γ filed at a lossy point | α dropped, β = k₀√ε′ = 372.76. \|γ\| is low by 5.35 and α = 0 breaks γ²'s imaginary part. Near-miss, still wrong. |
| γ = **6.15 + j372.81**, \|γ\| **372.86**, ∠γ **+89.05°** | σ filed as ε″ (ωε₀ conversion skipped) | Putting ε″ = 1.74 instead of 12.766 collapses α to 6.15 while β barely moves. It sits near lossless j372.76 but α ≠ 0 and ∠γ ≠ 90° separate them at printed precision. Convert ε″ = σ/(ωε₀) first. |
| γ = **87.89 + j382.98**, \|γ\| **392.94**, ∠γ **+77.08°** | Double-count: extra tan δ left non-zero on published σ | Published σ already carries the loss; adding tan δ again doubles ε″ to 25.532, so α nearly doubles (87.89) and ∠γ falls to +77.08°. Set extra tan δ to 0 for published points. |
| α **389.35** as Np/m | Attenuation in dB/m filed as α | 389.35 dB/m = 8.6859 × 44.83 Np/m. Units decide: α in γ is Np/m; the dB figure belongs to a loss budget, not inside γ. |
| γ = **7.3118 − j0.8730**, or \|γ\| **7.3637** | N, or \|N\|, filed as γ (j·k₀ step skipped) | 7.3118 − j0.8730 is N (Advance 53) and 7.3637 is \|N\|, both dimensionless. γ = j·k₀·N with k₀ = 51.3482 rad/m, so \|γ\| = k₀·\|N\| = 378.11 1/m. A γ under 10 at 2.45 GHz missed k₀. |
| α **0.04483**, β **0.37545** | Per-millimetre rates filed as per-metre | Those are α and β per mm. γ here is per metre (44.83 + j375.45); state the length unit with every rate. |
| γ = **4.09 + j4.11**, \|γ\| **5.80**, ∠γ **+45.12°** | GHz typed as MHz | ω 1000× too small makes ε″ 1000× too large (n′ ≈ κ, Advance 56) and k₀ 1000× too small, so α ≈ β and ∠γ collapses toward 45°. Frequency in Hz in code (2.45 GHz = 2450000000). |
| γ = **34.23 + j278.18** (∠γ +82.98°), or **55.46 + j457.04** (+83.08°) | Wrong cited point: muscle 1.80 GHz, or 3.00 GHz | Both are correct at their own cited points (Advance 59 sweep: \|γ\| rises, ∠γ highest +83.19° at 2.45 GHz among cited points). State tissue *and* frequency as a pair. |
| ∠γ **−83.19°** with α, β positive | Sign convention flipped, or backward wave | This lab files γ = α + jβ under e^(jωt). The negative phase belongs to e^(−jωt) (γ conjugates); magnitudes agree — label the convention, never average +83.19° and −83.19° into a fabricated 0°. |
| ∠γ ranked in \|γ\| order | Ordering error (Advance 61) | \|γ\| blood 401.41 > muscle 378.11 > skin 322.64 > bone 176.04 > fat 118.67 follows β; ∠γ fat +85.65° > muscle +83.19° > bone +82.96° > skin +82.13° > blood +81.12° nearly reverses it. A reordered table is a definition error, not a new effect. |
| γ = **−138950.82 + j33659.30** | γ² filed as γ | That is (44.83 + j375.45)² = −ω²με₀(ε′ − jε″), in 1/m² — a check identity, not γ. Magnitudes in the hundred-thousands mean a square was not rooted, or γ² was copied into γ's row. |

## Resolution procedure

1. State the cited point as a pair first: tissue, frequency, ε′, σ,
   and source. Wrong-row signatures (34.23 + j278.18,
   55.46 + j457.04) are correct numbers from the wrong point.
2. Recompute in order: ε″ = σ/(ωε₀) with ω in rad/s, then α, β,
   then γ = α + jβ, |γ| = √(α² + β²), ∠γ = atan2(β, α). Each
   signature above breaks exactly one of these steps.
3. Check the identities: γ = j·k₀·N, ∠γ = 90° − ∠η (+83.19° here),
   γ² = −138950.82 + j33659.30 1/m², α/β = κ/n′ = 0.1194. A result
   failing an identity names its own error.
4. Check magnitude sanity: β ≫ α and ∠γ between +81° and +86° at
   every cited 2.45 GHz point; ∠γ near 7°, 45°, or 90°, or |γ|
   under 10, names a swap, a frequency-unit slip, a lossless
   substitution, or a skipped k₀.
5. Confirm on the second node (Advance 60, Exercise U): console and
   CoCalc γ, |γ|, and ∠γ must match to printed precision on the same
   cited point. Log both input sets on a mismatch; never average
   them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz γ is fabricated — UNAVAILABLE, never filled in to complete
  a table.
- No γ, |γ|, or ∠γ here is a dose, a safe depth, a shielding or
  device specification, or exposure guidance; they are model
  quantities at one cited frequency point. No transmission, no
  exposure procedure, no device: live RF UNAVAILABLE until Erik
  connects a real calibrated device he owns.

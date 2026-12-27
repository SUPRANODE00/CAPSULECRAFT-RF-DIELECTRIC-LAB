# Troubleshooting intrinsic-impedance errors by signature (Advance 74)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Reference case (Advances 71–73): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ = σ/(ωε₀) **12.766**, ε = 52.70 − j12.766.
Correct under `e^(jωt)`, μr = 1: η = η₀/√ε =
**50.80 + j6.07 Ω**, |η| **51.16 Ω**, ∠η **+6.81°**
(= −∠ε/2 = 90° − ∠γ; η·N = η₀ = 376.73 Ω). Every signature below
is recomputed in `tests/test_calculator.js`. Diagnose by the number
you got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| \|η\| **56.86 Ω** | Scalar sum Re + Im filed as \|η\| | 50.80 + 6.07 = 56.86. η is complex; \|η\| = √(Re² + Im²) = 51.16 Ω. Its parts are never added as scalars. |
| \|η\| **44.73 Ω** | Difference Re − Im filed as \|η\| | 50.80 − 6.07 = 44.73. Subtraction is no more \|η\| than addition is; only the hypotenuse 51.16 Ω is. |
| η = **51.16 + j0 Ω**, ∠η **0°** | Magnitude-only η (phase dropped) | \|η\| is right but Im(η) 6.07 Ω and ∠η +6.81° are gone. Interface Γ then loses its small imaginary part (Advance 14). Exactly 0° at a lossy cited point names the drop. |
| η = **51.90 + j0 Ω**, \|η\| **51.90 Ω** | Lossless η₀/√ε′ filed at a lossy point | ε″ dropped before the root. Overstates \|η\| by 0.73 Ω and also drops the phase. Near magnitude-only 51.16 + j0, but the 51.90 value separates them. |
| η = **51.87 + j0.86 Ω**, \|η\| **51.88 Ω**, ∠η **+0.95°** | σ filed as ε″ (ωε₀ conversion skipped) | ε = 52.70 − j1.74 uses σ 1.74 S/m as ε″. ε″ = σ/(ωε₀) = 12.766, dimensionless. The near-lossless +0.95° phase names the skipped conversion. |
| η = **51.89 + j0.12 Ω**, ∠η **+0.13°** | tan δ filed as ε″ | ε = 52.70 − j0.2422 uses the ratio ε″/ε′ as ε″ itself. It sits near lossless 51.90 + j0, but Im 0.12 Ω / +0.13° separates them at printed precision. |
| η = **47.98 + j11.01 Ω**, \|η\| **49.23 Ω**, ∠η **+12.92°** | Double-count: extra tan δ left non-zero on published σ | Published σ already carries the loss; adding tan δ again doubles ε″ to 25.532. Set extra tan δ to 0 for published points. |
| \|η\| **7.15 Ω** or **6.95 Ω** | Missing square root: η₀/ε′ or η₀/\|ε\| | η₀/√\|ε\| = 51.16 Ω is \|η\|. The un-rooted forms are an order of magnitude low and are not impedances of this model. |
| η = **40.21 + j31.63 Ω**, \|η\| **51.16 Ω**, ∠η **+38.19°** | ε parts swapped before the root | ε = 12.766 − j52.70 keeps \|ε\|, so \|η\| is unchanged, but ∠η jumps to +38.19° = 45° − 6.81°. Correct \|η\| with a phase far above +9° at a cited tissue point names the swap. |
| ∠η **+13.62°** (or η rebuilt at that phase) | Dropped ½ in ∠η = ½·atan(ε″/ε′) | 13.62° is the loss angle −∠ε itself. ∠η is exactly half of it, +6.81°; filing the whole angle doubles the phase while \|η\| can stay right. |
| ∠η **−6.81°** with η = 50.80 + j6.07 Ω | Sign convention flipped, or minus dropped | This lab files η with Im > 0 under e^(jωt), so passive loss gives ∠η positive. The negative phase belongs to e^(−jωt) (η conjugates); magnitudes agree — label the convention, never average +6.81° and −6.81° into a fabricated 0°. |
| ∠η **+0.1188°** | Radians filed as degrees | 0.1188 is ∠η in radians (6.81° × π/180). Convert before filing; a sub-degree phase at a lossy cited point is the tell. |
| η ≈ **2754.57 − j328.88 Ω**, \|η\| **2774.13 Ω**, ∠η **−6.81°** | Inverted root: η₀·√ε instead of η₀/√ε | Multiplying by √ε instead of dividing inflates \|η\| by \|ε\| (54.22×) and negates the phase. η·N = η₀ fails by orders of magnitude. |
| η ≈ **0.0194 − j0.0023** (units dropped) | Admittance 1/η filed as η | 1/η is in siemens, not ohms, and its phase is −6.81°. A value far below 1 at a tissue point is the reciprocal, not the impedance. |
| η = **2.36 + j2.35 Ω**, \|η\| **3.33 Ω**, ∠η **+44.88°** | GHz typed as MHz | ω 1000× too small makes ε″ 1000× too large, so η is conductor-like with a 45° phase no cited tissue point has. Frequency in Hz in code (2.45 GHz = 2450000000). |
| η = **50.33 + j6.19 Ω** (\|η\| 50.71 Ω, +7.02°), or **51.08 + j6.20 Ω** (51.45 Ω, +6.92°) | Wrong cited point: muscle 1.80 GHz, or 3.00 GHz | Both are correct at their own cited points (Advance 71 sweep: \|η\| rises every cited step, ∠η smallest +6.81° at 2.45 GHz among cited points). State tissue *and* frequency as a pair. |
| ∠η ranked in \|η\| order, or Im(η) called the loss ranking | Ordering error (Advance 73) | \|η\| fat 163.01 > bone 109.89 > skin 59.96 > muscle 51.16 > blood 48.19 Ω reverses \|ε\|; ∠η blood +8.88° > skin +7.87° > bone +7.04° > muscle +6.81° > fat +4.35° follows tan δ (bone/muscle swap); Im(η) bone 13.48 Ω leads neither. A reordered table is a definition error, not a new effect. |

## Resolution procedure

1. State the cited point as a pair first: tissue, frequency, ε′, σ,
   and source. Wrong-row signatures (50.33 + j6.19 Ω,
   51.08 + j6.20 Ω) are correct numbers from the wrong point.
2. Recompute in order: ε″ = σ/(ωε₀) with ω in rad/s and extra
   tan δ 0, then ε = ε′ − jε″, η = η₀/√ε, |η| = η₀/√|ε|,
   ∠η = +½·atan2(ε″, ε′). Each signature above breaks exactly one
   of these steps.
3. Check the identities: η·N = η₀ (376.73 Ω), ∠η = −∠ε/2,
   ∠η = 90° − ∠γ, and √(Re² + Im²) = |η|. A result failing an
   identity names its own error.
4. Check magnitude and phase sanity: |η| between 48.19 and
   163.01 Ω and ∠η between +4.35° and +8.88° at every cited
   2.45 GHz point; ∠η near 0°, +13.62°, +38.19°, or +44.88°, or
   |η| under 10 Ω or in the thousands, names a
   lossless/σ/tan δ substitution, a dropped ½, a swap, a
   frequency-unit slip, or a missed/inverted root.
5. Confirm on the second node (Advance 72, Exercise Y): console and
   CoCalc η, |η|, and ∠η must match to printed precision on the
   same cited point. Log both input sets on a mismatch; never
   average them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz η is fabricated — UNAVAILABLE, never filled in to complete
  a table.
- No η, |η|, or ∠η here is a dose, a safe depth, a shielding or
  device specification, or exposure guidance; they are model
  quantities at one cited frequency point. No transmission, no
  exposure procedure, no device: live RF UNAVAILABLE until Erik
  connects a real calibrated device he owns.

Next queued advance: CoCalc Exercise Z grading intrinsic-impedance
signatures, then assessment UNKNOWN cases — each verified before it
is called done.

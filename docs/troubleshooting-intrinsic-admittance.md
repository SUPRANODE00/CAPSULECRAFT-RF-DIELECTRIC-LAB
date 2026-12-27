# Troubleshooting intrinsic-admittance errors by signature (Advance 80)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Reference case (Advances 77–79): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ = σ/(ωε₀) **12.766**, ε = 52.70 − j12.766,
η = **50.80 + j6.07 Ω**. Correct under `e^(jωt)`, μr = 1:
Y = 1/η = √ε/η₀ = **19.41 − j2.32 mS**, |Y| **19.55 mS**,
∠Y **−6.81°** (= −∠η = ∠ε/2; Y·η = 1, Y = N/η₀). Every signature
below is recomputed in `tests/test_calculator.js`. Diagnose by the
number you got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| \|Y\| **17.09 mS** | Scalar sum G + B filed as \|Y\| | 19.41 + (−2.32) = 17.09. Y is complex; \|Y\| = √(G² + B²) = 19.55 mS. Its parts are never added as scalars. |
| \|Y\| **21.73 mS** | Difference G − B filed as \|Y\| | 19.41 − (−2.32) = 21.73. Subtracting a negative B inflates past \|Y\|; only the hypotenuse 19.55 mS is \|Y\|. |
| G **19.69 mS**, or B **164.88 mS** | Reciprocating one part of η: 1/Re(η), 1/Im(η) | Correct G = Re(η)/\|η\|² = 19.41 mS and B = −Im(η)/\|η\|² = −2.32 mS. 1/Re(η) = 19.69 mS sits near G but is not it; 1/Im(η) is nowhere near B. |
| Y = **19.55 + j0 mS**, ∠Y **0°** | Magnitude-only Y (phase dropped) | \|Y\| is right but B −2.32 mS and ∠Y −6.81° are gone. Exactly 0° at a lossy cited point names the drop. |
| Y = **19.27 + j0 mS**, \|Y\| **19.27 mS** | Lossless √ε′/η₀ filed at a lossy point | ε″ dropped before the root. Understates \|Y\| by 0.28 mS and drops the phase. Near magnitude-only 19.55 + j0, but the 19.27 value separates them. |
| Y = **19.27 − j0.32 mS**, \|Y\| **19.27 mS**, ∠Y **−0.95°** | σ filed as ε″ (ωε₀ conversion skipped) | ε = 52.70 − j1.74 uses σ 1.74 S/m as ε″. ε″ = σ/(ωε₀) = 12.766, dimensionless. Same \|Y\| as lossless to printed precision; B −0.32 mS / −0.95° separates them. |
| Y = **19.27 − j0.04 mS**, ∠Y **−0.13°** | tan δ filed as ε″ | ε = 52.70 − j0.2422 uses the ratio ε″/ε′ as ε″ itself. It sits near lossless 19.27 + j0, but B −0.04 mS / −0.13° separates them at printed precision. |
| Y = **19.80 − j4.54 mS**, \|Y\| **20.31 mS**, ∠Y **−12.92°** | Double-count: extra tan δ left non-zero on published σ | Published σ already carries the loss; adding tan δ again doubles ε″ to 25.532. Set extra tan δ to 0 for published points. |
| Y = **15.36 − j12.09 mS**, \|Y\| **19.55 mS**, ∠Y **−38.19°** | ε parts swapped before the root | ε = 12.766 − j52.70 keeps \|ε\|, so \|Y\| is unchanged, but ∠Y jumps to −38.19° = −(45° − 6.81°). Correct \|Y\| with a phase far below −9° at a cited tissue point names the swap. |
| ∠Y **−13.62°** (or Y rebuilt at that phase) | Dropped ½ in ∠Y = −½·atan(ε″/ε′) | −13.62° is ∠ε itself, the negative loss angle. ∠Y is exactly half of it, −6.81°; filing the whole angle doubles the phase while \|Y\| can stay right. |
| Y = **19.41 + j2.32 mS**, ∠Y **+6.81°** | Sign convention flipped, or minus dropped in 1/(a + jb) | This lab files Y with B ≤ 0 under e^(jωt), so passive loss gives ∠Y negative. The positive phase belongs to e^(−jωt) (Y conjugates); magnitudes agree — label the convention, never average +6.81° and −6.81° into a fabricated 0°. |
| ∠Y **−0.1188°** | Radians filed as degrees | −0.1188 is ∠Y in radians (−6.81° × π/180). Convert before filing; a sub-degree phase at a lossy cited point is the tell. |
| Y ≈ **139.89 − j33.89 mS**, \|Y\| **143.93 mS**, ∠Y **−13.62°** | Missing square root: ε/η₀ instead of √ε/η₀ | \|ε\|/η₀ = 143.93 mS is 7.36× \|Y\| (\|N\|×) and its phase is ∠ε, not ∠ε/2. Y·η = 1 fails by that factor. |
| Y ≈ **50.80 + j6.07** (units dropped), \|Y\| **51.16** | Impedance η filed as Y | η is in ohms, not siemens, and its phase is +6.81°. A value near 51 at a tissue point is the impedance, not the admittance — reciprocate the whole complex number. |
| G read as **σ**, or σ **1.74 S/m** filed as G | Conductance confused with conductivity | G = 19.41 mS is a wave admittance of the model; σ = 1.74 S/m is the published material input. Different quantities — neither substitutes for the other, and \|B\|/G = 0.1194 is κ/n′, not tan δ 0.2422. |
| Y = **212.51 − j211.63 mS**, \|Y\| **299.92 mS**, ∠Y **−44.88°** | GHz typed as MHz | ω 1000× too small makes ε″ 1000× too large, so Y is conductor-like with a −45° phase no cited tissue point has. Frequency in Hz in code (2.45 GHz = 2450000000). |
| Y = **19.57 − j2.41 mS** (\|Y\| 19.72 mS, −7.02°), or **19.29 − j2.34 mS** (19.44 mS, −6.92°) | Wrong cited point: muscle 1.80 GHz, or 3.00 GHz | Both are correct at their own cited points (Advance 77 sweep: \|Y\| falls every cited step, \|∠Y\| smallest 6.81° at 2.45 GHz among cited points). State tissue *and* frequency as a pair. |
| \|∠Y\| ranked in \|Y\| order, or \|B\| called the loss ranking | Ordering error (Advance 79) | \|Y\| blood 20.75 > muscle 19.55 > skin 16.68 > bone 9.10 > fat 6.13 mS reverses \|η\|; \|∠Y\| blood 8.88° > skin 7.87° > bone 7.04° > muscle 6.81° > fat 4.35° follows tan δ (bone/muscle swap); \|B\| muscle 2.32 > skin 2.28 mS leads neither. A reordered table is a definition error, not a new effect. |

## Resolution procedure

1. State the cited point as a pair first: tissue, frequency, ε′, σ,
   and source. Wrong-row signatures (19.57 − j2.41 mS,
   19.29 − j2.34 mS) are correct numbers from the wrong point.
2. Recompute in order: ε″ = σ/(ωε₀) with ω in rad/s and extra
   tan δ 0, then ε = ε′ − jε″, η = η₀/√ε, Y = 1/η as a whole
   complex reciprocal — G = Re(η)/|η|², B = −Im(η)/|η|²,
   |Y| = 1/|η|, ∠Y = −∠η. Each signature above breaks exactly one
   of these steps.
3. Check the identities: Y·η = 1, Y = N/η₀, ∠Y = ∠ε/2,
   ∠Y = −∠η, and √(G² + B²) = |Y|. A result failing an identity
   names its own error.
4. Check magnitude and phase sanity: |Y| between 6.13 and
   20.75 mS and ∠Y between −8.88° and −4.35° at every cited
   2.45 GHz point; ∠Y near 0°, −13.62°, −38.19°, or −44.88°, a
   positive B, or |Y| in the hundreds, names a lossless/σ/tan δ
   substitution, a dropped ½, a swap, a sign flip, a
   frequency-unit slip, or a missed root.
5. Confirm on the second node (Advance 78, Exercise AA): console
   and CoCalc G, B, |Y|, and ∠Y must match to printed precision on
   the same cited point. Log both input sets on a mismatch; never
   average them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz Y is fabricated — UNAVAILABLE, never filled in to complete
  a table.
- No Y, G, B, |Y|, or ∠Y here is a dose, a safe depth, a shielding
  or device specification, or exposure guidance; they are model
  quantities at one cited frequency point. No transmission, no
  exposure procedure, no device: live RF UNAVAILABLE until Erik
  connects a real calibrated device he owns.

Next queued advance: CoCalc Exercise AB grading intrinsic-admittance
signatures, then assessment UNKNOWN cases — each verified before it
is called done.

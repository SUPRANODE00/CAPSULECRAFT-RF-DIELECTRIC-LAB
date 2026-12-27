# Troubleshooting complex-refractive-index errors by signature (Advance 56)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Reference case (Advances 53–55): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ = σ/(ωε₀) **12.766**. Correct: N = n′ − jκ =
**7.3118 − j0.8730**, |N| **7.3637**, κ/n′ **0.1194**, α **44.83 Np/m**,
β **375.45 rad/m**, k₀ **51.3482 rad/m**. Every signature below is
recomputed in `tests/test_calculator.js`. Diagnose by the number you
got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| **7.3637** as n′ | \|N\| filed as n′ | 7.3637 = √(n′² + κ²) = √\|ε\| is the magnitude, neither part. n′ is 7.3118; the 0.0519 gap is not rounding. |
| **7.2595** as n′, κ **0** | Lossless √ε′ filed at a lossy point | √52.7 = 7.2595 forces κ to 0. Correct κ is 0.8730, and κ = 0 breaks 2n′κ = ε″. The 0.0523 gap below n′ is the loss contribution, not rounding. |
| n′ **0.8730**, κ **7.3118** | Parts swapped | 0.8730 is κ = α/k₀ and 7.3118 is n′ = β/k₀. Swapped, n′² − κ² is negative instead of ε′ 52.7 — the identity names the swap. |
| **0.2422** as κ | tan δ filed as κ | 0.2422 = ε″/ε′ is a ratio of permittivity parts; κ = α/k₀ = 0.8730 is a per-wavelength rate. Ranking κ by tan δ is the same error (Advance 55: muscle passes skin on κ only). |
| **1.74** as κ, or **1.7459** as σ | σ and 2κ confused | σ is 1.74 S/m, an input with units; κ is dimensionless 0.8730, and 2κ = ε″/n′ = 1.7459 sits near σ by coincidence at this point only. Near is not equal, and units decide. |
| **12.766** as κ, or **3.5730** as κ | ε″, or √ε″, filed as κ | 12.766 is ε″ itself and 3.5730 is its square root. κ comes from √((\|ε\| − ε′)/2) = 0.8730; no single permittivity part is κ. |
| n′ **7.2605**, κ **0.1198** | σ filed as ε″ (ωε₀ conversion skipped) | Putting ε″ = 1.74 instead of 12.766 gives n′ 7.2605 — near the lossless 7.2595 but not equal — and κ 0.1198, near κ/n′ 0.1194 but not equal. Both near-misses separate only at printed precision; convert ε″ = σ/(ωε₀) first. |
| n′ **7.4585**, κ **1.7116**, \|N\| **7.6524** | Double-count: extra tan δ left non-zero on published σ | Published σ already carries the loss; adding tan δ 0.2422 again doubles ε″ to 25.532, so κ nearly doubles (1.7116) while n′ moves little (7.4585). Set extra tan δ to 0 for published points. |
| κ/n′ **0.1211** | tan δ halved filed as κ/n′ | 0.1211 = 0.2422/2. The exact relation is κ/n′ = tan(δ_loss/2) = 0.1194 (Advance 53). The pair must not be merged or averaged. |
| **44.83** as κ, or **375.45** as n′ | α or β filed without dividing by k₀ | α = 44.83 Np/m and β = 375.45 rad/m carry units; κ = α/k₀ and n′ = β/k₀ with k₀ = 51.3482 rad/m at 2.45 GHz. A κ or n′ in the tens or hundreds is an un-divided rate. |
| **53.4621** as n′, or **54.2242** as \|N\| | n′², or \|ε\|, filed as a root | n′² = 53.4621 and n′² + κ² = \|ε\| = 54.2242 are squared quantities. \|N\| = √\|ε\| = 7.3637; check whether the square root was taken. |
| **0.1368** as n′ | Reciprocal 1/n′ filed as n′ | 0.1368 = v_p/c, the phase-velocity ratio. n′ = c/v_p = 7.3118 is its reciprocal — the slowing factor, above 1 at every cited point. |
| n′ **80.0587**, κ **79.7289** | GHz typed as MHz in ε″ = σ/(ωε₀) | ω 1000× too small makes ε″ 1000× too large, so n′ and κ both blow up and nearly equal each other. Frequency in Hz in code (2.45 GHz = 2450000000). |
| n′ **7.3738**, κ **0.9074**; or n′ **7.2690**, κ **0.8820** | Wrong cited point: muscle 1.80 GHz, or 3.00 GHz | Both pairs are correct at their own cited points (Advance 53 sweep: n′ falls, κ lowest 0.8730 at 2.45 GHz among cited points). State tissue *and* frequency as a pair. |
| N = **7.3118 + j0.8730**, or κ **−0.8730** | Sign convention flipped | This lab files N = n′ − jκ under e^(jωt), matching ε = ε′ − jε″. The plus sign belongs to the e^(−jωt) convention; state the convention, and file κ positive 0.8730. |
| κ ranked in tan δ order | Ordering error (Advance 55) | κ blood 1.2064 > muscle 0.8730 > skin 0.8605 > bone 0.4205 > fat 0.1751 follows α, not tan δ (blood > skin > bone > muscle > fat). A reordered table is a definition error, not a new effect. |

## Resolution procedure

1. State the cited point as a pair first: tissue, frequency, ε′, σ,
   and source. Wrong-row signatures (7.3738/0.9074, 7.2690/0.8820)
   are correct numbers from the wrong point.
2. Recompute in order: ε″ = σ/(ωε₀) with ω in rad/s, then
   n′ = √((|ε| + ε′)/2), κ = √((|ε| − ε′)/2), |N| = √|ε|. Each
   signature above breaks exactly one of these steps.
3. Check the identities: n′² − κ² = ε′ (52.7), 2n′κ = ε″ (12.766),
   κ/n′ = tan(δ_loss/2) (0.1194), n′ = β/k₀, κ = α/k₀. A result
   failing an identity names its own error.
4. Check magnitude sanity: n′ above 1 and κ below n′ at every cited
   2.45 GHz point; n′ or κ in the tens means an un-divided α/β, a
   squared quantity, or a frequency-unit slip.
5. Confirm on the second node (Advance 54, Exercise S): console and
   CoCalc n′, κ, and |N| must match to printed precision on the same
   cited point. Log both input sets on a mismatch; never average
   them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz n′ or κ is fabricated — UNAVAILABLE, never filled in to
  complete a table.
- No n′, κ, or |N| here is a dose, a safe depth, a shielding or
  device specification, or exposure guidance; they are model
  quantities at one cited frequency point. No transmission, no
  exposure procedure, no device: live RF UNAVAILABLE until Erik
  connects a real calibrated device he owns.

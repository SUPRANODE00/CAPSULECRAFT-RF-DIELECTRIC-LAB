# Troubleshooting Γ-from-admittances errors by signature (Advance 86)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. Γ and τ here are arithmetic only — never a dose
or safe-depth.

Reference cases (Advances 83–85): cited 2.45 GHz points (Moqadam &
Kazemi 2023 Table 2 in `data/materials.json`), flat interface, normal
incidence, μr = 1, `e^(jωt)`. Γ = (Y₁−Y₂)/(Y₁+Y₂) with Y = 1/η —
numerator order opposite the η form Γ = (η₂−η₁)/(η₂+η₁) — and
τ = 2Y₁/(Y₁+Y₂) = 1 + Γ. Fat→muscle: Y₁ = 6.12 − j0.46 mS,
Y₂ = 19.41 − j2.32 mS, Γ = **−0.522414 + j0.015634**, |Γ| **0.5226**,
∠Γ **178.29°**, reflected **27.32%**, τ = **0.477586 + j0.015634**.
Blood→muscle: Y₁ = 20.50 − j3.20 mS, Γ = **0.029891 − j0.018041**,
|Γ| **0.0349**, ∠Γ **−31.11°**, reflected **0.12%**. Every signature
below is recomputed in `tests/test_calculator.js`. Diagnose by the
number you got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| Γ = **0.522414 − j0.015634**, ∠Γ **−1.71°** (fat→muscle) | η order copied into Y: (Y₂−Y₁)/(Y₂+Y₁) | That is −Γ, i.e. muscle→fat's Γ. \|Γ\| and 27.32% still pass, so only sign/phase against the stated direction catches it. In Y the numerator is Y₁−Y₂. |
| Γ = **−0.522239 + j0**, ∠Γ **180°** | \|Y\|-only: (6.13−19.55)/(6.13+19.55) | Magnitude near-correct, but Im Γ +0.015634 and 178.29° are lost. On blood→muscle the same slip gives **0.029881 + j0**, ∠Γ 0° — it misses most of −31.11°, so the near-match at fat→muscle does not validate it. |
| Γ = **−0.520711 + j0** (fat→muscle), **0.027396 + j0** (blood→muscle) | G-only: real parts of Y only | (G₁−G₂)/(G₁+G₂) drops B entirely. Near \|Y\|-only −0.522239 at fat→muscle but separable; at blood→muscle it sits 0.0025 below the \|Y\|-only value and far from Re Γ 0.029891. |
| Γ = **−0.665859** (fat→muscle), **0.160341** (blood→muscle) | B-only: susceptance parts only | (B₁−B₂)/(B₁+B₂) with both B negative. Overshoots \|Γ\| by 0.1432 at fat→muscle and nearly 5× at blood→muscle. Neither part alone is Y. |
| Γ = **−0.519148 + j0**, ∠Γ **180°** | Lossless Y = √ε′/η₀ filed at lossy points | ε″ dropped before the root on both sides. Near \|Y\|-only −0.522239 and G-only −0.520711, but the −0.519148 value separates it; phase is exactly on-axis. |
| Γ = **−0.519211 + j0.002223**, ∠Γ **179.75°** | σ filed as ε″ (ωε₀ conversion skipped) | ε = ε′ − jσ on both sides. Near lossless −0.519148 in Re Γ, but Im Γ +0.002223 / 179.75° separates them. Blood→muscle: **0.024914 − j0.002651**, −6.07° vs correct −31.11°. |
| Γ = **−0.522414 − j0.015634**, ∠Γ **−178.29°** | Y conjugated / sign convention flipped | B sign flipped on both sides conjugates Γ: Re Γ and \|Γ\| right, Im Γ negated. Blood→muscle becomes 0.029891 + j0.018041, +31.11°. Label `e^(jωt)`; never average ±178.29° into a fabricated 180°. |
| ∠Γ **−1.71°** with Γ = −0.522414 + j0.015634 | atan(Im/Re) instead of atan2 | atan loses the quadrant: 178.29° − 180° = −1.71°, which is also the η-order copy's phase. Check Re Γ's sign before filing a small phase. |
| ∠Γ **3.1117°** | Radians filed as degrees | 3.1117 is 178.29° in radians. A small positive phase beside a negative Re Γ is the tell; convert before filing. |
| Γ = **−1.912476 − j0.057234**, \|Γ\| **1.9133** | Reciprocal: (Y₁+Y₂)/(Y₁−Y₂) | Sum and difference swapped. \|Γ\| > 1 at a passive interface names it at once; blood→muscle inflates to \|Γ\| **28.64**. |
| τ = **1.522414 − j0.015634** (fat→muscle) | 2Y₂ numerator slip | That is muscle→fat's τ. Correct τ = 2Y₁/(Y₁+Y₂) = 0.477586 + j0.015634; τ = 1 + Γ catches it, \|τ\| alone does not. |
| τ = **0.238793 + j0.007817** | Factor 2 dropped: Y₁/(Y₁+Y₂) | Exactly half of correct τ, same phase 1.87°. τ = 1 + Γ fails by that half; blood→muscle halves to 0.514945 − j0.009020. |
| Reflected **52.26%** (fat→muscle), **3.49%** (blood→muscle) | \|Γ\| filed as power | Reflected power is \|Γ\|²: 27.32% and 0.12%. The field ratio as a percent roughly doubles the fat→muscle figure and overstates blood→muscle ~29×. |
| Transmitted **22.83%** from \|τ\|², or **106.10%** (blood→muscle) | \|τ\|² filed as power fraction | \|τ\| is a field ratio. Crossing power at the interface is 1 − \|Γ\|² = 72.68% fat→muscle and 99.88% blood→muscle, before attenuation in medium 2. A value over 100% names the slip. |
| Γ = **0**, phase **0°**, from combining both directions | Γ averaged across directions | Fat→muscle and muscle→fat Γ are exact negatives; their mean 0 is not an interface result, and true Γ = 0 (same medium) has undefined phase (NaN), never a filed 0°. |
| Interfaces ranked by raw \|Y₁\| − \|Y₂\| gap, or gap ratios quoted as \|Γ\| ratios | Ordering by gap, not ratio (Advance 85) | Γ is a ratio, so the sum in the denominator matters. Skin→fat and muscle→bone gaps are near-equal (10.54 vs 10.45 mS, ratio 1.01) yet \|Γ\| 0.4632 vs 0.3647 (ratio 1.27); quoting the gap ratio as the reflection ratio fails. |
| A Γ or τ quoted for blood→muscle at 5.8 GHz | Scaled/interpolated missing point | Blood at 5.8 GHz is UNAVAILABLE in the verified sources used, so its Y there — and any Γ or τ built from it — is likewise UNAVAILABLE, never scaled from 2.45 GHz. |

## Resolution procedure

1. State the interface as a directed pair first: medium 1 → medium 2,
   frequency, each ε′ and σ, and source. The η-order copy and the
   2Y₂ τ are correct numbers for the reverse direction.
2. Recompute in order: ε″ = σ/(ωε₀) with extra tan δ 0, then
   Y = √ε/η₀ as a whole complex number on each side, then
   Γ = (Y₁−Y₂)/(Y₁+Y₂) and τ = 2Y₁/(Y₁+Y₂). Each signature above
   breaks exactly one of these steps.
3. Check the identities: Γ-from-Y = Γ-from-η to < 1e-12,
   τ = 1 + Γ, Γ reverses sign with direction while |Γ| and
   reflected power do not, and crossing power 1 − |Γ|² is the same
   in both directions. A result failing an identity names its error.
4. Check magnitude and phase sanity: |Γ| ≤ 1 at every passive cited
   interface; entering the higher-|Y| medium puts ∠Γ near ±180°,
   entering the lower-|Y| medium puts it on the 0° side — but a
   small |Γ| does not imply a near-axis phase (blood→muscle
   −31.11° at |Γ| 0.0349).
5. Confirm on the second node (Advance 84, Exercise AC): console and
   CoCalc Γ and τ must match to printed precision on the same cited
   pair. Log both input sets on a mismatch; never average them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz Γ is fabricated — UNAVAILABLE, never filled in to complete
  a table.
- No Γ, τ, |Γ|, ∠Γ, or reflected percent here is a dose, a safe
  depth, a shielding or device specification, or exposure guidance;
  they are model quantities at one cited frequency point. No
  transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

Next queued advance: CoCalc Exercise AD grading Γ-from-admittances
signatures, then assessment UNKNOWN cases — each verified before it
is called done.

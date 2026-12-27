# Troubleshooting Γ-from-refractive-indices errors by signature (Advance 92)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. Γ and τ here are arithmetic only — never a dose
or safe-depth.

Reference cases (Advances 89–91): cited 2.45 GHz points (Moqadam &
Kazemi 2023 Table 2 in `data/materials.json`), flat interface, normal
incidence, μr = 1 on both sides, `e^(jωt)`. N = n′ − jκ = √ε and
Γ = (N₁−N₂)/(N₁+N₂) — numerator order matching the Y form, opposite
the η form — with τ = 2N₁/(N₁+N₂) = 1 + Γ. Fat→muscle:
N₁ = 2.3045 − j0.1751, N₂ = 7.3118 − j0.8730,
Γ = **−0.522414 + j0.015634**, |Γ| **0.5226**, ∠Γ **178.29°**,
reflected **27.32%**, τ = **0.477586 + j0.015634**.
Blood→muscle: N₁ = 7.7237 − j1.2064, Γ = **0.029891 − j0.018041**,
|Γ| **0.0349**, ∠Γ **−31.11°**, reflected **0.12%**. Every signature
below is recomputed in `tests/test_calculator.js`. Diagnose by the
number you got, not by re-deriving from scratch. Note first that at
μr = 1 the N, Y and η forms give the same Γ, so several signatures
below repeat the Advance 86 values exactly — that agreement is the
identity check, not a second measurement.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| Γ = **0.522414 − j0.015634**, ∠Γ **−1.71°** (fat→muscle) | η order copied into N: (N₂−N₁)/(N₂+N₁), or η values filed as N | That is −Γ, i.e. muscle→fat's Γ. \|Γ\| and 27.32% still pass, so only sign/phase against the stated direction catches it. In N the numerator is N₁−N₂, because N grows as η shrinks. |
| Γ = **−0.522239 + j0**, ∠Γ **180°** | \|N\|-only: (2.3111−7.3637)/(2.3111+7.3637) | Magnitude near-correct, but Im Γ +0.015634 and 178.29° are lost. On blood→muscle the same slip gives **0.029881 + j0**, ∠Γ 0° — it misses most of −31.11°, so the near-match at fat→muscle does not validate it. |
| Γ = **−0.520711 + j0** (fat→muscle), **0.027396 + j0** (blood→muscle) | n′-only: κ dropped from both N | (n′₁−n′₂)/(n′₁+n′₂) is the G-only value of Advance 86, since G = n′/η₀ at μr = 1. Near \|N\|-only −0.522239 at fat→muscle but separable; at blood→muscle it sits 0.0025 below the \|N\|-only value and far from Re Γ 0.029891. |
| Γ = **−0.665859** (fat→muscle), **0.160341** (blood→muscle) | κ-only: loss parts only | (κ₁−κ₂)/(κ₁+κ₂), the B-only value of Advance 86. Overshoots \|Γ\| by 0.1432 at fat→muscle (reflected 44.34%, not 27.32%) and nearly 5× at blood→muscle. Neither part alone is N. |
| Γ = **−0.519148 + j0**, ∠Γ **180°** | Lossless N = √ε′ filed at lossy points | ε″ dropped before the root on both sides. Near \|N\|-only −0.522239 and n′-only −0.520711, but the −0.519148 value separates it; phase is exactly on-axis. |
| Γ = **−0.519211 + j0.002223**, ∠Γ **179.75°** | σ filed as ε″ (ωε₀ conversion skipped) before the root | N = √(ε′ − jσ) on both sides. Near lossless −0.519148 in Re Γ, but Im Γ +0.002223 / 179.75° separates them. Blood→muscle: **0.024914 − j0.002651**, −6.07° vs correct −31.11°. |
| Γ = **−0.821152 + j0.014029**, \|Γ\| **0.8213**, reflected **67.45%** (fat→muscle) | ε filed as N: root dropped, (ε₁−ε₂)/(ε₁+ε₂) | The one signature unique to the N form. Squaring both indices roughly squares the contrast: blood→muscle inflates to **0.059787 − j0.035997**, \|Γ\| 0.0698 — about double the correct 0.0349, at a deceptively near-correct −31.05°. \|ε\|-only gives −0.820657 and ε′-only −0.817868 at fat→muscle; all three sit near −0.82, far from every on-axis near-cluster value above. |
| Γ = **−0.522414 − j0.015634**, ∠Γ **−178.29°** | N conjugated: n′ + jκ, sign convention flipped | κ sign flipped on both sides conjugates Γ: Re Γ and \|Γ\| right, Im Γ negated. Blood→muscle becomes 0.029891 + j0.018041, +31.11°. Label `e^(jωt)` — N leans below the real axis, ∠N = −∠η; never average ±178.29° into a fabricated 180°. |
| ∠Γ **−1.71°** with Γ = −0.522414 + j0.015634 | atan(Im/Re) instead of atan2 | atan loses the quadrant: 178.29° − 180° = −1.71°, which is also the η-order copy's phase. Check Re Γ's sign before filing a small phase. |
| ∠Γ **3.1117°** | Radians filed as degrees | 3.1117 is 178.29° in radians. A small positive phase beside a negative Re Γ is the tell; convert before filing. |
| Γ = **−1.912476 − j0.057234**, \|Γ\| **1.9133** | Reciprocal: (N₁+N₂)/(N₁−N₂) | Sum and difference swapped. \|Γ\| > 1 at a passive interface names it at once; blood→muscle inflates to \|Γ\| **28.64**. |
| Γ = **−1/3** where the η form gives **+1/3** (same ε, μr₂ = 4 arithmetic check) | N form used at unequal μr | Γ = (N₁−N₂)/(N₁+N₂) holds only when μr₁ = μr₂. With μr₂ = 4, N₂ doubles but η₂ also doubles, so the forms split in sign. Every cited tissue point here has μr = 1; if yours do not match, use the η or Y form. This is an arithmetic check, not a tissue. |
| τ = **1.522414 − j0.015634** (fat→muscle) | 2N₂ numerator slip | That is muscle→fat's τ. Correct τ = 2N₁/(N₁+N₂) = 0.477586 + j0.015634; τ = 1 + Γ catches it, \|τ\| alone does not. |
| τ = **0.238793 + j0.007817** | Factor 2 dropped: N₁/(N₁+N₂) | Exactly half of correct τ, same phase 1.87°. τ = 1 + Γ fails by that half; blood→muscle halves to 0.514945 − j0.009020. |
| Reflected **52.26%** (fat→muscle), **3.49%** (blood→muscle) | \|Γ\| filed as power | Reflected power is \|Γ\|²: 27.32% and 0.12%. The field ratio as a percent roughly doubles the fat→muscle figure and overstates blood→muscle ~29×. |
| Transmitted **22.83%** from \|τ\|², or **106.10%** (blood→muscle) | \|τ\|² filed as power fraction | \|τ\| is a field ratio. Crossing power at the interface is 1 − \|Γ\|² = 72.68% fat→muscle and 99.88% blood→muscle, before attenuation in medium 2. A value over 100% names the slip. |
| Γ = **0**, phase **0°**, from combining both directions | Γ averaged across directions | Fat→muscle and muscle→fat Γ are exact negatives; their mean 0 is not an interface result, and true Γ = 0 (same medium) has undefined phase (NaN), never a filed 0°. |
| Interfaces ranked by raw \|N₁\| − \|N₂\| gap, or gap ratios quoted as \|Γ\| ratios | Ordering by gap, not ratio (Advance 91) | Γ is a ratio, so the sum in the denominator matters. Skin→fat and muscle→bone gaps are near-equal (3.972 vs 3.935, ratio 1.01) yet \|Γ\| 0.4632 vs 0.3647 (ratio 1.27); quoting the gap ratio as the reflection ratio fails. |
| A Γ or τ quoted for blood→muscle at 5.8 GHz | Scaled/interpolated missing point | Blood at 5.8 GHz is UNAVAILABLE in the verified sources used, so its N there — and any Γ or τ built from it — is likewise UNAVAILABLE, never scaled from 2.45 GHz. |

## Resolution procedure

1. State the interface as a directed pair first: medium 1 → medium 2,
   frequency, each ε′ and σ, μr on both sides, and source. The
   η-order copy and the 2N₂ τ are correct numbers for the reverse
   direction; unequal μr disqualifies the N form outright.
2. Recompute in order: ε″ = σ/(ωε₀) with extra tan δ 0, then
   N = √ε as a whole complex number (n′ − jκ, κ ≥ 0 under
   `e^(jωt)`) on each side, then Γ = (N₁−N₂)/(N₁+N₂) and
   τ = 2N₁/(N₁+N₂). Each signature above breaks exactly one of
   these steps; a Γ near −0.82 at fat→muscle means the root itself
   was dropped.
3. Check the identities: Γ-from-N = Γ-from-η = Γ-from-Y to < 1e-12
   at μr = 1, τ = 1 + Γ, Γ reverses sign with direction while |Γ|
   and reflected power do not, and crossing power 1 − |Γ|² is the
   same in both directions. A result failing an identity names its
   error.
4. Check magnitude and phase sanity: |Γ| ≤ 1 at every passive cited
   interface; entering the higher-|N| medium puts ∠Γ near ±180°,
   entering the lower-|N| medium puts it on the 0° side — but a
   small |Γ| does not imply a near-axis phase (blood→muscle
   −31.11° at |Γ| 0.0349).
5. Confirm on the second node (Advance 90, Exercise AE): console and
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

Next queued advance: CoCalc Exercise AF grading Γ-from-refractive-
indices signatures, then assessment UNKNOWN cases — each verified
before it is called done.

# Troubleshooting case: transmission-coefficient τ error signatures (Advance 20)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation, real endpoint checks.
`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE
(no device connected; opens only when Erik connects a real, calibrated
device he owns). Blood at 5.8 GHz is `UNAVAILABLE` in the verified
sources and is never interpolated, scaled, or substituted. SAR anywhere
in this lab is a computed estimate σ|E|²/ρ from an entered E-field —
not a measurement, not compliance, and never a dose.

## Reference (correct) values — cited 2.45 GHz points only

Fat (ε′ 5.28, σ 0.11 S/m) and muscle (ε′ 52.7, σ 1.74 S/m), Moqadam &
Kazemi (2023) Table 2, computed with complex η (Advances 11 and 17):

| Direction | Γ | τ = 1 + Γ | \|τ\| | Reflected \|Γ\|² | Crossing 1 − \|Γ\|² | Poynting ratio |
|---|---|---|---|---|---|---|
| fat → muscle | −0.522414 + 0.015634j | 0.477586 + 0.015634j | 0.4778 | 27.32% | 72.68% | 72.45% |
| muscle → fat | +0.522414 − 0.015634j | 1.522414 − 0.015634j | 1.5225 | 27.32% | 72.68% | 73.06% |

Two identities diagnose almost every τ error before any other check:

- τ_forward + τ_reverse = 2 exactly (here 0.477586 + 1.522414 = 2,
  imaginary parts cancel). Reversing direction negates Γ, **not** τ.
- τ = 1 + Γ with Γ complex, so Im τ = Im Γ exactly (here +0.015634
  fat → muscle). A purely real τ from lossy points means η was
  stripped to a magnitude or made lossless upstream (Advance 14).

## Error signatures

| # | Symptom (reported) | Diagnosis | Why it is wrong / fix |
|---|---|---|---|
| 1 | muscle → fat τ = −0.477586 − 0.015634j | Negated τ: assumed reversing negates τ as it negates Γ | Sum with forward τ is 0, not 2. Correct reverse τ is 1.522414 − 0.015634j = 1 − Γ_forward. \|τ\| > 1 into higher η is a field ratio, not created power |
| 2 | fat → muscle τ = 1.522414 − 0.015634j (\|τ\| 1.5225) | Sign error: computed τ = 1 − Γ | That value is exactly the *reverse* direction's τ. If your τ equals the opposite direction's answer, the sign in 1 + Γ flipped; recheck before touching the data |
| 3 | "Transmitted power 231.80%" (muscle → fat) or "22.83%" (fat → muscle) | \|τ\|² reported as a power fraction (1.5225² = 2.3180; 0.4778² = 0.2283) | \|τ\|² is never a power fraction — η differs across the interface. Crossing power is 1 − \|Γ\|² = 72.68% both directions; the distinctly named Poynting ratio is 72.45% / 73.06%. A percentage over 100% here is the tell |
| 4 | "Transmitted power 152.25%" or "47.78%" | \|τ\| itself reported as power | Same family as #3, one squaring earlier. τ and \|τ\| are field ratios; power needs \|Γ\|² or the Poynting definition, stated by name |
| 5 | fat → muscle τ = 0.477761 (real only) | Magnitude-only η upstream: Γ = −0.522239, so τ = 1 + Γ has no imaginary part | Correct τ is 0.477586 + 0.015634j. Missing Im τ = missing Im Γ: keep η complex, ε″ = σ/(ωε₀), extra tan δ = 0 for published σ |
| 6 | "Reflected 27.32% + Poynting 72.45% = 99.76%, so 0.24% is missing/lost in the interface" (or muscle → fat summing to 100.37%) | Mixed power definitions: \|Γ\|² reflected added to the Poynting ratio, expecting exactly 100% | Both media are lossy, so incident and reflected waves are not power-orthogonal and the two definitions carry a cross term (Advance 17). Nothing is missing and nothing is gained; pick one definition — 1 − \|Γ\|² crossing (72.68%, sums to 100% with reflected) **or** the Poynting ratio — and name it. Calling 72.68% "the Poynting ratio" is the same mix in miniature (true Poynting: 72.45%, a 0.24-point gap) |
| 7 | "blood → muscle Poynting ratio 100.44% proves the interface amplifies" | Definition read as a physical gain claim | The ratio compares transmitted Poynting flux to the incident wave alone in a lossy first medium; with the cross term it can sit above 100% (reflected is still 0.12%, crossing 99.88%). It is not amplification, not a measurement, and not a dose |

## Resolution procedure

1. Recompute Γ first (Advance 14 signatures) — τ inherits every Γ error.
2. Check Im τ = Im Γ and τ_forward + τ_reverse = 2. Either failing
   localises the error to sign/direction handling, not the data.
3. State the power definition by name before quoting any percentage:
   reflected \|Γ\|², crossing 1 − \|Γ\|², or Poynting ratio. Never
   \|τ\| or \|τ\|², and never a sum across definitions.
4. If a value still disagrees, log both input sets in the lab notebook
   (Advance 3) as UNKNOWN — do not average, scale, or substitute a
   point. Blood at 5.8 GHz stays `UNAVAILABLE`.

Boundaries: authorized equipment/services only (Erik's own
GitHub/CoCalc/endpoints); no RF jamming, no intercepting
communications, no targeting, no RF transmission or tissue-exposure
instructions; sponsor amounts UNSET, nothing collected.

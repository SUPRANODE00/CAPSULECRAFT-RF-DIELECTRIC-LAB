# Transmission coefficient τ = 1 + Γ between cited tissues (Advance 17)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

## Model

Same flat interface, one frequency (2.45 GHz, Moqadam & Kazemi 2023
Table 2 points in `data/materials.json`), complex η as in
`docs/interface-reflection.md`. The E-field transmission coefficient is

τ = 1 + Γ = 2η₂/(η₁ + η₂)

τ is a **field** ratio (transmitted E at the interface ÷ incident E),
computed in `assets/calculator.js` as `tauReal` / `tauImag` /
`tauMagnitude` / `tauPhaseDeg` on `interfaceReflection(...)`; every
number below is recomputed in `tests/test_calculator.js`.

## Results (medium 1 → medium 2, 2.45 GHz)

| Interface | Γ | τ = 1 + Γ | \|τ\| | τ phase |
|---|---|---|---|---|
| Fat → muscle | −0.522414 + 0.015634j | 0.477586 + 0.015634j | 0.4778 | 1.87° |
| Muscle → fat | 0.522414 − 0.015634j | 1.522414 − 0.015634j | 1.5225 | −0.59° |
| Skin (dry) → fat | 0.462529 − 0.024200j | 1.462529 − 0.024200j | 1.4627 | −0.95° |
| Fat → skin (dry) | −0.462529 + 0.024200j | 0.537471 + 0.024200j | 0.5380 | 2.58° |
| Skin (dry) → muscle | −0.079168 − 0.009216j | 0.920832 − 0.009216j | 0.9209 | −0.57° |
| Muscle → cortical bone | 0.364654 + 0.001789j | 1.364654 + 0.001789j | 1.3647 | 0.08° |
| Blood → muscle | 0.029891 − 0.018041j | 1.029891 − 0.018041j | 1.0300 | −1.00° |
| Muscle → muscle | 0 | 1 | 1.0000 | 0.00° |

## Reading it

- **|τ| can exceed 1 without creating power.** Muscle → fat has
  |τ| 1.5225 because η₂ (fat, |η| 163.01 Ω) is much larger than η₁
  (muscle, |η| 51.16 Ω): a larger E-field in a higher-η medium carries
  comparable power. |τ|² = 2.3180 is **not** a power fraction — never
  report it as one.
- Direction does not simply negate τ. Reversing the interface negates
  Γ, so τ_reverse = 1 − Γ_forward: fat → muscle τ 0.477586 + 0.015634j
  versus muscle → fat τ 1.522414 − 0.015634j. Their |Γ| and reflected
  power (27.32%) are the same both ways; τ is not.
- Same medium both sides is the identity check: Γ = 0 exactly, τ = 1
  exactly.
- τ's phase here is small (within ±2.58°) because both η phases are
  small; it is not zero, and dropping it is the magnitude-only error
  graded in Exercise F.

## Two power definitions — do not mix them

The lab's interface power split (Advances 11–16) reports reflected
|Γ|² and crossing 1 − |Γ|² (fat ↔ muscle: 27.32% / 72.68%). That
identity is exact when medium 1 is lossless. With **both** media lossy,
the incident and reflected waves in medium 1 are not power-orthogonal,
so a transmitted ÷ incident Poynting-vector ratio,
|τ|²·Re(1/η₂)/Re(1/η₁), differs slightly. Advance 17 returns it under
its own name, `transmittedPoyntingRatio`:

| Interface | 1 − \|Γ\|² convention | Poynting ratio |
|---|---|---|
| Fat → muscle | 72.68% | 72.45% |
| Muscle → fat | 72.68% | 73.06% |
| Skin (dry) → fat | 78.55% | 79.22% |
| Blood → muscle | 99.88% | 100.44% |

The Poynting ratio can exceed 100% of the incident-alone power
(blood → muscle) because the net Poynting vector at the interface
includes the incident/reflected cross term in lossy medium 1; it is a
ratio to the incident wave alone, not a share of a conserved split.
Pick one definition per report, name it, and never add reflected
|Γ|² to the Poynting ratio expecting 100%. Prior Advances 11–16 keys
keep the 1 − |Γ|² convention; reflected-power keys are unchanged.

## Honesty gates

- Both sides must be cited points at the same frequency; a missing
  point (blood 5.8 GHz) stays UNAVAILABLE — never scaled from another
  frequency.
- τ, crossing power, and the Poynting ratio are interface model
  quantities before attenuation inside medium 2 — not a dose, not a
  measurement. No transmission, no exposure procedure, no device:
  live RF UNAVAILABLE until Erik connects a real calibrated device he
  owns.

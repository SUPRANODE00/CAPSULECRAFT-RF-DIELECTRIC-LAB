# Attenuation per wavelength α·λ from cited points (Advance 95)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never interpolated or invented. A computed SAR value, if shown, is not a
measurement, not compliance, and never a dose; no α·λ, dB/λ, remaining
field/power fraction, or skin-depth-in-wavelengths here is a dose, a safe
depth, or a shielding specification either.

## Definition

Attenuation per metre (Advance 41) mixes two things: how lossy the
material is and how short its wavelength is. Dividing that out — loss
over exactly one wavelength **in the medium**, λ = 2π/β (Advance 35) —
gives a dimensionless per-cycle loss:

    α·λ  = 2π·α/β = 2π·κ/n′ = 2π·tan(δ/2)     (Np per wavelength)
    dB/λ = 8.685889638 · α·λ                   (same field/power rate)
    field remaining after one λ = exp(−α·λ)
    power remaining after one λ = exp(−2α·λ) = (field remaining)²
    δ/λ  = β/(2π·α)                            (skin depths per wavelength, inverted)

`assets/calculator.js` `calculate(...)` now returns
`attenuationNpPerWavelength`, `attenuationDbPerWavelength`,
`fieldRemainingAfterOneWavelength`, `powerRemainingAfterOneWavelength`,
and `skinDepthInWavelengths` (Infinity when lossless, α = 0; then
α·λ = 0 and both remaining fractions are exactly 1). Because
α·λ = 2π·tan(δ/2) is a strictly increasing function of tan δ alone,
its ordering is the **tan δ ordering** (Advance 47), not the α or
dB/m ordering (Advance 41) — the wavelength in the denominator cancels
the ε′ scale that α carries. Muscle at 2.45 GHz:
α·λ = 0.7502 Np/λ, 6.52 dB/λ, field remaining 47.23%, power
remaining 22.31%, δ = 1.333 λ.

## Cited 2.45 GHz points (Moqadam & Kazemi 2023, Table 2)

| Tissue | λ (mm) | α·λ (Np/λ) | dB/λ | Field left | Power left | δ/λ |
|---|---:|---:|---:|---:|---:|---:|
| Blood | 15.84 | 0.9814 | 8.52 | 37.48% | 14.05% | 1.019 |
| Skin, dry | 19.66 | 0.8686 | 7.54 | 41.95% | 17.60% | 1.151 |
| Bone, cortical | 35.96 | 0.7765 | 6.74 | 46.00% | 21.16% | 1.288 |
| Muscle | 16.74 | 0.7502 | 6.52 | 47.23% | 22.31% | 1.333 |
| Fat, not infiltrated | 53.10 | 0.4774 | 4.15 | 62.04% | 38.49% | 2.095 |

Ordering blood > skin > bone > muscle > fat (blood/fat ratio 2.0556)
is the tan δ ordering, **not** the α ordering: skin (α = 44.18 Np/m)
passes muscle (α = 44.83 Np/m) per wavelength because skin's λ is
longer (19.66 vs 16.74 mm), and bone passes muscle the same way.
Per metre muscle attenuates more; per cycle it attenuates less —
both statements are correct, about different quantities. δ/λ nearly
reverses the ranking (fat 2.095 highest, blood 1.019 lowest: blood's
skin depth is barely one of its own wavelengths), but not exactly:
δ/λ = 1/(α·λ), so it is the exact reciprocal ordering. Field-left
and power-left rank with δ/λ; power-left is the square of field-left,
never the same number (muscle 47.23% vs 22.31%).

## Muscle sweep (cited points only)

| f | λ (mm) | α·λ (Np/λ) | dB/λ | Field left | Power left | δ/λ |
|---|---:|---:|---:|---:|---:|---:|
| 0.90 GHz | 44.28 | 1.0423 | 9.05 | 35.26% | 12.44% | 0.959 |
| 1.80 GHz | 22.59 | 0.7732 | 6.72 | 46.16% | 21.30% | 1.293 |
| 2.45 GHz | 16.74 | 0.7502 | 6.52 | 47.23% | 22.31% | 1.333 |
| 3.00 GHz | 13.75 | 0.7624 | 6.62 | 46.66% | 21.77% | 1.312 |
| 5.80 GHz | 7.33 | 0.9725 | 8.45 | 37.81% | 14.30% | 1.028 |

Non-monotonic, exactly as tan δ is (Advance 47): α·λ falls from
0.90 GHz to its lowest **cited** value at 2.45 GHz, then rises to
5.80 GHz — even though α itself rises at every cited step
(23.54 → 132.61 Np/m). "Lowest at 2.45 GHz" is a statement about
these five cited points only; nothing between or beyond them is
claimed, and no interpolation is performed. At 0.90 GHz δ/λ = 0.959
< 1: the field falls to 1/e in less than one wavelength. That is
arithmetic on the cited point, not a penetration or safety claim.

## Error signatures (muscle, 2.45 GHz; correct 0.7502 Np/λ, 6.52 dB/λ)

- Free-space λ₀ instead of λ: α·λ₀ = 5.4851 Np, 47.64 dB — high by
  exactly the slowing factor n′ = 7.3118. The single most likely slip.
- Missing 2π: α/β = κ/n′ = 0.1194 reported as Np/λ (that is
  tan(δ/2), Advance 53, not α·λ).
- tan δ in place of tan(δ/2): 2π·tan δ = 1.5220 Np/λ, 13.22 dB/λ —
  about double, the same dropped-half family as Advances 47–52.
- Half/double dB rate: 3.26 or 13.03 dB/λ (Advance 41's signatures,
  carried per wavelength; field and power share one dB rate).
- Field-left reported as power-left: 47.23% instead of 22.31%, or
  the reverse. Power is the square, always smaller here.
- Lossless λ = λ₀/√ε′ = 16.86 mm: α·λ = 0.7556, only 0.72% high —
  a near-miss, like lossless β in Advance 35; it does not separate
  from correct at two decimals (0.76 vs 0.75), so report three.
- σ filed as ε″: α·λ = 0.1037, 0.90 dB/λ. Double-counted loss
  (tan δ left on beside σ): α·λ = 1.4419, 12.52 dB/λ.
- Ranking tissues by α or dB/m and calling it per-wavelength:
  muscle above skin/bone is the tell (see ordering above).
- Scaling or interpolating a blood 5.8 GHz α·λ: blood at 5.8 GHz
  is `UNAVAILABLE`; any such number fails outright, as does calling
  field-left or δ/λ a safe depth or dose.

## Boundaries

Authorized equipment/services only (Erik's own GitHub/CoCalc/endpoints);
no RF jamming, no intercepting communications, no targeting, no RF
transmission or real tissue-exposure instructions. Live RF measurement:
UNAVAILABLE until Erik connects a real calibrated device.
`external_actions_enabled=false`. Next: CoCalc Exercise AG, attenuation
per wavelength in Python (Advance 96).

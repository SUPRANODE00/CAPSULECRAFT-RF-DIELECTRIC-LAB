# Wavelength in the medium λ = 2π/β from cited points (Advance 101)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never interpolated or invented. No λ, λ/2, λ/4, compression ratio, or
cycles-per-metre here is a dose, a safe depth, a layer thickness to build,
or a shielding specification; λ/2 and λ/4 are model lengths only, never
an exposure or construction instruction.

## Definition

β (Advance 35) already carried λ = 2π/β implicitly, and Advance 95 used
it as the per-cycle ruler. This advance makes the wavelength itself the
reported quantity, with its exact fractions and compression:

    λ        = 2π/β = λ₀/n′            (in the medium)
    λ/2, λ/4 = exact halves/quarters of that model length
    λ₀/λ     = β/k₀ = n′                (compression, Advance 53)
    1/λ      = β/(2π)                  (cycles per metre, NOT β)

`assets/calculator.js` `calculate(...)` now returns
`halfWavelengthInMediumM`, `quarterWavelengthInMediumM`,
`wavelengthCompressionRatio`, and `cyclesPerMetre` beside the existing
`wavelengthFreeSpaceM` / `wavelengthInMediumM`. λ ordering is the exact
reverse of the β / n′ ordering; cycles-per-metre ordering follows β.
Muscle at 2.45 GHz: λ = 16.74 mm, λ/2 = 8.37 mm, λ/4 = 4.18 mm,
λ₀/λ = 7.3118, 59.75 cycles/m — while β = 375.45 rad/m, larger by
exactly 2π.

## Cited 2.45 GHz points (Moqadam & Kazemi 2023, Table 2; λ₀ = 122.36 mm)

| Tissue | λ (mm) | λ/2 (mm) | λ/4 (mm) | λ₀/λ = n′ | cycles/m |
|---|---:|---:|---:|---:|---:|
| Fat, not infiltrated | 53.10 | 26.55 | 13.27 | 2.3045 | 18.83 |
| Bone, cortical | 35.96 | 17.98 | 8.99 | 3.4025 | 27.81 |
| Skin, dry | 19.66 | 9.83 | 4.91 | 6.2242 | 50.87 |
| Muscle | 16.74 | 8.37 | 4.18 | 7.3118 | 59.75 |
| Blood | 15.84 | 7.92 | 3.96 | 7.7237 | 63.12 |

Fat/blood λ ratio 3.3516 is the blood/fat n′ ratio inverted — same
number, opposite direction, as it must be since λ = λ₀/n′ at one
frequency. Muscle and skin are close in λ (16.74 vs 19.66 mm, ratio
1.1747, the β ratio) even though their α nearly ties (Advance 35):
wavelength reads ε′ scale, attenuation reads loss, and confusing the
two orderings is the recurring error this lab keeps separating.

## Muscle sweep (cited points only)

| f | λ (mm) | λ/2 (mm) | λ/4 (mm) | λ₀/λ = n′ | cycles/m |
|---|---:|---:|---:|---:|---:|
| 0.90 GHz | 44.28 | 22.14 | 11.07 | 7.5224 | 22.58 |
| 1.80 GHz | 22.59 | 11.29 | 5.65 | 7.3738 | 44.27 |
| 2.45 GHz | 16.74 | 8.37 | 4.18 | 7.3118 | 59.75 |
| 3.00 GHz | 13.75 | 6.87 | 3.44 | 7.2690 | 72.74 |
| 5.80 GHz | 7.33 | 3.67 | 1.83 | 7.0481 | 136.36 |

λ falls at every cited step, but not as 1/f exactly: n′ itself falls
7.5224 → 7.0481 across the cited points, so λ(0.90)/λ(5.80) = 6.038,
not the frequency ratio 6.444 (Advance 37's β statement, read in λ).
Statements cover these five cited points only; nothing between or
beyond them is claimed, and no interpolation is performed.

## Error signatures (muscle, 2.45 GHz; correct λ = 16.74 mm)

- Free-space λ₀ reported as λ: 122.36 mm — high by exactly n′ = 7.3118.
- Missing 2π: 1/β = 2.66 mm reported as λ (that is λ/(2π)); dually
  β = 375.45 reported as cycles/m instead of 59.75.
- Lossless λ = λ₀/√ε′ = 16.86 mm: only 0.72% high, a near-miss like
  lossless β (Advance 35) and lossless-λ α·λ (Advance 95); report
  three decimals (16.735 vs 16.856) or it does not separate.
- |N| in place of n′: λ₀/|N| = 16.62 mm, low; ε′ filed as n′:
  λ₀/ε′ = 2.32 mm, grossly low (root dropped, cf. Advance 92).
- σ filed as ε″: λ = 16.85 mm, near the lossless value; double-counted
  loss (tan δ left on beside σ): λ = 16.41 mm, low.
- λ/2 or λ/4 reported as λ: 8.37 / 4.18 mm; cycles/m inverted back to
  a length without the 2π, or mm read as m (16.74 m).
- Wrong cited point: 22.59 mm (1.80 GHz) or 13.75 mm (3.00 GHz) filed
  at 2.45 GHz. GHz-as-MHz: λ = 1.528 m.
- Scaling or interpolating a blood 5.8 GHz λ: blood at 5.8 GHz is
  `UNAVAILABLE`; any such number fails outright, as does calling λ/4
  a safe depth, dose, or build thickness.

## Boundaries

Authorized equipment/services only (Erik's own GitHub/CoCalc/endpoints);
no RF jamming, no intercepting communications, no targeting, no RF
transmission or real tissue-exposure instructions. Live RF measurement:
UNAVAILABLE until Erik connects a real calibrated device.
`external_actions_enabled=false`. Next: CoCalc Exercise AI, wavelength
in the medium in Python (Advance 102).

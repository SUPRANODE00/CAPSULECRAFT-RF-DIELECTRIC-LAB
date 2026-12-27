# CoCalc Exercise AI: wavelength in the medium in Python (Advance 102)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. No λ, λ/2, λ/4,
compression ratio, or cycles-per-metre here is a dose, a safe depth, a
layer thickness to build, or a shielding specification; λ/2 and λ/4 are
model lengths only, never an exposure or construction instruction.

## Task

Second node for Advance 101 (`docs/wavelength-in-medium.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `wavelength_free_space_m`,
`half_wavelength_in_medium_m`, `quarter_wavelength_in_medium_m`,
`wavelength_compression_ratio`, and `cycles_per_metre` beside the
existing `wavelength_in_medium_m`:

**λ = 2π/β = λ₀/n′**, λ/2 and λ/4 exact fractions of that model length,
**λ₀/λ = β/k₀ = n′** (compression), **1/λ = β/(2π)** cycles per metre —
NOT β, which is larger by exactly 2π.

The Python node must match the browser console at the same cited points
(Moqadam & Kazemi 2023 Table 2, 2.45 GHz) — the identities above,
checked to floating-point round-off in the self-check, are the test, not
a new measurement. λ ordering is the exact reverse of the β / n′
ordering; cycles-per-metre ordering follows β.

## Expected results (2.45 GHz, cited points; λ₀ = 122.36 mm)

| Tissue | λ (mm) | λ/2 (mm) | λ/4 (mm) | λ₀/λ = n′ | cycles/m |
|---|---:|---:|---:|---:|---:|
| Fat, not infiltrated | 53.10 | 26.55 | 13.27 | 2.3045 | 18.83 |
| Bone, cortical | 35.96 | 17.98 | 8.99 | 3.4025 | 27.81 |
| Skin, dry | 19.66 | 9.83 | 4.91 | 6.2242 | 50.87 |
| Muscle | 16.74 | 8.37 | 4.18 | 7.3118 | 59.75 |
| Blood | 15.84 | 7.92 | 3.96 | 7.7237 | 63.12 |

Fat/blood λ ratio 3.3516 is the blood/fat n′ ratio inverted. Muscle
sweep (cited points only): λ 44.28 (0.90 GHz) → 22.59 → 16.74
(2.45 GHz) → 13.75 → 7.33 mm (5.80 GHz); λ(0.90)/λ(5.80) = 6.038, not
the frequency ratio 6.444, because n′ itself falls 7.5224 → 7.0481
across the cited points. Nothing between or beyond the cited points is
claimed and no interpolation is performed.

## Checks that must hold

- **Free-space λ₀ reported as λ:** 122.36 mm muscle — high by exactly
  n′ = 7.3118.
- **Missing 2π:** 1/β = 2.66 mm reported as λ (that is λ/(2π)); dually
  β = 375.45 reported as cycles/m instead of 59.75.
- **Lossless λ = λ₀/√ε′:** 16.86 mm muscle, only 0.72% high — a
  near-miss; report three decimals (16.735 vs 16.856) or it does not
  separate. Lossless input (σ = 0) gives compression √ε′ (to the
  constants used).
- **|N| in place of n′:** λ₀/|N| = 16.62 mm, low; ε′ filed as n′:
  λ₀/ε′ = 2.32 mm, grossly low (root dropped).
- **λ/2 or λ/4 reported as λ:** 8.37 / 4.18 mm muscle; mm read as m
  (16.74 m) is a unit slip, not a result.
- **Wrong cited point:** 22.59 mm (1.80 GHz) or 13.75 mm (3.00 GHz)
  filed at 2.45 GHz. GHz-as-MHz: λ = 1.528 m.
- **Ranking by α:** muscle/skin λ ratio is 1.1747 (the β ratio) even
  though their α nearly ties — wavelength reads ε′ scale, attenuation
  reads loss.

## Honesty gates

- Cited points only; a missing point (blood 5.8 GHz) stays
  UNAVAILABLE — never scaled or interpolated from another frequency,
  and its λ is likewise UNAVAILABLE.
- Do not read λ, λ/2, λ/4, compression, or cycles/m as a dose,
  safe-depth, penetration claim, build thickness, or shielding
  specification.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.
  Next: assessment wavelength-in-medium ordering (Advance 103).

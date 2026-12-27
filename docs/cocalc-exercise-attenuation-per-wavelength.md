# CoCalc Exercise AG: attenuation per wavelength in Python (Advance 96)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance. α·λ here is arithmetic only — never a dose,
safe-depth, or shielding specification.

## Task

Second node for Advance 95 (`docs/attenuation-per-wavelength.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `attenuation_np_per_wavelength`,
`attenuation_db_per_wavelength`,
`field_remaining_after_one_wavelength`,
`power_remaining_after_one_wavelength`, and
`skin_depth_in_wavelengths`, where λ is the wavelength **in the
medium** (λ = 2π/β):

**α·λ = 2π·α/β = 2π·κ/n′ = 2π·tan(δ/2)** (Np/λ),
dB/λ = 8.685889638·α·λ, field remaining exp(−α·λ), power remaining
exp(−2α·λ) = (field remaining)², δ/λ = 1/(α·λ).

The Python node must match the browser console at the same cited
points (Moqadam & Kazemi 2023 Table 2, 2.45 GHz) — the identities
above, checked to floating-point round-off in the self-check, are the
test, not a new measurement. Because α·λ is a strictly increasing
function of tan δ alone, its ordering is the tan δ ordering
(Advance 47), not the α or dB/m ordering (Advance 41).

## Expected results (2.45 GHz, cited points)

| Tissue | α·λ (Np/λ) | dB/λ | Field left | Power left | δ/λ |
|---|---:|---:|---:|---:|---:|
| Blood | 0.9814 | 8.52 | 37.48% | 14.05% | 1.019 |
| Skin, dry | 0.8686 | 7.54 | 41.95% | 17.60% | 1.151 |
| Bone, cortical | 0.7765 | 6.74 | 46.00% | 21.16% | 1.288 |
| Muscle | 0.7502 | 6.52 | 47.23% | 22.31% | 1.333 |
| Fat, not infiltrated | 0.4774 | 4.15 | 62.04% | 38.49% | 2.095 |

Skin (α = 44.18 Np/m) and bone pass muscle (α = 44.83 Np/m) per
wavelength because their λ is longer — per metre muscle attenuates
more, per cycle less; both statements are correct, about different
quantities. Muscle sweep (cited points only): α·λ 1.0423 (0.90 GHz)
→ 0.7732 → 0.7502 (2.45 GHz, lowest cited) → 0.7624 → 0.9725
(5.80 GHz), non-monotonic exactly as tan δ is, even though α rises
at every cited step. Nothing between or beyond the cited points is
claimed and no interpolation is performed.

## Checks that must hold

- **Free-space λ₀ slip:** α·λ₀ muscle = 5.4851 Np, 47.64 dB — high
  by exactly the slowing factor n′ = 7.3118. The most likely error.
- **Missing 2π:** α/β = κ/n′ = 0.1194 reported as Np/λ is
  tan(δ/2) (Advance 53), not α·λ.
- **tan δ for tan(δ/2):** 2π·tan δ = 1.5220 Np/λ, 13.22 dB/λ —
  about double, the dropped-half family of Advances 47–52.
- **Field-left as power-left:** 47.23% vs 22.31% muscle; power is
  the square, always smaller here. Half/double dB rate gives
  3.26 or 13.03 dB/λ; field and power share one dB rate.
- **Lossless λ = λ₀/√ε′:** α·λ = 0.7556, only 0.72% high — a
  near-miss; report three decimals so it separates from 0.750.
- **Lossless input (σ = 0):** α·λ = 0 exactly, both remaining
  fractions exactly 1, δ/λ = `math.inf` — never a fabricated
  large number.
- **Ranking by α or dB/m:** muscle above skin/bone is the tell
  that the per-wavelength quantity was not computed.

## Honesty gates

- Cited points only; a missing point (blood 5.8 GHz) stays
  UNAVAILABLE — never scaled or interpolated from another
  frequency, and its α·λ is likewise UNAVAILABLE.
- Do not read α·λ, dB/λ, field/power remaining, or δ/λ as a dose,
  safe-depth, penetration claim, or shielding specification.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.
  Next: assessment attenuation-per-wavelength ordering (Advance 97).

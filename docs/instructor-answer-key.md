# Instructor answer key (Advance 5)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real published
data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE (no device connected).

Every value below is computed by `models/real_dielectric_lab.py` from the
cited points in `data/materials.json` — no value is invented or
interpolated. Literature reference values only: not a measurement of any
person, not medical/safety/compliance data, not exposure guidance.
Assumptions: homogeneous plane wave, isotropic, single frequency point,
published σ is effective conductivity so ε″ = σ/(ωε₀) with no extra
dielectric loss term (adding tan δ would double-count).

## Exercise A — skin-depth ordering at 2.45 GHz

Source for all five points: Moqadam & Kazemi, *Scientific Reports* (2023),
Table 2 (`moqadam-kazemi2023`).

| Tissue | ε′ | σ (S/m) | ε″ | tan_eff | α (Np/m) | Skin depth (mm) | λ medium (mm) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Blood | 58.2 | 2.54 | 18.6354 | 0.3202 | 61.95 | 16.14 | 15.84 |
| Muscle | 52.7 | 1.74 | 12.7660 | 0.2422 | 44.83 | 22.31 | 16.74 |
| Skin, dry | 38 | 1.46 | 10.7117 | 0.2819 | 44.18 | 22.63 | 19.66 |
| Bone, cortical | 11.4 | 0.39 | 2.8613 | 0.2510 | 21.59 | 46.32 | 35.96 |
| Fat, not infiltrated | 5.28 | 0.11 | 0.8070 | 0.1528 | 8.99 | 111.22 | 53.10 |

Answer: skin depth increases blood < muscle < skin (dry) < cortical bone
< fat. Explanation expected: higher effective σ (and ε″) raises α, so
1/α falls; fat's low σ and low ε′ give the smallest α and deepest skin
depth. Muscle vs dry skin is the near-tie to discuss: muscle has higher σ
but also higher ε′, and the two effects nearly cancel in α.

## Exercise B — muscle sweep, real points only

| f (GHz) | ε′ | σ (S/m) | α (Np/m) | Skin depth (mm) | λ medium (mm) | Source |
|---:|---:|---:|---:|---:|---:|---|
| 0.90 | 55.03 | 0.94 | 23.54 | 42.48 | 44.28 | gabriel1996-via-rashed2020 |
| 1.80 | 53.55 | 1.34 | 34.23 | 29.21 | 22.59 | gabriel1996-via-rashed2020 |
| 2.45 | 52.7 | 1.74 | 44.83 | 22.31 | 16.74 | moqadam-kazemi2023 |
| 3.00 | 52.06 | 2.14 | 55.46 | 18.03 | 13.75 | gabriel1996-via-rashed2020 |
| 5.80 | 48.485 | 4.962 | 132.61 | 7.54 | 7.33 | bouamra2022-ifac |

Answer: α rises and skin depth and λ-in-medium fall at every real point
as frequency rises; ε′ falls slowly while σ rises. Points only — a
student who draws a smooth curve through them must label it as a visual
guide, never as data, and must not read values off it.

## Exercise C — reproduce the console

Hand-checked reference (muscle, 2.45 GHz, ε′ 52.7, σ 1.74 S/m,
ρ 1090 kg/m³): ε″ 12.7660, α 44.83 Np/m, skin depth 22.31 mm,
λ medium 16.74 mm. Console, `notebooks/cocalc_exercises.py`, and
`models/real_dielectric_lab.py` must agree to the printed precision.
Any mismatch: record both input sets in the lab notebook; the usual
causes are an added tan δ (double-counting) or a GHz/Hz unit error.

## Honesty checks (fail conditions)

- Blood at 5.8 GHz is `UNAVAILABLE` — no verified tabulated point in the
  sources used; a 5.9 GHz value from another paper is not a 5.8 GHz
  point and must not be substituted. Never invented or interpolated.
- SAR from the console is a computed estimate from the entered E-field —
  not a measurement, not compliance.
- A connection is LIVE only on an actual successful fetch with a
  timestamp; otherwise UNAVAILABLE. Live RF stays UNAVAILABLE until Erik
  connects a real calibrated device he owns and records its calibration.
- No credentials, coordinates, or email addresses in student evidence.

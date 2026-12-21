# Dual-node exercise (Advance 6)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real published
data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE (no device connected).

Two nodes, one cited point each, same equations — the nodes must agree.
**Node A** is this lab's GitHub Pages console (`index.html`, calculator in
`assets/calculator.js`). **Node B** is CoCalc (cocalc.ai in the phone
browser, Erik signs in himself) running `notebooks/cocalc_exercises.py`, or
locally `models/real_dielectric_lab.py`. Neither node transmits anything;
both compute from the cited points in `data/materials.json` only.
Literature reference values only: not a measurement of any person, not
medical/safety/compliance data, not exposure guidance. Assumptions:
homogeneous plane wave, isotropic, single frequency point, published σ is
effective conductivity so ε″ = σ/(ωε₀) with extra tan δ = 0 (adding tan δ
would double-count loss).

## Pair 1 — high-water vs low-water tissue at 2.45 GHz

Source for both points: Moqadam & Kazemi, *Scientific Reports* (2023),
Table 2 (`moqadam-kazemi2023`); densities from Rashed et al. (2020) Table 1.

| Node input | ε′ | σ (S/m) | ρ (kg/m³) | α (Np/m) | Skin depth (mm) | λ medium (mm) | \|η\| (Ω) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Muscle | 52.7 | 1.74 | 1090 | 44.83 | 22.31 | 16.74 | 51.16 |
| Fat, not infiltrated | 5.28 | 0.11 | 911 | 8.99 | 111.22 | 53.10 | 163.01 |

Expected ratios (computed, not measured): muscle α is 4.985× fat α, so fat
skin depth is 4.985× muscle skin depth; fat λ-in-medium is 3.173× muscle.
Explain from the inputs before computing: fat's σ is ~16× lower and its ε′
~10× lower, so ε″ and α fall and 1/α and 2π/β rise.

## Pair 2 — near-tie check at 2.45 GHz

| Node input | ε′ | σ (S/m) | ρ (kg/m³) | α (Np/m) | Skin depth (mm) | λ medium (mm) | \|η\| (Ω) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Skin, dry | 38 | 1.46 | 1109 | 44.18 | 22.63 | 19.66 | 59.96 |
| Bone, cortical | 11.4 | 0.39 | 1908 | 21.59 | 46.32 | 35.96 | 109.89 |

Discussion point: dry skin's α (44.18 Np/m) nearly ties muscle's
(44.83 Np/m) despite lower σ, because its ε′ is also lower; cortical bone
sits between fat and skin on every column. Ordering claims must come from
the computed α, never from σ alone.

## Procedure

1. Node A: open the Pages console, confirm the connection panel shows LIVE
   with a fresh timestamp or honest UNAVAILABLE. Select Muscle at 2.45 GHz,
   record ε″, α, skin depth, λ-in-medium in the lab notebook
   (`docs/lab-notebook-template.md`). Repeat for fat, dry skin, cortical bone.
2. Node B: in CoCalc run `notebooks/cocalc_exercises.py` (or
   `python3 models/real_dielectric_lab.py`) and record the same four values
   for the same four cited points.
3. Compare node to node: values must agree to the printed precision
   (α/skin depth/λ to 0.01 in the units above). Compute the three Pair 1
   ratios from your recorded numbers and check them against 4.985 / 4.985 /
   3.173.
4. Any mismatch goes in the lab notebook with both input sets — that log is
   the Evidence Vault. Usual causes: extra tan δ left non-zero
   (double-counting), GHz/Hz unit error, or a point read off a sweep curve
   instead of a published point.

## Honesty checks (fail conditions)

- Blood at 5.8 GHz is `UNAVAILABLE` — no verified tabulated point in the
  sources used; never invented, interpolated, or substituted from another
  frequency. It is not used in either pair above.
- SAR from the console is a computed estimate from the entered E-field —
  not a measurement, not compliance. It is not part of this exercise.
- A connection is LIVE only on an actual successful fetch with a timestamp;
  otherwise UNAVAILABLE. Live RF stays UNAVAILABLE until Erik connects a
  real calibrated device he owns and records its calibration.
- No RF transmission, no tissue exposure, no probing of any service or
  device other than Erik's own GitHub Pages/CoCalc nodes above.
- No credentials, coordinates, or email addresses in student evidence.

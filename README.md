# CAPSULECRAFT RF Dielectric Lab

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Mobile-first joint Naval / U.S. Air Force **training** module for students and
developers using only an Android phone, GitHub, and CoCalc (cocalc.ai in the
phone browser — no separate app required).

**Mode: REAL published data + REAL computation + REAL endpoint checks.
`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE**
(no device connected — see below). Advance 2 converted this lab from
simulated/synthetic to real, per Erik's directive: do real, honest
UNAVAILABLE where a real route is not open, never fake live.

## What is real, what is UNAVAILABLE

- **Real data** — `data/materials.json`: published human-tissue relative
  permittivity ε′ and effective conductivity σ for muscle, skin (dry), fat
  (not infiltrated), blood, and cortical bone at 900 MHz, 1.8 GHz, 2.45 GHz,
  3.0 GHz, and 5.8 GHz (blood 5.8 GHz: UNAVAILABLE in the verified sources,
  not interpolated). No synthetic phantom values remain.
- **Real computation** — `assets/calculator.js`: homogeneous plane-wave
  lossy-dielectric equations computed in the visitor's browser. Published σ
  is effective conductivity, so ε″ = σ/(ωε₀). SAR = σ|E|²/ρ is a computed
  estimate from the entered E-field — not a measurement, not safety compliance.
- **Real connections** — the console fetches this site's `health.json` and
  `https://api.github.com/repos/SUPRANODE00/CAPSULECRAFT-RF-DIELECTRIC-LAB`
  in the visitor's browser and shows LIVE only on an actual successful
  response with a timestamp; otherwise UNAVAILABLE with the error.
- **UNAVAILABLE** — live RF measurement / VNA / dielectric probe / tissue
  exposure. No device is connected. That route opens only when Erik connects
  a real device he owns (e.g. NanoVNA or open-ended coaxial dielectric probe)
  and records its calibration (SOLT/probe calibration with known standards,
  date, operator) in the lab notebook.

## Data sources (verified 2026-12-20)

| Points | Source |
|---|---|
| 900 MHz, 1.8 GHz, 3.0 GHz + densities | Gabriel, Lau & Gabriel (1996) values tabulated in Rashed, Diao & Hirata, *Phys. Med. Biol.* 65 (2020) 065001, Table 1 — https://ar5iv.labs.arxiv.org/html/1911.01220 |
| 2.45 GHz | Moqadam & Kazemi, *Scientific Reports* (2023), Table 2 (PMC10319743) — https://pmc.ncbi.nlm.nih.gov/articles/PMC10319743/ |
| 5.8 GHz | Bouamra et al., *Intl. J. Electronics and Telecommunications* 68(2) (2022), Table I (IFAC-CNR tissue tool, Gabriel basis) — https://czasopisma.pan.pl/Content/123368/PDF/29-3354-Bouamra-skl-b_new.pdf?handler=pdf |
| Reference database | IT'IS Foundation Tissue Properties Database, dielectric parameters based on the Gabriel dispersion relationships — https://itis.swiss/virtual-population/tissue-properties/database/dielectric-properties |

Temperature basis: Gabriel et al.'s experimental programme reported tissue
data at 37 °C; the secondary tables do not restate temperature per point, so
37 °C is recorded as the basis, not as a per-point verified condition.
These are literature reference values — not a measurement of any person,
not medical, safety, or compliance data, and not exposure guidance.

Example real point: muscle at 2.45 GHz, ε′ 52.7, σ 1.74 S/m, ρ 1090 kg/m³
→ ε″ 12.766, α 44.83 Np/m, skin depth 22.31 mm, λ in medium 16.74 mm
(computed, hand-checked in the tests).

## Boundaries (non-negotiable)

- Erik's own authorized services and equipment only. Unknown service/device
  = stop and escalate; do not probe, bind, or transmit.
- No RF jamming. No intercepting communications. No targeting. No RF
  transmission instructions. No tissue-exposure procedure.
- No credentials, personal coordinates, or addresses in this repo. Public
  read endpoints for Erik's own repo/Pages only. Contact via GitHub Issues.
- Sponsor amounts: **UNSET** — nothing is collected here.

## What's inside

| Piece | Path |
|---|---|
| Training console (GitHub Pages) | `index.html` |
| Dielectric calculator (real computation) | `assets/calculator.js` |
| Console logic (real data load, sweep, endpoint checks) | `assets/app.js` |
| Real published tissue data + citations | `data/materials.json` |
| Real authorized-service registry | `data/service-registry.example.json` |
| Android-only step-by-step | `docs/android-only-steps.md` |
| CoCalc notebook exercises | `docs/cocalc-exercises.md`, `notebooks/cocalc_exercises.py` |
| Service lifecycle checklist | `docs/service-lifecycle.md` |
| Troubleshooting table | `docs/troubleshooting.md` |
| Assessment rubric | `docs/assessment-rubric.md` |
| Printable lab notebook + real-device intake checklist (Advance 3) | `docs/lab-notebook-template.md` |
| Instructor answer key, computed from cited points (Advance 5) | `docs/instructor-answer-key.md` |
| Dual-node exercise: console vs CoCalc on cited points (Advance 6) | `docs/dual-node-exercise.md` |
| Assessment item: dual-node ratios + honesty gate (Advance 7) | `docs/assessment-dual-node-ratios.md` |
| Troubleshooting case: dual-node mismatch signatures (Advance 8) | `docs/troubleshooting-dual-node-mismatch.md` |
| CoCalc Exercise D: grade mismatch signatures (Advance 9) | `docs/cocalc-exercise-mismatch-grading.md` |
| Assessment item: Exercise D UNKNOWN cases (Advance 10) | `docs/assessment-unknown-cases.md` |
| Interface reflection between cited tissues, complex η (Advance 11) | `docs/interface-reflection.md` |
| CoCalc Exercise E: interface Γ in Python, second node (Advance 12) | `docs/cocalc-exercise-interface-gamma.md` |
| Assessment item: interface Γ direction + power split (Advance 13) | `docs/assessment-interface-gamma.md` |
| Troubleshooting case: interface-Γ error signatures (Advance 14) | `docs/troubleshooting-interface-gamma.md` |
| CoCalc Exercise F: grade interface-Γ signatures (Advance 15) | `docs/cocalc-exercise-gamma-grading.md` |
| Assessment item: Exercise F UNKNOWN cases (Advance 16) | `docs/assessment-gamma-unknown-cases.md` |
| Transmission coefficient τ = 1 + Γ, field vs power (Advance 17) | `docs/transmission-coefficient-tau.md` |
| CoCalc Exercise G: τ + Poynting ratio in Python, second node (Advance 18) | `docs/cocalc-exercise-tau.md` |
| Assessment item: τ direction + power definitions (Advance 19) | `docs/assessment-transmission-tau.md` |
| Troubleshooting case: τ error signatures (Advance 20) | `docs/troubleshooting-transmission-tau.md` |
| CoCalc Exercise H: grade τ signatures (Advance 21) | `docs/cocalc-exercise-tau-grading.md` |
| Assessment item: Exercise H UNKNOWN cases (Advance 22) | `docs/assessment-tau-unknown-cases.md` |
| Return loss, VSWR, mismatch loss from cited Γ (Advance 23) | `docs/return-loss-vswr.md` |
| CoCalc Exercise I: return loss / VSWR / mismatch loss in Python, second node (Advance 24) | `docs/cocalc-exercise-return-loss.md` |
| Assessment item: return-loss / VSWR / mismatch-loss direction + ordering (Advance 25) | `docs/assessment-return-loss.md` |
| Troubleshooting case: return-loss / VSWR / mismatch-loss error signatures (Advance 26) | `docs/troubleshooting-return-loss.md` |
| CoCalc Exercise J: grade return-loss / VSWR / mismatch-loss signatures (Advance 27) | `docs/cocalc-exercise-return-loss-grading.md` |
| Assessment item: Exercise J UNKNOWN cases (Advance 28) | `docs/assessment-return-loss-unknown-cases.md` |
| Γ and η phase angles from the cited points (Advance 29) | `docs/gamma-eta-phase.md` |
| CoCalc Exercise K: Γ / η phase angles in Python, second node (Advance 30) | `docs/cocalc-exercise-phase.md` |
| Assessment item: Γ / η phase direction + convention (Advance 31) | `docs/assessment-phase.md` |
| Troubleshooting case: Γ / η phase error signatures (Advance 32) | `docs/troubleshooting-phase.md` |
| CoCalc Exercise L: grade Γ / η phase signatures (Advance 33) | `docs/cocalc-exercise-phase-grading.md` |
| Assessment item: Exercise L UNKNOWN cases (Advance 34) | `docs/assessment-phase-unknown-cases.md` |
| Phase constant β + phase velocity from the cited points (Advance 35) | `docs/phase-constant-velocity.md` |
| CoCalc Exercise M: β / phase velocity in Python, second node (Advance 36) | `docs/cocalc-exercise-beta-velocity.md` |
| Assessment item: β / phase-velocity ordering (Advance 37) | `docs/assessment-beta-velocity.md` |
| Troubleshooting case: β / phase-velocity error signatures (Advance 38) | `docs/troubleshooting-beta-velocity.md` |
| CoCalc Exercise N: grade β / phase-velocity signatures (Advance 39) | `docs/cocalc-exercise-beta-grading.md` |
| Assessment item: Exercise N UNKNOWN cases (Advance 40) | `docs/assessment-beta-unknown-cases.md` |
| Attenuation in dB per metre / cm / mm from cited α (Advance 41) | `docs/attenuation-db-per-metre.md` |
| CoCalc Exercise O: attenuation dB in Python, second node (Advance 42) | `docs/cocalc-exercise-attenuation-db.md` |
| Assessment item: attenuation-dB ordering (Advance 43) | `docs/assessment-attenuation-db.md` |
| Troubleshooting case: attenuation-dB error signatures (Advance 44) | `docs/troubleshooting-attenuation-db.md` |
| CoCalc Exercise P: grade attenuation-dB signatures (Advance 45) | `docs/cocalc-exercise-attenuation-grading.md` |
| Assessment item: Exercise P UNKNOWN cases (Advance 46) | `docs/assessment-attenuation-unknown-cases.md` |
| Loss tangent tan δ = ε″/ε′, loss angle + Q (Advance 47) | `docs/loss-tangent.md` |
| CoCalc Exercise Q: loss tangent in Python, second node (Advance 48) | `docs/cocalc-exercise-loss-tangent.md` |
| Assessment item: loss-tangent ordering (Advance 49) | `docs/assessment-loss-tangent.md` |
| Troubleshooting case: loss-tangent error signatures (Advance 50) | `docs/troubleshooting-loss-tangent.md` |
| CoCalc Exercise R: grade loss-tangent signatures (Advance 51) | `docs/cocalc-exercise-loss-tangent-grading.md` |
| Assessment item: Exercise R UNKNOWN cases (Advance 52) | `docs/assessment-loss-tangent-unknown-cases.md` |
| Complex refractive index N = n′ − jκ from cited points (Advance 53) | `docs/complex-refractive-index.md` |
| CoCalc Exercise S: complex refractive index in Python, second node (Advance 54) | `docs/cocalc-exercise-complex-refractive-index.md` |
| Assessment item: complex-refractive-index ordering (Advance 55) | `docs/assessment-complex-refractive-index.md` |
| Troubleshooting case: complex-refractive-index error signatures (Advance 56) | `docs/troubleshooting-complex-refractive-index.md` |
| CoCalc Exercise T: grade complex-refractive-index signatures (Advance 57) | `docs/cocalc-exercise-complex-refractive-index-grading.md` |
| Assessment item: Exercise T UNKNOWN cases (Advance 58) | `docs/assessment-complex-refractive-index-unknown-cases.md` |
| Propagation constant γ = α + jβ from cited points (Advance 59) | `docs/propagation-constant-gamma.md` |
| CoCalc Exercise U: propagation constant γ in Python, second node (Advance 60) | `docs/cocalc-exercise-propagation-constant.md` |
| Assessment item: propagation-constant ordering (Advance 61) | `docs/assessment-propagation-constant.md` |
| Troubleshooting case: propagation-constant error signatures (Advance 62) | `docs/troubleshooting-propagation-constant.md` |
| CoCalc Exercise V: grade propagation-constant signatures (Advance 63) | `docs/cocalc-exercise-propagation-constant-grading.md` |
| Assessment item: Exercise V UNKNOWN cases (Advance 64) | `docs/assessment-propagation-constant-unknown-cases.md` |
| Complex permittivity ε = ε′ − jε″ from cited points (Advance 65) | `docs/complex-permittivity.md` |
| CoCalc Exercise W: complex permittivity in Python, second node (Advance 66) | `docs/cocalc-exercise-complex-permittivity.md` |
| Assessment item: complex-permittivity ordering (Advance 67) | `docs/assessment-complex-permittivity.md` |
| Troubleshooting case: complex-permittivity error signatures (Advance 68) | `docs/troubleshooting-complex-permittivity.md` |
| CoCalc Exercise X: grade complex-permittivity signatures (Advance 69) | `docs/cocalc-exercise-complex-permittivity-grading.md` |
| Assessment item: Exercise X UNKNOWN cases (Advance 70) | `docs/assessment-complex-permittivity-unknown-cases.md` |
| Intrinsic impedance η = Re + j·Im from cited points (Advance 71) | `docs/intrinsic-impedance.md` |
| CoCalc Exercise Y: intrinsic impedance η in Python, second node (Advance 72) | `docs/cocalc-exercise-intrinsic-impedance.md` |
| Assessment item: intrinsic-impedance ordering (Advance 73) | `docs/assessment-intrinsic-impedance.md` |
| Troubleshooting case: intrinsic-impedance error signatures (Advance 74) | `docs/troubleshooting-intrinsic-impedance.md` |
| CoCalc Exercise Z: grade intrinsic-impedance signatures (Advance 75) | `docs/cocalc-exercise-intrinsic-impedance-grading.md` |
| Assessment item: Exercise Z UNKNOWN cases (Advance 76) | `docs/assessment-intrinsic-impedance-unknown-cases.md` |
| Intrinsic admittance Y = 1/η from cited points (Advance 77) | `docs/intrinsic-admittance.md` |
| CoCalc Exercise AA: intrinsic admittance Y = 1/η in Python, second node (Advance 78) | `docs/cocalc-exercise-intrinsic-admittance.md` |
| Assessment item: intrinsic-admittance ordering (Advance 79) | `docs/assessment-intrinsic-admittance.md` |
| Troubleshooting case: intrinsic-admittance error signatures (Advance 80) | `docs/troubleshooting-intrinsic-admittance.md` |
| CoCalc Exercise AB: grade intrinsic-admittance signatures (Advance 81) | `docs/cocalc-exercise-intrinsic-admittance-grading.md` |
| Assessment item: Exercise AB UNKNOWN cases (Advance 82) | `docs/assessment-intrinsic-admittance-unknown-cases.md` |
| Interface Γ from admittances Γ=(Y₁−Y₂)/(Y₁+Y₂) (Advance 83) | `docs/interface-gamma-from-admittance.md` |
| CoCalc Exercise AC: Γ from admittances in Python, second node (Advance 84) | `docs/cocalc-exercise-gamma-from-admittance.md` |
| Assessment item: Γ-from-admittances ordering (Advance 85) | `docs/assessment-gamma-from-admittance.md` |
| Troubleshooting case: Γ-from-admittances error signatures (Advance 86) | `docs/troubleshooting-gamma-from-admittance.md` |
| CoCalc Exercise AD: grade Γ-from-admittances signatures (Advance 87) | `docs/cocalc-exercise-gamma-from-admittance-grading.md` |
| Assessment item: Exercise AD UNKNOWN cases (Advance 88) | `docs/assessment-gamma-from-admittance-unknown-cases.md` |
| Interface Γ from refractive indices Γ=(N₁−N₂)/(N₁+N₂) (Advance 89) | `docs/interface-gamma-from-refractive-index.md` |
| CoCalc Exercise AE: Γ from refractive indices in Python, second node (Advance 90) | `docs/cocalc-exercise-gamma-from-refractive-index.md` |
| Assessment item: Γ-from-refractive-indices ordering (Advance 91) | `docs/assessment-gamma-from-refractive-index.md` |
| Troubleshooting case: Γ-from-refractive-indices error signatures (Advance 92) | `docs/troubleshooting-gamma-from-refractive-index.md` |
| CoCalc Exercise AF: grade Γ-from-refractive-indices signatures (Advance 93) | `docs/cocalc-exercise-gamma-from-refractive-index-grading.md` |
| Assessment item: Exercise AF UNKNOWN cases (Advance 94) | `docs/assessment-gamma-from-refractive-index-unknown-cases.md` |
| Attenuation per wavelength α·λ = 2πκ/n′ from cited points (Advance 95) | `docs/attenuation-per-wavelength.md` |
| CoCalc Exercise AG: attenuation per wavelength in Python, second node (Advance 96) | `docs/cocalc-exercise-attenuation-per-wavelength.md` |
| Assessment item: attenuation-per-wavelength ordering (Advance 97) | `docs/assessment-attenuation-per-wavelength.md` |
| Troubleshooting case: attenuation-per-wavelength error signatures (Advance 98) | `docs/troubleshooting-attenuation-per-wavelength.md` |
| CoCalc Exercise AH: grade attenuation-per-wavelength signatures (Advance 99) | `docs/cocalc-exercise-attenuation-per-wavelength-grading.md` |
| Assessment item: Exercise AH UNKNOWN cases (Advance 100) | `docs/assessment-attenuation-per-wavelength-unknown-cases.md` |
| Wavelength in the medium λ = 2π/β, λ/2, λ/4, compression (Advance 101) | `docs/wavelength-in-medium.md` |
| CoCalc Exercise AI: wavelength in the medium in Python, second node (Advance 102) | `docs/cocalc-exercise-wavelength-in-medium.md` |
| Assessment item: wavelength-in-medium ordering (Advance 103) | `docs/assessment-wavelength-in-medium.md` |
| Troubleshooting case: wavelength-in-medium error signatures (Advance 104) | `docs/troubleshooting-wavelength-in-medium.md` |
| CoCalc Exercise AJ: grade wavelength-in-medium signatures (Advance 105) | `docs/cocalc-exercise-wavelength-in-medium-grading.md` |
| Assessment item: Exercise AJ UNKNOWN cases (Advance 106) | `docs/assessment-wavelength-in-medium-unknown-cases.md` |
| Phase delay, period T, free-space wavenumber k₀ (Advance 107) | `docs/phase-delay.md` |
| CoCalc Exercise AK: phase delay in Python, second node (Advance 108) | `docs/cocalc-exercise-phase-delay.md` |
| Assessment item: phase-delay ordering (Advance 109) | `docs/assessment-phase-delay.md` |
| Troubleshooting case: phase-delay error signatures (Advance 110) | `docs/troubleshooting-phase-delay.md` |
| CoCalc Exercise AL: grade phase-delay signatures (Advance 111) | `docs/cocalc-exercise-phase-delay-grading.md` |
| Assessment item: Exercise AL UNKNOWN cases (Advance 112) | `docs/assessment-phase-delay-unknown-cases.md` |
| Charge-relaxation time τ = ε₀ε′/σ, ωτ = Q (Advance 113) | `docs/charge-relaxation-time.md` |
| CoCalc Exercise AM: charge relaxation in Python, second node (Advance 114) | `docs/cocalc-exercise-charge-relaxation.md` |
| Assessment item: charge-relaxation ordering (Advance 115) | `docs/assessment-charge-relaxation.md` |
| Troubleshooting case: charge-relaxation error signatures (Advance 116) | `docs/troubleshooting-charge-relaxation.md` |
| CoCalc Exercise AN: grade charge-relaxation signatures (Advance 117) | `docs/cocalc-exercise-charge-relaxation-grading.md` |
| Assessment item: Exercise AN UNKNOWN cases (Advance 118) | `docs/assessment-charge-relaxation-unknown-cases.md` |
| Conduction vs displacement current density, J_c/J_d = tan δ (Advance 119) | `docs/conduction-displacement-current.md` |
| CoCalc Exercise AO: conduction vs displacement current in Python, second node (Advance 120) | `docs/cocalc-exercise-conduction-displacement-current.md` |
| Assessment item: conduction-vs-displacement ordering (Advance 121) | `docs/assessment-conduction-displacement-current.md` |
| Troubleshooting case: conduction-vs-displacement error signatures (Advance 122) | `docs/troubleshooting-conduction-displacement-current.md` |
| CoCalc Exercise AP: grade conduction-vs-displacement signatures (Advance 123) | `docs/cocalc-exercise-conduction-displacement-grading.md` |
| Assessment item: Exercise AP UNKNOWN cases (Advance 124) | `docs/assessment-conduction-displacement-unknown-cases.md` |
| Complex Poynting vector, time-average power density per unit RMS E-field (Advance 125) | `docs/complex-poynting-power-density.md` |
| CoCalc Exercise AQ: complex Poynting vector in Python, second node (Advance 126) | `docs/cocalc-exercise-complex-poynting.md` |
| Python model on cited data only, JSON report (Advance 4) | `models/real_dielectric_lab.py` |
| Health / mode declaration | `health.json` |
| Calculator + real-data tests | `tests/test_calculator.js` |

## Run the tests

```bash
node tests/test_calculator.js
python3 notebooks/cocalc_exercises.py
python3 tests/test_real_dielectric_lab.py
python3 models/real_dielectric_lab.py
```

## Architecture

Zenith (objectives) → Solar (signal behaviour) → Mandala Bridge (service
lifecycle: discover → register → authenticate → bind → validate → revoke,
Erik's authorized services only) → Evidence Vault (lab notebook, test
results, calibration records).

## Advance log

See `ADVANCE_LOG.md`. A step is only called live after it is checked live;
a connection is only called LIVE after an actual successful fetch.

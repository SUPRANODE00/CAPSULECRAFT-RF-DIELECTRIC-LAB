# CAPSULECRAFT RF Dielectric Lab

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Mobile-first joint Naval / U.S. Air Force **training** module for students and
developers using only an Android phone, GitHub, and CoCalc (cocalc.ai in the
phone browser — no separate app required).

**Mode: SIMULATED. `external_actions_enabled=false`. Live RF: UNAVAILABLE.**

## Boundaries (non-negotiable)

- Laboratory datasets, simulations, and **authorized equipment only**.
- No RF jamming. No intercepting communications. No targeting.
- No real tissue exposure instructions. Phantom values here are synthetic
  teaching values, labelled SIMULATED — not measured, medical, safety, or
  compliance data.
- No credentials, endpoints, personal coordinates, or addresses in this repo.
  Contact routes through GitHub Issues on this repository.
- Sponsor amounts: **UNSET** — nothing is collected here.

## What's inside

| Piece | Path |
|---|---|
| Training console (GitHub Pages) | `index.html` |
| Dielectric calculator / simulator | `assets/calculator.js` |
| Material library (synthetic phantoms) | `data/materials.json` |
| Service registry example | `data/service-registry.example.json` |
| Android-only step-by-step | `docs/android-only-steps.md` |
| CoCalc notebook exercises | `docs/cocalc-exercises.md`, `notebooks/cocalc_exercises.py` |
| Service lifecycle checklist | `docs/service-lifecycle.md` |
| Troubleshooting table | `docs/troubleshooting.md` |
| Assessment rubric | `docs/assessment-rubric.md` |
| Health / mode declaration | `health.json` |
| Calculator tests | `tests/test_calculator.js` |

## Calculator

Inputs (SI): frequency, relative permittivity ε′, dielectric loss tangent,
conductivity σ, relative permeability, density, simulated lab E-field.
Outputs: ε″ (dielectric + conductivity parts), effective loss tangent,
attenuation (Np/m and dB/m), phase constant, skin depth, wavelength in
medium, phase velocity, intrinsic-impedance magnitude, and a **SIMULATED**
SAR-style lab estimate (`σ|E|²/ρ`) that is explicitly not a safety or
exposure value.

## Run the tests

```bash
node tests/test_calculator.js
python3 notebooks/cocalc_exercises.py
```

## Architecture (training model)

Zenith (objectives) → Solar (signal behaviour) → Mandala Bridge (service
lifecycle: discover → register → authenticate → bind → validate → revoke) →
Evidence Vault (lab notebook, test results, calibration records). Each layer
is a training construct; nothing here connects to a live system.

## References for learners

GitHub Mobile and GitHub Pages documentation, NIST Cybersecurity Framework,
FCC RF Safety guidance — read the current official versions; this module
does not replace them or your command's authorized procedures.

## Advance log

See `ADVANCE_LOG.md`. This project advances in verified increments; a step is
only called live after it is checked live.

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

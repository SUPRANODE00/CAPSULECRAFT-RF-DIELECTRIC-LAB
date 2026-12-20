# Advance log

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

- 2026-12-20 — Advance 1 (from the shared "Create RF Training Module"
  conversation): built the complete local project — training console,
  dielectric calculator/simulator with tests, synthetic material library,
  service lifecycle checklist, Android-only steps, CoCalc exercises
  (cocalc.ai in the phone browser, no separate app), troubleshooting table,
  assessment rubric, `health.json` (`SIMULATED`,
  `external_actions_enabled=false`).
- Publish state at Advance 1: repository creation + push + GitHub Pages are
  the next steps and are only claimed live after live verification.
- Queued advances: frequency-sweep chart, dual-node exercise page, printable
  lab-notebook template, instructor answer key — each verified before it is
  called done.

- 2026-12-20 — Advance 2 (REAL conversion, Erik: "do not do simulated, do
  real"): synthetic phantom library removed entirely. Real published tissue
  data with citations (Gabriel et al. 1996 via Rashed et al. 2020 at
  900 MHz/1.8/3.0 GHz; Moqadam & Kazemi 2023 at 2.45 GHz; Bouamra et al.
  2022/IFAC-CNR at 5.8 GHz; IT'IS database as reference basis) for muscle,
  skin (dry), fat (not infiltrated), blood, cortical bone; blood 5.8 GHz
  UNAVAILABLE, not interpolated. Calculator relabelled real computation
  (homogeneous plane wave; ε″ = σ/(ωε₀) for published effective σ; SAR =
  computed estimate from entered E-field, not a measurement/compliance).
  Console now loads `data/materials.json` live, renders a frequency sweep
  over real points only, and actually fetches `health.json` + the GitHub API
  repo endpoint — LIVE only on successful response with timestamp, else
  UNAVAILABLE. Service registry now lists Erik's real authorized services
  (GitHub repo/Pages, CoCalc); live RF hardware UNAVAILABLE until Erik
  connects a real calibrated device. `health.json` mode
  REAL_PUBLISHED_DATA_AND_COMPUTATION, `external_actions_enabled=false`.
  Tests updated to assert cited values + hand-checked muscle 2.45 GHz case.
- Queued advances: dual-node exercise page, printable lab-notebook template,
  instructor answer key, real-device (NanoVNA/probe) intake checklist —
  each verified before it is called done.

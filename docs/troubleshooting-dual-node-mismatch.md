# Troubleshooting case: dual-node mismatch (Advance 8)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real published
data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE (no device connected).

Worked case for the Advance 6 dual-node exercise
(`docs/dual-node-exercise.md`): Node A (Pages console) and Node B
(CoCalc / `models/real_dielectric_lab.py`) disagree on the same cited
point. Diagnose from the mismatch signature before changing anything —
the wrong-input values below are computed diagnostics showing what each
error looks like, **not** tissue data and never to be recorded as results.
Literature reference values only: not a measurement of any person, not
medical/safety/compliance data, not exposure guidance.

## Reference (correct) run — muscle, 2.45 GHz

Source: Moqadam & Kazemi, *Scientific Reports* (2023), Table 2
(`moqadam-kazemi2023`); density from Rashed et al. (2020) Table 1.
Inputs: ε′ 52.7, σ 1.74 S/m, ρ 1090 kg/m³, extra tan δ = 0,
frequency 2450000000 Hz. Published σ is effective conductivity, so
ε″ = σ/(ωε₀).

| ε″ | Effective tan δ | α (Np/m) | Skin depth (mm) | λ medium (mm) | \|η\| (Ω) |
|---:|---:|---:|---:|---:|---:|
| 12.766 | 0.2422 | 44.83 | 22.31 | 16.74 | 51.16 |

Both nodes must print these to the shown precision. If they do not,
compare ε″ first — it separates the causes below.

## Signature 1 — ε″ exactly doubled: extra tan δ double-counts loss

Symptom: one node prints ε″ 25.532, effective tan δ 0.4845,
α 87.89 Np/m (1.961× the correct α), skin depth 11.38 mm, while
λ medium barely moves (16.41 mm vs 16.74 mm).

Cause: the effective loss tangent (0.2422) was typed into the
"Extra dielectric tan δ" field on top of published σ, so ε″ gained
ε′·tan δ = 12.766 a second time. Fix: extra tan δ = 0 for every
published point in `data/materials.json`; re-run both nodes and
confirm ε″ returns to 12.766 before comparing α.

## Signature 2 — ε″ astronomically large: GHz typed as Hz/MHz

Symptom: ε″ in the thousands or larger and λ medium in metres.
Entering 2.45 MHz (2450000 Hz) instead of 2.45 GHz gives ε″ 12765.992,
α 4.09 Np/m, skin depth 244.26 mm, λ medium 1528.43 mm; entering
2.45 Hz is worse by another factor of a million in ε″, because
ε″ = σ/(ωε₀) scales as 1/f.

Cause: unit error — code takes frequency in Hz
(2.45 GHz = 2450000000). Fix: correct the frequency, not the tissue
values; ε′ and σ stay exactly as cited. A λ medium longer than the
free-space wavelength (122.36 mm at 2.45 GHz) is impossible for these
tissues and flags this error immediately.

## Signature 3 — values plausible but match no printed row: wrong point

Symptom: both nodes run cleanly, ε″ is sane, yet α matches a different
tissue or frequency (e.g. dry skin α 44.18 Np/m read as muscle), or a
value read off the sweep curve between published points.

Cause: nodes are not on the same cited point, or an interpolated
sweep reading was treated as data. Fix: re-select the identical
material + published frequency point on both nodes from
`data/materials.json`; sweep curves are display only. Blood at
5.8 GHz is `UNAVAILABLE` — a node showing a value there is inventing
data: stop, log it, do not use it.

## Resolution procedure

1. Record both nodes' full input sets (material, frequency Hz, ε′,
   σ, extra tan δ, ρ) and ε″/α/skin depth/λ in the lab notebook
   (`docs/lab-notebook-template.md`) — that log is the Evidence Vault.
2. Match the signature above; change only the diagnosed input.
3. Re-run both nodes; agreement to printed precision closes the case.
   Still disagreeing with identical inputs = stale page or stale
   notebook copy: hard-refresh Node A, re-copy Node B files, re-run.
4. Never average the two nodes, never pick the "nicer" number, and
   never edit a cited value to force agreement.

## Honesty checks (fail conditions)

- Blood at 5.8 GHz is `UNAVAILABLE` — never invented, interpolated,
  or substituted from another frequency.
- SAR from the console is a computed estimate from the entered
  E-field — not a measurement, not compliance. It is not part of
  this case.
- A connection is LIVE only on an actual successful fetch with a
  timestamp; otherwise UNAVAILABLE. Live RF stays UNAVAILABLE until
  Erik connects a real calibrated device he owns and records its
  calibration.
- No RF transmission, no tissue exposure, no probing of any service
  or device other than Erik's own GitHub Pages/CoCalc nodes.
- No credentials, coordinates, or email addresses in student evidence.

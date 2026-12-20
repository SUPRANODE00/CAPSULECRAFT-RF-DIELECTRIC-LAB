# Android-only step-by-step

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — SIMULATED training.

You need: an Android phone, a GitHub account, and a browser. CoCalc runs at
cocalc.ai in the phone browser; there is no separate CoCalc app step.

1. **Open the console.** Open this repo's GitHub Pages site in Chrome. Confirm
   the header reads `SIMULATED · external_actions_enabled=false`.
2. **Run the calculator.** Pick Phantom B values (ε′ 52, tan δ 0.2,
   σ 1.5 S/m, 2.45 GHz). Record ε″, effective loss tangent, skin depth, and
   wavelength in medium in your lab notes.
3. **Change one variable.** Raise frequency to 5 GHz, nothing else. Note which
   outputs moved and which did not. That is your first troubleshooting habit:
   one variable at a time.
4. **Fork on GitHub Mobile.** Fork the repo, edit `data/materials.json` in the
   mobile editor, add your own synthetic phantom, commit. Never commit a real
   endpoint, credential, coordinate, or measured value you are not authorized
   to publish.
5. **CoCalc exercise.** Sign in at cocalc.ai in the browser, open a Python
   notebook, paste `notebooks/cocalc_exercises.py`, run it, compare its table
   with the console calculator. They must agree; if not, log the discrepancy
   (see `troubleshooting.md`).
6. **Service lifecycle drill.** Walk `service-lifecycle.md` against the
   example registry. Every step is a checklist on paper/screen — nothing
   connects to a real service in this module.
7. **Assess.** Score yourself with `assessment-rubric.md`. File questions as
   GitHub Issues on this repository.

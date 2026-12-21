# CoCalc notebook exercises

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real published data, real computation.

CoCalc is used at **cocalc.ai in the phone browser** (Erik signs in himself;
no separate Android app is required, no credentials in this repo).

1. Open cocalc.ai in Chrome on Android, sign in, open/create a project.
2. Create a Python notebook (or a `.py` file) and paste
   `notebooks/cocalc_exercises.py`. It is standard-library only and carries
   the same real published points as `data/materials.json`, with citations.
3. Run it. It prints ε″, effective loss tangent, α, skin depth, and wavelength
   in medium for each real point, and self-checks muscle at 2.45 GHz against
   the hand-checked values.
4. Exercise A: compare skin depth ordering across tissues at 2.45 GHz and
   explain it from σ and ε′ before looking at the output.
5. Exercise B: use the sweep output to describe how α and skin depth change
   from 900 MHz to 5.8 GHz for muscle. Points only — no interpolation.
6. Exercise C: reproduce one console result exactly. Any mismatch goes in
   your lab notebook with both input sets — that log is the Evidence Vault.
7. Exercise D (Advance 9): grade that mismatch by signature with
   `grade_mismatch(...)` — see
   `docs/cocalc-exercise-mismatch-grading.md`. UNKNOWN means log both
   input sets, never force a diagnosis.
8. Exercise E (Advance 12): recompute interface Γ in Python with
   `interface_reflection(...)` — see
   `docs/cocalc-exercise-interface-gamma.md`. Fat→muscle at 2.45 GHz
   must match the browser node: |Γ| 0.5226, 27.32% reflected.
9. Exercise F (Advance 15): grade an interface-Γ report by signature
   with `grade_gamma(...)` — see
   `docs/cocalc-exercise-gamma-grading.md`. UNKNOWN means log both
   input sets, never force a diagnosis.
10. Exercise G (Advance 18): recompute τ = 1 + Γ and the transmitted
    Poynting ratio in Python with `interface_reflection(...)` — see
    `docs/cocalc-exercise-tau.md`. Fat→muscle τ 0.477586 + 0.015634j;
    muscle→fat |τ| 1.5225 is a field ratio, never a power fraction.
11. Exercise H (Advance 21): grade a τ report by signature with
    `grade_tau(...)` — see `docs/cocalc-exercise-tau-grading.md`.
    UNKNOWN means log both input sets, never force a diagnosis.

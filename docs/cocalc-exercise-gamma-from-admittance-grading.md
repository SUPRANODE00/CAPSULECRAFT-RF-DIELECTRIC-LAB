# CoCalc Exercise AD: grade Γ-from-admittances signatures (Advance 87)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not graded here. Γ here is
arithmetic only — never a dose or safe-depth.

Grade a reported (Re Γ, Im Γ, reflected %, ∠Γ°) quadruple for cited
fat→muscle at 2.45 GHz (Moqadam & Kazemi 2023 Table 2 in
`data/materials.json`), Γ = (Y₁−Y₂)/(Y₁+Y₂), `e^(jωt)`, with
`grade_gamma_from_admittance(...)` in `notebooks/cocalc_exercises.py`.
Correct: **−0.522414 + j0.015634**, reflected **27.32%**, ∠Γ
**178.29°**. The 15 signatures are the Advance 86 troubleshooting
values recomputed from the cited points:

| Signature | Re Γ | Im Γ | Reflected % | ∠Γ° |
|---|---|---|---|---|
| CORRECT | −0.522414 | +0.015634 | 27.32 | 178.29 |
| ETA_ORDER_COPY | +0.522414 | −0.015634 | 27.32 | −1.71 |
| MAGNITUDE_Y_ONLY | −0.522239 | 0 | 27.27 | 180 |
| G_ONLY | −0.520711 | 0 | 27.11 | 180 |
| B_ONLY | −0.665859 | 0 | 44.34 | 180 |
| LOSSLESS | −0.519148 | 0 | 26.95 | 180 |
| SIGMA_AS_EPS_PP | −0.519211 | +0.002223 | 26.96 | 179.75 |
| CONJUGATED | −0.522414 | −0.015634 | 27.32 | −178.29 |
| ATAN_QUADRANT_LOSS | −0.522414 | +0.015634 | 27.32 | −1.71 |
| RADIANS_AS_DEGREES | −0.522414 | +0.015634 | 27.32 | 3.1117 |
| RECIPROCAL_SUM_DIFFERENCE | −1.912476 | −0.057234 | 366.08 | −178.29 |
| FIELD_AS_POWER | −0.522414 | +0.015634 | 52.26 | 178.29 |
| TAU_AS_GAMMA | +0.477586 | +0.015634 | 22.83 | 1.87 |
| DIRECTION_AVERAGED | 0 | 0 | 0 | 0 |
| WRONG_INTERFACE_BLOOD_MUSCLE | +0.029891 | −0.018041 | 0.12 | −31.11 |

Absolute tolerances on every field: parts ±0.0005, reflected
±0.05 percentage points, phase ±0.05°. Rounding (−0.522, +0.016,
27.3, 178.3) still grades CORRECT. The on-axis near cluster —
|Y|-only −0.522239, G-only −0.520711, lossless −0.519148,
σ-as-ε″ −0.519211 + j0.002223 — separates on Re/Im Γ at these
tolerances; widening parts tolerance merges it and is not allowed.

ATAN_QUADRANT_LOSS, RADIANS_AS_DEGREES and FIELD_AS_POWER keep the
correct pair with one wrong derived field; every other signature
carries the reflected %/phase its filed pair implies. So a wrong
pair beside correct derived fields (η-order pair at 178.29°), an
averaged quadruple, a near-miss, or a NaN field grades
`UNKNOWN_LOG_BOTH_INPUT_SETS`: log both input sets, never force a
diagnosis, never average directions or conventions.

Honesty gates: a scaled blood 5.8 GHz Γ is fabricated —
UNAVAILABLE, never graded. No Γ, reflected %, or ∠Γ here is a dose,
a safe depth, a shielding or device specification, or exposure
guidance. No transmission, no exposure procedure, no device: live
RF UNAVAILABLE until Erik connects a real calibrated device he owns.

Next queued advance: assessment Exercise AD UNKNOWN cases — each
verified before it is called done.

# CoCalc Exercise AB: grade intrinsic-admittance signatures (Advance 81)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not graded here. SAR
anywhere in this lab is a computed estimate from an entered E-field
— not a measurement, not compliance, never a dose, and this page is
not exposure guidance.

Reference case (Advances 77–80): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ 12.766, η 50.80 + j6.07 Ω. Correct under `e^(jωt)`,
μr = 1: Y = 1/η = **19.41 − j2.32 mS**, |Y| **19.55 mS**,
∠Y **−6.81°**. Grade a reported (G mS, B mS, |Y| mS, ∠Y) quadruple
with `grade_intrinsic_admittance(...)` in
`notebooks/cocalc_exercises.py`. Every signature is a wrong-method
diagnostic recomputed from that cited point (Advance 80), not data;
|Y| and ∠Y in a wrong-pair signature are the ones the filed pair
implies, so a wrong pair beside the correct |Y| is mixed and stays
UNKNOWN (scalar-sum, difference, dropped-half, and radians
signatures excepted: correct pair, wrong derived field).
Tolerances are absolute: parts and |Y| ±0.05 mS, ∠Y ±0.05°, except a
signature field under 0.5 mS (tan δ-as-ε″ B −0.04 mS) uses
±0.005 mS so a zero B cannot grade as tan δ-as-ε″.

## Signatures

| Label | G mS | B mS | \|Y\| mS | ∠Y |
|---|---|---|---|---|
| CORRECT | 19.41 | −2.32 | 19.55 | −6.81° |
| SCALAR_SUM_MAGNITUDE | 19.41 | −2.32 | 17.09 | −6.81° |
| DIFFERENCE_MAGNITUDE | 19.41 | −2.32 | 21.73 | −6.81° |
| RECIPROCAL_PARTS | 19.69 | +164.88 | 166.05 | +83.19° |
| MAGNITUDE_ONLY | 19.55 | 0 | 19.55 | 0° |
| LOSSLESS | 19.27 | 0 | 19.27 | 0° |
| SIGMA_AS_EPS_PP | 19.27 | −0.32 | 19.27 | −0.95° |
| TAN_DELTA_AS_EPS_PP | 19.27 | −0.04 | 19.27 | −0.13° |
| DOUBLE_COUNT | 19.80 | −4.54 | 20.31 | −12.92° |
| PARTS_SWAPPED | 15.36 | −12.09 | 19.55 | −38.19° |
| DROPPED_HALF_PHASE | 19.41 | −2.32 | 19.55 | −13.62° |
| PHASE_SIGN_FLIPPED | 19.41 | +2.32 | 19.55 | +6.81° |
| RADIANS_AS_DEGREES | 19.41 | −2.32 | 19.55 | −0.1188° |
| MISSING_ROOT | 139.89 | −33.89 | 143.93 | −13.62° |
| ETA_AS_Y | 50.80 | +6.07 | 51.16 | +6.81° |
| GHZ_AS_MHZ | 212.51 | −211.63 | 299.92 | −44.88° |
| WRONG_POINT_1_8GHZ | 19.57 | −2.41 | 19.72 | −7.02° |
| WRONG_POINT_3GHZ | 19.29 | −2.34 | 19.44 | −6.92° |

RECIPROCAL_PARTS is the termwise reciprocal 1/Re(η) + j/Im(η):
19.69 + j164.88 mS. Correct G = Re(η)/|η|² and B = −Im(η)/|η|² —
reciprocate the whole complex η, never its parts. The full
quadruple separates the near-miss cluster near 19.27 mS:
MAGNITUDE_ONLY (19.55, 0, 0°) from LOSSLESS (19.27, 0, 0°) on
G/|Y|, from TAN_DELTA_AS_EPS_PP (19.27, −0.04, −0.13°) on B/phase,
and from SIGMA_AS_EPS_PP (19.27, −0.32, −0.95°) on B/phase though
|Y| agrees to printed precision; PARTS_SWAPPED shares |Y| 19.55 mS
with CORRECT but ∠Y −38.19°; PHASE_SIGN_FLIPPED and ETA_AS_Y share
+6.81° only in phase (19.55 mS vs 51.16 in ohms); DROPPED_HALF_PHASE
and MISSING_ROOT share −13.62° only in phase. Rounding
(19.4, −2.3, 19.5, −6.8°) grades CORRECT. A mixed quadruple
(scalar-sum |Y| 17.09 mS beside swapped parts), an averaged
CORRECT/LOSSLESS quadruple (19.34, −1.16, 19.41, −3.40°), a
near-miss, a zero report at −6.81°, or a `nan` field returns
`UNKNOWN_LOG_BOTH_INPUT_SETS`: log both input sets, never force a
diagnosis, never average the nodes.

## Honesty gates

- A scaled or interpolated blood 5.8 GHz Y is fabricated —
  UNAVAILABLE, never graded, never filled in to complete a table.
- No Y, G, B, |Y|, or ∠Y here is a dose, a safe depth, a shielding
  or device specification, or exposure guidance. No transmission, no
  exposure procedure, no device: live RF UNAVAILABLE until Erik
  connects a real calibrated device he owns.

Next queued advance: assessment intrinsic-admittance UNKNOWN cases,
then a verified blood 5.8 GHz point if an authoritative tabulated
source is found — each verified before it is called done.

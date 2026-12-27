# CoCalc Exercise AA: intrinsic admittance Y = 1/η in Python (Advance 78)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Task

Second node for Advance 77 (`docs/intrinsic-admittance.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `intrinsic_admittance_real_s` (G),
`intrinsic_admittance_imag_s` (B), `intrinsic_admittance_magnitude_s`
(|Y| = 1/|η|), and `intrinsic_admittance_phase_deg`
(= −∠η = ∠ε/2) for Y = 1/η = G + jB, μr = 1, under e^(jωt), matching
the browser console at the same cited points (reported in mS below).
G ≥ 0 and B ≤ 0 for passive loss; lossless input (σ = 0) gives
Y = 19.27 + j0 mS for muscle ε′ = 52.7 and phase exactly 0°.

Three identities check any row: Y·η = 1 exactly, Y = N/η₀
(Exercise S), and ∠Y = −∠η = ∠ε/2 (Exercises Y and W). For muscle at
2.45 GHz, ∠η = +6.81° and ∠ε = −13.62°, so ∠Y = −6.81° both ways.
Under the opposite e^(−jωt) convention Y conjugates (B and ∠Y negate)
while |Y| is unchanged — state the convention with any reported phase;
never average −6.81° with +6.81° into a fabricated 0°. G is **not** the
published conductivity σ: muscle G = 19.41 mS, σ = 1.74 S/m.

## Expected results (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

| Tissue | Y = G + jB (mS) | \|Y\| (mS) | ∠Y |
|---|---|---:|---:|
| Blood | 20.50 − j3.20 | 20.75 | −8.88° |
| Muscle | 19.41 − j2.32 | 19.55 | −6.81° |
| Skin, dry | 16.52 − j2.28 | 16.68 | −7.87° |
| Bone, cortical | 9.03 − j1.12 | 9.10 | −7.04° |
| Fat, not infiltrated | 6.12 − j0.46 | 6.13 | −4.35° |

The self-check recomputes that |Y| ordering (blood > muscle > skin >
bone > fat; blood/fat ratio 3.3825) is the exact reverse of the |η|
ordering in Advance 71, because |Y| = 1/|η|, while |∠Y| follows tan δ
instead (blood > skin > bone > muscle > fat): bone and muscle swap
places between the two rankings. |B| alone ranks skin (2.28 mS) just
below muscle (2.32 mS) despite skin's larger |∠Y| — it is neither |Y|
nor ∠Y. Also |B|/G = κ/n′ = 0.1194 for muscle, not tan δ (0.2422).

## Checks that must hold

- **17.09 mS** for muscle is the scalar sum G + B, **21.73 mS** is
  G − B; neither is |Y| 19.55 mS. Y is complex — its parts are never
  added or subtracted as scalars.
- **1/Re(η) = 19.69 mS as G** reciprocates one part only; correct
  G = Re(η)/|η|² = 19.41 mS. **Lossless √ε′/η₀ = 19.27 + j0 mS**
  understates |Y| by 0.28 mS and drops the phase; **magnitude-only
  19.55 + j0 mS** keeps |Y| but drops ∠Y −6.81°.
- **σ filed as ε″** (ε = 52.70 − j1.74) gives Y = 19.27 − j0.32 mS,
  ∠Y −0.95° — the near-lossless look-alike. ε″ = σ/(ωε₀) = 12.766,
  not σ itself. Double-counted loss (ε″ = 25.532) gives
  Y = 19.80 − j4.54 mS, |Y| 20.31 mS, ∠Y −12.92°; for published σ the
  tan δ input stays 0.
- **+6.81° / B positive** with parts as above is the opposite time
  convention or a dropped minus in 1/(a + jb); |Y| agrees, every
  derived phase then disagrees in sign.
- Muscle cited sweep: |Y| 20.24 → 19.72 → 19.55 → 19.44 → 18.93 mS
  falls at every cited step; ∠Y −9.42° → −7.02° → −6.81° → −6.92° →
  −8.80° is non-monotonic, smallest magnitude at 2.45 GHz among the
  cited points only. Nothing between rows is interpolated.

## Honesty gates

- Y, G, B, |Y|, and ∠Y are model quantities at one cited frequency
  point — never a dose, a safe depth, a shielding specification, not
  a measurement, and not a heating, safety, antenna, or transmitter
  specification. G is not σ.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency; its Y is likewise UNAVAILABLE.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

Next queued advance: assessment intrinsic-admittance ordering, then
troubleshooting — each verified before it is called done.

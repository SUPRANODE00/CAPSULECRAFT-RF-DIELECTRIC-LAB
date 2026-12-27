# Intrinsic admittance Y = 1/η from cited points (Advance 77)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never interpolated or invented. A computed SAR value, if shown, is not a
measurement, not compliance, and never a dose; no Y, G, B, |Y|, or phase
here is a dose, a safe depth, or a shielding specification either.

## Definition

Under the `e^(jωt)` convention used throughout this lab, the intrinsic
admittance of the homogeneous plane-wave model at one cited frequency
point is the reciprocal of Advance 71's intrinsic impedance:

    Y = 1/η = G + jB        (S; reported below in mS)
    G =  Re(η)/|η|²  ≥ 0
    B = −Im(η)/|η|²  ≤ 0   (exactly 0 only when ε″ = 0)
    |Y| = 1/|η|,   ∠Y = −∠η = ∠ε/2

`assets/calculator.js` `calculate(...)` now returns
`intrinsicAdmittanceRealS` (G), `intrinsicAdmittanceImagS` (B),
`intrinsicAdmittanceMagnitudeS` (|Y|), and
`intrinsicAdmittancePhaseDeg` (∠Y), and the console shows the full
Y = G + jB in mS, not |Y| alone. The parts are never added as scalars,
and G is **not** the published conductivity σ: muscle at 2.45 GHz has
σ = 1.74 S/m but G = 19.41 mS. Identities (μr = 1): Y = N/η₀
(Advance 53, so Y·η = 1 exactly), Y = γ/(jωμ) (Advance 59), and
Re(Y) = Re(1/η) is the same factor Advance 17 used in the transmitted
Poynting ratio. Under the opposite `e^(−jωt)` convention Y conjugates
(B and ∠Y negate) while |Y| is unchanged — state the convention with
any reported phase. Muscle at 2.45 GHz:
Y = 19.41 − j2.32 mS, |Y| 19.55 mS, ∠Y −6.81°.

## Cited 2.45 GHz points (Moqadam & Kazemi 2023, Table 2)

| Tissue | Y = G + jB (mS) | \|Y\| (mS) | ∠Y |
|---|---|---:|---:|
| Blood | 20.50 − j3.20 | 20.75 | −8.88° |
| Muscle | 19.41 − j2.32 | 19.55 | −6.81° |
| Skin, dry | 16.52 − j2.28 | 16.68 | −7.87° |
| Bone, cortical | 9.03 − j1.12 | 9.10 | −7.04° |
| Fat, not infiltrated | 6.12 − j0.46 | 6.13 | −4.35° |

|Y| ordering (blood > muscle > skin > bone > fat; blood/fat ratio
3.3825) is the exact reverse of the |η| ordering in Advance 71,
because |Y| = 1/|η| — fat, highest in |η|, is lowest in |Y|. But |∠Y|
follows tan δ instead (blood > skin > bone > muscle > fat): bone and
muscle swap places between the two rankings, exactly as in
Advances 49, 65, and 73. Note |B| alone ranks blood highest
(3.20 mS) and skin (2.28 mS) just below muscle (2.32 mS) despite
skin's larger |∠Y| — |B| is neither |Y| nor ∠Y. Also |B|/G =
tan(∠η) = κ/n′ (0.1194 for muscle, Advance 53), not tan δ (0.2422).

## Muscle sweep (cited points only)

| f | Y = G + jB (mS) | \|Y\| (mS) | ∠Y |
|---|---|---:|---:|
| 0.90 GHz | 19.97 − j3.31 | 20.24 | −9.42° |
| 1.80 GHz | 19.57 − j2.41 | 19.72 | −7.02° |
| 2.45 GHz | 19.41 − j2.32 | 19.55 | −6.81° |
| 3.00 GHz | 19.29 − j2.34 | 19.44 | −6.92° |
| 5.80 GHz | 18.71 − j2.90 | 18.93 | −8.80° |

G and |Y| fall at every cited step (mirror of |η| rising), but |B|
and |∠Y| are non-monotonic — smallest at 2.45 GHz among the cited
points, mirroring the tan δ minimum there (Advance 47). Do not
interpolate Y between cited points and do not extend the sweep to
blood at 5.8 GHz, which stays `UNAVAILABLE`.

## Error signatures (muscle, 2.45 GHz)

- **Scalar sum G + B = 17.09 mS** or **difference G − B = 21.73 mS**:
  Y is complex; neither is |Y| 19.55 mS, G, or B.
- **1/Re(η) = 19.69 mS as G**: reciprocating one part only. Correct
  G = Re(η)/|η|² = 19.41 mS; 1/Im(η) = 164.88 mS is not B either.
- **Magnitude-only Y = 19.55 + j0 mS**: drops ∠Y −6.81° entirely,
  the reciprocal of Advance 71's magnitude-only η.
- **Lossless Y = √ε′/η₀ = 19.27 + j0 mS**: understates |Y| by
  0.28 mS and also drops the phase. Close to correct |Y|, still a
  different model.
- **σ filed as ε″** (ε = 52.70 − j1.74): Y = 19.27 − j0.32 mS,
  |Y| 19.27 mS, ∠Y −0.95° — the near-lossless look-alike.
  ε″ = σ/(ωε₀) = 12.766, not σ itself.
- **Double-counted loss** (tan δ left non-zero on top of published σ,
  ε″ = 25.532): Y = 19.80 − j4.54 mS, |Y| 20.31 mS, ∠Y −12.92°.
  For published σ the tan δ input stays 0.
- **Sign-flipped B / phase +6.81°** (Y = 19.41 + j2.32 mS): opposite
  time convention or a dropped minus in 1/(a + jb). |Y| agrees;
  every derived phase then disagrees in sign.
- **G reported as σ** (19.41 mS read as conductivity, or σ = 1.74 S/m
  read as G): different quantities, different units in practice —
  G is a wave admittance of the model, σ is the published material
  input.
- **GHz entered as MHz** (2.45 MHz): Y = 212.51 − j211.63 mS,
  |Y| 299.92 mS, ∠Y −44.88° — a conductor-like −45° phase no cited
  tissue point has.
- **Wrong cited point**: 1.80 GHz gives 19.57 − j2.41 mS,
  |Y| 19.72 mS, ∠Y −7.02°; 3.00 GHz gives 19.29 − j2.34 mS,
  |Y| 19.44 mS, ∠Y −6.92°. Close to the 2.45 GHz row, still a
  different point.

Next queued advance: CoCalc Exercise AA, intrinsic admittance in
Python (second node), then assessment ordering — each verified
before it is called done.

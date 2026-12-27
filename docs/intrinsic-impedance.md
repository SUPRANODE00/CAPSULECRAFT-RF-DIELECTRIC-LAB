# Intrinsic impedance η from cited points (Advance 71)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never interpolated or invented. A computed SAR value, if shown, is not a
measurement, not compliance, and never a dose; no η, |η|, or phase here
is a dose, a safe depth, or a shielding specification either.

## Definition

Under the `e^(jωt)` convention used throughout this lab, the intrinsic
(wave) impedance of the homogeneous plane-wave model at one cited
frequency point is

    η = √( μ / (ε₀·ε) ) = η₀·√μr / √ε        (Ω)
    ε = ε′ − jε″,   ε″ = σ/(ωε₀)   (published effective σ, tan δ input 0)
    |η| = η₀·√μr / √|ε|
    ∠η = +½·atan2(ε″, ε′) = −∠ε/2 = (loss angle)/2

with η₀ = √(μ₀/ε₀) = 376.73 Ω and μr = 1 at every cited point.
`assets/calculator.js` `calculate(...)` already returned
`intrinsicImpedanceMagnitudeOhm` (= |η|); it now also returns
`intrinsicImpedanceRealOhm`, `intrinsicImpedanceImagOhm`, and
`intrinsicImpedancePhaseDeg`, and the console shows the full
η = Re + j·Im, not |η| alone. ∠η is ≥ 0 for passive loss and exactly
0 only when ε″ = 0. The parts are never added as scalars. Under the
opposite `e^(−jωt)` convention η conjugates and its phase negates,
while |η| is unchanged — state the convention with any reported phase.

Identities tying the earlier advances together (μr = 1): η·N = η₀
(Advance 53), η = jωμ/γ (Advance 59, so ∠η = 90° − ∠γ), and η is the
same complex quantity `interfaceReflection(...)` already used for Γ
(Advances 11 and 29) — the single-medium calculator and the interface
calculator now report it identically. Muscle at 2.45 GHz:
η = 50.80 + j6.07 Ω, |η| 51.16 Ω, ∠η +6.81°.

## Cited 2.45 GHz points (Moqadam & Kazemi 2023, Table 2)

| Tissue | η = Re + j·Im (Ω) | \|η\| (Ω) | ∠η |
|---|---|---:|---:|
| Fat, not infiltrated | 162.54 + j12.35 | 163.01 | +4.35° |
| Bone, cortical | 109.06 + j13.48 | 109.89 | +7.04° |
| Skin, dry | 59.39 + j8.21 | 59.96 | +7.87° |
| Muscle | 50.80 + j6.07 | 51.16 | +6.81° |
| Blood | 47.61 + j7.44 | 48.19 | +8.88° |

|η| ordering (fat > bone > skin > muscle > blood; fat/blood ratio
3.3825, fat/muscle 3.186) is the exact reverse of the |ε| ordering in
Advance 65, because |η| ∝ 1/√|ε|. But ∠η follows tan δ instead
(blood > skin > bone > muscle > fat): bone and muscle swap places
between the two rankings, exactly as in Advances 49 and 65. Ranking
tissues by |η| as if it were loss, or by ∠η as if it were impedance
magnitude, inverts that pair. Note Im(η) alone ranks bone highest
(13.48 Ω) — it is neither |η| nor ∠η.

## Muscle sweep (cited points only)

| f | η = Re + j·Im (Ω) | \|η\| (Ω) | ∠η |
|---|---|---:|---:|
| 0.90 GHz | 48.74 + j8.09 | 49.41 | +9.42° |
| 1.80 GHz | 50.33 + j6.19 | 50.71 | +7.02° |
| 2.45 GHz | 50.80 + j6.07 | 51.16 | +6.81° |
| 3.00 GHz | 51.08 + j6.20 | 51.45 | +6.92° |
| 5.80 GHz | 52.20 + j8.08 | 52.82 | +8.80° |

Re(η) and |η| rise at every cited step (ε′ falls), but Im(η) and ∠η
are non-monotonic — smallest at 2.45 GHz among the cited points,
mirroring the tan δ minimum there (Advance 47). Do not interpolate η
between cited points and do not extend the sweep to blood at 5.8 GHz,
which stays `UNAVAILABLE`.

## Error signatures (muscle, 2.45 GHz)

- **Scalar sum Re + Im = 56.86 Ω** or **difference 44.73 Ω**: η is
  complex; neither is |η| 51.16 Ω, Re(η), or Im(η).
- **Magnitude-only η = 51.16 + j0 Ω**: drops ∠η +6.81° entirely. Γ at
  an interface then loses its small imaginary part (Advance 14:
  fat→muscle Γ −0.5222 real-only vs −0.5224 + j0.0156 complex).
- **Lossless η₀/√ε′ = 51.90 + j0 Ω**: overstates |η| by 0.73 Ω and
  also drops the phase. Close to correct |η|, still a different model.
- **σ filed as ε″** (ε = 52.70 − j1.74): η = 51.87 + j0.86 Ω,
  |η| 51.88 Ω, ∠η +0.95° — the near-lossless look-alike behind the
  σ-as-ε″ signatures in Advances 56, 62, 64, and 68.
  ε″ = σ/(ωε₀) = 12.766, not σ itself.
- **Double-counted loss** (tan δ left non-zero on top of published σ,
  ε″ = 25.532): η = 47.98 + j11.01 Ω, |η| 49.23 Ω, ∠η +12.92°.
  For published σ the tan δ input stays 0.
- **η₀/ε′ = 7.15 Ω** or **η₀/|ε| = 6.95 Ω**: missing square root.
  η₀/√|ε| = 51.16 Ω is |η|; the un-rooted forms are an order of
  magnitude low and are not impedances of this model.
- **Sign-flipped phase −6.81°** with Re + j·Im parts as above:
  opposite time convention or a dropped minus. |η| agrees; every
  derived phase (Γ, γ) then disagrees in sign.
- **GHz entered as MHz** (2.45 MHz): η = 2.36 + j2.35 Ω, |η| 3.33 Ω,
  ∠η +44.88° — a conductor-like 45° phase no cited tissue point has.
- **Wrong cited point**: 1.80 GHz gives 50.33 + j6.19 Ω, |η| 50.71 Ω,
  ∠η +7.02°; 3.00 GHz gives 51.08 + j6.20 Ω, |η| 51.45 Ω,
  ∠η +6.92°. Close to the 2.45 GHz row, still a different point.

Next queued advance: CoCalc Exercise Y, intrinsic impedance in Python
(second node), then assessment ordering — each verified before it is
called done.

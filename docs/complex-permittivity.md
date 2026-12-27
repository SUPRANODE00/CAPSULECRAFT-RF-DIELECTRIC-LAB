# Complex permittivity ε = ε′ − jε″ from cited points (Advance 65)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never interpolated or invented. A computed SAR value, if shown, is not a
measurement, not compliance, and never a dose; no ε, |ε|, or phase here
is a dose, a safe depth, or a shielding specification either.

## Definition

Under the `e^(jωt)` convention used throughout this lab, the relative
complex permittivity at one cited frequency point is

    ε = ε′ − jε″        (dimensionless, relative to ε₀)
    ε″ = σ/(ωε₀)         (published effective σ, tan δ input left 0)
    |ε| = √(ε′² + ε″²)
    ∠ε = −atan2(ε″, ε′) = −(loss angle)   (Advance 47)

`assets/calculator.js` `calculate(...)` already returned
`relativePermittivityPrime` (= ε′) and
`relativePermittivityDoublePrime` (= ε″); it now also returns
`complexPermittivityMagnitude` (= |ε|) and
`complexPermittivityPhaseDeg` (= ∠ε, negative for passive loss, exactly
0 only when ε″ = 0). The parts are never added as scalars. Under the
opposite `e^(−jωt)` convention ε conjugates to ε′ + jε″ and its phase
negates, while ε′, ε″, and |ε| are unchanged — state the convention
with any reported phase. Absolute permittivity is ε₀·ε; for muscle at
2.45 GHz |ε₀ε| = 4.801×10⁻¹⁰ F/m, a unit conversion, not a new datum.

Identities tying the earlier advances together (μr = 1 at every cited
point): N² = ε (Advance 53, n′² − κ² = ε′, 2n′κ = ε″),
∠η = −∠ε/2 (Advance 29), and ∠γ = 90° + ∠ε/2 (Advance 59). Muscle at
2.45 GHz: ∠ε = −13.62°, so ∠η = +6.81° and ∠γ = +83.19°.

## Cited 2.45 GHz points (Moqadam & Kazemi 2023, Table 2)

| Tissue | ε = ε′ − jε″ | \|ε\| | ∠ε |
|---|---|---:|---:|
| Blood | 58.20 − j18.635 | 61.11 | −17.75° |
| Muscle | 52.70 − j12.766 | 54.22 | −13.62° |
| Skin, dry | 38.00 − j10.712 | 39.48 | −15.74° |
| Bone, cortical | 11.40 − j2.861 | 11.75 | −14.09° |
| Fat, not infiltrated | 5.28 − j0.807 | 5.34 | −8.69° |

|ε| and ε″ both follow the ε′ ordering
(blood > muscle > skin > bone > fat; blood/fat |ε| ratio 11.44), but
|∠ε| follows tan δ instead (blood > skin > bone > muscle > fat):
bone and muscle swap places between the two rankings, exactly as in
Advance 49. Ranking tissues by |ε| as if it were loss, or by |∠ε| as
if it were permittivity, inverts that pair.

## Muscle sweep (cited points only)

| f | ε = ε′ − jε″ | \|ε\| | ∠ε |
|---|---|---:|---:|
| 0.90 GHz | 55.03 − j18.774 | 58.14 | −18.84° |
| 1.80 GHz | 53.55 − j13.381 | 55.20 | −14.03° |
| 2.45 GHz | 52.70 − j12.766 | 54.22 | −13.62° |
| 3.00 GHz | 52.06 − j12.822 | 53.62 | −13.84° |
| 5.80 GHz | 48.485 − j15.378 | 50.87 | −17.60° |

ε′ and |ε| fall at every cited step, but ε″ and |∠ε| are
non-monotonic — smallest at 2.45 GHz among the cited points, mirroring
the tan δ minimum there (Advance 47). Do not interpolate ε between
cited points and do not extend the sweep to blood at 5.8 GHz, which
stays `UNAVAILABLE`.

## Error signatures (muscle, 2.45 GHz)

- **Scalar sum ε′ + ε″ = 65.47** or **difference 39.93**: ε is
  complex; neither is |ε| 54.22, ε′, or ε″.
- **|ε| 54.22 reported as ε′**: overstates ε′ by 1.52 and then
  double-counts loss again downstream (α, β, η, N, γ all shift).
- **σ filed as ε″** (52.70 − j1.74): |ε| 52.73, ∠ε −1.89° — the
  near-lossless look-alike behind the σ-as-ε″ signatures in Advances
  56, 62, and 64. ε″ = σ/(ωε₀) = 12.766, not σ itself.
- **Double-counted loss** (tan δ left non-zero on top of published σ,
  ε″ = 25.532): |ε| 58.56, ∠ε −25.85°. For published σ the tan δ
  input stays 0.
- **Sign-flipped phase +13.62°** with ε′ − jε″ parts: opposite time
  convention or a dropped minus. Magnitudes agree; every derived
  phase (η, Γ, γ) then disagrees in sign.
- **GHz entered as MHz** (2.45 MHz): ε″ = 12765.99, |ε| 12766.10,
  ∠ε −89.76° — a conductor-like phase no cited tissue point has.
- **Wrong cited point**: 1.80 GHz gives 53.55 − j13.381, |ε| 55.20,
  ∠ε −14.03°; 3.00 GHz gives 52.06 − j12.822, |ε| 53.62,
  ∠ε −13.84°. Close to the 2.45 GHz row, still a different point.

Next queued advance: CoCalc Exercise W, complex permittivity in
Python (second node), then assessment ordering — each verified before
it is called done.

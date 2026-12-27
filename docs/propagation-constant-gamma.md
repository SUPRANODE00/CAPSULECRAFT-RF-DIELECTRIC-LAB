# Propagation constant γ = α + jβ from cited points (Advance 59)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never interpolated or invented. A computed SAR value, if shown, is not a
measurement, not compliance, and never a dose; no γ, |γ|, or phase here
is a dose, a safe depth, or a shielding specification either.

## Definition

For a forward homogeneous plane wave written `exp(-γz)` under the
`e^(jωt)` convention used throughout this lab (ε = ε′ − jε″):

    γ = α + jβ        [α in Np/m, β in rad/m, γ in 1/m]
    γ = j·k₀·N        (N = n′ − jκ, Advance 53)
    γ² = −ω²·μ·ε₀·(ε′ − jε″)

`assets/calculator.js` `calculate(...)` now returns
`propagationConstantReal` (= α), `propagationConstantImag` (= β),
`propagationConstantMagnitudePerM` (= √(α²+β²)), and
`propagationConstantPhaseDeg` (= atan2(β, α)). The real part attenuates
(`exp(−αz)` field factor), the imaginary part advances phase
(`exp(−jβz)`); they are never added as scalars. Under the opposite
`e^(−jωt)` convention γ conjugates to α − jβ and its phase negates,
while α, β, and |γ| are unchanged — state the convention with any
reported phase.

## Cited 2.45 GHz points (Moqadam & Kazemi 2023, Table 2)

| Tissue | γ = α + jβ (1/m) | \|γ\| (1/m) | ∠γ |
|---|---|---:|---:|
| Blood | 61.95 + j396.60 | 401.41 | +81.12° |
| Muscle | 44.83 + j375.45 | 378.11 | +83.19° |
| Skin, dry | 44.18 + j319.60 | 322.64 | +82.13° |
| Bone, cortical | 21.59 + j174.71 | 176.04 | +82.96° |
| Fat, not infiltrated | 8.99 + j118.33 | 118.67 | +85.65° |

|γ| follows β ordering (blood > muscle > skin > bone > fat) because
β ≫ α at every cited point. ∠γ does the opposite of the η phase
(Advance 29): ∠γ = 90° − ∠η exactly, since α/β = κ/n′ = tan(∠η).
Fat, the least lossy cited tissue, sits closest to the imaginary axis
(+85.65°); blood, the lossiest by tan δ, sits farthest (+81.12°).
Ranking tissues by ∠γ as if it were loss inverts the answer.

Worked muscle check: γ² = (44.83 + j375.45)² =
−138950.82 + j33659.30 1/m², matching −ω²με₀(52.7 − j12.766).
Per millimetre of model travel the field factor is
exp(−γ·0.001): magnitude exp(−0.04483) = 0.9562 with 21.51° phase
advance (Advance 35) — model arithmetic on a homogeneous medium, not a
measured depth profile.

## Muscle sweep (cited points only)

| f | γ (1/m) | \|γ\| | ∠γ |
|---|---|---:|---:|
| 0.90 GHz | 23.54 + j141.89 | 143.83 | +80.58° |
| 1.80 GHz | 34.23 + j278.18 | 280.28 | +82.98° |
| 2.45 GHz | 44.83 + j375.45 | 378.11 | +83.19° |
| 3.00 GHz | 55.46 + j457.04 | 460.39 | +83.08° |
| 5.80 GHz | 132.61 + j856.76 | 866.96 | +81.20° |

|γ| rises at every cited step, but ∠γ is non-monotonic — highest at
2.45 GHz among the cited points, mirroring the tan δ minimum there
(Advance 47). Do not interpolate ∠γ between cited points and do not
extend the sweep to blood at 5.8 GHz, which stays `UNAVAILABLE`.

## Error signatures (muscle, 2.45 GHz)

- **Scalar sum α+β = 420.27** or **β−α = 330.62**: γ is complex;
  neither is |γ| 378.11, α, or β.
- **|γ| 378.11 reported as α** (or as β 375.45): |γ| exceeds β by
  2.67 and α by 333.29; attenuation uses α alone.
- **Swapped parts 375.45 + j44.83**: same |γ|, phase +6.81° — that is
  ∠η, not ∠γ. A phase near 7° at a cited tissue point means the parts
  were swapped or atan(α/β) was taken instead of atan2(β, α).
- **Lossless γ = j372.76** (α dropped, β = k₀√ε′): phase exactly
  +90°, |γ| low by 5.35. Near-miss, still wrong.
- **Sign-flipped phase −83.19°** with α, β positive: opposite time
  convention, or a backward wave. Magnitudes agree; label it, do not
  average +83.19° and −83.19° into a fabricated 0°.
- **γ = 0 phase**: only when α = β = 0, which no cited point is;
  never report ∠γ = 0° for a lossy cited tissue.

Next queued advance: CoCalc Exercise U, propagation constant γ in
Python as the second node.

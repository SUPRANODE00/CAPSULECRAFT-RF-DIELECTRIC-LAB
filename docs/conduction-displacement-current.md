# Conduction vs displacement current density (Advance 119)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never interpolated or invented. No current density here is a measured
current, a dose, a safe depth, or an exposure instruction; it is model
arithmetic on a cited point only — never a dose.

## Definition

Charge relaxation (Advance 113) compared the two current mechanisms
through τ. This advance states them directly. Per unit E-field
(values at |E| = 1 V/m, so A/m² per V/m), under e^(jωt):

    J_c        = σ_eff            (in phase with E)
    J_d        = ωε₀ε′            (90° ahead of E, the j term)
    J          = J_c + j·J_d,  |J| = ωε₀|ε|
    J_c / J_d  = ε″/ε′ = tan δ    (exactly, Advance 47)
    J_d / J_c  = Q = ωτ           (exactly, Advance 113)
    phase(J/E) = atan2(J_d, J_c) = 90° − loss angle

where σ_eff = ωε₀ε″ is the total effective conductivity behind ε″
(for the cited points, the published σ with extra tan δ = 0).
`assets/calculator.js` `calculate(...)` now returns
`conductionCurrentDensityPerUnitEField`,
`displacementCurrentDensityPerUnitEField`,
`totalCurrentDensityMagnitudePerUnitEField`,
`conductionToDisplacementRatio`, `displacementToConductionRatio`, and
`totalCurrentPhaseDeg`. Muscle at 2.45 GHz: J_c = 1.7400,
J_d = 7.1830, |J| = 7.3907 A/m² per V/m, J_c/J_d = 0.2422,
phase = 76.3830° (= 90° − 13.6170° loss angle).

At every cited point J_d > J_c (tan δ < 1, Q > 1): displacement
current dominates the phasor magnitude, while only J_c dissipates —
J_d is reactive and averages zero power over a cycle. A large |J|
therefore does not mean large heating; the dissipative part is J_c
alone, and SAR still needs an entered E-field (never a dose claim
here). Lossless (ε″ = 0): J_c = 0, J_c/J_d = 0, J_d/J_c = Infinity,
phase exactly 90°, never a fabricated finite ratio.

## Cited 2.45 GHz points (Moqadam & Kazemi 2023, Table 2; per unit E-field)

| Tissue | ε′ | σ (S/m) | J_c | J_d | \|J\| | J_c/J_d = tan δ | phase(J/E) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Blood | 58.20 | 2.54 | 2.5400 | 7.9326 | 8.3294 | 0.3202 | 72.2451° |
| Muscle | 52.70 | 1.74 | 1.7400 | 7.1830 | 7.3907 | 0.2422 | 76.3830° |
| Skin, dry | 38.00 | 1.46 | 1.4600 | 5.1794 | 5.3812 | 0.2819 | 74.2576° |
| Bone, cortical | 11.40 | 0.39 | 0.3900 | 1.5538 | 1.6020 | 0.2510 | 75.9101° |
| Fat, not infiltrated | 5.28 | 0.11 | 0.1100 | 0.7197 | 0.7280 | 0.1528 | 81.3096° |

|J| ordering (blood > muscle > skin > bone > fat) is the |ε|
ordering, not the α ordering and not the tan δ ordering: bone's
ratio 0.2510 passes muscle's 0.2422 while its |J| stays far below.
Phase ordering is the exact reverse of the loss-angle ordering —
fat closest to the lossless 90° at 81.3096°, blood furthest at
72.2451°. Blood/fat |J| ratio 11.4415; muscle/skin J_d ratio 1.3868.
Density does not enter any of these quantities — a table where J
changes with ρ is wrong by construction.

## Muscle sweep (cited points only, per unit E-field)

| f | ε′ | σ (S/m) | J_c | J_d | \|J\| | J_c/J_d | phase(J/E) |
|---|---:|---:|---:|---:|---:|---:|---:|
| 0.90 GHz | 55.03 | 0.94 | 0.9400 | 2.7553 | 2.9112 | 0.3412 | 71.1624° |
| 1.80 GHz | 53.55 | 1.34 | 1.3400 | 5.3624 | 5.5273 | 0.2499 | 75.9698° |
| 2.45 GHz | 52.70 | 1.74 | 1.7400 | 7.1830 | 7.3907 | 0.2422 | 76.3830° |
| 3.00 GHz | 52.06 | 2.14 | 2.1400 | 8.6887 | 8.9483 | 0.2463 | 76.1636° |
| 5.80 GHz | 48.485 | 4.962 | 4.9620 | 15.6446 | 16.4126 | 0.3172 | 72.4025° |

J_c, J_d, and |J| all rise monotonically across the cited points
because ω rises faster than ε′ falls; but the ratio J_c/J_d is
non-monotonic, lowest at 2.45 GHz among the cited points (0.2422),
tracking the tan δ minimum (Advance 47) — so phase(J/E) peaks there
at 76.3830°. Statements cover these five cited points only; nothing
between or beyond them is claimed, and no interpolation is performed.

## Error signatures (muscle, 2.45 GHz; correct J_c = 1.7400, J_d = 7.1830, |J| = 7.3907)

- Scalar sum filed as |J|: J_c + J_d = 8.9230 — the two components
  are 90° apart, so |J| is the hypotenuse 7.3907, never the sum.
- Difference filed as |J|: J_d − J_c = 5.4430, same phasor error.
- ε′ dropped from J_d, ωε₀ filed: 0.1363 — low by exactly ε′ = 52.7.
- ε″ in place of ε′ in J_d: ωε₀ε″ = 1.7400, which is exactly J_c —
  the conduction value wearing displacement's name; ratio collapses
  to 1.0000 and phase to 45°.
- |ε| in place of ε′ in J_d: ωε₀|ε| = 7.3907, which is exactly |J|
  itself — a near-miss that separates only on the ratio/phase pair.
- √ε′ in place of ε′: J_d = 0.9895, grossly low.
- Phase swapped, atan2(J_c, J_d): 13.6170°, which is the loss angle
  itself, not phase(J/E) = 76.3830°; the pair sums to 90°.
- Ratio inverted: J_d/J_c = 4.1282 filed as J_c/J_d — that is Q,
  and it would falsely claim conduction dominance.
- Double-counted loss (extra tan δ on published σ): J_c doubles to
  3.4800 and the ratio to 0.4845, while J_d does not move.
- GHz-as-MHz: J_c does not move (σ has no f in it), but J_d collapses
  1000× to 0.0072 and the ratio explodes 1000× — the pair separates it.
- Claiming displacement dominance means no dissipation, or that |J|
  is a heating/dose figure: J_c alone dissipates, and any dose or
  safe-depth reading fails outright — it is never a dose.
- Scaling or interpolating a blood 5.8 GHz current density: blood at
  5.8 GHz is `UNAVAILABLE`; any such number fails outright.

## Boundaries

Authorized equipment/services only (Erik's own GitHub/CoCalc/endpoints);
no RF jamming, no intercepting communications, no targeting, no RF
transmission or real tissue-exposure instructions. Live RF measurement:
UNAVAILABLE until Erik connects a real calibrated device.
`external_actions_enabled=false`. Next: CoCalc Exercise AO, conduction
vs displacement current in Python (Advance 120).

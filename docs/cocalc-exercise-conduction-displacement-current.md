# CoCalc Exercise AO: conduction vs displacement current in Python (Advance 120)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. No current
density here is a measured current, a dose, a safe depth, or an
exposure instruction; it is model arithmetic on a cited point only,
never a dose.

## Task

Second node for Advance 119 (`docs/conduction-displacement-current.md`):
run `notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns
`conduction_current_density_per_unit_e_field`,
`displacement_current_density_per_unit_e_field`,
`total_current_density_magnitude_per_unit_e_field`,
`conduction_to_displacement_ratio`,
`displacement_to_conduction_ratio`, and `total_current_phase_deg`.
Per unit E-field (values at |E| = 1 V/m, so A/m² per V/m), e^(jωt):

    J_c        = ωε₀ε″ = σ_eff    (in phase with E)
    J_d        = ωε₀ε′            (90° ahead of E, the j term)
    J          = J_c + j·J_d,  |J| = ωε₀|ε|
    J_c / J_d  = ε″/ε′ = tan δ    (exactly, Advance 47)
    J_d / J_c  = Q = ωτ           (exactly, Advances 113–114)
    phase(J/E) = atan2(J_d, J_c) = 90° − loss angle

The Python node must match the browser console at the same cited
points (Moqadam & Kazemi 2023 Table 2, 2.45 GHz) — the identities
J_c/J_d = tan δ, J_d/J_c = Q, and phase(J/E) + loss angle = 90°,
checked to floating-point round-off in the self-check, are the test,
not a new measurement. At every cited point J_d > J_c (tan δ < 1):
displacement dominates the phasor magnitude, while only J_c
dissipates — J_d is reactive and averages zero power over a cycle, so
a large |J| does not mean large heating. Lossless (σ = 0): J_c = 0,
J_c/J_d = 0, J_d/J_c = `math.inf`, phase exactly 90°, never a
fabricated finite ratio.

## Expected results (2.45 GHz, cited points; per unit E-field)

| Tissue | ε′ | σ (S/m) | J_c | J_d | \|J\| | J_c/J_d = tan δ | phase(J/E) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Blood | 58.20 | 2.54 | 2.5400 | 7.9326 | 8.3294 | 0.3202 | 72.2451° |
| Muscle | 52.70 | 1.74 | 1.7400 | 7.1830 | 7.3907 | 0.2422 | 76.3830° |
| Skin, dry | 38.00 | 1.46 | 1.4600 | 5.1794 | 5.3812 | 0.2819 | 74.2576° |
| Bone, cortical | 11.40 | 0.39 | 0.3900 | 1.5538 | 1.6020 | 0.2510 | 75.9101° |
| Fat, not infiltrated | 5.28 | 0.11 | 0.1100 | 0.7197 | 0.7280 | 0.1528 | 81.3096° |

|J| ordering (blood > muscle > skin > bone > fat) is the |ε|
ordering, not the α ordering and not the tan δ ordering: bone's ratio
0.2510 passes muscle's 0.2422 while its |J| stays far below. Phase
ordering is the exact reverse of the loss-angle ordering — fat closest
to the lossless 90° at 81.3096°, blood furthest at 72.2451°. Blood/fat
|J| ratio 11.4415. Density does not enter any of these quantities — a
table where J changes with ρ is wrong by construction. Muscle sweep
(cited points only): J_c, J_d, and |J| rise monotonically
0.90 → 5.80 GHz (J_d 2.7553 → 15.6446, |J| 2.9112 → 16.4126) because
ω rises faster than ε′ falls, but J_c/J_d is non-monotonic, lowest at
2.45 GHz among the cited points (0.2422), so phase(J/E) peaks there at
76.3830°. Nothing between or beyond the cited points is claimed and
no interpolation is performed.

## Checks that must hold

- **Scalar sum filed as |J|:** J_c + J_d = 8.9230 muscle — the
  components are 90° apart, so |J| is the hypotenuse 7.3907.
- **Difference filed as |J|:** J_d − J_c = 5.4430, same phasor error.
- **ε′ dropped from J_d, ωε₀ filed:** 0.1363 — low by exactly
  ε′ = 52.7.
- **ε″ in place of ε′ in J_d:** ωε₀ε″ = 1.7400, exactly J_c; ratio
  collapses to 1.0000 and phase to 45°.
- **|ε| in place of ε′ in J_d:** ωε₀|ε| = 7.3907, exactly |J| itself —
  separates only on the ratio/phase pair.
- **Phase swapped, atan2(J_c, J_d):** 13.6170°, the loss angle itself,
  not phase(J/E) = 76.3830°; the pair sums to 90°.
- **Ratio inverted:** J_d/J_c = 4.1282 filed as J_c/J_d is Q, and
  would falsely claim conduction dominance.
- **Double-counted loss** (extra tan δ on published σ): J_c doubles to
  3.4800 and the ratio to 0.4845, while J_d does not move.
- **GHz-as-MHz:** J_c does not move (σ has no f in it), but J_d
  collapses 1000× to 0.0072 and the ratio explodes 1000× to 242.2389 —
  the pair separates it.
- **Displacement dominance read as no dissipation, or |J| as a
  heating/dose figure:** J_c alone dissipates; any dose or safe-depth
  reading fails outright — it is never a dose.

## Honesty gates

- Cited points only; a missing point (blood 5.8 GHz) stays
  UNAVAILABLE — never scaled or interpolated from another frequency,
  and its current density is likewise UNAVAILABLE.
- Do not read J_c, J_d, |J|, or phase(J/E) as a dose, safe-depth,
  penetration claim, build thickness, or shielding specification.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.
  Next: assessment conduction-vs-displacement ordering (Advance 121).

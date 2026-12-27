# CoCalc Exercise AK: phase delay in Python (Advance 108)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. No phase
delay, period, or k₀ here is a dose, a safe depth, a signal-arrival
time, or an exposure instruction; it is model arithmetic on a cited
point only, never a dose.

## Task

Second node for Advance 107 (`docs/phase-delay.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `free_space_wavenumber_rad_per_m`,
`period_s`, `phase_delay_per_metre_s`, `phase_delay_per_mm_s`,
`phase_delay_per_wavelength_s`, and
`phase_delay_free_space_per_metre_s`:

    k₀        = ω/c = 2π/λ₀            (free-space wavenumber, rad/m)
    T         = 1/f                    (period, s)
    τ_phase   = 1/vp = β/ω = n′/c      (phase delay per metre, s/m)
    τ_phase,λ = λ/vp = T               (one wavelength takes one period)

The Python node must match the browser console at the same cited points
(Moqadam & Kazemi 2023 Table 2, 2.45 GHz) — the identities β = n′·k₀,
α = κ·k₀, λ/vp = T, and delay ratio to free space = n′, checked to
floating-point round-off in the self-check, are the test, not a new
measurement. Phase-delay ordering is the n′ / β ordering, the exact
reverse of the λ ordering (Advance 101); k₀ and T are the same for
every tissue at one frequency.

Phase delay is not group delay. Group velocity / group delay needs
dβ/dω across frequency and stays UNAVAILABLE from a single cited
point; a finite difference between cited points is never quoted as a
real group delay, and no pulse, signal, or information arrival time
is claimed anywhere here.

## Expected results (2.45 GHz, cited points; k₀ = 51.3482 rad/m, T = 0.4082 ns for every row)

| Tissue | n′ | vp (Mm/s) | phase delay (ns/m) | ps/mm | λ/vp (ns) |
|---|---:|---:|---:|---:|---:|
| Blood | 7.7237 | 38.81 | 25.7634 | 25.7634 | 0.4082 |
| Muscle | 7.3118 | 41.00 | 24.3895 | 24.3895 | 0.4082 |
| Skin, dry | 6.2242 | 48.17 | 20.7616 | 20.7616 | 0.4082 |
| Bone, cortical | 3.4025 | 88.11 | 11.3494 | 11.3494 | 0.4082 |
| Fat, not infiltrated | 2.3045 | 130.09 | 7.6869 | 7.6869 | 0.4082 |
| Free space (reference) | 1.0000 | 299.79 | 3.3356 | 3.3356 | 0.4082 |

Blood/muscle delay ratio 1.0563, blood/fat 3.3516. The ns/m and
ps/mm columns carry identical digits (1 ns/m = 1 ps/mm); reading one
as the other is a 1000× unit error that the digits hide. Muscle sweep
(cited points only): k₀ 18.8626 → 121.5590 rad/m and T 1.1111 →
0.1724 ns across 0.90 → 5.80 GHz, but phase delay falls only
25.0922 → 23.5098 ns/m (ratio 1.0673), because it reads n′/c and n′
itself falls 7.5224 → 7.0481. Nothing between or beyond the cited
points is claimed and no interpolation is performed.

## Checks that must hold

- **Free-space delay reported as the medium delay:** 3.3356 ns/m
  muscle — low by exactly n′ = 7.3118.
- **Lossless delay √ε′/c:** 24.2150 ns/m muscle, only 0.72% low — a
  near-miss; σ filed as ε″ gives 24.2183 ns/m beside it, separate on
  α, not on delay. Lossless input (σ = 0) gives delay √ε′/c and
  α = 0.
- **|N| in place of n′:** 24.5627 ns/m, high; ε′ filed as n′:
  175.7883 ns/m, grossly high (root dropped); double-counted loss:
  24.8790 ns/m, high.
- **Period slips:** 1/ω = 0.0650 ns filed as T (low by 2π), or
  2π/f = 2.5646 ns filed as T (high by 2π); λ/vp reported as
  anything but 0.4082 ns at 2.45 GHz, or T varying by tissue.
- **β filed as k₀** (375.45 rad/m) or k₀ filed as β (51.3482 rad/m);
  cycles/m 59.75 filed as k₀. β = n′·k₀ separates all three.
- **Unit slips:** 24.3895 read as ps/m or ns/mm (1000× either way),
  or delay per cm 243.89 ps/cm filed as ns/m.
- **Group delay / signal-arrival claims** from one cited point, or a
  finite-difference dβ/dω between cited points quoted as real:
  UNAVAILABLE, fails outright.

## Honesty gates

- Cited points only; a missing point (blood 5.8 GHz) stays
  UNAVAILABLE — never scaled or interpolated from another frequency,
  and its phase delay is likewise UNAVAILABLE.
- Do not read phase delay, T, or k₀ as a dose, safe-depth,
  penetration claim, build thickness, or shielding specification.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.
  Next: assessment phase-delay ordering (Advance 109).

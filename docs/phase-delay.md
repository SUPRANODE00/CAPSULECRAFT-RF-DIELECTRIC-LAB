# Phase delay, period, and free-space wavenumber k₀ (Advance 107)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never interpolated or invented. No phase delay here is a dose, a safe
depth, a signal-arrival time, or an exposure instruction; it is model
arithmetic on a cited point only.

## Definition

β and vp (Advance 35) and λ (Advance 101) already carried the timing
implicitly. This advance reports it directly, with the free-space
reference quantities beside it:

    k₀        = ω/c = 2π/λ₀            (free-space wavenumber, rad/m)
    T         = 1/f                    (period, s)
    τ_phase   = 1/vp = β/ω = n′/c      (phase delay per metre, s/m)
    τ_phase,λ = λ/vp = T               (one wavelength takes one period)

`assets/calculator.js` `calculate(...)` now returns
`freeSpaceWavenumberRadPerM`, `periodS`, `phaseDelayPerMetreS`,
`phaseDelayPerMmS`, `phaseDelayPerWavelengthS`, and
`phaseDelayFreeSpacePerMetreS` (= 1/c = 3.3356 ns/m). Identities that
must hold at every cited point: β = n′·k₀, α = κ·k₀, and
λ/vp = T exactly — the wavelength shrinks in the medium, the period
does not. Muscle at 2.45 GHz: k₀ = 51.3482 rad/m, T = 0.4082 ns,
phase delay 24.3895 ns/m (= 24.3895 ps/mm, the same digits), against
3.3356 ns/m in free space — slower by exactly n′ = 7.3118.

Phase delay is not group delay. Group velocity / group delay needs
dβ/dω across frequency and stays UNAVAILABLE from a single cited
point (Advance 35); a finite difference between cited points is never
quoted as a real group delay, and no pulse, signal, or information
arrival time is claimed anywhere here.

## Cited 2.45 GHz points (Moqadam & Kazemi 2023, Table 2; k₀ = 51.3482 rad/m, T = 0.4082 ns for every row)

| Tissue | n′ | vp (Mm/s) | phase delay (ns/m) | ps/mm | λ/vp (ns) |
|---|---:|---:|---:|---:|---:|
| Blood | 7.7237 | 38.81 | 25.7634 | 25.7634 | 0.4082 |
| Muscle | 7.3118 | 41.00 | 24.3895 | 24.3895 | 0.4082 |
| Skin, dry | 6.2242 | 48.17 | 20.7616 | 20.7616 | 0.4082 |
| Bone, cortical | 3.4025 | 88.11 | 11.3494 | 11.3494 | 0.4082 |
| Fat, not infiltrated | 2.3045 | 130.09 | 7.6869 | 7.6869 | 0.4082 |
| Free space (reference) | 1.0000 | 299.79 | 3.3356 | 3.3356 | 0.4082 |

Phase-delay ordering is the n′ / β ordering (blood highest), the exact
reverse of the λ ordering (Advance 101): blood/muscle delay ratio
1.0563, blood/fat 3.3516. k₀ and T do not order the tissues at all —
they are the same for every row at one frequency, and any table where
k₀ or T varies by tissue at 2.45 GHz is wrong by construction. The
ns/m and ps/mm columns carry identical digits (1 ns/m = 1 ps/mm);
reading one as the other is a 1000× unit error that the digits hide.

## Muscle sweep (cited points only)

| f | k₀ (rad/m) | T (ns) | n′ | phase delay (ns/m) |
|---|---:|---:|---:|---:|
| 0.90 GHz | 18.8626 | 1.1111 | 7.5224 | 25.0922 |
| 1.80 GHz | 37.7252 | 0.5556 | 7.3738 | 24.5964 |
| 2.45 GHz | 51.3482 | 0.4082 | 7.3118 | 24.3895 |
| 3.00 GHz | 62.8754 | 0.3333 | 7.2690 | 24.2467 |
| 5.80 GHz | 121.5590 | 0.1724 | 7.0481 | 23.5098 |

k₀ rises in exact proportion to f (ratio 6.444 across the sweep) and T
falls as 1/f, but phase delay per metre falls only 25.0922 → 23.5098
ns/m (ratio 1.0673), because it reads n′/c and n′ itself falls
7.5224 → 7.0481 across the cited points. Statements cover these five
cited points only; nothing between or beyond them is claimed, and no
interpolation is performed.

## Error signatures (muscle, 2.45 GHz; correct delay = 24.3895 ns/m)

- Free-space delay reported as the medium delay: 3.3356 ns/m — low by
  exactly n′ = 7.3118.
- Lossless delay √ε′/c = 24.2150 ns/m: only 0.72% low, the same
  near-miss family as lossless β/λ (Advances 35/101); σ filed as ε″
  gives 24.2183 ns/m, beside it — separate on α, not on delay.
- |N| in place of n′: 24.5627 ns/m, high; ε′ filed as n′:
  175.7883 ns/m, grossly high (root dropped, cf. Advance 92);
  double-counted loss: 24.8790 ns/m, high.
- Period slips: 1/ω = 0.0650 ns filed as T (low by 2π), or 2π/f =
  2.5646 ns filed as T (high by 2π); λ/vp reported as anything but
  0.4082 ns at 2.45 GHz, or T varying by tissue.
- β filed as k₀ (375.45 rad/m) or k₀ filed as β (51.3482 rad/m);
  cycles/m 59.75 filed as k₀. β = n′·k₀ separates all three.
- Unit slips: 24.3895 read as ps/m or ns/mm (1000× either way), or
  delay per cm 243.89 ps/cm filed as ns/m.
- Group delay / signal-arrival claims from one cited point, or a
  finite-difference dβ/dω between cited points quoted as real:
  UNAVAILABLE, fails outright.
- Scaling or interpolating a blood 5.8 GHz delay: blood at 5.8 GHz is
  `UNAVAILABLE`; any such number fails outright, as does calling a
  phase delay a dose or safe depth — it is never a dose.

## Boundaries

Authorized equipment/services only (Erik's own GitHub/CoCalc/endpoints);
no RF jamming, no intercepting communications, no targeting, no RF
transmission or real tissue-exposure instructions. Live RF measurement:
UNAVAILABLE until Erik connects a real calibrated device.
`external_actions_enabled=false`. Next: CoCalc Exercise AK, phase delay
in Python (Advance 108).

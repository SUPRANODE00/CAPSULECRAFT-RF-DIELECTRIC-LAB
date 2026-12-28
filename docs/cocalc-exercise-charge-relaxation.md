# CoCalc Exercise AM: charge relaxation in Python (Advance 114)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. No relaxation
time here is a dose, a safe depth, a measured decay, or an exposure
instruction; it is model arithmetic on a cited point only, never a dose.

## Task

Second node for Advance 113 (`docs/charge-relaxation-time.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `charge_relaxation_time_s`,
`charge_relaxation_omega_tau`, and `formal_relaxation_frequency_hz`:

    τ    = ε₀ε′/σ_eff = ε′/(ωε″)     (s)
    ωτ   = ε′/ε″ = 1/tan δ = Q        (dimensionless)
    f_r  = 1/(2πτ) = f·tan δ          (formal, Hz)
    T/τ  = 2π·tan δ

The Python node must match the browser console at the same cited points
(Moqadam & Kazemi 2023 Table 2, 2.45 GHz) — the identities ωτ = Q,
T/τ = 2π·tan δ, and f_r = f·tan δ, checked to floating-point round-off
in the self-check, are the test, not a new measurement. τ ordering is
the Q ordering, the exact reverse of the tan δ ordering — not the α
ordering.

f_r is formal only. ε′ and σ at f_r are not cited points, so no actual
tissue crossover, dispersion feature, or behaviour at f_r is claimed —
that stays UNAVAILABLE until a cited point there exists. Likewise τ is
not a measured charge decay in any person; it is the ratio of two cited
literature values. Lossless (σ = 0): τ and ωτ are `math.inf` and the
formal frequency is 0, never a fabricated finite number.

## Expected results (2.45 GHz, cited points; T = 408.1633 ps for every row)

| Tissue | ε′ | σ (S/m) | τ (ps) | ωτ = Q | formal f_r (GHz) | T/τ |
|---|---:|---:|---:|---:|---:|---:|
| Fat, not infiltrated | 5.28 | 0.11 | 425.0010 | 6.5424 | 0.3745 | 0.9604 |
| Muscle | 52.70 | 1.74 | 268.1699 | 4.1282 | 0.5935 | 1.5220 |
| Bone, cortical | 11.40 | 0.39 | 258.8147 | 3.9841 | 0.6149 | 1.5770 |
| Skin, dry | 38.00 | 1.46 | 230.4515 | 3.5475 | 0.6906 | 1.7711 |
| Blood | 58.20 | 2.54 | 202.8794 | 3.1231 | 0.7845 | 2.0119 |

Fat/blood τ ratio 2.0949; muscle/bone is a near pair at 1.0361, the
inverse of their tan δ ratio. Fat is the only row with τ > T
(T/τ = 0.9604 < 1). Density does not enter τ at all — a table where τ
changes with ρ is wrong by construction. Muscle sweep (cited points
only): τ falls monotonically 518.35 → 86.52 ps across 0.90 → 5.80 GHz
because σ rises faster than ε′ falls, but ωτ is non-monotonic, highest
at 2.45 GHz among the cited points (4.1282), tracking Q / the tan δ
minimum. Nothing between or beyond the cited points is claimed and no
interpolation is performed.

## Checks that must hold

- **ε′ dropped, ε₀/σ filed as τ:** 5.0886 ps muscle — low by exactly
  ε′ = 52.7.
- **ε″ in place of ε′, ε₀ε″/σ:** 64.9612 ps, which is exactly 1/ω —
  the reciprocal angular frequency wearing τ's name.
- **Period filed as τ:** T = 408.1633 ps (high by T/τ = 1.5220), or
  2π slips: 2πτ = 1684.9614 ps, τ/(2π) = 42.6806 ps.
- **Double-counted loss** (extra tan δ on published σ, σ_eff doubled):
  τ halves to 134.0850 ps and ωτ to 2.0641.
- **σ filed as ε″:** τ = 1967.5030 ps, grossly high; separate on ε″/α,
  not on τ alone.
- **Wrong cited point:** 3.00 GHz muscle τ = 215.3967 ps, 1.80 GHz
  353.8371 ps — plausible-looking, wrong row.
- **GHz-as-MHz:** τ itself does not move (ε₀ε′/σ has no f in it), but
  ωτ collapses 1000× to 0.0041 — the pair (τ, ωτ) separates it.
- **Lossless τ reported finite, or 0:** `math.inf` is the only honest
  value; formal f_r = 0 there.
- **Crossover claims at formal f_r = 0.5935 GHz:** ε′/σ there are
  uncited, UNAVAILABLE, fails outright.

## Honesty gates

- Cited points only; a missing point (blood 5.8 GHz) stays
  UNAVAILABLE — never scaled or interpolated from another frequency,
  and its relaxation time is likewise UNAVAILABLE.
- Do not read τ, ωτ, or formal f_r as a dose, safe-depth, penetration
  claim, build thickness, or shielding specification.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.
  Next: assessment charge-relaxation ordering (Advance 115).

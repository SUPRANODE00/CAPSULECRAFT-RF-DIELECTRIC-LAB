# Charge-relaxation time τ = ε₀ε′/σ (Advance 113)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never interpolated or invented. No relaxation time here is a dose, a safe
depth, a measured decay, or an exposure instruction; it is model
arithmetic on a cited point only — never a dose.

## Definition

The loss tangent (Advance 47) already carried this timing implicitly.
For a lossy dielectric the effective charge-relaxation time is

    τ       = ε₀ε′/σ_eff = ε′/(ωε″)        (s)
    ωτ      = ε′/ε″ = 1/tan δ = Q          (dimensionless)
    f_r     = 1/(2πτ) = f·tan δ             (formal, Hz)
    T/τ     = 2π·tan δ

where σ_eff is the total effective conductivity behind ε″ (for the
cited points, the published σ with extra tan δ = 0).
`assets/calculator.js` `calculate(...)` now returns
`chargeRelaxationTimeS`, `chargeRelaxationOmegaTau`, and
`formalRelaxationFrequencyHz`. Muscle at 2.45 GHz: τ = 268.1699 ps,
ωτ = 4.1282 (exactly Q), formal f_r = 0.5935 GHz, T/τ = 1.5220 with
T = 408.1633 ps.

f_r is formal only. ε′ and σ at f_r are not cited points, so no actual
tissue crossover, dispersion feature, or behaviour at f_r is claimed —
that stays UNAVAILABLE until a cited point there exists. Likewise τ is
not a measured charge decay in any person; it is the ratio of two cited
literature values. Lossless (ε″ = 0): τ and ωτ are Infinity and the
formal frequency is 0, never a fabricated finite number.

## Cited 2.45 GHz points (Moqadam & Kazemi 2023, Table 2; T = 408.1633 ps for every row)

| Tissue | ε′ | σ (S/m) | τ (ps) | ωτ = Q | formal f_r (GHz) | T/τ |
|---|---:|---:|---:|---:|---:|---:|
| Fat, not infiltrated | 5.28 | 0.11 | 425.0010 | 6.5424 | 0.3745 | 0.9604 |
| Muscle | 52.70 | 1.74 | 268.1699 | 4.1282 | 0.5935 | 1.5220 |
| Bone, cortical | 11.40 | 0.39 | 258.8147 | 3.9841 | 0.6149 | 1.5770 |
| Skin, dry | 38.00 | 1.46 | 230.4515 | 3.5475 | 0.6906 | 1.7711 |
| Blood | 58.20 | 2.54 | 202.8794 | 3.1231 | 0.7845 | 2.0119 |

τ ordering is the Q ordering (fat highest, blood lowest), the exact
reverse of the tan δ ordering — not the α ordering (muscle passes skin
here, bone passes skin too). Fat/blood τ ratio 2.0949; muscle/bone is
a near pair at 1.0361, the inverse of their tan δ ratio. Fat is the
only row with τ > T (T/τ = 0.9604 < 1); every other cited tissue
relaxes formally faster than one period at 2.45 GHz. Density does not
enter τ at all — a table where τ changes with ρ is wrong by
construction.

## Muscle sweep (cited points only)

| f | ε′ | σ (S/m) | τ (ps) | ωτ = Q | formal f_r (GHz) |
|---|---:|---:|---:|---:|---:|
| 0.90 GHz | 55.03 | 0.94 | 518.35 | 2.9312 | 0.3070 |
| 1.80 GHz | 53.55 | 1.34 | 353.84 | 4.0018 | 0.4498 |
| 2.45 GHz | 52.70 | 1.74 | 268.17 | 4.1282 | 0.5935 |
| 3.00 GHz | 52.06 | 2.14 | 215.40 | 4.0601 | 0.7389 |
| 5.80 GHz | 48.485 | 4.962 | 86.52 | 3.1529 | 1.8396 |

τ falls monotonically across the cited points (518.35 → 86.52 ps,
ratio 5.991) because σ rises faster than ε′ falls, and formal f_r
rises with it; but ωτ is non-monotonic, highest at 2.45 GHz among the
cited points (4.1282), tracking Q / the tan δ minimum (Advance 47).
Statements cover these five cited points only; nothing between or
beyond them is claimed, and no interpolation is performed.

## Error signatures (muscle, 2.45 GHz; correct τ = 268.1699 ps)

- ε′ dropped, ε₀/σ filed as τ: 5.0886 ps — low by exactly ε′ = 52.7.
- ε″ in place of ε′, ε₀ε″/σ: 64.9612 ps, which is exactly 1/ω —
  the reciprocal angular frequency wearing τ's name.
- Period filed as τ: T = 408.1633 ps (high by T/τ = 1.5220), or
  1/(2πf) slips: 2πτ = 1684.9614 ps, τ/(2π) = 42.6806 ps.
- Double-counted loss (extra tan δ on published σ, σ_eff doubled):
  τ halves to 134.0850 ps and ωτ to 2.0641.
- σ filed as ε″: τ = 1967.5030 ps, grossly high; separate on ε″/α,
  not on τ alone.
- Wrong cited point: 3.00 GHz muscle τ = 215.3967 ps, 1.80 GHz
  353.8371 ps — plausible-looking, wrong row.
- GHz-as-MHz: τ itself does not move (ε₀ε′/σ has no f in it), but
  ωτ collapses 1000× to 0.0041 — the pair (τ, ωτ) separates it.
- Lossless τ reported finite, or 0: Infinity is the only honest
  value; formal f_r = 0 there.
- Claiming tissue actually crosses over / behaves a stated way at
  formal f_r = 0.5935 GHz: ε′/σ there are uncited, UNAVAILABLE,
  fails outright.
- Scaling or interpolating a blood 5.8 GHz τ: blood at 5.8 GHz is
  `UNAVAILABLE`; any such number fails outright, as does calling τ
  a dose or safe depth — it is never a dose.

## Boundaries

Authorized equipment/services only (Erik's own GitHub/CoCalc/endpoints);
no RF jamming, no intercepting communications, no targeting, no RF
transmission or real tissue-exposure instructions. Live RF measurement:
UNAVAILABLE until Erik connects a real calibrated device.
`external_actions_enabled=false`. Next: CoCalc Exercise AM, charge
relaxation in Python (Advance 114).

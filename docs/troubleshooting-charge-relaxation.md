# Troubleshooting charge-relaxation errors by signature (Advance 116)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. Charge-relaxation time τ, ωτ, and formal f_r here
are model arithmetic on cited points only — never a dose, a safe
depth, a measured decay, or an exposure instruction. Behaviour at
formal f_r is UNAVAILABLE: ε′ and σ there are not cited points.

Reference case (Advances 113–115): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`), ε′ 52.7,
σ 1.74 S/m, extra tan δ 0. Then ε″ = σ/(ωε₀) = 12.7660 and

    τ = ε₀ε′/σ = **268.1699 ps**
    ωτ = ε′/ε″ = 1/tan δ = Q = **4.1282**
    formal f_r = 1/(2πτ) = f·tan δ = **0.5935 GHz** (arithmetic only)
    T = 1/f = **408.1633 ps**,  T/τ = 2π·tan δ = **1.5220**

Every signature below is recomputed in `tests/test_calculator.js`.
Diagnose by the number you got, not by re-deriving from scratch.
File the triple (τ, ωτ, formal f_r) together: several slips move
only one member, and τ alone cannot separate them.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| τ = **5.0886 ps** | ε′ dropped: ε₀/σ filed as τ | Low by exactly ε′ = 52.7. τ reads ε′/σ, never 1/σ alone. |
| τ = **64.9612 ps** | ε″ filed in place of ε′: ε₀ε″/σ | That is exactly 1/ω, the radian-time wearing τ's name. It is tissue-invariant at one frequency — a τ that does not vary by tissue names it. |
| τ = **408.1633 ps** | Period T filed as τ | High by T/τ = 1.5220. T is the same for every tissue at 2.45 GHz; τ orders with Q. |
| τ = **1684.9614 ps** or **42.6806 ps** | 2π slips: 2πτ or τ/(2π) | The formal-f_r conversion 1/(2πτ) leaked into τ itself. ωτ = Q catches both: each breaks it by exactly 2π. |
| τ = **134.0850 ps**, ωτ = **2.0641** | Loss double-counted: extra tan δ left on beside published σ | σ_eff doubles, so τ and ωτ both halve exactly. Set extra tan δ to 0 for published points. |
| τ = **1967.5030 ps** | σ filed as ε″ (ωε₀ conversion skipped) | ε″ collapses to 1.74, σ_eff to 0.2372 S/m, τ reads grossly high. Separate on the filed ε″ / α, not on τ alone. |
| τ = **275.9259 ps** | \|ε\| filed for ε′: ε₀\|ε\|/σ | Only 2.9% high — a near-miss. τ reads Re(ε) = ε′; ε″ enters only through σ_eff. ωτ beside it breaks ωτ = Q. |
| τ = **36.9407 ps** | √ε′ filed for ε′ (root taken) | Low by √ε′. The root belongs to n′ (Advance 107), not to τ. |
| τ = **30.2874** filed as ps (or ns) | ε₀ dropped: ε′/σ filed as τ | ε′/σ = 30.2874 in SI units is not a time at all until ε₀ multiplies it. A unitless-looking τ near 30 names the missing ε₀. |
| ωτ = **0.2422** | Inverted: tan δ filed as ωτ | ωτ = 1/tan δ = Q = 4.1282. A sub-1 ωτ beside τ < T at this point names the inversion, since T/τ = 2π·tan δ. |
| formal f_r = **3.7289 GHz** | 1/τ filed as f_r (2π dropped) | High by exactly 2π. f_r = 1/(2πτ) = f·tan δ = 0.5935 GHz, and it stays formal arithmetic either way. |
| τ = **268.1699 ns**, or **0.2682 ps** | Unit slip: ps read as ns, or ns digits filed as ps | Correct τ is 268.1699 ps = 0.2682 ns. Each slip is exactly 1000×; T = 408.1633 ps beside it exposes both. |
| Tissues ranked by τ as blood > skin > bone > muscle > fat, or τ ranked with tan δ / formal f_r / α | Loss ranking filed as τ ranking (Advance 115) | τ follows Q: fat 425.0010 > muscle 268.1699 > bone 258.8147 > skin 230.4515 > blood 202.8794 ps. tan δ and formal f_r reverse it exactly; α nearly ties skin/muscle (0.9857) while τ does not (0.8593). Larger τ means less relative loss, not more. |
| Muscle τ **518.3468 / 353.8371 / 215.3967 / 86.5166 ps** at "2.45 GHz" | Wrong cited point filed (0.90 / 1.80 / 3.00 / 5.80 GHz) | Each is correct at its own cited frequency, wrong at 2.45 GHz. τ falls ratio 5.991 across the sweep, not the frequency ratio 6.444, and ωτ peaks at 2.45 GHz cited — no 1/f rescaling repairs a wrong point. |
| Muscle τ **425.0010 / 258.8147 / 230.4515 / 202.8794 ps** at 2.45 GHz | Wrong tissue filed (fat / bone / skin dry / blood) | Correct τ at the wrong cited tissue. Muscle/bone is the near pair (ratio 1.0361) and separates only on the filed ε′/σ; fat alone has τ > T. |
| τ unchanged **268.1699 ps** but ωτ = **0.0041** | GHz filed as MHz (2.45 MHz entered) | τ = ε₀ε′/σ has no f in it, so it does not move; ωτ collapses 1000×. The pair (τ, ωτ) separates it — τ alone looks correct. |
| τ varying when only density ρ changes, or a finite lossless τ | Density entered, or lossless τ fabricated | ρ never enters τ; a table where it does is wrong by construction. With ε″ = 0, τ and ωτ are Infinity and formal f_r is 0, never a finite invented number. |
| A crossover claimed at formal f_r = 0.5935 GHz, or a blood τ quoted at 5.8 GHz | Formal arithmetic / scaled missing quantity filed as behaviour | ε′ and σ at f_r are uncited, so behaviour there is UNAVAILABLE. Blood at 5.8 GHz is UNAVAILABLE, so its τ there is likewise UNAVAILABLE. Interpolation fabricates a lab value. |

## Resolution procedure

1. State the point first: tissue, frequency, ε′, σ, extra tan δ
   (0 for published σ), and source. Wrong-point, wrong-tissue, and
   GHz-as-MHz signatures are correct arithmetic at the wrong input —
   and GHz-as-MHz leaves τ itself looking right.
2. Recompute in order: ε″ = σ/(ωε₀), τ = ε₀ε′/σ_eff, ωτ, formal
   f_r = f·tan δ, then T/τ. Each signature above breaks exactly one
   step — a dropped ε′, ε₀, or 2π, ε″ or |ε| for ε′, a root, or a
   unit.
3. Check the identities: ωτ = Q = 1/tan δ, formal f_r = f·tan δ,
   T/τ = 2π·tan δ, and τ·σ_eff/ε₀ = ε′. A result failing an
   identity names its error; the near-miss |ε| value 275.9259 ps
   separates only through ωτ = Q, so file the full triple, not τ
   alone.
4. Check ordering sanity: τ ranks with Q, against tan δ and formal
   f_r, and is not the α ordering. Fat alone has τ > T at
   2.45 GHz; a τ, 1/ω, or T that is tissue-invariant where τ should
   order, or skin/muscle τ read as a near-tie from their α near-tie,
   names the slip without any recomputation.
5. Confirm on the second node (Advance 114, Exercise AM): console
   and CoCalc τ, ωτ, and formal f_r must match to printed precision
   on the same cited point. Log both input sets on a mismatch;
   never average them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz τ is fabricated — UNAVAILABLE, never filled in to complete
  a table, and sweep claims cover only the five cited muscle points.
- No τ, ωτ, or formal f_r here is a dose, a safe depth, a measured
  decay, an exposure timing, or proof anything is stored; they are
  model quantities at one cited frequency point, and behaviour at
  formal f_r stays UNAVAILABLE. No transmission, no exposure
  procedure, no device: live RF UNAVAILABLE until Erik connects a
  real calibrated device he owns.

Next queued advance: CoCalc Exercise AN grading charge-relaxation
signatures, then assessment UNKNOWN cases — each verified before
it is called done.

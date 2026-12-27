# Troubleshooting phase-delay errors by signature (Advance 110)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. Phase delay, period T, and k₀ here are model
arithmetic only — never a dose, a safe depth, a signal-arrival time,
or a transmitter specification. Group delay is UNAVAILABLE from a
single cited point.

Reference case (Advances 107–109): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`), ε′ 52.7,
σ 1.74 S/m, extra tan δ 0. Then ε″ = σ/(ωε₀) = 12.766,
n′ = 7.3118, κ = 0.8730, α = 44.83 Np/m, β = 375.45 rad/m, and

    k₀ = ω/c = **51.3482 rad/m**   (free space, every tissue)
    T = 1/f = **0.4082 ns**        (every tissue)
    τ_phase = 1/vp = n′/c = **24.3895 ns/m** = **24.3895 ps/mm**
    λ/vp = T = **0.4082 ns**       (one wavelength, one period)

Every signature below is recomputed in `tests/test_calculator.js`.
Diagnose by the number you got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| Delay = **3.3356 ns/m** | Free-space delay 1/c filed as the medium delay | Low by exactly n′ = 7.3118. The medium was never entered; τ = n′/c, never 1/c. |
| Delay = **24.2150 ns/m** | Lossless delay √ε′/c (σ dropped) | Only 0.72% low — a near-miss. α = 0 beside it names it outright; delay must come from the lossy n′. |
| Delay = **24.2183 ns/m** | σ filed as ε″ (ωε₀ conversion skipped) | ε″ collapses to 1.74, α to 6.1529 Np/m. It sits 0.0033 ns/m from the lossless 24.2150 — the pair separates only on the filed ε″ / tan δ / α, never on delay alone. |
| Delay = **24.5627 ns/m** | \|N\| filed for n′: \|N\|/c | \|N\| = 7.3637 > n′ = 7.3118, so delay reads high. Delay reads Re(N); κ does not slow the phase directly. |
| Delay = **24.8790 ns/m** | Loss double-counted: extra tan δ left on beside published σ | ε″ doubles to 25.532, α to 87.89 Np/m, n′ rises, so delay reads high. Set extra tan δ to 0 for published points. |
| Delay = **175.7883 ns/m** | ε′ filed as n′ (root dropped): ε′/c | Grossly high; n′ ≈ √ε′ scale (7.3118), never ε′ itself. |
| Delay = **2.9120 ns/m** | κ filed as n′: κ/c | κ = 0.8730 < 1, so the result is even under free-space 3.3356 ns/m — impossible for these cited tissue points (ε′ > 1). A sub-free-space delay names a sub-1 divisor, not a tissue. |
| Delay = **0.4562 ns/m** | Inverted n′: 1/(n′c) | The compression inverted (cf. Advance 104); delay multiplies by n′, it never divides. |
| Delay = **0.4082 ns/m**, or λ/vp ranked by tissue | Delay per wavelength filed as delay per metre | 0.4082 ns is T = λ/vp, the same for every tissue at 2.45 GHz; per-metre delay is 24.3895 ns/m for muscle and orders with n′. |
| T = **0.0650 ns** | 1/ω filed as T | Low by exactly 2π. T = 1/f = 2π/ω; 1/ω is the radian-time, not the period. |
| T = **2.5646 ns** | 2π/f filed as T | High by exactly 2π, the dual slip. λ/vp = 0.4082 ns catches both. |
| k₀ = **375.45 rad/m**, or k₀ varying by tissue | β filed as k₀ | High by exactly n′; k₀ = 51.3482 rad/m is a free-space quantity at one frequency. β = n′k₀ separates them, and a k₀ or T that varies by tissue at 2.45 GHz is wrong by construction. |
| k₀ = **8.1723**, or β = **51.3482 rad/m** | Cycles filed as k₀, or k₀ filed as β | 8.1723 = 1/λ₀ counts free-space cycles per metre; k₀ counts radians. Dually β = 51.3482 means the medium was never entered (vp = c). |
| Delay = **243.895** filed as ns/m, or **24.3895 ns/mm** | Unit slip: ps/cm filed as ns/m, or ps/mm read as ns/mm | Delay per cm is 243.895 ps/cm; per mm it is 24.3895 ps/mm, same digits as ns/m. Each slip is exactly 10× or 1000×, and the matching digits hide it. |
| Tissues ranked by delay as fat > bone > skin > muscle > blood, or delay ranked with λ or α | vp / λ / α ranking filed as delay ranking (Advance 109) | Delay follows n′/β: blood 25.7634 > muscle 24.3895 > skin 20.7616 > bone 11.3494 > fat 7.6869 ns/m. vp and λ reverse it exactly; α nearly ties skin/muscle (0.9857) while delay does not (0.8513). |
| Muscle delay **25.0922 / 24.5964 / 24.2467 / 23.5098 ns/m** at "2.45 GHz" | Wrong cited point filed (0.90 / 1.80 / 3.00 / 5.80 GHz) | Each is correct at its own cited frequency, wrong at 2.45 GHz. Delay falls only ratio 1.0673 across the sweep, not 6.444 — that ratio belongs to k₀, so no 1/f rescaling repairs a wrong point. |
| Muscle delay **20.7616 ns/m** or **25.7634 ns/m** at 2.45 GHz | Wrong tissue filed (skin dry / blood) | Correct delay at the wrong cited tissue. k₀ and T cannot catch it — they are tissue-invariant; ε′/σ filed beside the delay can. |
| Delay = **267.0472 ns/m**, T = **408.1633 ns**, k₀ = **0.0513 rad/m** | GHz filed as MHz (2.45 MHz entered) | T inflates 1000× and ε″ with it, so n′ lands at 80.0587. A hundreds-of-ns period at "2.45 GHz" names the frequency unit, not the tissue. |
| A group delay, signal-arrival time, or blood delay quoted at 5.8 GHz | Finite-difference / scaled missing quantity | Group delay needs dβ/dω and stays UNAVAILABLE from cited points here; blood at 5.8 GHz is UNAVAILABLE, so its delay there is likewise UNAVAILABLE. Interpolation fabricates a lab value. |

## Resolution procedure

1. State the point first: tissue, frequency, ε′, σ, extra tan δ
   (0 for published σ), and source. Wrong-point, wrong-tissue, and
   GHz-as-MHz signatures are correct arithmetic at the wrong input.
2. Recompute in order: ε″ = σ/(ωε₀), n′ and κ from the lossy
   equations, k₀ = ω/c, T = 1/f, τ = n′/c, then λ/vp. Each
   signature above breaks exactly one step — 1/c for n′/c, σ for
   ε″, a root, a 2π, or a unit.
3. Check the identities: β = n′k₀, α = κk₀, λ/vp = T,
   τ·c = n′, and τ / (1/c) = n′. A result failing an identity
   names its error; the near pair lossless 24.2150 beside
   σ-as-ε″ 24.2183 ns/m separates only on the filed ε″ / tan δ /
   α, so file the full set, not delay alone.
4. Check ordering sanity: delay ranks with n′ and β, against vp
   and λ, and is not the α ordering. k₀, T, and λ/vp order
   nothing at one frequency; any of them varying by tissue, or
   skin/muscle delay read as a near-tie from their α near-tie,
   names the slip without any recomputation.
5. Confirm on the second node (Advance 108, Exercise AK): console
   and CoCalc delay, k₀, T, and λ/vp must match to printed
   precision on the same cited point. Log both input sets on a
   mismatch; never average them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz delay is fabricated — UNAVAILABLE, never filled in to
  complete a table, and sweep claims cover only the five cited
  muscle points.
- No delay, T, or k₀ here is a dose, a safe depth, a
  signal-arrival time, a channel or transmitter specification, or
  exposure guidance; they are model quantities at one cited
  frequency point, and group delay stays UNAVAILABLE. No
  transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

Next queued advance: CoCalc Exercise AL grading phase-delay
signatures, then assessment UNKNOWN cases — each verified before
it is called done.

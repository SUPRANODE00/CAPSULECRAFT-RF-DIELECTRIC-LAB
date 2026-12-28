# Troubleshooting conduction-vs-displacement errors by signature (Advance 122)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. No current
density here is a measured current, a dose, a safe depth, or an
exposure instruction; it is model arithmetic on a cited point only,
never a dose.

Reference case (Advances 119–121): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`), ε′ 52.7,
σ 1.74 S/m, extra tan δ 0. Per unit E-field, e^(jωt):

    J_c = σ_eff = **1.7400** A/m² per V/m   (in phase with E)
    J_d = ωε₀ε′ = **7.1830** A/m² per V/m   (90° ahead of E)
    |J| = ωε₀|ε| = **7.3907** A/m² per V/m  (hypotenuse)
    J_c/J_d = tan δ = **0.2422**,  J_d/J_c = Q = ωτ = **4.1282**
    phase(J/E) = 90° − loss angle = **76.3830°**

Every signature below is recomputed in `tests/test_calculator.js`.
Diagnose by the number you got, not by re-deriving from scratch.
File the triple (J_c, J_d, |J|) with the ratio and phase together:
several slips move only one member, and |J| alone cannot separate
them — the |ε| near-miss below is exactly |J| itself.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| \|J\| = **8.9230** | Scalar sum J_c + J_d filed as \|J\| | The components are 90° apart, so \|J\| is the hypotenuse 7.3907, never the sum. Averaging 8.9230 with 7.3907 gives 8.1569, which is neither — never average two nodes. |
| \|J\| = **5.4430** | Difference J_d − J_c filed as \|J\| | Same phasor error, opposite sign. \|J\| must exceed each component alone; 5.4430 is below J_d itself. |
| J_d = **0.1363** | ε′ dropped: ωε₀ filed as J_d | Low by exactly ε′ = 52.7. J_d reads ωε₀ε′, never ωε₀ alone. |
| J_d = **1.7400**, ratio **1.0000**, phase **45°** | ε″ filed in place of ε′: ωε₀ε″ | That is exactly J_c — the conduction value wearing displacement's name. Ratio collapsing to 1 and phase to 45° names it. |
| J_d = **7.3907**, ratio **0.2354**, phase **76.7521°** | \|ε\| filed in place of ε′: ωε₀\|ε\| | That is exactly \|J\| itself — a near-miss. J_d beside it separates only on the ratio/phase pair: correct ratio 0.2422, phase 76.3830°. |
| J_d = **0.9895** | √ε′ filed for ε′ (root taken) | Low by √ε′. The root belongs to n′/β, not to J_d, which reads ε′ whole. |
| J_d = **1.1432**, ratio **1.5220**, phase **33.3056°** | f filed for ω (2π dropped): fε₀ε′ | Low by exactly 2π, and the ratio crosses 1, falsely claiming conduction dominance. J_c/J_d = tan δ = 0.2422 catches it. |
| J_d = **45.1321** | 2π applied twice: 2π·ωε₀ε′ | High by exactly 2π. The ratio collapses 2π-fold while J_c does not move. |
| J_c = **0.2372**, ratio **0.0330** | σ filed as ε″ (ωε₀ conversion skipped) | J_c = ωε₀·1.74 reads grossly low. Separate on the filed ε″ = 12.7660, not on J_c alone. |
| J_c = **3.4800**, ratio **0.4845**, \|J\| = **7.9816**, phase **64.1508°** | Loss double-counted: extra tan δ left on beside published σ | σ_eff and J_c double exactly while J_d does not move. Set extra tan δ to 0 for published points. |
| Phase = **13.6170°** | atan2 swapped: atan2(J_c, J_d) | That is the loss angle itself, not phase(J/E). Phase + loss angle = 90° is the check. |
| J_c/J_d = **4.1282** | Ratio inverted: Q filed as J_c/J_d | J_c/J_d = tan δ = 0.2422; 4.1282 is J_d/J_c = Q = ωτ. A ratio above 1 here falsely claims conduction dominance. |
| Tissues ranked by \|J\| as the ratio or phase ranking, or \|J\| ranked with α | Magnitude ranking filed as relative-loss ranking (Advance 121) | \|J\|: blood 8.3294 > muscle 7.3907 > skin 5.3812 > bone 1.6020 > fat 0.7280 reads \|ε\|. Ratio: blood 0.3202 > skin 0.2819 > bone 0.2510 > muscle 0.2422 > fat 0.1528 — skin and bone pass muscle. Phase reverses the loss angle: fat 81.3096° closest to lossless 90°, blood 72.2451° furthest. Skin/muscle α nearly ties (0.9857) while \|J\| does not (0.7281). |
| Muscle \|J\| **2.9112 / 5.5273 / 8.9483 / 16.4126** at "2.45 GHz" | Wrong cited point filed (0.90 / 1.80 / 3.00 / 5.80 GHz) | Each is correct at its own cited frequency, wrong at 2.45 GHz. \|J\| rises ratio 5.6377 across the sweep, not the frequency ratio 6.444, and J_c/J_d is lowest at 2.45 GHz cited (0.2422) — no frequency rescaling repairs a wrong point. |
| Muscle \|J\| **8.3294 / 5.3812 / 1.6020 / 0.7280** at 2.45 GHz | Wrong tissue filed (blood / skin dry / bone / fat) | Correct \|J\| at the wrong cited tissue. Bone is the trap: its ratio 0.2510 passes muscle's 0.2422 while its \|J\| stays far below (ratio 0.2168). |
| J_c unchanged **1.7400** but J_d = **0.0072**, ratio **242.2389**, phase **0.2365°** | GHz filed as MHz (2.45 MHz entered) | J_c = σ has no f in it, so it does not move; J_d collapses 1000× and the ratio explodes 1000×. The pair (J_c, J_d) separates it — J_c alone looks correct. |
| J varying when only density ρ changes, or a finite lossless J_d/J_c | Density entered, or lossless ratio fabricated | ρ never enters J_c, J_d, \|J\|, the ratio, or the phase; a table where it does is wrong by construction. With σ = 0, J_c = 0, J_c/J_d = 0, J_d/J_c is Infinity, and phase is exactly 90°, never a finite invented number. |
| Displacement dominance read as "no dissipation", \|J\| read as heating/dose, or a blood \|J\| quoted at 5.8 GHz | Reactive magnitude / scaled missing quantity filed as behaviour | Only J_c dissipates; J_d is reactive and averages zero power, so a large \|J\| does not mean large heating. Blood at 5.8 GHz is UNAVAILABLE, so its \|J\| there is likewise UNAVAILABLE — never scaled from 2.45 GHz or another tissue. Interpolation fabricates a lab value. |

## Resolution procedure

1. State the point first: tissue, frequency, ε′, σ, extra tan δ
   (0 for published σ), and source. Wrong-point, wrong-tissue, and
   GHz-as-MHz signatures are correct arithmetic at the wrong input —
   and GHz-as-MHz leaves J_c itself looking right.
2. Recompute in order: ε″ = σ/(ωε₀), J_c = σ_eff, J_d = ωε₀ε′,
   |J| = hypot(J_c, J_d), ratio, then phase. Each signature above
   breaks exactly one step — a dropped ε′, 2π, or root, ε″ or |ε|
   for ε′, a scalar sum, or a swapped atan2.
3. Check the identities: J_c/J_d = tan δ, J_d/J_c = Q = ωτ,
   |J| = ωε₀|ε|, and phase(J/E) + loss angle = 90°. A result
   failing an identity names its error; the near-miss J_d = 7.3907
   separates only through the ratio/phase pair, so file the full
   triple with ratio and phase, not |J| alone.
4. Check ordering sanity: |J| ranks with |ε|, the ratio with
   tan δ, and the phase against the loss angle — three different
   rankings. Displacement dominates every cited point (ratio < 1)
   while only J_c dissipates; a ratio above 1, or skin/muscle |J|
   read as a near-tie from their α near-tie, names the slip
   without any recomputation.
5. Confirm on the second node (Advance 120, Exercise AO): console
   and CoCalc J_c, J_d, |J|, ratio, and phase must match to printed
   precision on the same cited point. Log both input sets on a
   mismatch; never average them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz |J| is fabricated — UNAVAILABLE, never filled in to
  complete a table, and sweep claims cover only the five cited
  muscle points.
- No J_c, J_d, |J|, ratio, or phase here is a dose, a heating
  rate, a safe depth, a measured current, or proof anything is
  safe at depth; they are model quantities per unit E-field at one
  cited frequency point. No transmission, no exposure procedure,
  no device: live RF UNAVAILABLE until Erik connects a real
  calibrated device he owns.

Next queued advance: CoCalc Exercise AP grading
conduction-vs-displacement signatures, then assessment UNKNOWN
cases — each verified before it is called done.

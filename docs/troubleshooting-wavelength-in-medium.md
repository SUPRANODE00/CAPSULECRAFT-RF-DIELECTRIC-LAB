# Troubleshooting wavelength-in-medium errors by signature (Advance 104)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. λ, λ/2, λ/4, compression λ₀/λ, and cycles per
metre here are model arithmetic only — never a dose, a safe depth, a
layer thickness to build, or a shielding specification.

Reference case (Advances 101–103): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`), ε′ 52.7,
σ 1.74 S/m, extra tan δ 0. Then ε″ = σ/(ωε₀) = 12.766,
tan δ = 0.2422, α = 44.83 Np/m, β = 375.45 rad/m, n′ = 7.3118,
and

    λ = 2π/β = λ₀/n′ = **16.74 mm**   (λ₀ = 122.36 mm free space)
    λ/2 = **8.37 mm**,  λ/4 = **4.18 mm**   (model lengths only)
    compression λ₀/λ = n′ = **7.3118**
    cycles per metre = 1/λ = β/(2π) = **59.75 cycles/m** (not β)

Every signature below is recomputed in `tests/test_calculator.js`.
Diagnose by the number you got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| λ = **122.36 mm**, compression **1**, **8.17 cycles/m** | Free-space λ₀ filed as λ in the medium | High by exactly n′ = 7.3118 (122.36 / 16.74). Compression 1 and cycles 1/λ₀ name it: the medium was never entered. λ = λ₀/n′, never λ₀. |
| λ = **2.66 mm** | Missing 2π: 1/β filed as λ | 1/β = λ/(2π) = 2.6635 mm, low by exactly 2π. Dually β = **375.45** filed as cycles/m instead of 59.75 is the same slip — β counts radians per metre, cycles count cycles. |
| λ = **105.15 mm** | Extra 2π: 2π·λ filed as λ | High by exactly 2π (16.7352 · 2π = 105.1505 mm), still under λ₀ so it passes a casual "shorter than free space" glance. The identity λ·n′ = λ₀ catches it. |
| λ = **16.86 mm**, compression **7.2595**, **59.33 cycles/m** | Lossless λ = λ₀/√ε′ (σ dropped) | Only 0.72% high — a near-miss. It does not separate from 16.74 at two decimals reliably, so file three (16.856 vs 16.735 mm); α = 0 beside it names it outright. λ must come from the lossy β. |
| λ = **16.85 mm**, compression **7.2605**, **59.33 cycles/m** | σ filed as ε″ (ωε₀ conversion skipped) | ε″ collapses to 1.74, tan δ to 0.0330, α to 6.15 Np/m. λ 16.8535 mm sits 0.0023 mm from the lossless 16.8558 mm — the pair separates only on the filed ε″ / tan δ / α, never on λ alone. ε″ = 12.766, not 1.74, catches it. |
| λ = **16.41 mm**, compression **7.4585**, **60.95 cycles/m** | Loss double-counted: extra tan δ left on beside published σ | ε″ doubles to 25.532, tan δ to 0.4845, α to 87.89 Np/m, so λ falls low (16.4060 mm). Set extra tan δ to 0 for published points. |
| λ = **16.62 mm** | \|N\| filed for n′: λ₀/\|N\| | \|N\| = 7.3637 > n′ = 7.3118, so λ reads low (16.6172 mm). Compression is n′ = Re(N), never the magnitude — κ does not shorten λ directly. |
| λ = **2.32 mm** | ε′ filed as n′ (root dropped): λ₀/ε′ | 122.36 / 52.7 = 2.3219 mm, grossly low. Near the missing-2π 2.66 mm but separable; n′ ≈ √ε′ scale (7.3118), never ε′ itself. |
| λ = **140.17 mm** (longer than λ₀) | κ filed as n′: λ₀/κ | κ = 0.8730 < 1, so λ₀/κ = 140.17 mm exceeds free space — impossible for these cited tissue points (ε′ > 1). λ longer than λ₀ names a sub-1 divisor, not a tissue. |
| λ = **8.37 mm** or **4.18 mm** | λ/2 or λ/4 filed as λ | Exact half/quarter of 16.74 mm. The fractions are model lengths derived from λ, never λ itself — and never a safe depth or build thickness. |
| λ = **22.31 mm** | Skin depth δ = 1/α filed as λ | δ = 22.3086 mm is the 1/e field distance (Advance 41), set by loss; λ is set by β / n′. δ/λ = 1.333 here, so the two lengths differ by that factor, and their tissue orderings differ too. |
| Compression **0.1368**, or cycles **7.3118**, or compression **59.75** | Compression / cycles inverted or swapped | 0.1368 = λ/λ₀ = 1/n′ (inverted compression); 7.3118 cycles/m files n′ as cycles; compression 59.75 files cycles as compression. Compression is dimensionless λ₀/λ = n′, cycles carry 1/m: cycles = compression/λ₀. |
| λ = **1.67 mm**, or λ = **16.74 m** | Unit slip: cm filed as mm, or mm read as m | λ = 1.6735 cm = 16.7352 mm = 0.0167352 m. Each slip is exactly 10× or 1000×; cycles/m = 59.75 only pairs with λ in metres. |
| Tissues ranked by λ as blood > muscle > skin > bone > fat, or compression ranked with λ | β / n′ ranking filed as λ ranking (Advance 103) | λ reverses β / n′ exactly: fat 53.10 > bone 35.96 > skin 19.66 > muscle 16.74 > blood 15.84 mm, while compression and cycles/m follow blood > muscle > skin > bone > fat. A longer λ is less compressed and packs fewer cycles. |
| Muscle λ **44.28 / 22.59 / 13.75 / 7.33 mm** at "2.45 GHz" | Wrong cited point filed (0.90 / 1.80 / 3.00 / 5.80 GHz) | Each is correct at its own cited frequency, wrong at 2.45 GHz. λ falls at every cited step but not as 1/f: λ(0.90)/λ(5.80) = 6.038, not 6.444, so no 1/f rescaling repairs a wrong point. |
| Muscle λ **19.66 mm** or **15.84 mm** at 2.45 GHz | Wrong tissue filed (skin dry / blood) | Correct λ at the wrong cited tissue. Skin/muscle λ ratio 1.1747 against α ratio 0.9857 is the tell that λ reads ε′ scale, not loss. |
| λ = **1.528 m**, compression **80.06**, **0.65 cycles/m** | GHz filed as MHz (2.45 MHz entered) | λ₀ inflates 1000× to 122.36 m and ε″ with it, so λ lands at 1.5284 m with compression 80.0587. A metre-scale tissue λ at "2.45 GHz" names the frequency unit, not the tissue. |
| A blood λ quoted at 5.8 GHz, or muscle λ at an uncited frequency | Scaled / interpolated missing point | Blood at 5.8 GHz is UNAVAILABLE in the verified sources used, so its λ there is likewise UNAVAILABLE. Only cited points are filed; interpolation fabricates a lab value. |

## Resolution procedure

1. State the point first: tissue, frequency, ε′, σ, extra tan δ
   (0 for published σ), and source. Wrong-point, wrong-tissue, and
   GHz-as-MHz signatures are correct arithmetic at the wrong input.
2. Recompute in order: ε″ = σ/(ωε₀), tan δ = ε″/ε′, α and β from
   the lossy-dielectric equations, λ = 2π/β = λ₀/n′, then λ/2, λ/4,
   compression λ₀/λ, and cycles 1/λ. Each signature above breaks
   exactly one step — λ₀ for λ, a 2π, σ for ε″, a root, or a unit.
3. Check the identities: λ·n′ = λ₀, compression = n′,
   cycles·2π = β, cycles·λ = 1, and λ/2 · 2 = λ/4 · 4 = λ. A result
   failing an identity names its error; the near pair lossless
   16.8558 beside σ-as-ε″ 16.8535 mm separates only on the filed
   ε″ / tan δ / α, so file three decimals and the full set.
4. Check ordering sanity: λ ranks against β, n′, compression, and
   cycles/m, and is not the α ordering. Compression or cycles ranked
   with λ, or skin/muscle λ read as a near-tie from their α near-tie,
   names the ranking slip without any recomputation.
5. Confirm on the second node (Advance 102, Exercise AI): console
   and CoCalc λ, λ/2, λ/4, compression, and cycles/m must match to
   printed precision on the same cited point. Log both input sets on
   a mismatch; never average them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz λ is fabricated — UNAVAILABLE, never filled in to complete
  a table, and sweep claims cover only the five cited muscle points.
- No λ, λ/2, λ/4, compression, or cycles/m here is a dose, a safe
  depth, a layer thickness to build, a shielding or device
  specification, or exposure guidance; they are model quantities at
  one cited frequency point. No transmission, no exposure procedure,
  no device: live RF UNAVAILABLE until Erik connects a real
  calibrated device he owns.

Next queued advance: CoCalc Exercise AJ grading
wavelength-in-medium signatures, then assessment UNKNOWN cases —
each verified before it is called done.

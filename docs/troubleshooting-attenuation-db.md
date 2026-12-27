# Troubleshooting attenuation-dB errors by signature (Advance 44)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Reference case (Advances 41–43): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ 12.766. Correct: α **44.83 Np/m**, attenuation
**389.35 dB/m = 3.8935 dB/cm = 0.38935 dB/mm**, half-power distance
**7.73 mm** (3.0103 dB), skin depth δ **22.31 mm** (exactly
8.686 dB), 10 dB distance **25.68 mm**. Every signature below is
recomputed in `tests/test_calculator.js`. Diagnose by the number you
got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| **194.68 dB/m** | Half-rate: 4.343·α, "power halves it" | Power decays as e^(−2αz), so 10·log₁₀ already restores 8.686·α. 194.68 is exactly half the correct rate — the factor 2 was applied once too few. |
| **778.70 dB/m** | Double-rate: 17.372·α, or 20·log₁₀ on the power ratio e^(−2αz) | Exactly twice correct. Field takes 20·log₁₀ on e^(−αz), power takes 10·log₁₀ on e^(−2αz); crossing the pair doubles or halves the rate. One rate, not two. |
| **44.83 "dB/m"** | α filed unchanged | 44.83 is α in Np/m. Nepers are not decibels: multiply by 8.685889638. A "dB/m" value equal to α to printed precision is this slip. |
| **3.8935 "dB/m"**, **389.35 "dB/cm"**, or **0.38935 "dB/cm"** | Factor-of-100 (or 10) unit slip | 3.8935 is dB/cm, 389.35 is dB/m, 0.38935 is dB/mm. The digits are right and the unit is wrong — check the unit before the arithmetic. |
| **103.21 dB/m** | Natural log used where log₁₀ belongs: α·ln 10 | 44.83 × 2.302585 = 103.21. The conversion is 20·log₁₀(e) = 8.685889638, not ln 10. Its mirror, dividing α by log₁₀(e), lands on the same 103.21. |
| **3261.09 dB/m** | β filed as α: 8.686 × 375.45 | β (375.45 rad/m, Advance 35) is the phase constant, not the attenuation constant. A dB/m in the thousands at this cited point is β or a dropped square root, never loss. |
| **15.11 dB/m** | σ filed as α: 8.686 × 1.74 | 1.74 is σ in S/m. σ enters α through ε″ = σ/(ωε₀) and the lossy root; it is never itself an attenuation in Np/m. |
| **481.68 dB/m**, or **297.32 dB/m** | Wrong cited point: muscle 3.00 GHz, or 1.80 GHz | Both are correct rates at their own cited points (Advance 41 sweep). State tissue *and* frequency as a pair; a correct number from the wrong row is still a wrong answer. |
| **−389.35 dB/m** as the filed rate | Sign carried from 20·log₁₀(e^(−αz)) into the rate | The signed level change over 1 m is −389.35 dB; the attenuation *rate* is filed positive, 389.35 dB/m. State which of the two you are reporting. |
| Half-power distance **15.46 mm** | Half-*field* distance ln 2/α filed as half-power | 15.46 mm is where the field halves (6.0206 dB), exactly twice the half-power distance 7.73 mm (3.0103 dB). |
| Half-power distance **7.71 mm** | 3 dB used in place of 3.0103 dB | A near-miss: 3/389.35 = 7.71 mm vs ln 2/(2α) = 7.73 mm. Close is not correct at printed precision — half power is 10·log₁₀ 2 = 3.0103 dB, not 3. |
| 10 dB distance **223.09 mm**, or **2.57 mm** | 10/α filed as a distance, or the 1 dB distance filed as 10 dB | 10 dB distance is 10/(8.686·α) = 25.68 mm. 223.09 mm drops the 8.686; 2.57 mm is 1/(8.686·α), the 1 dB distance, a factor of 10 short. |
| δ **22.31 mm** called the half-power or 3 dB distance | Skin depth mislabelled | At δ the field is 36.79% and power 13.53% of z = 0 model values — exactly 8.686 dB, neither half-power (7.73 mm) nor 10 dB (25.68 mm). Ordering must read 7.73 < 22.31 < 25.68 mm. |
| dB/m ranked reverse to α, or half-power ranked with dB/m | Definition inverted | dB/m = 8.686·α preserves the α ordering (blood 538.05 > … > fat 78.10); half-power distance ln 2/(2α) reverses it (Advance 43). A reordered table is an arithmetic or definition error, not a new effect. |

## Resolution procedure

1. State the cited point as a pair first: tissue, frequency, ε′, σ,
   and source. Wrong-row signatures (481.68, 297.32) are correct
   numbers from the wrong point.
2. Recompute α, then apply exactly one conversion: dB/m =
   8.685889638·α, dB/cm = dB/m ÷ 100, dB/mm = dB/m ÷ 1000. Half,
   double, α-as-dB, and ln-10 signatures each break this one step.
3. Check the distances against their dB values: rate × half-power
   distance = 3.0103 dB, rate × δ = 8.686 dB, rate × 10 dB distance
   = 10 dB, in that order 7.73 < 22.31 < 25.68 mm at this point.
4. Check field and power over a model 10 mm: field 63.87%, power
   40.80%, both −3.89 dB. Two different dB losses for field and power
   means the 10/20 pairing was crossed.
5. Confirm on the second node (Advance 42, Exercise O): console and
   CoCalc dB/m and distances must match to printed precision on the
   same cited point. Log both input sets on a mismatch; never
   average them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz dB rate is fabricated — UNAVAILABLE, never filled in to
  complete a table.
- No dB rate or distance here is a dose, a safe depth, a shielding
  or device specification, or exposure guidance; they are model
  quantities at one cited frequency point. No transmission, no
  exposure procedure, no device: live RF UNAVAILABLE until Erik
  connects a real calibrated device he owns.

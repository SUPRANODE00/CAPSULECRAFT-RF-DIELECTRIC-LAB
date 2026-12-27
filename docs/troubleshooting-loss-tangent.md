# Troubleshooting loss-tangent errors by signature (Advance 50)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Reference case (Advances 47–49): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ = σ/(ωε₀) **12.766**. Correct: tan δ = ε″/ε′
**0.2422**, loss angle δ **13.62°**, Q = 1/tan δ **4.128**,
α **44.83 Np/m**, skin depth **22.31 mm**. Every signature below is
recomputed in `tests/test_calculator.js`. Diagnose by the number you
got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| **0.0330** | σ/ε′ filed as tan δ: 1.74/52.7 | σ is not ε″. The ωε₀ conversion is missing: ε″ = σ/(ωε₀) = 12.766 first, then divide by ε′. 0.0330 is too small by exactly that conversion. |
| **12.766** | ε″ filed as tan δ | 12.766 is ε″ itself. tan δ is the ratio ε″/ε′ = 0.2422, dimensionless and below 1 at every cited 2.45 GHz point (blood highest, 0.3202). |
| **24.22** | Percent filed as the ratio | 24.22 is 100·tan δ. State the form: ratio 0.2422, or 24.22% — never a bare 24.22 as tan δ. |
| **4.128** | Q filed as tan δ, or ratio inverted ε′/ε″ | Both land on 4.128 because Q = ε′/ε″ = 1/tan δ. A tan δ above 1 at this point is the reciprocal; check which quantity the column holds. |
| **0.4845** | Double-count: extra tan δ left non-zero on published σ | Published σ already carries the loss; adding tan δ 0.2422 again doubles ε″ and tan δ (0.4845, Q halves to 2.064). Set extra tan δ to 0 for published points. |
| **0.4922** | √tan δ filed as tan δ | √0.2422 = 0.4922, close to the double-count 0.4845 but not equal — the pair separates only at printed precision. Neither is correct; do not average them. |
| **13.62** as tan δ, or **0.2377** as δ in degrees | Loss angle and its tangent swapped; radians as degrees | δ = atan(tan δ) = 13.62° = 0.2377 rad. 13.62 is an angle, 0.2377 is that angle in radians; tan δ itself is 0.2422. |
| **0.1194**, or **0.1211** | tan(δ/2), or tan δ halved | 0.1194 = tan(6.81°) is the η-phase tangent (Advance 47: η phase is half the loss angle); 0.1211 = 0.2422/2. Near-miss pair — both wrong as tan δ, and they differ from each other. |
| **0.2354** | sin δ filed as tan δ | sin 13.62° = 0.2354, close to tan δ 0.2422 at this small angle. Close is not correct: tan δ = ε″/ε′ exactly, sin δ = ε″/√(ε′²+ε″²). |
| **242.24** | GHz typed as MHz in ε″ = σ/(ωε₀) | ω 1000× too small makes ε″ and tan δ 1000× too large: 242.24. Frequency in Hz in code (2.45 GHz = 2450000000). |
| **0.2499**, or **0.2463** | Wrong cited point: muscle 1.80 GHz, or 3.00 GHz | Both are correct tan δ at their own cited points (Advance 47 sweep, minimum 0.2422 at 2.45 GHz among cited points). State tissue *and* frequency as a pair. |
| **−0.2422** | Sign carried from ε = ε′ − jε″ (e^(jωt)) into the ratio | tan δ is filed positive, 0.2422; the minus belongs to the complex-permittivity convention, not the loss ratio. |
| **−6.16 dB** filed as tan δ | 10·log₁₀(tan δ) filed as the ratio | −6.16 dB is a level form of 0.2422. File the ratio, or label the dB form — never mix them in one column. |
| tan δ ranked with α, or Q ranked with tan δ | Ordering inverted (Advance 49) | tan δ blood 0.3202 > skin 0.2819 > bone 0.2510 > muscle 0.2422 > fat 0.1528 is not the α ordering (bone beats muscle on tan δ, loses on α); Q reverses tan δ (fat 6.542 … blood 3.123). A reordered table is a definition error, not a new effect. |
| Loss angle **13.62°** read as skin depth, or δ called a depth | Angle/depth confusion | Skin depth is 22.31 mm, a length; δ here is the 13.62° loss angle. Same Greek letter, different quantity — units decide. |

## Resolution procedure

1. State the cited point as a pair first: tissue, frequency, ε′, σ,
   and source. Wrong-row signatures (0.2499, 0.2463) are correct
   numbers from the wrong point.
2. Recompute in order: ε″ = σ/(ωε₀) with ω in rad/s, then
   tan δ = ε″/ε′, δ = atan(tan δ), Q = 1/tan δ. Each signature
   above breaks exactly one of these steps.
3. Check the identities: tan δ · Q = 1, tan(δ) = tan δ, η phase =
   δ/2 (6.81° here). A result failing an identity names its own
   error.
4. Check magnitude sanity: tan δ below 1 and Q above 1 at every
   cited 2.45 GHz point; tan δ ≥ 1, 24.22, or 242.24 means percent,
   reciprocal, or frequency-unit slip.
5. Confirm on the second node (Advance 48, Exercise Q): console and
   CoCalc tan δ, loss angle, and Q must match to printed precision
   on the same cited point. Log both input sets on a mismatch; never
   average them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz tan δ is fabricated — UNAVAILABLE, never filled in to
  complete a table.
- No tan δ, loss angle, or Q here is a dose, a safe depth, a
  shielding or device specification, or exposure guidance; they are
  model quantities at one cited frequency point. No transmission,
  no exposure procedure, no device: live RF UNAVAILABLE until Erik
  connects a real calibrated device he owns.

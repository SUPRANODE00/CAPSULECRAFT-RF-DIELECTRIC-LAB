# Troubleshooting β / phase-velocity errors by signature (Advance 38)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Reference case (Advances 35–37): cited muscle point at 2.45 GHz
(Moqadam & Kazemi 2023 Table 2 in `data/materials.json`): ε′ 52.7,
σ 1.74 S/m, ε″ 12.766. Correct: α **44.83 Np/m**, β **375.45 rad/m**,
λ **16.74 mm**, vp **41.00 Mm/s (0.1368c)**, slowing factor **7.312**,
phase advance **21.51°/mm**. Every signature below is recomputed in
`tests/test_calculator.js`. Diagnose by the number you got, not by
re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| β **44.83 rad/m**, vp **343.41 Mm/s = 1.1455c** | α filed as β (the −1 root taken where β takes +1) | 44.83 is muscle α in Np/m. vp = ω/44.83 exceeds c, which from these cited inputs is an error signature, never a discovery. Correct β is 375.45 rad/m. |
| β **372.76 rad/m**, vp **41.30 Mm/s** | Lossless shortcut β = k₀√ε′, σ dropped | A near-miss: β under-reported by 0.72%, vp over-reported. It sits *below* the correct β — that direction is the tell against the next row. |
| β **378.11 rad/m**, vp **40.71 Mm/s** | β = k₀√\|ε\|, magnitude used where the +1 root belongs | Also a near-miss, but *above* correct β (+0.71%): √\|ε\| over-counts the loss contribution that the exact root splits between α and β. Lossless errs low, magnitude errs high; correct 375.45 lies between them. |
| β **2706.05 rad/m**, vp **5.69 Mm/s** | β = k₀ε′, square root dropped | ε′ 52.7 multiplied instead of rooted inflates β by √ε′ ≈ 7.26×. A β in the thousands at 2.45 GHz for a cited tissue point is this slip. |
| β **183.46 rad/m**, vp **83.91 Mm/s** | β = k₀√ε″, loss part rooted instead of ε′ | ε″ 12.766 in place of ε′ 52.7. The value lands near cortical bone's correct β (174.71), so it can masquerade as a tissue mix-up — check which permittivity went under the root first. |
| β **59.75 rad/m**, vp **257.62 Mm/s** | β = 1/λ, the 2π dropped | 1/0.01674 m = 59.75 is cycles per metre, not radians per metre: β = 2π/λ. The same slip in vp form is vp = f/β = **6.53 Mm/s**, exactly 2π below the correct 41.00. |
| β **51.35 rad/m**, vp **299.79 Mm/s = c** | Free-space k₀ reported as the in-medium β | 51.35 rad/m is k₀ at 2.45 GHz; the tissue never entered the calculation. vp exactly c at a cited tissue point means ε′ was never applied. |
| β **21.51 rad/m**, vp **715.61 Mm/s = 2.387c** | Phase advance in °/mm filed as β in rad/m | 21.51 is the correct phase advance per millimetre (Advance 35), a different quantity with different units. Its mirror image: β converted to degrees, **21511.51**, filed as rad/m gives vp **0.72 Mm/s**. Units are part of the number. |
| vp **2192.02 Mm/s**, or vp **7.312 Mm/s** | Slowing factor inverted, or filed as a velocity | vp = c·7.312 multiplies where it must divide: vp = c/7.312 = 41.00 Mm/s. And 7.312 itself is the dimensionless slowing factor c/vp, never a velocity in Mm/s. |
| β **457.04 rad/m**, vp **33.68 Mm/s** | Wrong cited point: 3.00 GHz β mixed with 2.45 GHz ω | 457.04 is muscle β at its cited 3.00 GHz point (ε′ 52.06, σ 2.14); dividing 2.45 GHz ω by it fabricates 33.68. The trap: vp at the correct 3.00 GHz point is 41.24 Mm/s, close to 41.00, so a vp-only check hides the mix-up — β and f must be checked as a pair. |
| vp ranked in the same order as β, or a group velocity quoted | Definition inverted / finite difference across cited points | vp = ω/β at one frequency, so vp ordering is exactly reverse to β (Advance 37). Group velocity is UNAVAILABLE from these sparse cited points; any number produced by differencing them is a signature of this error, not a result. |

## Resolution procedure

1. State the cited point as a pair first: tissue, frequency, ε′, σ,
   and source. Half the signatures above are a correct number from
   the wrong point or the wrong quantity, not bad arithmetic.
2. Check the two identities before trusting β: β² − α² = k₀²ε′ and
   2αβ = k₀²ε″. α-as-β, lossless, magnitude, and dropped-root slips
   each break at least one identity at the cited point.
3. Check vp three ways: vp = ω/β, vp = f·λ with λ = 2π/β, and
   vp < c with slowing factor c/vp > 1. A missing 2π, an inverted
   slowing factor, or a °/mm mix-up fails at least one of the three.
4. Locate β against its near-miss bracket: lossless 372.76 below,
   magnitude 378.11 above, correct 375.45 between. A β outside that
   bracket at this point is a gross error, not a rounding choice.
5. Confirm on the second node (Advance 36, Exercise M): console and
   CoCalc β/vp must match to the printed precision on the same cited
   point. Log both input sets on a mismatch; never average them.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz β or vp is fabricated — UNAVAILABLE, never filled in to
  complete a table.
- No β or vp here is a signal delay, a device property, or a dose;
  vp is the speed of a constant-phase point of the model wave at one
  cited frequency — never a dose, not exposure guidance. No
  transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

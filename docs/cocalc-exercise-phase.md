# CoCalc Exercise K: Γ / η phase angles in Python (Advance 30)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

## Task (second node for Advance 29)

In CoCalc, run `notebooks/cocalc_exercises.py`. `interface_reflection(...)`
now also returns `eta1_phase_deg`, `eta2_phase_deg`, and
`gamma_phase_deg`, alongside the existing `tau_phase_deg`. Same cited
2.45 GHz points (Moqadam & Kazemi 2023 Table 2, in
`data/materials.json`) as the browser node in
`docs/gamma-eta-phase.md`; the two nodes must agree to the printed
precision. No new data point is introduced.

Convention, stated with every phase: time dependence e^(jωt), so a
lossy dielectric is ε = ε′ − jε″ with ε″ = σ/(ωε₀) > 0. Then η phase
= ½·atan(ε″/ε′) ≥ 0 for a passive lossy medium, and Γ phase =
atan2(Im Γ, Re Γ) in (−180°, +180°]. Under the opposite convention
e^(−iωt) every phase negates (complex conjugates) while every
magnitude — |η|, |Γ|, VSWR, return loss, mismatch loss — is
unchanged. A phase quoted without its convention is not a result.

## Expected η phase per cited tissue (2.45 GHz)

| Tissue | ε′ | σ (S/m) | η phase |
|---|---|---|---|
| Blood | 58.2 | 2.54 | +8.88° |
| Skin (dry) | 38 | 1.46 | +7.87° |
| Cortical bone | 11.4 | 0.39 | +7.04° |
| Muscle | 52.7 | 1.74 | +6.81° |
| Fat (not infiltrated) | 5.28 | 0.11 | +4.35° |

η phase orders by loss tangent ε″/ε′, not by σ and not by |η|.
Dropping the ½ doubles every angle (muscle 13.62° instead of 6.81°) —
that is the angle of ε, not of η; the square root in η = √(μ/ε)
halves it.

## Expected Γ phase per interface (2.45 GHz, direction matters)

| Interface | \|Γ\| | Γ phase | τ phase |
|---|---|---|---|
| Fat → muscle | 0.5226 | +178.29° | +1.87° |
| Muscle → fat | 0.5226 | −1.71° | −0.59° |
| Blood → fat | 0.5449 | −2.93° | −1.03° |
| Skin (dry) → fat | 0.4632 | −3.00° | −0.95° |
| Muscle → cortical bone | 0.3647 | +0.28° | +0.08° |
| Skin (dry) → muscle | 0.0797 | −173.36° | −0.57° |
| Blood → muscle | 0.0349 | −31.11° | −1.00° |
| Muscle → muscle | 0 | undefined (`math.nan`) | 0.00° |

## Checks that must hold in Python

- **Reversal shifts Γ phase by exactly 180°** (mod 360°): fat →
  muscle +178.29°, muscle → fat −1.71° = 178.29° − 180°, because
  reversing negates Γ. |Γ|, VSWR, return loss and mismatch loss do
  not move. τ phase does **not** shift by 180° (+1.87° vs −0.59°),
  because τ_reverse = 1 − Γ_forward, not −τ_forward.
- **Near 180° vs near 0° is the sign of the η step.** Going to a
  lower |η| Γ phase sits near ±180°; going to a higher |η| it sits
  near 0°. The small departure from exactly 0°/180° is the loss:
  magnitude-only or lossless η makes Γ purely real and erases the
  whole 1.71° departure for fat → muscle.
- **Small |Γ| makes phase fragile.** Blood → muscle has the smallest
  |Γ| in the table (0.0349) but by far the largest departure from
  0°/180°: −31.11°, where magnitude-only η reports 0°. When the two
  |η| nearly match, the η-phase difference (blood +8.88° vs muscle
  +6.81°) dominates what little Γ remains.
- **Γ = 0 has no phase.** Same medium both sides gives Γ = 0 exactly;
  `gamma_phase_deg` is `math.nan`, never `cmath.phase(0j)` = 0.0
  read as a measured 0°. τ = 1 there, so τ phase 0.00° is real.
- **Phase is not power.** Γ phase +178.29° does not change the
  reflected fraction |Γ|² = 27.32%, and no angle here is a dose, a
  delay in a real device, or a measurement.

## Honesty gates

- Both sides must be cited points at the same frequency; a missing
  point (blood 5.8 GHz) stays UNAVAILABLE — never scaled from another
  frequency to fill a row, and its phase is likewise UNAVAILABLE.
- State the e^(jωt) convention with any quoted phase; a negated
  phase from the opposite convention is the same physics, not a
  disagreement — but mixing conventions inside one calculation is
  an error.
- Angles here are interface model quantities before attenuation
  inside medium 2 — never a dose, not a measurement, not an antenna
  or transmitter specification. No transmission, no exposure
  procedure, no device: live RF UNAVAILABLE until Erik connects a
  real calibrated device he owns.
- If the Python node disagrees with the browser node, log both input
  sets in the lab notebook; never force agreement by editing a cited
  value.

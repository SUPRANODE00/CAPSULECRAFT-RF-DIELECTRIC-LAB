# Γ and η phase angles from the cited points (Advance 29)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

## Model and sign convention

Same flat interface, one frequency (2.45 GHz, Moqadam & Kazemi 2023
Table 2 points in `data/materials.json`), complex η and Γ as in
`docs/interface-reflection.md`. This advance reads the **angles** the
calculator already returns (`eta1.phaseDeg`, `eta2.phaseDeg`,
`gammaPhaseDeg`, `tauPhaseDeg` on `interfaceReflection(...)` in
`assets/calculator.js`); every number below is recomputed in
`tests/test_calculator.js`.

Convention, stated once and used everywhere in this lab: time
dependence e^(jωt), so a lossy dielectric is ε = ε′ − jε″ with
ε″ = σ/(ωε₀) > 0, and

- **η phase** = ½·atan(ε″/ε′) — the half is not optional: η =
  √(μ/ε), and the square root halves the angle of ε. η phase is
  ≥ 0 for a passive lossy medium in this convention, and 0 only when
  σ = 0.
- **Γ phase** = atan2(Im Γ, Re Γ), reported in (−180°, +180°].
- Under the opposite convention e^(−iωt) every phase on this page
  negates (complex conjugates) while every magnitude — |η|, |Γ|,
  VSWR, return loss, mismatch loss — is unchanged. A phase quoted
  without its convention is not a result.

## η phase per cited tissue (2.45 GHz)

| Tissue | ε′ | σ (S/m) | ε″ | ε″/ε′ | \|η\| (Ω) | η phase |
|---|---|---|---|---|---|---|
| Blood | 58.2 | 2.54 | 18.635 | 0.3202 | 48.19 | +8.88° |
| Skin (dry) | 38 | 1.46 | 10.712 | 0.2819 | 59.96 | +7.87° |
| Cortical bone | 11.4 | 0.39 | 2.861 | 0.2510 | 109.89 | +7.05° |
| Muscle | 52.7 | 1.74 | 12.766 | 0.2422 | 51.16 | +6.81° |
| Fat (not infiltrated) | 5.28 | 0.11 | 0.807 | 0.1528 | 163.01 | +4.35° |

η phase orders by loss tangent ε″/ε′, **not** by σ and not by |η|:
blood has the largest phase (+8.88°) and fat the smallest (+4.35°),
while fat's |η| is more than three times blood's. Dropping the ½
doubles every angle (muscle 13.62° instead of 6.81°) — that is the
angle of ε, not of η.

## Γ phase per interface (2.45 GHz, direction matters)

| Interface | Γ | \|Γ\| | Γ phase | τ phase |
|---|---|---|---|---|
| Fat → muscle | −0.522414 + 0.015634j | 0.5226 | +178.29° | +1.87° |
| Muscle → fat | +0.522414 − 0.015634j | 0.5226 | −1.71° | −0.59° |
| Blood → fat | +0.544236 − 0.027864j | 0.5449 | −2.93° | −1.03° |
| Skin (dry) → fat | +0.462529 − 0.024200j | 0.4632 | −3.00° | −0.95° |
| Muscle → cortical bone | +0.364654 + 0.001789j | 0.3647 | +0.28° | +0.08° |
| Skin (dry) → muscle | −0.079168 − 0.009216j | 0.0797 | −173.36° | −0.57° |
| Blood → muscle | +0.029891 − 0.018041j | 0.0349 | −31.11° | −1.00° |
| Muscle → muscle | 0 | 0 | undefined | 0.00° |

## Reading it

- **Reversing negates Γ, so its phase shifts by exactly 180°**
  (mod 360°): fat → muscle +178.29°, muscle → fat −1.71° =
  178.29° − 180°. |Γ|, VSWR, return loss and mismatch loss
  (Advance 23) do not move. τ phase does **not** shift by 180°:
  +1.87° vs −0.59°, because τ_reverse = 1 − Γ_forward (Advance 17),
  not −τ_forward.
- **Near 180° vs near 0° is the sign of the η step.** Going to a
  lower |η| (fat → muscle, skin → muscle) Γ is mostly negative
  real, phase near ±180°; going to a higher |η| (muscle → fat,
  blood → fat) phase is near 0°. The small departure from exactly
  0°/180° is the loss: with lossless or magnitude-only η, Γ is
  purely real and the phase is exactly 0° or 180° — for fat → muscle
  that erases the whole 1.71° departure.
- **Small |Γ| makes phase fragile.** Blood → muscle has the smallest
  |Γ| in the table (0.0349) but by far the largest departure from
  0°/180°: −31.11°. When the two |η| nearly match, the η-phase
  difference (blood +8.88° vs muscle +6.81°) dominates what little
  Γ remains. Magnitude-only η reports 0° there — a 31.11° error on
  a quantity whose magnitude looked almost right (Advance 14).
- **Γ = 0 has no phase.** Same medium both sides gives Γ = 0
  exactly, and the phase of zero is undefined — not 0°. The
  calculator returns `gammaPhaseDeg: NaN` in that case (Advance 29;
  earlier it returned atan2(0, 0) = 0, which must not be read as a
  measured 0°). τ = 1 there, so τ phase 0.00° is real.
- **Phase is not power.** Γ phase +178.29° does not change the
  reflected fraction |Γ|² = 27.32% (Advance 11), and no angle on
  this page is a dose, a delay in a real device, or a measurement:
  it is the argument of a model quantity at one cited frequency.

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

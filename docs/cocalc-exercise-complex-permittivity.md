# CoCalc Exercise W: complex permittivity ε in Python (Advance 66)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Task

Second node for Advance 65 (`docs/complex-permittivity.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `complex_permittivity_real` (= ε′),
`complex_permittivity_imag` (= −ε″, negative for passive loss),
`complex_permittivity_magnitude` (= |ε| = √(ε′² + ε″²)), and
`complex_permittivity_phase_deg` (= −atan2(ε″, ε′)) for ε = ε′ − jε″
under e^(jωt), matching the browser console at the same cited points.
Lossless input (σ = 0) gives ε = 52.70 + j0 for muscle ε′ = 52.7,
|ε| = ε′, and phase exactly 0°.

Three identities check any row: N² = ε with N = n′ − jκ (Exercise S),
∠ε = −(loss angle) (Exercise Q), and ∠γ = 90° + ∠ε/2 (Exercise U).
For muscle at 2.45 GHz, ∠ε = −13.62°, so ∠η = +6.81° and
∠γ = +83.19°. Under the opposite e^(−jωt) convention ε conjugates to
ε′ + jε″ and its phase negates, while ε′, ε″, and |ε| are unchanged —
state the convention with any reported phase; never average +13.62°
with −13.62° into a fabricated 0°.

## Expected results (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

| Tissue | ε = ε′ − jε″ | \|ε\| | ∠ε |
|---|---|---:|---:|
| Blood | 58.20 − j18.635 | 61.11 | −17.75° |
| Muscle | 52.70 − j12.766 | 54.22 | −13.62° |
| Skin, dry | 38.00 − j10.712 | 39.48 | −15.74° |
| Bone, cortical | 11.40 − j2.861 | 11.75 | −14.09° |
| Fat, not infiltrated | 5.28 − j0.807 | 5.34 | −8.69° |

The self-check recomputes that |ε| ordering matches the ε′ ordering
(blood > muscle > skin > bone > fat; blood/fat ratio 11.44), while
|∠ε| follows tan δ instead (blood > skin > bone > muscle > fat):
bone and muscle swap places between the two rankings. Ranking by |ε|
as if it were loss, or by |∠ε| as if it were permittivity, inverts
that pair.

## Checks that must hold

- **65.47** for muscle is the scalar sum ε′ + ε″, never |ε| 54.22;
  **39.93** is ε′ − ε″. ε is complex — its parts are never added or
  subtracted as scalars, and |ε| 54.22 reported as ε′ overstates ε′
  by 1.52 and double-counts loss downstream.
- **σ filed as ε″** (52.70 − j1.74) gives |ε| 52.73, ∠ε −1.89° — the
  near-lossless look-alike. ε″ = σ/(ωε₀) = 12.766, not σ itself.
  Double-counted loss (ε″ = 25.532) gives |ε| 58.56, ∠ε −25.85°;
  for published σ the tan δ input stays 0.
- **+13.62°** with ε′ − jε″ parts is the opposite time convention or
  a dropped minus: magnitudes agree, every derived phase (η, Γ, γ)
  then disagrees in sign.
- Muscle cited sweep: |ε| 58.14 → 55.20 → 54.22 → 53.62 → 50.87
  falls at every cited step; ∠ε −18.84° → −14.03° → −13.62° →
  −13.84° → −17.60° is non-monotonic, |∠ε| smallest at 2.45 GHz
  among the cited points only. Nothing between rows is interpolated.

## Honesty gates

- ε, |ε|, and ∠ε are model quantities at one cited frequency point —
  never a dose, a safe depth, a shielding specification, not a
  measurement, and not a heating, safety, antenna, or transmitter
  specification.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency; its ε is likewise UNAVAILABLE.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

Next queued advance: assessment complex-permittivity ordering, then
troubleshooting — each verified before it is called done.

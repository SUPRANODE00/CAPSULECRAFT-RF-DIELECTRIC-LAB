# CoCalc Exercise Y: intrinsic impedance η in Python (Advance 72)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and never a dose, and this page is not
exposure guidance.

## Task

Second node for Advance 71 (`docs/intrinsic-impedance.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns `intrinsic_impedance_real_ohm`,
`intrinsic_impedance_imag_ohm`, `intrinsic_impedance_magnitude_ohm`
(= |η| = η₀/√|ε|), and `intrinsic_impedance_phase_deg`
(= +½·atan2(ε″, ε′) = −∠ε/2) for η = η₀/√ε, ε = ε′ − jε″, μr = 1,
under e^(jωt), matching the browser console at the same cited points.
Lossless input (σ = 0) gives η = 51.90 + j0 Ω for muscle ε′ = 52.7 and
phase exactly 0°.

Three identities check any row: η·N = η₀ = 376.73 Ω (Exercise S),
∠η = −∠ε/2 (Exercise W), and ∠η = 90° − ∠γ (Exercise U). For muscle
at 2.45 GHz, ∠ε = −13.62° and ∠γ = +83.19°, so ∠η = +6.81° both ways,
and the Python η matches `interface_reflection(...)`'s η for muscle as
medium 2 exactly. Under the opposite e^(−jωt) convention η conjugates
and its phase negates, while |η| is unchanged — state the convention
with any reported phase; never average +6.81° with −6.81° into a
fabricated 0°.

## Expected results (2.45 GHz, Moqadam & Kazemi 2023 Table 2)

| Tissue | η = Re + j·Im (Ω) | \|η\| (Ω) | ∠η |
|---|---|---:|---:|
| Fat, not infiltrated | 162.54 + j12.35 | 163.01 | +4.35° |
| Bone, cortical | 109.06 + j13.48 | 109.89 | +7.04° |
| Skin, dry | 59.39 + j8.21 | 59.96 | +7.87° |
| Muscle | 50.80 + j6.07 | 51.16 | +6.81° |
| Blood | 47.61 + j7.44 | 48.19 | +8.88° |

The self-check recomputes that |η| ordering (fat > bone > skin >
muscle > blood; fat/blood ratio 3.3825) is the exact reverse of the
|ε| ordering in Advance 65, because |η| ∝ 1/√|ε|, while ∠η follows
tan δ instead (blood > skin > bone > muscle > fat): bone and muscle
swap places between the two rankings. Ranking by |η| as if it were
loss, or by ∠η as if it were impedance magnitude, inverts that pair.
Im(η) alone ranks bone highest (13.48 Ω) — it is neither |η| nor ∠η.

## Checks that must hold

- **56.86 Ω** for muscle is the scalar sum Re + Im, never |η|
  51.16 Ω; **44.73 Ω** is Re − Im. η is complex — its parts are never
  added or subtracted as scalars.
- **Lossless η₀/√ε′ = 51.90 + j0 Ω** overstates |η| by 0.73 Ω and
  drops the phase; **magnitude-only 51.16 + j0 Ω** keeps |η| but also
  drops ∠η +6.81°. Close is still a different model.
- **σ filed as ε″** (ε = 52.70 − j1.74) gives η = 51.87 + j0.86 Ω,
  ∠η +0.95° — the near-lossless look-alike. ε″ = σ/(ωε₀) = 12.766,
  not σ itself. Double-counted loss (ε″ = 25.532) gives
  η = 47.98 + j11.01 Ω, |η| 49.23 Ω, ∠η +12.92°; for published σ the
  tan δ input stays 0.
- **η₀/ε′ = 7.15 Ω** is the missing-square-root error, an order of
  magnitude low. **−6.81°** with Re + j·Im parts as above is the
  opposite time convention or a dropped minus.
- Muscle cited sweep: |η| 49.41 → 50.71 → 51.16 → 51.45 → 52.82 Ω
  rises at every cited step; ∠η +9.42° → +7.02° → +6.81° → +6.92° →
  +8.80° is non-monotonic, smallest at 2.45 GHz among the cited
  points only. Nothing between rows is interpolated.

## Honesty gates

- η, |η|, and ∠η are model quantities at one cited frequency point —
  never a dose, a safe depth, a shielding specification, not a
  measurement, and not a heating, safety, antenna, or transmitter
  specification.
- A missing point (blood 5.8 GHz) stays UNAVAILABLE — never scaled
  from another frequency; its η is likewise UNAVAILABLE.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

Next queued advance: assessment intrinsic-impedance ordering, then
troubleshooting — each verified before it is called done.

# CoCalc Exercise AQ: complex Poynting vector in Python (Advance 126)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. No power
density here is a measured power, a dose, a safe depth, or an
exposure instruction; it is model arithmetic on a cited point only,
never a dose.

## Task

Second node for Advance 125
(`docs/complex-poynting-power-density.md`): run
`notebooks/cocalc_exercises.py` in CoCalc (or locally) and confirm
`calculate(...)` now also returns
`complex_poynting_real_per_unit_rms_e_field_w_per_m2`,
`complex_poynting_imag_per_unit_rms_e_field_w_per_m2`,
`complex_poynting_magnitude_per_unit_rms_e_field_w_per_m2`,
`complex_poynting_phase_deg`, `reactive_to_real_poynting_ratio`, and
`time_average_power_density_per_unit_rms_e_field_w_per_m2`. With RMS
phasors under e^(jωt), at |E_rms| = 1 V/m (W/m² per (V/m)², tabled
below in mW/m²):

    S_c        = E_rms · conj(H_rms) = conj(Y) = G − jB
    <S>        = Re(S_c) = G = n′/η₀   (μr = 1; time-average transport)
    Im(S_c)    = −B = κ/η₀ ≥ 0         (reactive; zero net transport)
    |S_c|      = |Y| = 1/|η|
    phase(S_c) = +phase(η) = loss angle / 2
    Im/Re      = κ/n′ = tan(loss angle / 2),  NOT tan δ

The Python node must match the browser console at the same cited
points (Moqadam & Kazemi 2023 Table 2, 2.45 GHz) — the identities
S_c = conj(Y), <S> = Re(S_c), phase(S_c) = phase(η), Im/Re = κ/n′,
and 2α·Re(S_c) = σ_eff, checked to floating-point round-off in the
self-check, are the test, not a new measurement. Convention gate:
with peak phasors the same physics is (1/2)·E_peak·conj(H_peak),
exactly half every part (muscle 9.7043 + j1.1586 mW/m²); a factor of
two is a convention statement, never a disagreement — but the
convention must be filed with the number. S scales as |E_rms|²; no
entered or measured field is claimed here. Lossless (σ = 0):
Im(S_c) = 0, phase exactly 0°, Re(S_c) = √ε′/η₀ — never a fabricated
reactive part.

## Expected results (2.45 GHz, cited points; mW/m² per (V/m)²)

| Tissue | ε′ | σ (S/m) | Re(S_c) = <S> | Im(S_c) | \|S_c\| | phase(S_c) | Im/Re |
|---|---:|---:|---:|---:|---:|---:|---:|
| Blood | 58.20 | 2.54 | 20.5019 | 3.2022 | 20.7505 | +8.8774° | 0.1562 |
| Muscle | 52.70 | 1.74 | 19.4085 | 2.3172 | 19.5464 | +6.8085° | 0.1194 |
| Skin, dry | 38.00 | 1.46 | 16.5216 | 2.2841 | 16.6787 | +7.8712° | 0.1382 |
| Bone, cortical | 11.40 | 0.39 | 9.0316 | 1.1161 | 9.1003 | +7.0449° | 0.1236 |
| Fat, not infiltrated | 5.28 | 0.11 | 6.1171 | 0.4648 | 6.1347 | +4.3452° | 0.0760 |

Re(S_c) ordering (blood > muscle > skin > bone > fat) is the n′
ordering, because Re(S_c) = n′/η₀ — not the σ ordering and not the α
ordering: bone's σ is 3.5× fat's, yet its <S> is only 1.4763× fat's.
Im(S_c) follows κ. Phase is exactly the η phase: blood highest at
+8.8774°, fat lowest at +4.3452°, and Im/Re = κ/n′ lets skin
(0.1382) and bone (0.1236) pass muscle (0.1194) while their <S> stays
below. Blood/fat <S> ratio 3.3516 — the n′ ratio, not the σ ratio
23.09. Density does not enter S_c at all. Muscle sweep (cited points
only): Re(S_c) falls monotonically 19.9677 → 18.7085 mW/m² from
0.90 → 5.80 GHz even though σ rises 5.28×, because n′ falls as ε′
falls; Im(S_c), phase, and Im/Re are non-monotonic, lowest at
2.45 GHz among the cited points. Nothing between or beyond the cited
points is claimed and no interpolation is performed.

## Checks that must hold

- **Peak/RMS factor two:** 9.7043 + j1.1586 filed without the
  peak-phasor convention — exactly half; or 38.8170 double-counting
  the 1/2.
- **|S_c| filed as time-average:** 19.5464 instead of Re(S_c)
  19.4085 — close, and separates only when Im/phase are filed beside
  it.
- **1/Re(η) filed as Re(S_c):** 19.6852 — Re(1/η) is G, 1/Re(η) is
  not.
- **Y filed instead of conj(Y):** 19.4085 − j2.3172, phase −6.8085° —
  the reactive sign flips; under e^(jωt) Im(S_c) ≥ 0 for passive loss.
- **tan δ filed as Im/Re:** 0.2422 instead of κ/n′ = 0.1194 — the loss
  angle is twice phase(S_c), so its tangent is not the ratio.
- **Lossless √ε′/η₀ filed as the full answer:** 19.2697 + j0 — Re is
  a near-miss, Im = 0 and phase 0° separate it.
- **σ filed as power density:** 1740 mW/m² — that is 2α·Re(S_c), a
  dissipated W/m³ figure wearing W/m² units.
- **Double-counted loss** (extra tan δ on published σ):
  19.7980 + j4.5433, phase +12.9246° — Im nearly doubles, Re barely
  moves, so Re alone cannot clear it.
- **σ-as-ε″:** 19.2723 + j0.3181, phase +0.9455° — near the lossless
  signature, separates on Im/phase.
- **GHz-as-MHz:** 212.5094 + j211.6339, phase +44.8817° — ε″ explodes
  1000× and S_c rotates toward 45°.

## Honesty gates

- Cited points only; a missing point (blood 5.8 GHz) stays
  UNAVAILABLE — never scaled or interpolated from another frequency,
  and its power density is likewise UNAVAILABLE.
- Do not read S_c, <S>, or Im/Re as a dose, safe-depth, penetration
  claim, build thickness, or shielding specification.
- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.
  Next: assessment complex-Poynting ordering (Advance 127).

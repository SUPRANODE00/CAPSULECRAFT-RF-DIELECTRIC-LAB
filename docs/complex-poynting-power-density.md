# Complex Poynting vector / time-average power density (Advance 125)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` and is
never interpolated or invented. No power density here is a measured
power, a dose, a safe depth, or an exposure instruction; it is model
arithmetic on a cited point only — never a dose.

## Definition (RMS phasors, per unit E-field)

Conduction vs displacement current (Advance 119) split J; intrinsic
admittance (Advance 77) gave Y = 1/η = G + jB. This advance states the
power flow directly. With RMS phasors under e^(jωt), at |E_rms| = 1 V/m
(values in W/m² per (V/m)², tabled below in mW/m²):

    S_c        = E_rms · conj(H_rms) = conj(Y) = G − jB
    <S>        = Re(S_c) = G = n′/η₀   (μr = 1; time-average transport)
    Im(S_c)    = −B = κ/η₀ ≥ 0         (reactive; zero net transport)
    |S_c|      = |Y| = 1/|η|
    phase(S_c) = +phase(η) = loss angle / 2
    Im/Re      = κ/n′ = tan(loss angle / 2),  NOT tan δ

`assets/calculator.js` `calculate(...)` now returns
`complexPoyntingRealPerUnitRmsEFieldWPerM2`,
`complexPoyntingImagPerUnitRmsEFieldWPerM2`,
`complexPoyntingMagnitudePerUnitRmsEFieldWPerM2`,
`complexPoyntingPhaseDeg`, `reactiveToRealPoyntingRatio`, and
`timeAveragePowerDensityPerUnitRmsEFieldWPerM2` (= Re(S_c)).
Muscle at 2.45 GHz: S_c = 19.4085 + j2.3172 mW/m² per (V/m)²,
|S_c| = 19.5464, phase = +6.8085°, Im/Re = 0.1194.

Convention gate: with peak phasors the same physics is
(1/2)·E_peak·conj(H_peak), exactly half every part (muscle
9.7043 + j1.1586). A factor of two is a convention statement, never a
disagreement — but the convention must be filed with the number.
S scales as |E_rms|² (doubling E quadruples S); no entered or measured
field is claimed here.

Identity check tying power flow to dissipation, per unit |E_rms|²:

    2α·Re(S_c) = σ_eff

Muscle 2.45 GHz: 2 × 44.8257 × 0.0194085 = 1.7400 W/m³ at
|E_rms| = 1 V/m. That is dissipated power density arithmetic; SAR
still needs division by ρ and an entered E-field, and neither is a
dose or safety claim here. Lossless (ε″ = 0): Im(S_c) = 0, phase
exactly 0°, Re(S_c) = √ε′/η₀ — never a fabricated reactive part.

## Cited 2.45 GHz points (Moqadam & Kazemi 2023, Table 2; mW/m² per (V/m)²)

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
Im(S_c) follows κ. Phase is exactly the η phase (Advance 29): blood
highest at +8.8774°, fat lowest at +4.3452°, and Im/Re = κ/n′ lets
skin (0.1382) and bone (0.1236) pass muscle (0.1194) while their
<S> stays below. Blood/fat <S> ratio 3.3516 — the n′ ratio, not the
σ ratio 23.09. Density does not enter S_c at all.

## Muscle sweep (cited points only; mW/m² per (V/m)²)

| f | ε′ | σ (S/m) | Re(S_c) | Im(S_c) | \|S_c\| | phase(S_c) | Im/Re |
|---|---:|---:|---:|---:|---:|---:|---:|
| 0.90 GHz | 55.03 | 0.94 | 19.9677 | 3.3124 | 20.2406 | +9.4188° | 0.1659 |
| 1.80 GHz | 53.55 | 1.34 | 19.5732 | 2.4085 | 19.7209 | +7.0151° | 0.1231 |
| 2.45 GHz | 52.70 | 1.74 | 19.4085 | 2.3172 | 19.5464 | +6.8085° | 0.1194 |
| 3.00 GHz | 52.06 | 2.14 | 19.2949 | 2.3412 | 19.4364 | +6.9182° | 0.1213 |
| 5.80 GHz | 48.485 | 4.962 | 18.7085 | 2.8958 | 18.9313 | +8.7987° | 0.1548 |

Re(S_c) falls monotonically across the cited points (19.9677 →
18.7085) even though σ rises 5.28×, because n′ falls as ε′ falls —
<S> per unit E is set by n′, while dissipation 2α·Re(S_c) = σ_eff
still rises. Im(S_c), phase, and Im/Re are non-monotonic, lowest at
2.45 GHz among the cited points, tracking the tan δ minimum
(Advance 47). Statements cover these five cited points only; nothing
between or beyond them is claimed, and no interpolation is performed.

## Error signatures (muscle, 2.45 GHz; correct 19.4085 + j2.3172, |S_c| 19.5464, +6.8085°)

- Peak/RMS factor two: 9.7043 + j1.1586 filed without the peak-phasor
  convention — exactly half; or 38.8170 double-counting the 1/2.
- |S_c| filed as time-average: 19.5464 instead of Re(S_c) 19.4085 —
  close, and separates only when Im/phase are filed beside it.
- 1/Re(η) filed as Re(S_c): 19.6852 — Re(1/η) is G, 1/Re(η) is not.
- Y filed instead of conj(Y): 19.4085 − j2.3172, phase −6.8085° —
  the reactive sign flips; under e^(jωt) Im(S_c) ≥ 0 for passive loss.
- tan δ filed as Im/Re: 0.2422 instead of κ/n′ = 0.1194 — the loss
  angle is twice phase(S_c), so its tangent is not the ratio.
- Lossless √ε′/η₀ filed as the full answer: 19.2697 + j0 — Re is a
  near-miss, Im = 0 and phase 0° separate it.
- σ filed as power density: 1740 mW/m² — that is 2α·Re(S_c), a
  dissipated W/m³ figure wearing W/m² units.
- Double-counted loss (extra tan δ on published σ):
  19.7980 + j4.5433, phase +12.9246° — Im nearly doubles, Re barely
  moves, so Re alone cannot clear it.
- σ-as-ε″: 19.2723 + j0.3181, phase +0.9455° — near the lossless
  signature, separates on Im/phase.
- GHz-as-MHz: 212.5094 + j211.6339, phase +44.8817° — ε″ explodes
  1000× and S_c rotates toward 45°.
- Claiming <S> per unit E is a dose, safe depth, or exposure level:
  no field was entered or measured; any such claim fails outright.
- Scaling or interpolating a blood 5.8 GHz power density: blood at
  5.8 GHz is `UNAVAILABLE`; any such number fails outright.

## Boundaries

Authorized equipment/services only (Erik's own GitHub/CoCalc/endpoints);
no RF jamming, no intercepting communications, no targeting, no RF
transmission or real tissue-exposure instructions. Live RF measurement:
UNAVAILABLE until Erik connects a real calibrated device.
`external_actions_enabled=false`. Next: CoCalc Exercise AQ, complex
Poynting in Python (Advance 126).

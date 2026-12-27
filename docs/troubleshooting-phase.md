# Troubleshooting Γ / η phase errors by signature (Advance 32)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

Reference case (Advance 29): cited 2.45 GHz points (Moqadam & Kazemi
2023 Table 2 in `data/materials.json`), e^(jωt) convention, phases in
(−180°, +180°]. Fat → muscle Γ phase **+178.29°**, muscle → fat
**−1.71°**, blood → muscle **−31.11°** (|Γ| 0.0349); η phase fat
**+4.35°**, muscle **+6.81°**, blood **+8.88°**; τ phase fat → muscle
**+1.87°**, muscle → fat **−0.59°**. Every signature below is
recomputed in `tests/test_calculator.js`. Diagnose by the number you
got, not by re-deriving from scratch.

## Signatures

| What you got | Likely error | Why it is that error |
|---|---|---|
| Fat → muscle Γ phase **−1.71°** | `atan(Im Γ / Re Γ)` instead of `atan2(Im Γ, Re Γ)` | atan loses the quadrant: Re Γ < 0, Im Γ > 0 is quadrant II (+178.29°), but atan returns the quadrant-IV value −1.71° — exactly the *reverse* direction's phase, so it also masquerades as a direction swap. The bug hides when Re Γ > 0: blood → muscle atan gives the correct −31.11°, so one passing case proves nothing. |
| Γ phase exactly **180°** (fat → muscle) or **0°** (blood → muscle) | Magnitude-only or lossless η | Real η makes Γ purely real, erasing the loss departure: 1.71° error fat → muscle, but **31.11°** blood → muscle, where |Γ| looked almost right (Advance 14). Exact 0°/180° at a lossy cited point is the tell. |
| η phase fat **8.69°**, muscle **13.62°**, blood **17.75°** | Dropped the ½ in η phase = ½·atan(ε″/ε′) | Each value is exactly double the correct +4.35° / +6.81° / +8.88° — that is the angle of ε, not of η = √(μ/ε); the square root halves the angle. |
| Γ phase **3.112** or **−0.543**, η phase **0.119** | Radians reported as degrees | 3.112 rad = 178.29°, −0.543 rad = −31.11°, 0.119 rad = 6.81° (muscle η). Implausibly small "degrees" that multiply by 180/π into the reference values are radians. |
| Γ phase **−178.29°**, muscle η phase **−6.81°**, blood → muscle **+31.11°** | Opposite convention e^(−iωt), or a sign flip | Every phase negates under e^(−iωt) while |Γ|, VSWR, return loss and mismatch loss are unchanged — same physics *if labelled*. Unlabelled, or averaged with an e^(jωt) value, it fabricates 0° ((+178.29 + −178.29)/2), which is neither convention's answer. In e^(jωt) a passive lossy η phase is ≥ 0; a negative η phase there is never correct. |
| Reverse Γ phase **358.29°** (or −181.71°) | 180° shift applied without wrapping to (−180°, +180°] | 178.29° + 180° = 358.29° is the same angle as −1.71° but outside the lab's reported range; subtract 360°. Compare phases modulo 360°, never by raw subtraction across the branch cut. |
| Muscle → fat τ phase **−178.13°** | Assumed τ phase shifts 180° on reversal, like Γ | +1.87° − 180° = −178.13°, but τ_reverse = 1 − Γ_forward (Advance 17), not −τ_forward: the correct value is −0.59°, a shift of only 2.46°. Γ phase shifts exactly 180°; τ phase does not. |
| Same-medium Γ phase **0°** | `atan2(0, 0)` / `cmath.phase(0j)` read as a result | Γ = 0 has no phase: undefined (NaN in `assets/calculator.js`, `math.nan` in CoCalc), never a fabricated 0°. τ = 1 there, so τ phase 0.00° *is* real — do not "fix" that one. |

## Resolution procedure

1. State the convention and direction first: e^(jωt), medium 1 →
   medium 2, phases wrapped to (−180°, +180°]. Half the signatures
   above are unlabelled convention or direction, not arithmetic.
2. Check η phase before Γ phase: positive, half of atan(ε″/ε′),
   ordering by loss tangent (blood +8.88° > skin +7.87° > bone
   +7.05° > muscle +6.81° > fat +4.35°). Doubled or negative η
   phases poison every Γ phase downstream.
3. Recompute Γ phase with `atan2(Im Γ, Re Γ)` and confirm the
   quadrant against the sign of Re Γ: near ±180° going to lower
   |η|, near 0° going to higher |η| (Advance 29).
4. Cross-check magnitudes, which no phase error may move: |Γ|
   0.5226, VSWR 3.190, return loss 5.64 dB fat ↔ muscle. If the
   magnitudes moved too, the error is upstream (wrong point,
   double-counted loss — Advance 8), not a phase error.
5. Confirm on the second node (Advance 30, Exercise K): console and
   CoCalc phases must match to the printed precision under the same
   convention. A sign-only disagreement is convention; a 180°
   disagreement is quadrant or direction; a factor-of-two η
   disagreement is the dropped ½.

## Honesty gates

- A missing point stays missing: a scaled or interpolated blood
  5.8 GHz phase is fabricated — UNAVAILABLE, never filled in to
  complete a table.
- No angle here is a dose, a device delay, or a measurement; it is
  the argument of a model quantity at one cited frequency —
  never a dose, not exposure guidance. No transmission, no exposure
  procedure, no device: live RF UNAVAILABLE until Erik connects a
  real calibrated device he owns.

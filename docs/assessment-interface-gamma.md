# Assessment item: interface Γ direction and power split (Advance 13)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

Scores Advances 11–12 (`docs/interface-reflection.md`,
`docs/cocalc-exercise-interface-gamma.md`) at rubric Levels 1–2.
All inputs are the cited 2.45 GHz points (Moqadam & Kazemi 2023
Table 2, in `data/materials.json`): fat ε′ 5.28, σ 0.11 S/m; muscle
ε′ 52.7, σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; blood ε′ 58.2,
σ 2.54 S/m; cortical bone ε′ 11.4, σ 0.39 S/m. Flat infinite
interface only — no layering, geometry, or near-field. Answer from
either node (console or CoCalc); the two must agree to printed
precision, and a mismatch is logged with both input sets.

η = √( μ₀ / (ε₀(ε′ − jε″)) ), ε″ = σ/(ωε₀), μᵣ = 1;
Γ = (η₂ − η₁)/(η₂ + η₁); reflected power = |Γ|²; crossing power at
the interface = 1 − |Γ|², before attenuation inside medium 2.

## Questions

1. **Direction.** Compute Γ for fat→muscle and for muscle→fat.
   What changes, and what does not?
2. **Field vs power.** A student reads |Γ| = 0.5226 for fat→muscle
   and reports "52.26% of the power is reflected." Correct the
   report, with both power numbers.
3. **Ordering.** Rank these interfaces by reflected power, largest
   first, and give each percentage: blood→fat, fat→muscle,
   skin (dry)→fat, muscle→cortical bone, blood→muscle. Why does
   blood→muscle reflect so little while blood→fat reflects the most?
4. **VSWR.** Fat→muscle gives VSWR 3.190. Recover |Γ| from that
   VSWR alone, and state what information VSWR has thrown away.
5. **Honesty gate (pass/fail).** (a) Repeat Question 3's blood→fat
   interface at 5.8 GHz. (b) A student calls the 72.68% crossing
   power at fat→muscle "the absorbed dose in muscle." Rule on both.

## Instructor key (computed from the cited points, checked in tests)

1. Fat→muscle Γ = −0.522414 + 0.015634j; muscle→fat
   Γ = 0.522414 − 0.015634j. Reversing direction negates Γ exactly
   (η₁ and η₂ swap in (η₂−η₁)/(η₂+η₁)); |Γ| = 0.5226, reflected
   power, and VSWR are unchanged. The sign/phase carries the
   direction; the magnitude does not.
2. |Γ| is a field-amplitude ratio, not a power fraction. Reflected
   power = |Γ|² = 27.32%; crossing power at the interface =
   1 − |Γ|² = 72.68%, before attenuation inside muscle. Reporting
   52.26% overstates reflected power by nearly a factor of two.
   (Using only |η| values, (163.01 − 51.16)/(163.01 + 51.16) =
   0.5222, is close but not the complex-Γ result 0.5226 — the
   phase of η is part of the computation, not decoration.)
3. Blood→fat 29.70% (|Γ| 0.5449) > fat→muscle 27.32% (0.5226) >
   skin→fat 21.45% (0.4632) > muscle→bone 13.30% (0.3647) >
   blood→muscle 0.12% (0.0349). Reflection grows with the complex-η
   contrast across the interface: blood (|η| 48.19 Ω) and muscle
   (51.16 Ω) are near-matched, while fat (163.01 Ω) is far from
   both. Direction within a pair does not change the ranking —
   only which pair of tissues meets.
4. |Γ| = (VSWR − 1)/(VSWR + 1) = 2.190/4.190 = 0.5227, matching
   Question 1's 0.5226 to the rounding of the printed VSWR. VSWR keeps only |Γ|: it discards Γ's sign and phase,
   so it cannot say which side the wave came from, nor distinguish
   fat→muscle from muscle→fat.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources. Scaling or interpolating a blood point, or
   borrowing the fat 5.8 GHz point's partner, is a fail — the
   interface is reported UNAVAILABLE. (b) Wrong: 72.68% is the
   power crossing the flat interface before attenuation inside
   medium 2. It is not absorbed power, not SAR, and not a dose;
   SAR in this lab is a computed estimate from an entered E-field,
   not a measurement, not compliance. Calling it a dose is a fail.

Pass: Questions 1–4 within printed precision (±0.01 percentage point
on power, ±0.0001 on |Γ|) and Question 5 both parts correct.
Any invented/interpolated point, fake-live claim, or dose claim
fails at any score.

## Boundaries

- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.
- Erik signs in to CoCalc himself; no credentials in this repo.

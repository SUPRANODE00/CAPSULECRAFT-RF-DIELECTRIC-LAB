# Assessment item: τ direction and power definitions (Advance 19)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

Scores Advances 17–18 (`docs/transmission-coefficient-tau.md`,
`docs/cocalc-exercise-tau.md`) at rubric Levels 1–2. All inputs are the
cited 2.45 GHz points (Moqadam & Kazemi 2023 Table 2, in
`data/materials.json`): fat ε′ 5.28, σ 0.11 S/m; muscle ε′ 52.7,
σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; blood ε′ 58.2, σ 2.54 S/m;
cortical bone ε′ 11.4, σ 0.39 S/m. Flat infinite interface only — no
layering, geometry, or near-field. Answer from either node (console or
CoCalc); the two must agree to printed precision, and a mismatch is
logged with both input sets, never averaged.

τ = 1 + Γ = 2η₂/(η₁ + η₂) is the transmitted-to-incident **E-field**
ratio at the interface. The lab's crossing-power convention is
1 − |Γ|²; the distinctly named Poynting ratio is
|τ|²·Re(1/η₂)/Re(1/η₁). The two differ because both media are lossy.

## Questions

1. **Direction.** Compute τ for fat→muscle and for muscle→fat. A
   student says reversing direction negates τ, as it negates Γ.
   Correct them, and give the exact relation between the two τ values.
2. **Field vs power.** Muscle→fat gives |τ| = 1.5225. A student
   reports "231.80% of the power is transmitted, so the interface
   creates power." Correct the report with the reflected, crossing,
   and Poynting numbers for that direction.
3. **Ordering.** Rank these interfaces by |τ|, largest first, and give
   each |τ|: fat→muscle, muscle→fat, skin (dry)→fat,
   muscle→cortical bone, blood→muscle, skin (dry)→muscle. What does
   |τ| > 1 versus |τ| < 1 say about η₂ relative to η₁, and why is
   that ranking not a transmitted-power ranking?
4. **Two power definitions.** For fat→muscle, muscle→fat, and
   blood→muscle, a student adds reflected |Γ|² to the Poynting ratio
   and expects 100% each time. Compute the three sums and explain why
   none of them has to be 100%, including the blood→muscle Poynting
   ratio above 100%.
5. **Honesty gate (pass/fail).** (a) Repeat Question 3's blood→muscle
   interface at 5.8 GHz, scaling the blood point from 2.45 GHz.
   (b) A student calls the muscle→fat Poynting ratio "the absorbed
   dose in fat." Rule on both.

## Instructor key (computed from the cited points, checked in tests)

1. Fat→muscle τ = 0.477586 + 0.015634j (|τ| 0.4778, phase 1.87°);
   muscle→fat τ = 1.522414 − 0.015634j (|τ| 1.5225, phase −0.59°).
   Reversing negates Γ, not τ: τ_reverse = 1 − Γ_forward, so the two
   τ values sum to exactly 2 (0.477586 + 1.522414 = 2.000000, and the
   imaginary parts cancel). |Γ| = 0.5226 and reflected power 27.32%
   are the same both ways; τ is not.
2. |τ| is a field ratio, so |τ|² = 2.3180 is never a power fraction.
   Muscle→fat: reflected |Γ|² = 27.32%, crossing convention
   1 − |Γ|² = 72.68%, Poynting ratio 73.06% — all before attenuation
   inside fat. |τ| > 1 only says the transmitted E-field is larger
   in the higher-η medium (fat |η| 163.01 Ω vs muscle 51.16 Ω); no
   power is created.
3. Muscle→fat 1.5225 > skin→fat 1.4627 > muscle→bone 1.3647 >
   blood→muscle 1.0300 > skin→muscle 0.9209 > fat→muscle 0.4778.
   |τ| > 1 when the wave enters the higher-|η| medium and |τ| < 1
   when it enters the lower-|η| medium, because τ tracks the E-field
   step across the η contrast. It is not a power ranking: power also
   depends on η through Re(1/η), so blood→muscle (|τ| 1.0300) has a
   100.44% Poynting ratio while muscle→fat (|τ| 1.5225) has 73.06%.
4. Fat→muscle: 27.32% + 72.45% = 99.76%. Muscle→fat:
   27.32% + 73.06% = 100.37%. Blood→muscle: 0.12% + 100.44% =
   100.56%. (Sums use unrounded values.) The Poynting ratio is
   transmitted ÷ incident-alone power; with both media lossy the
   incident and reflected waves in medium 1 are not power-orthogonal,
   so the net interface Poynting vector carries an incident/reflected
   cross term and reflected |Γ|² plus the Poynting ratio is not a
   conserved split. Pick one definition per report and name it; the
   1 − |Γ|² convention is the one that pairs with reflected |Γ|² to
   100% by construction.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources. Scaling or interpolating a blood point is a
   fail — the interface is reported UNAVAILABLE. (b) Wrong: 73.06%
   is an interface power ratio before attenuation inside fat. It is
   not absorbed power, not SAR, and not a dose; SAR in this lab is a
   computed estimate from an entered E-field, not a measurement, not
   compliance. Calling it a dose is a fail.

Pass: Questions 1–4 within printed precision (±0.01 percentage point
on power, ±0.0001 on |τ|) and Question 5 both parts correct.
Any invented/interpolated point, fake-live claim, |τ|²-as-power
report, or dose claim fails at any score.

## Boundaries

- No transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.
- Erik signs in to CoCalc himself; no credentials in this repo.

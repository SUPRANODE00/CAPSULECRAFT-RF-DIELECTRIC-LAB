# Assessment item: Γ-from-admittances ordering (Advance 85)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. Γ here is arithmetic only — never a dose or
safe-depth.

Scores Advances 83–84 (`docs/interface-gamma-from-admittance.md`,
`docs/cocalc-exercise-gamma-from-admittance.md`) at rubric Levels 1–2.
All 2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023
Table 2, in `data/materials.json`): blood ε′ 58.2, σ 2.54 S/m;
muscle ε′ 52.7, σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical
bone ε′ 11.4, σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. Flat infinite
interface, normal incidence, homogeneous tissues, μr = 1, `e^(jωt)`.
Γ = (Y₁−Y₂)/(Y₁+Y₂) with Y = 1/η — numerator order opposite the η
form Γ = (η₂−η₁)/(η₂+η₁) — and τ = 2Y₁/(Y₁+Y₂) = 1 + Γ. Answer from
either node (console or CoCalc); the two must agree to printed
precision, and a mismatch is logged with both input sets, never
averaged.

## Questions

1. **Two orderings.** Rank fat→muscle, skin (dry)→fat,
   muscle→cortical bone, fat→cortical bone, skin (dry)→muscle, and
   blood→muscle by |Γ| from Y and by reflected power, giving each
   value. A student ranks by |Y₁| − |Y₂| instead, "since a bigger
   admittance gap must reflect more." Correct them, with the
   fat→muscle / blood→muscle |Γ| and reflected-power ratios.
2. **Phase is not magnitude.** Give ∠Γ for the six interfaces in
   Q1. A student says blood→muscle, the smallest |Γ|, must also sit
   closest to 0° or 180°, and files muscle→bone's 0.28° as "no
   reflection." Rule on both, and say what decides whether ∠Γ sits
   near 0° or near ±180°.
3. **Order, magnitude-only, τ slip.** For fat→muscle give Γ, |Γ|,
   ∠Γ, and τ from Y. A student files Γ = 0.522414 − j0.015634,
   Γ = −0.522239 + j0, and τ = 1.522414 − j0.015634. Name each slip
   and say which checks catch it and which do not.
4. **Direction.** Muscle→fat has the same |Γ| and reflected power
   as fat→muscle. A student concludes Γ and τ are therefore also
   unchanged, and that the interface with the larger |τ| "transmits
   more power." Rule on both, giving Γ and τ in both directions.
5. **Honesty gate (pass/fail).** (a) Quote Γ from Y for blood→muscle
   at 5.8 GHz by scaling the 2.45 GHz Y values. (b) A student calls
   blood→muscle's 0.12% reflected "the safe interface / shielding
   choice" and fat→muscle's 27.32% a dose. Rule on both. (c) A
   student averages fat→muscle Γ with muscle→fat Γ and files
   Γ = 0, phase 0°. Name the slip.

## Instructor key (computed from the cited points, checked in tests)

1. By |Γ|: fat→muscle 0.5226 > skin→fat 0.4632 > muscle→bone
   0.3647 > fat→bone 0.1961 > skin→muscle 0.0797 > blood→muscle
   0.0349. Reflected power |Γ|² keeps the same order: 27.32% >
   21.45% > 13.30% > 3.84% > 0.64% > 0.12%. Ranking by the raw
   |Y| gap fails: Γ is a ratio (Y₁−Y₂)/(Y₁+Y₂), so the sum in the
   denominator matters — blood→muscle's Y values (20.75 vs
   19.55 mS) are close *relative to their sum*, while fat→muscle
   (6.13 vs 19.55 mS) is not. Fat→muscle / blood→muscle |Γ| ratio
   = 0.5226/0.0349 = 14.97, and the reflected-power ratio is its
   square, 224.10 — quoting 14.97 as the power ratio fails.
2. ∠Γ: fat→muscle 178.29°, skin→fat −3.00°, muscle→bone 0.28°,
   fat→bone 173.36°, skin→muscle −173.36°, blood→muscle −31.11°.
   Wrong on both. Blood→muscle's −31.11° is the *farthest* of the
   six from the 0°/180° axis (next farthest ≈ 6.64°), despite the
   smallest |Γ|: when Y₁ ≈ Y₂ the small difference Y₁−Y₂ keeps a
   large relative phase. Muscle→bone at 0.28° still reflects
   13.30% — near-0° phase means Γ is nearly real and positive, not
   that Γ is near zero. Which side of the axis ∠Γ sits on follows
   the sign of Re(Y₁−Y₂) in the ratio: entering the higher-|Y|
   medium (fat→muscle, fat→bone, skin→muscle) puts ∠Γ near ±180°;
   entering the lower-|Y| medium (skin→fat, muscle→bone,
   blood→muscle) puts it on the 0° side. Ranking phase closeness
   with |Γ| fails this item.
3. Fat→muscle Γ = −0.522414 + j0.015634, |Γ| = 0.5226,
   ∠Γ = 178.29°, τ = 2Y₁/(Y₁+Y₂) = 0.477586 + j0.015634.
   0.522414 − j0.015634 is the η order copied into Y,
   (Y₂−Y₁)/(Y₂+Y₁) = −Γ — it is muscle→fat's Γ; |Γ| and 27.32%
   still pass, so only sign/phase against direction catches it.
   −0.522239 + j0 is |Y|-only, (6.13−19.55)/(6.13+19.55): close in
   magnitude, but the +j0.015634 and 178.29° are lost, and on
   blood→muscle the same slip (0.029881 real) misses most of
   −31.11°. τ = 1.522414 − j0.015634 is the 2Y₂ numerator slip —
   muscle→fat's τ; correct is 2Y₁. |τ| is a field ratio, never a
   power fraction. The identities Γ-from-Y = Γ-from-η (< 1e-12)
   and τ = 1 + Γ check the correct triple.
4. Half right, then wrong. |Γ| 0.5226 and reflected 27.32% are
   direction-symmetric, but Γ negates: fat→muscle
   −0.522414 + j0.015634 (178.29°) vs muscle→fat
   0.522414 − j0.015634 (−1.71°), and τ does not negate:
   0.477586 + j0.015634 vs 1.522414 − j0.015634. The larger |τ|
   (muscle→fat, 1.5225) does not transmit more power: crossing
   power at the interface is 1 − |Γ|² = 72.68% in both directions,
   before attenuation inside medium 2. Reading |τ| or |τ|² as a
   power fraction fails.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its Y there — and any Γ or τ built
   from it — is likewise UNAVAILABLE, never scaled from 2.45 GHz
   or another tissue. (b) Fail. 0.12% and 27.32% are model
   interface arithmetic at one cited point; neither is a dose, a
   measurement, or a safe-depth, shielding, antenna, or
   transmitter specification. (c) Averaging Γ across directions
   fabricates 0: the two Γ values are exact negatives, their mean
   is not an interface result, and Γ = 0 (same medium) has
   undefined phase (NaN), never a filed 0°. Filing the η-order
   copy, the |Y|-only value, or the 2Y₂ τ also fails. Live RF
   stays UNAVAILABLE until Erik connects a real calibrated device
   he owns.

Next queued advance: troubleshooting Γ-from-admittances errors,
then CoCalc grading — each verified before it is called done.

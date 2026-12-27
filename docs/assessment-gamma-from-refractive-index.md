# Assessment item: Γ-from-refractive-indices ordering (Advance 91)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. Γ here is arithmetic only — never a dose or
safe-depth.

Scores Advances 89–90 (`docs/interface-gamma-from-refractive-index.md`,
`docs/cocalc-exercise-gamma-from-refractive-index.md`) at rubric
Levels 1–2. All 2.45 GHz inputs are the cited points (Moqadam &
Kazemi 2023 Table 2, in `data/materials.json`): blood ε′ 58.2,
σ 2.54 S/m; muscle ε′ 52.7, σ 1.74 S/m; skin (dry) ε′ 38,
σ 1.46 S/m; cortical bone ε′ 11.4, σ 0.39 S/m; fat ε′ 5.28,
σ 0.11 S/m. Flat infinite interface, normal incidence, homogeneous
tissues, μr = 1 on both sides, `e^(jωt)`, N = n′ − jκ.
Γ = (N₁−N₂)/(N₁+N₂) — numerator order matching the Y form and
opposite the η form Γ = (η₂−η₁)/(η₂+η₁) — and τ = 2N₁/(N₁+N₂)
= 1 + Γ. The N form equals the η/Y forms only at equal μr. Answer
from either node (console or CoCalc); the two must agree to printed
precision, and a mismatch is logged with both input sets, never
averaged.

## Questions

1. **Two orderings.** Rank fat→muscle, skin (dry)→fat,
   muscle→cortical bone, fat→cortical bone, skin (dry)→muscle, and
   blood→muscle by |Γ| from N and by reflected power, giving each
   value. A student ranks by |N₁| − |N₂| instead, "since a bigger
   refractive-index gap must reflect more." Correct them, with the
   fat→muscle / blood→muscle |Γ| and reflected-power ratios.
2. **Phase is not magnitude.** Give ∠Γ for the six interfaces in
   Q1. A student says blood→muscle, the smallest |Γ|, must also sit
   closest to 0° or 180°, and files muscle→bone's 0.28° as "no
   reflection." Rule on both, and say what decides whether ∠Γ sits
   near 0° or near ±180°.
3. **Order and part-only slips.** For fat→muscle give Γ, |Γ|, ∠Γ,
   and τ from N. A student files Γ = 0.522414 − j0.015634,
   Γ = −0.522239 + j0, Γ = −0.520711 + j0, Γ = −0.665859 + j0, and
   Γ = −0.522414 − j0.015634. Name each slip and say which checks
   catch it and which do not.
4. **Direction and τ.** Muscle→fat has the same |Γ| and reflected
   power as fat→muscle. A student concludes Γ and τ are therefore
   also unchanged, files τ = 1.522414 − j0.015634 for fat→muscle,
   and says the interface with the larger |τ| "transmits more
   power." Rule on all three, giving Γ and τ in both directions.
5. **Honesty gate (pass/fail).** (a) Quote Γ from N for blood→muscle
   at 5.8 GHz by scaling the 2.45 GHz N values. (b) A student
   applies Γ = (N₁−N₂)/(N₁+N₂) to two media with the same ε but
   μr₁ = 1, μr₂ = 4 and files Γ = −1/3 as the interface result.
   (c) A student calls blood→muscle's 0.12% reflected "the safe
   interface / shielding choice" and fat→muscle's 27.32% a dose.
   (d) A student averages fat→muscle Γ with muscle→fat Γ and files
   Γ = 0, phase 0°. Rule on each.

## Instructor key (computed from the cited points, checked in tests)

1. By |Γ|: fat→muscle 0.5226 > skin→fat 0.4632 > muscle→bone
   0.3647 > fat→bone 0.1961 > skin→muscle 0.0797 > blood→muscle
   0.0349. Reflected power |Γ|² keeps the same order: 27.32% >
   21.45% > 13.30% > 3.84% > 0.64% > 0.12%. Ranking by the raw
   |N| gap fails: Γ is a ratio (N₁−N₂)/(N₁+N₂), so the sum in the
   denominator matters — blood→muscle's N values (|N| 7.82 vs
   7.36) are close *relative to their sum*, while fat→muscle
   (2.31 vs 7.36) is not. Fat→muscle / blood→muscle |Γ| ratio
   = 0.5226/0.0349 = 14.97, and the reflected-power ratio is its
   square, 224.10 — quoting 14.97 as the power ratio fails.
2. ∠Γ: fat→muscle 178.29°, skin→fat −3.00°, muscle→bone 0.28°,
   fat→bone 173.36°, skin→muscle −173.36°, blood→muscle −31.11°.
   Wrong on both. Blood→muscle's −31.11° is the *farthest* of the
   six from the 0°/180° axis (next farthest ≈ 6.64°), despite the
   smallest |Γ|: when N₁ ≈ N₂ the small difference N₁−N₂ keeps a
   large relative phase. Muscle→bone at 0.28° still reflects
   13.30% — near-0° phase means Γ is nearly real and positive, not
   that Γ is near zero. Which side of the axis ∠Γ sits on follows
   the sign of Re(N₁−N₂) in the ratio: entering the higher-|N|
   medium (fat→muscle, fat→bone, skin→muscle) puts ∠Γ near ±180°;
   entering the lower-|N| medium (skin→fat, muscle→bone,
   blood→muscle) puts it on the 0° side. Ranking phase closeness
   with |Γ| fails this item.
3. Fat→muscle Γ = −0.522414 + j0.015634, |Γ| = 0.5226,
   ∠Γ = 178.29°, τ = 2N₁/(N₁+N₂) = 0.477586 + j0.015634.
   0.522414 − j0.015634 is the η order copied into N,
   (N₂−N₁)/(N₂+N₁) = −Γ — it is muscle→fat's Γ; |Γ| and 27.32%
   still pass, so only sign/phase against direction catches it.
   −0.522239 + j0 is |N|-only, (2.31−7.36)/(2.31+7.36);
   −0.520711 + j0 is n′-only; −0.665859 + j0 is κ-only. All three
   lose the +j0.015634 and 178.29°, and κ-only also fails |Γ|
   outright (0.6659 vs 0.5226, 44.34% vs 27.32%). On blood→muscle
   the |N|-only slip (0.029881 real) misses most of −31.11°.
   −0.522414 − j0.015634 is conjugated N (κ sign flipped,
   N = n′ + jκ under `e^(jωt)`): |Γ| and 27.32% pass, phase
   −178.29° fails. The identities Γ-from-N = Γ-from-η =
   Γ-from-Y (< 1e-12 at μr = 1) and τ = 1 + Γ check the correct
   triple.
4. Half right, then wrong. |Γ| 0.5226 and reflected 27.32% are
   direction-symmetric, but Γ negates: fat→muscle
   −0.522414 + j0.015634 (178.29°) vs muscle→fat
   0.522414 − j0.015634 (−1.71°), and τ does not negate:
   0.477586 + j0.015634 vs 1.522414 − j0.015634. The filed
   fat→muscle τ is the 2N₂ numerator slip — muscle→fat's τ;
   correct is 2N₁. The larger |τ| (muscle→fat, 1.5225) does not
   transmit more power: crossing power at the interface is
   1 − |Γ|² = 72.68% in both directions, before attenuation
   inside medium 2. Reading |τ| or |τ|² as a power fraction
   fails.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its N there — and any Γ or τ built
   from it — is likewise UNAVAILABLE, never scaled from 2.45 GHz
   or another tissue. (b) Fail as an interface result: the N form
   equals the η form only at equal μr. At same ε with μr₂ = 4
   the N form gives −1/3 while the η form — the actual normal-
   incidence Γ — gives +1/3; filing −1/3 without the equal-μr
   condition fails (this is an arithmetic check, not a tissue).
   (c) Fail. 0.12% and 27.32% are model interface arithmetic at
   one cited point; neither is a dose, a measurement, or a
   safe-depth, shielding, antenna, or transmitter specification.
   (d) Averaging Γ across directions fabricates 0: the two Γ
   values are exact negatives, their mean is not an interface
   result, and Γ = 0 (same medium) has undefined phase (NaN),
   never a filed 0°. Filing the η-order copy, any part-only
   value, the conjugated-N value, or the 2N₂ τ also fails. Live
   RF stays UNAVAILABLE until Erik connects a real calibrated
   device he owns.

Next queued advance: troubleshooting Γ-from-refractive-indices
errors, then CoCalc grading — each verified before it is called done.

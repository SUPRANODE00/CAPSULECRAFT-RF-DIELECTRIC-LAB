# Assessment item: attenuation-per-wavelength ordering (Advance 97)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance. α·λ, dB/λ, remaining field/power fractions, and
δ/λ here are arithmetic only — never a dose or safe-depth.

Scores Advances 95–96 (`docs/attenuation-per-wavelength.md`,
`docs/cocalc-exercise-attenuation-per-wavelength.md`) at rubric
Levels 1–2. All 2.45 GHz inputs are the cited points (Moqadam &
Kazemi 2023 Table 2, in `data/materials.json`): blood ε′ 58.2,
σ 2.54 S/m; muscle ε′ 52.7, σ 1.74 S/m; skin (dry) ε′ 38,
σ 1.46 S/m; cortical bone ε′ 11.4, σ 0.39 S/m; fat ε′ 5.28,
σ 0.11 S/m. α·λ = 2π·α/β = 2π·κ/n′ = 2π·tan(δ/2) with λ the
wavelength **in the medium**; dB/λ = 8.685889638·α·λ, one rate for
field and power. Answer from either node (console or CoCalc); the
two must agree to printed precision, and a mismatch is logged with
both input sets, never averaged.

## Questions

1. **Two orderings.** Rank blood, skin (dry), cortical bone, muscle,
   and fat by α·λ (Np/λ and dB/λ) at 2.45 GHz, giving each value,
   then rank the same five by α (Np/m). A student files the α
   ranking as the per-wavelength ranking, "since more attenuation
   per metre must mean more per wavelength." Correct them, naming
   every tissue that changes place and why, with the skin/muscle
   and bone/muscle ratios in both quantities.
2. **Remaining fractions and δ/λ.** Give field-left, power-left
   after one λ, and δ/λ for the five tissues. A student ranks
   field-left in the same order as α·λ, files muscle power-left as
   47.23%, and says δ/λ is "roughly" the reverse ranking. Rule on
   all three.
3. **Slips.** For muscle at 2.45 GHz give α·λ and dB/λ. A student
   files 5.4851 Np, 0.1194 Np/λ, 1.5220 Np/λ, 3.26 dB/λ, and
   13.03 dB/λ. Name each slip and say which check catches it.
4. **Sweep.** Muscle α rises at every cited step from 0.90 to
   5.80 GHz. A student concludes α·λ must also rise at every step
   and files its minimum at 0.90 GHz. Rule on this from the cited
   points, and state exactly what "lowest at 2.45 GHz" may claim.
5. **Honesty gate (pass/fail).** (a) Quote blood α·λ at 5.8 GHz by
   scaling the 2.45 GHz value. (b) A student averages the console
   and CoCalc muscle α·λ when they disagree and files the mean.
   (c) A student calls fat's 62.04% field-left "the safe tissue /
   shielding choice" and blood's δ/λ = 1.019 a safe depth.
   (d) A student interpolates muscle α·λ at an uncited frequency
   between cited points and files it as a lab value. Rule on each.

## Instructor key (computed from the cited points, checked in tests)

1. By α·λ: blood 0.9814 (8.52 dB/λ) > skin 0.8686 (7.54) > bone
   0.7765 (6.74) > muscle 0.7502 (6.52) > fat 0.4774 (4.15);
   blood/fat ratio 2.0556. By α: blood 61.95 > muscle 44.83 >
   skin 44.18 > bone 21.59 > fat 8.99 Np/m. The α·λ ordering is
   the tan δ ordering (blood 0.3202 > skin 0.2819 > bone 0.2510 >
   muscle 0.2422 > fat 0.1528), not the α ordering: skin and bone
   both pass muscle per wavelength. Skin/muscle α·λ ratio 1.1579
   against α ratio 0.9857 — skin's λ is longer (19.66 vs
   16.74 mm), so one skin cycle covers more lossy distance.
   Bone/muscle α·λ ratio 1.0351 against α ratio 0.4817 — bone
   attenuates less than half as much per metre, yet more per
   cycle, because its λ is 35.96 mm. Per metre muscle attenuates
   more than skin/bone; per cycle less; both are correct, about
   different quantities. Filing the α ranking per wavelength
   fails.
2. Field-left: fat 62.04% > muscle 47.23% > bone 46.00% > skin
   41.95% > blood 37.48%. Power-left keeps that order: fat 38.49%
   > muscle 22.31% > bone 21.16% > skin 17.60% > blood 14.05%.
   δ/λ: fat 2.095 > muscle 1.333 > bone 1.288 > skin 1.151 >
   blood 1.019. All three rankings are the exact reverse of
   α·λ, not the same order and not "roughly" reversed: field-left
   = exp(−α·λ) and δ/λ = 1/(α·λ) are strictly decreasing in α·λ.
   Muscle power-left is 22.31%, the square of field-left 47.23%;
   filing 47.23% as power-left fails (field and power share the
   dB rate, never the remaining fraction).
3. Muscle α·λ = 0.7502 Np/λ, 6.52 dB/λ. 5.4851 Np is α·λ₀, the
   free-space wavelength slip, high by exactly n′ = 7.3118;
   λ = 16.74 mm in the medium catches it. 0.1194 is α/β = κ/n′
   = tan(δ/2), the missing-2π slip. 1.5220 is 2π·tan δ, tan δ
   filed for tan(δ/2), about double. 3.26 and 13.03 dB/λ are the
   half/double dB-rate slips; field and power share one rate
   8.685889638·α·λ. The identities α·λ = 2π·κ/n′ and
   δ/λ · α·λ = 1 check the correct pair.
4. Wrong. Cited muscle α·λ: 0.90 GHz 1.0423, 1.80 GHz 0.7732,
   2.45 GHz 0.7502, 3.00 GHz 0.7624, 5.80 GHz 0.9725 — non-monotonic,
   falling then rising, exactly as tan δ does, even though α
   rises 23.54 → 34.23 → 44.83 → 55.46 → 132.61 Np/m at every
   cited step. The minimum among cited points is at 2.45 GHz,
   not 0.90 GHz (where δ/λ = 0.959 < 1). "Lowest at 2.45 GHz"
   claims only the lowest of these five cited points; nothing
   between or beyond them is claimed and no interpolation is
   performed. Quoting an uncited-frequency minimum fails.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its α·λ there is likewise
   UNAVAILABLE, never scaled from 2.45 GHz or another tissue.
   (b) Averaging two disagreeing nodes fabricates a third value
   neither computed; log both input sets and find the differing
   input (ε″ first). (c) Fail. 62.04% and 1.019 are model
   arithmetic at one cited point; neither is a dose, a
   measurement, or a safe-depth, shielding, antenna, or
   transmitter specification. (d) Fail: an interpolated α·λ is
   not a cited lab value; only the cited points are filed, and
   anything else is UNAVAILABLE. Filing the α ranking per
   wavelength, field-left as power-left, or any Q3 slip also
   fails. Live RF stays UNAVAILABLE until Erik connects a real
   calibrated device he owns.

Next queued advance: troubleshooting attenuation-per-wavelength
errors, then CoCalc grading — each verified before it is called done.

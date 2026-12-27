# Assessment item: Γ / η phase direction and convention (Advance 31)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

Scores Advances 29–30 (`docs/gamma-eta-phase.md`,
`docs/cocalc-exercise-phase.md`) at rubric Levels 1–2. All inputs are
the cited 2.45 GHz points (Moqadam & Kazemi 2023 Table 2, in
`data/materials.json`): fat ε′ 5.28, σ 0.11 S/m; muscle ε′ 52.7,
σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; blood ε′ 58.2, σ 2.54 S/m;
cortical bone ε′ 11.4, σ 0.39 S/m. Flat infinite interface only — no
layering, geometry, or near-field. Answer from either node (console or
CoCalc); the two must agree to printed precision, and a mismatch is
logged with both input sets, never averaged.

Convention, stated with every answer: time dependence e^(jωt), so
ε = ε′ − jε″, η phase = ½·atan(ε″/ε′) ≥ 0 for a passive lossy medium,
and Γ phase = atan2(Im Γ, Re Γ) in (−180°, +180°]. A phase quoted
without its convention is not a result.

## Questions

1. **Direction.** Give Γ phase and τ phase for fat→muscle and for
   muscle→fat. A student says both phases must shift by 180° on
   reversal, since Γ negates. Correct them, and state what does not
   move at all.
2. **η phase ordering and the ½.** Rank the five cited tissues by η
   phase, giving each angle. A student ranks by σ (blood > muscle >
   skin > bone > fat) and reports muscle η phase 13.62°. Correct both
   errors.
3. **Convention.** A second node using e^(−iωt) reports fat→muscle
   Γ phase −178.29°, muscle η phase −6.81°, and blood→muscle Γ phase
   +31.11°. A student marks all three wrong and "fixes" them by
   averaging with this lab's values. Rule on both moves, and state
   which quantities the two conventions must agree on exactly.
4. **Small |Γ|, fragile phase.** Blood→muscle has |Γ| 0.0349 and
   Γ phase −31.11°; fat→muscle has |Γ| 0.5226 and Γ phase +178.29°.
   A student using magnitude-only η reports 0° for blood→muscle and
   180° for fat→muscle and calls both "close enough, since |Γ| was
   almost right." Rule on each, with the departure from 0°/180°.
   Then give the same-medium (muscle→muscle) Γ phase and τ phase,
   and rule on a report of Γ phase 0.00° there.
5. **Honesty gate (pass/fail).** (a) Repeat Question 4's blood→muscle
   interface at 5.8 GHz, scaling the blood point from 2.45 GHz, and
   quote its Γ phase. (b) A student calls fat→muscle Γ phase +178.29°
   "the phase delay of the dose in muscle." Rule on both.

## Instructor key (computed from the cited points, checked in tests)

1. Fat→muscle: Γ phase +178.29°, τ phase +1.87°. Muscle→fat:
   Γ phase −1.71°, τ phase −0.59°. Reversal negates Γ, so Γ phase
   shifts by exactly 180° (178.29° − 180° = −1.71°). τ does not
   negate — τ_reverse = 1 − Γ_forward (Advance 17) — so τ phase
   moves by only 2.46°, not 180°. |Γ| 0.5226, reflected power
   27.32%, VSWR 3.190, return loss 5.64 dB, and mismatch loss
   1.39 dB do not move at all (Advance 23).
2. By η phase: blood +8.88° > skin (dry) +7.87° > cortical bone
   +7.05° > muscle +6.81° > fat +4.35°. η phase orders by loss
   tangent ε″/ε′, not by σ and not by |η| — muscle's σ (1.74 S/m)
   exceeds skin's (1.46 S/m), yet skin's η phase is larger because
   its ε″/ε′ is larger. 13.62° is exactly double muscle's +6.81°:
   the ½ in ½·atan(ε″/ε′) was dropped, giving the angle of ε, not
   of η = √(μ/ε). The same slip doubles every tissue (blood 17.76°,
   fat 8.70°).
3. The second node is not wrong: under e^(−iωt) every phase negates
   (complex conjugates) — −178.29°, −6.81°, and +31.11° are exactly
   this lab's +178.29°, +6.81°, and −31.11° with the sign flipped.
   Same physics, opposite convention; the fix is to state the
   convention, never to average: averaging +178.29° with −178.29°
   gives 0°, a phase neither node computed. Both conventions must
   agree exactly on every magnitude: |η|, |Γ|, reflected power,
   VSWR, return loss, and mismatch loss. Mixing conventions inside
   one calculation is an error even though each alone is valid.
4. Fat→muscle departure from 180° is 1.71°, so magnitude-only 180°
   is a small absolute error — but it erases the entire loss
   signature, and reporting it as the computed phase is still wrong.
   Blood→muscle departure from 0° is the full 31.11°: when the two
   |η| nearly match, the η-phase difference (blood +8.88° vs muscle
   +6.81°) dominates what little Γ remains, so the smallest |Γ| in
   the table carries by far the largest phase departure.
   "Magnitude almost right" never licenses a phase. Same medium:
   Γ = 0 exactly, Γ phase undefined (NaN / `math.nan`, never a
   fabricated 0.00° — atan2(0, 0) returning 0 is a library default,
   not a result); τ = 1, so τ phase 0.00° there is real.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources, so its Γ phase there is likewise UNAVAILABLE.
   Scaling or interpolating a blood point to quote a phase is a
   fail. (b) Wrong: +178.29° is the argument of a model reflection
   coefficient at one cited frequency, before attenuation inside
   medium 2 — it is never a dose, never a delay in a real device,
   and not a measurement. Phase is not power: the reflected
   fraction stays |Γ|² = 27.32% whatever the angle.

## Scoring

- Full credit: both directions with the 180° Γ shift and the 2.46°
  τ move; η-phase ranking by loss tangent with the dropped-½
  doubling named; opposite-convention phases recognised as conjugates
  with magnitudes required to agree; 1.71° vs 31.11° departures
  distinguished; same-medium Γ phase undefined, τ phase 0.00° real.
- Partial: correct angles but convention unstated, or ranking right
  with the σ-ordering slip uncorrected.
- Fail: averaging phases across conventions or nodes, forcing
  magnitude-only 0°/180° as the computed phase, Γ phase 0.00° for
  Γ = 0, a scaled blood 5.8 GHz point or phase, or calling any angle
  a dose, a device delay, or a measurement.

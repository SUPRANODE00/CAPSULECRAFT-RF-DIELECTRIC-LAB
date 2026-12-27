# Assessment item: intrinsic-admittance ordering (Advance 79)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, never a dose, and this page is not
exposure guidance.

Scores Advances 77–78 (`docs/intrinsic-admittance.md`,
`docs/cocalc-exercise-intrinsic-admittance.md`) at rubric Levels 1–2.
All 2.45 GHz inputs are the cited points (Moqadam & Kazemi 2023
Table 2, in `data/materials.json`): blood ε′ 58.2, σ 2.54 S/m;
muscle ε′ 52.7, σ 1.74 S/m; skin (dry) ε′ 38, σ 1.46 S/m; cortical
bone ε′ 11.4, σ 0.39 S/m; fat ε′ 5.28, σ 0.11 S/m. Homogeneous
plane-wave model at one cited frequency point at a time — no
layering, geometry, or near-field. Y = 1/η = G + jB under the
`e^(jωt)` convention, μr = 1, ε = ε′ − jε″ with ε″ = σ/(ωε₀) and
the tan δ input left 0 for published σ; state the convention with
any phase. Answer from either node (console or CoCalc); the two must
agree to printed precision, and a mismatch is logged with both input
sets, never averaged.

## Questions

1. **Two parts, two orderings.** Rank the five cited tissues by |Y|
   and by |∠Y| at 2.45 GHz, giving each value. A student ranks |∠Y|
   in the |Y| order, "since both measure how strong Y is," and files
   ∠Y positive. Correct them, and give the blood/fat |Y| ratio.
2. **Bone/muscle swap, and |B|.** Muscle beats bone on |Y| by more
   than 2×, yet bone beats muscle on |∠Y|. Explain with
   |Y| = 1/|η| and ∠Y = −∠η = ∠ε/2, and give the bone/muscle
   tan δ ratio. A student ranks tissues by |B| alone and calls
   muscle "more lossy than skin" because 2.32 > 2.28 mS. Rule on
   that, and on reading G as the published σ.
3. **Scalar sum, lossless, sign flip.** For muscle at 2.45 GHz give
   Y, |Y|, and ∠Y. A student files |Y| 17.09 mS, Y = 19.27 + j0 mS,
   Y = 19.41 + j2.32 mS, and G = 19.69 mS from 1/Re(η). Name each
   slip.
4. **Sweep direction.** Muscle |Y| across the cited points is 20.24
   (0.90 GHz), 19.72 (1.80), 19.55 (2.45), 19.44 (3.00), 18.93
   (5.80) mS; ∠Y is −9.42°, −7.02°, −6.81°, −6.92°, −8.80°. A
   student says |∠Y| must fall monotonically because |Y| does, and
   quotes a |∠Y| minimum at an uncited frequency near 2.45 GHz.
   Rule on both.
5. **Honesty gate (pass/fail).** (a) Quote blood Y at 5.8 GHz by
   scaling its 2.45 GHz point. (b) A student calls blood |Y|
   20.75 mS "the most conductive tissue, so it is the safe depth /
   shielding choice," and reads G 20.50 mS as σ. Rule on both.
   (c) A student averages −6.81° and +6.81° from the two time
   conventions and files ∠Y 0°. Name the slip.

## Instructor key (computed from the cited points, checked in tests)

1. By |Y|: blood 20.75 > muscle 19.55 > skin (dry) 16.68 > cortical
   bone 9.10 > fat 6.13 mS — the exact reverse of the |η| ordering
   (Advance 73), because |Y| = 1/|η|. By |∠Y|: blood 8.88° > skin
   7.87° > bone 7.04° > muscle 6.81° > fat 4.35° — the tan δ
   ordering, because ∠Y = ∠ε/2 measures the ε″/ε′ balance, not the
   size of Y; the signed angles are all negative under `e^(jωt)`
   (blood −8.88° … fat −4.35°), since B ≤ 0 for passive loss.
   Ranking |∠Y| with |Y|, or filing ∠Y positive with B negative,
   fails this item. Blood/fat |Y| ratio = 20.75/6.13 = 3.3825, the
   same number as the fat/blood |η| ratio (Advance 73).
2. Not an error, and |B| alone is not a loss ranking. |Y| tracks
   1/|η| (muscle |η| 51.16 Ω ≪ bone 109.89 Ω, so muscle |Y| is
   larger), while |∠Y| tracks tan δ = ε″/ε′: bone 0.2510 > muscle
   0.2422, ratio 1.0361, so bone's |∠Y| (7.04°) exceeds muscle's
   (6.81°). |B| = |Y|·sin|∠Y| mixes both: blood 3.20 > muscle
   2.32 > skin 2.28 > bone 1.12 > fat 0.46 mS — skin, with the
   larger |∠Y|, sits just below muscle only because its |Y| is
   smaller. Calling muscle more lossy than skin from |B| fails;
   loss balance is tan δ / |∠Y|, magnitude is |Y|. G is likewise
   not σ: muscle G = 19.41 mS is a wave admittance of the model,
   σ = 1.74 S/m is the published material input, and |B|/G = 0.1194
   = κ/n′ (Advance 53), not tan δ 0.2422.
3. Muscle Y = 19.41 − j2.32 mS, |Y| = √(G² + B²) = 19.55 mS,
   ∠Y = −6.81°. 17.09 mS is the scalar sum G + B filed as |Y|
   (G − B = 21.73 mS is equally wrong); Y is complex and its parts
   are never added as scalars. 19.27 + j0 mS is the lossless
   √ε′/η₀ — understates |Y| by 0.28 mS and drops the phase;
   σ filed as ε″ gives the near-lossless look-alike
   19.27 − j0.32 mS, ∠Y −0.95°. 19.41 + j2.32 mS is the
   sign-flipped B — opposite time convention or a dropped minus in
   1/(a + jb); |Y| agrees, every derived phase disagrees in sign.
   G = 19.69 mS reciprocates Re(η) alone; correct
   G = Re(η)/|η|² = 19.41 mS. Identities Y·η = 1, Y = N/η₀, and
   ∠Y = −∠η = ∠ε/2 check the correct pair. Double-counted loss
   (tan δ left non-zero on top of published σ) gives |Y| 20.31 mS,
   ∠Y −12.92° and also fails.
4. Wrong on both. |Y| falls at every cited step (mirror of |η|
   rising), but |∠Y| is non-monotonic across the cited points —
   smallest 6.81° at 2.45 GHz **among the cited points**, mirroring
   the tan δ minimum there (Advance 47); |B| likewise dips to
   2.32 mS there. Each row is its own cited point; nothing between
   rows is interpolated, and no |∠Y| minimum at any uncited
   frequency may be quoted.
5. (a) Cannot be done: blood at 5.8 GHz is `UNAVAILABLE` in the
   verified sources used, so its Y, |Y|, and ∠Y there are likewise
   UNAVAILABLE — never scaled from 2.45 GHz or another tissue.
   (b) Fail. 20.75 mS is a model magnitude at one cited point; it
   is never a dose, not a measurement, and not a safe-depth,
   shielding, antenna, or transmitter specification, and G in mS
   is never σ in S/m. (c) Averaging phases across time conventions
   fabricates 0°; under `e^(jωt)` ∠Y is −6.81°, under `e^(−jωt)`
   it conjugates to +6.81°, and the convention is stated, never
   averaged away. Filing scalar sum 17.09 mS as |Y|, lossless
   19.27 + j0 mS as Y, or double-count 20.31 mS/−12.92° also
   fails. Live RF stays UNAVAILABLE until Erik connects a real
   calibrated device he owns.

Next queued advance: troubleshooting intrinsic-admittance errors,
then CoCalc grading — each verified before it is called done.

# CoCalc notebook exercises

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real published data, real computation.

CoCalc is used at **cocalc.ai in the phone browser** (Erik signs in himself;
no separate Android app is required, no credentials in this repo).

1. Open cocalc.ai in Chrome on Android, sign in, open/create a project.
2. Create a Python notebook (or a `.py` file) and paste
   `notebooks/cocalc_exercises.py`. It is standard-library only and carries
   the same real published points as `data/materials.json`, with citations.
3. Run it. It prints ε″, effective loss tangent, α, skin depth, and wavelength
   in medium for each real point, and self-checks muscle at 2.45 GHz against
   the hand-checked values.
4. Exercise A: compare skin depth ordering across tissues at 2.45 GHz and
   explain it from σ and ε′ before looking at the output.
5. Exercise B: use the sweep output to describe how α and skin depth change
   from 900 MHz to 5.8 GHz for muscle. Points only — no interpolation.
6. Exercise C: reproduce one console result exactly. Any mismatch goes in
   your lab notebook with both input sets — that log is the Evidence Vault.
7. Exercise D (Advance 9): grade that mismatch by signature with
   `grade_mismatch(...)` — see
   `docs/cocalc-exercise-mismatch-grading.md`. UNKNOWN means log both
   input sets, never force a diagnosis.
8. Exercise E (Advance 12): recompute interface Γ in Python with
   `interface_reflection(...)` — see
   `docs/cocalc-exercise-interface-gamma.md`. Fat→muscle at 2.45 GHz
   must match the browser node: |Γ| 0.5226, 27.32% reflected.
9. Exercise F (Advance 15): grade an interface-Γ report by signature
   with `grade_gamma(...)` — see
   `docs/cocalc-exercise-gamma-grading.md`. UNKNOWN means log both
   input sets, never force a diagnosis.
10. Exercise G (Advance 18): recompute τ = 1 + Γ and the transmitted
    Poynting ratio in Python with `interface_reflection(...)` — see
    `docs/cocalc-exercise-tau.md`. Fat→muscle τ 0.477586 + 0.015634j;
    muscle→fat |τ| 1.5225 is a field ratio, never a power fraction.
11. Exercise H (Advance 21): grade a τ report by signature with
    `grade_tau(...)` — see `docs/cocalc-exercise-tau-grading.md`.
    UNKNOWN means log both input sets, never force a diagnosis.
12. Exercise I (Advance 24): recompute return loss / VSWR / mismatch
    loss in Python with `interface_reflection(...)` — see
    `docs/cocalc-exercise-return-loss.md`. Fat ↔ muscle must match the
    browser node: VSWR 3.190, return loss 5.64 dB, mismatch loss
    1.39 dB; larger return loss means less reflected.
13. Exercise J (Advance 27): grade a return-loss / VSWR / mismatch-loss
    report by signature with `grade_return_loss(...)` — see
    `docs/cocalc-exercise-return-loss-grading.md`. UNKNOWN means log
    both input sets, never force a diagnosis.
14. Exercise K (Advance 30): recompute Γ / η phase angles in Python
    with `interface_reflection(...)` — see
    `docs/cocalc-exercise-phase.md`. Fat→muscle Γ phase +178.29° vs
    muscle→fat −1.71° under e^(jωt); same-medium Γ phase is
    `math.nan`, never 0°.
15. Exercise L (Advance 33): grade a Γ / η phase report by signature
    with `grade_phase(...)` — see
    `docs/cocalc-exercise-phase-grading.md`. The η order separates
    atan quadrant loss from a direction flip at the same −1.71°
    Γ phase. UNKNOWN means log both input sets, never force a
    diagnosis.
16. Exercise M (Advance 36): recompute β / phase velocity in Python
    with `calculate(...)` — see
    `docs/cocalc-exercise-beta-velocity.md`. Muscle at 2.45 GHz must
    match the browser node: β 375.45 rad/m, vp 41.00 Mm/s (0.1368c);
    group velocity is UNAVAILABLE from a single cited point.
17. Exercise N (Advance 39): grade a β / phase-velocity report by
    signature with `grade_beta(...)` — see
    `docs/cocalc-exercise-beta-grading.md`. Lossless β errs low
    (372.76) and magnitude β errs high (378.11) around correct
    375.45 rad/m. UNKNOWN means log both input sets, never force a
    diagnosis.
18. Exercise O (Advance 42): recompute attenuation in dB in Python
    with `calculate(...)` — see
    `docs/cocalc-exercise-attenuation-db.md`. Muscle at 2.45 GHz must
    match the browser node: 389.35 dB/m = 3.8935 dB/cm, half-power
    7.73 mm; 194.68 (4.343·α) is half the rate, never the result.
19. Exercise P (Advance 45): grade an attenuation-dB report by
    signature with `grade_attenuation(...)` — see
    `docs/cocalc-exercise-attenuation-grading.md`. Six slips sit
    at the correct rate 389.35 dB/m and only the distance pair
    separates them; UNKNOWN means log both input sets, never
    force a diagnosis.
20. Exercise Q (Advance 48): recompute loss tangent tan δ = ε″/ε′,
    loss angle, and Q in Python with `calculate(...)` — see
    `docs/cocalc-exercise-loss-tangent.md`. Muscle at 2.45 GHz must
    match the browser node: tan δ 0.2422, loss angle 13.62° (not
    skin depth 22.31 mm), Q 4.128; ordering blood > skin > bone >
    muscle > fat is not the α ordering.
21. Exercise R (Advance 51): grade a loss-tangent report by
    signature with `grade_loss_tangent(...)` — see
    `docs/cocalc-exercise-loss-tangent-grading.md`. The full
    (tan δ, loss angle, Q) triple separates the near-miss pairs
    0.4845/0.4922 and 0.1194/0.1211; UNKNOWN means log both input
    sets, never force a diagnosis.
22. Exercise S (Advance 54): recompute the complex refractive index
    N = n′ − jκ in Python with `calculate(...)` — see
    `docs/cocalc-exercise-complex-refractive-index.md`. Muscle at
    2.45 GHz must match the browser node: n′ 7.3118, κ 0.8730,
    |N| 7.3637; n′² − κ² = ε′ and 2n′κ = ε″ check every row.
23. Exercise U (Advance 60): recompute the propagation constant
    γ = α + jβ in Python with `calculate(...)` — see
    `docs/cocalc-exercise-propagation-constant.md`. Muscle at
    2.45 GHz must match the browser node: 44.83 + j375.45,
    |γ| 378.11, ∠γ +83.19° = 90° − ∠η; scalar sum 420.27 and
    swapped-parts phase +6.81° are errors, lossless is +90°.
24. Exercise V (Advance 63): grade a propagation-constant report
    by signature with `grade_propagation_constant(...)` — see
    `docs/cocalc-exercise-propagation-constant-grading.md`. The
    full (α, β, |γ|, ∠γ) quadruple separates lossless
    j372.76/+90° from σ-as-ε″ 6.15 + j372.81/+89.05°; UNKNOWN
    means log both input sets, never force a diagnosis.
25. Exercise W (Advance 66): recompute complex permittivity
    ε = ε′ − jε″ in Python with `calculate(...)` — see
    `docs/cocalc-exercise-complex-permittivity.md`. Muscle at
    2.45 GHz must match the browser node: 52.70 − j12.766,
    |ε| 54.22, ∠ε −13.62° = −(loss angle); |ε| follows ε′
    ordering while |∠ε| follows tan δ (bone/muscle swap),
    scalar sum 65.47 is an error, lossless phase is 0°.
26. Exercise X (Advance 69): grade a complex-permittivity report
    by signature with `grade_complex_permittivity(...)` — see
    `docs/cocalc-exercise-complex-permittivity-grading.md`. The
    full (real, imag, |ε|, ∠ε) quadruple separates lossless 0°
    from tan δ-as-ε″ −0.26° and σ-as-ε″ −1.89° at |ε| ≈ 52.70;
    UNKNOWN means log both input sets, never force a diagnosis.
27. Exercise Y (Advance 72): recompute intrinsic impedance
    η = Re + j·Im in Python with `calculate(...)` — see
    `docs/cocalc-exercise-intrinsic-impedance.md`. Muscle at
    2.45 GHz must match the browser node: 50.80 + j6.07 Ω,
    |η| 51.16 Ω, ∠η +6.81° = −∠ε/2; |η| reverses the |ε|
    ordering while ∠η follows tan δ (bone/muscle swap),
    scalar sum 56.86 Ω is an error, lossless phase is 0°.
28. Exercise Z (Advance 75): grade an intrinsic-impedance report
    by signature with `grade_intrinsic_impedance(...)` — see
    `docs/cocalc-exercise-intrinsic-impedance-grading.md`. The
    full (real, imag, |η|, ∠η) quadruple separates
    magnitude-only 51.16 + j0 Ω from lossless 51.90 + j0 Ω,
    tan δ-as-ε″ +0.13°, and σ-as-ε″ +0.95° near 51.9 Ω;
    UNKNOWN means log both input sets, never force a
    diagnosis.
29. Exercise AA (Advance 78): recompute intrinsic admittance
    Y = 1/η = G + jB in Python with `calculate(...)` — see
    `docs/cocalc-exercise-intrinsic-admittance.md`. Muscle at
    2.45 GHz must match the browser node: 19.41 − j2.32 mS,
    |Y| 19.55 mS, ∠Y −6.81° = −∠η; |Y| reverses the |η|
    ordering while |∠Y| follows tan δ (bone/muscle swap),
    scalar sum 17.09 mS is an error, G is not σ, lossless
    phase is 0°.
30. Exercise AB (Advance 81): grade an intrinsic-admittance
    report by signature with `grade_intrinsic_admittance(...)`
    — see `docs/cocalc-exercise-intrinsic-admittance-grading.md`.
    The full (G, B, |Y|, ∠Y) quadruple in mS separates
    magnitude-only 19.55 + j0 mS from lossless 19.27 + j0 mS,
    tan δ-as-ε″ −0.13°, and σ-as-ε″ −0.95° near 19.27 mS;
    UNKNOWN means log both input sets, never force a
    diagnosis.
31. Exercise AC (Advance 84): recompute interface Γ from
    admittances Γ=(Y₁−Y₂)/(Y₁+Y₂) in Python with
    `interface_reflection(...)` — see
    `docs/cocalc-exercise-gamma-from-admittance.md`. Fat→muscle
    at 2.45 GHz must match the browser node:
    −0.522414 + j0.015634 at 178.29°, τ = 2Y₁/(Y₁+Y₂) =
    0.477586 + j0.015634; copying η order into Y gives −Γ,
    |Y|-only −0.522239, 2Y₂ slip is the reverse τ, same-medium
    Γ = 0 with phase NaN.
32. Exercise AD (Advance 87): grade a Γ-from-admittances report
    by signature with `grade_gamma_from_admittance(...)` — see
    `docs/cocalc-exercise-gamma-from-admittance-grading.md`.
    The full (Re Γ, Im Γ, reflected %, ∠Γ) quadruple for
    fat→muscle 2.45 GHz separates the on-axis near cluster
    |Y|-only −0.522239, G-only −0.520711, lossless −0.519148
    and σ-as-ε″ −0.519211 + j0.002223; UNKNOWN means log both
    input sets, never force a diagnosis.
33. Exercise AE (Advance 90): recompute interface Γ from
    refractive indices Γ=(N₁−N₂)/(N₁+N₂) in Python with
    `interface_reflection(...)` — see
    `docs/cocalc-exercise-gamma-from-refractive-index.md`.
    Fat→muscle at 2.45 GHz must match the browser node:
    −0.522414 + j0.015634 at 178.29°, τ = 2N₁/(N₁+N₂) =
    0.477586 + j0.015634; η/Y/N forms agree at μr = 1, copying
    η order into N gives −Γ, |N|-only −0.522239, n′-only
    −0.520711, κ-only −0.665859, 2N₂ slip is the reverse τ,
    same-medium Γ = 0 with phase NaN.
34. Exercise AF (Advance 93): grade a Γ-from-refractive-indices
    report by signature with
    `grade_gamma_from_refractive_index(...)` — see
    `docs/cocalc-exercise-gamma-from-refractive-index-grading.md`.
    The full (Re Γ, Im Γ, reflected %, ∠Γ) quadruple for
    fat→muscle 2.45 GHz separates the on-axis near cluster
    |N|-only −0.522239, n′-only −0.520711, lossless −0.519148
    and σ-as-ε″ −0.519211 + j0.002223; ε-filed-as-N −0.821152
    (root dropped) is unique to the N form; UNKNOWN means log
    both input sets, never force a diagnosis.
35. Exercise AG (Advance 96): recompute attenuation per
    wavelength α·λ = 2πκ/n′ in Python with `calculate(...)` —
    see `docs/cocalc-exercise-attenuation-per-wavelength.md`.
    Muscle at 2.45 GHz must match the browser node: 0.7502
    Np/λ, 6.52 dB/λ, field remaining 47.23%, power 22.31%,
    δ = 1.333λ; ordering follows tan δ (skin/bone pass
    muscle), free-space-λ slip 5.4851 Np, missing-2π 0.1194,
    lossless α·λ = 0 with both fractions 1.

36. Exercise AH (Advance 99): grade an attenuation-per-wavelength
    report by signature with
    `grade_attenuation_per_wavelength(...)` — see
    `docs/cocalc-exercise-attenuation-per-wavelength-grading.md`.
    The full (Np/λ, dB/λ, field-left %, power-left %, δ/λ)
    quintuple for muscle 2.45 GHz separates the near pairs
    lossless-λ 0.7556 beside correct 0.7502, σ-as-ε″ 0.1037
    beside missing-2π 0.1194, and double-count 1.4419 beside
    tan-δ-for-tan(δ/2) 1.5220; lossless δ/λ ∞ matches only ∞;
    UNKNOWN means log both input sets, never force a diagnosis.

37. Exercise AI (Advance 102): recompute wavelength in the
    medium λ = 2π/β in Python with `calculate(...)` — see
    `docs/cocalc-exercise-wavelength-in-medium.md`. Muscle at
    2.45 GHz must match the browser node: λ 16.74 mm, λ/2
    8.37, λ/4 4.18, compression λ₀/λ = n′ 7.3118, 59.75
    cycles/m (not β 375.45); free-space-λ 122.36 mm,
    missing-2π 2.66 mm, lossless-λ 16.86 mm near-miss.

38. Exercise AJ (Advance 105): grade a wavelength-in-medium
    report by signature with `grade_wavelength_in_medium(...)`
    — see `docs/cocalc-exercise-wavelength-in-medium-grading.md`.
    The full (λ, λ/2, λ/4, compression, cycles/m, α) sextuple
    for muscle 2.45 GHz separates the near pair lossless
    16.8558 beside σ-as-ε″ 16.8535 mm only on α (0 beside
    6.1529 Np/m); UNKNOWN means log both input sets, never
    force a diagnosis.

39. Exercise AK (Advance 108): recompute phase delay, period T,
    and free-space wavenumber k₀ in Python with `calculate(...)`
    — see `docs/cocalc-exercise-phase-delay.md`. Muscle at
    2.45 GHz must match the browser node: delay 24.3895 ns/m
    = 24.3895 ps/mm, k₀ 51.3482 rad/m, T 0.4082 ns, λ/vp = T;
    k₀/T tissue-invariant, free-space delay 3.3356 ns/m,
    lossless 24.2150 beside σ-as-ε″ 24.2183 ns/m, group delay
    UNAVAILABLE from a single cited point.

40. Exercise AL (Advance 111): grade a phase-delay report by
    signature with `grade_phase_delay(...)`
    — see `docs/cocalc-exercise-phase-delay-grading.md`. The full
    (delay ns/m, delay ps/mm, k₀, T, λ/vp, α) sextuple for muscle
    2.45 GHz separates the near pair lossless 24.2150 beside
    σ-as-ε″ 24.2183 ns/m only on α (0 beside 6.1529 Np/m);
    UNKNOWN means log both input sets, never force a diagnosis.

41. Exercise AM (Advance 114): recompute charge-relaxation
    time τ = ε₀ε′/σ in Python with `calculate(...)` — see
    `docs/cocalc-exercise-charge-relaxation.md`. Muscle at
    2.45 GHz must match the browser node: τ 268.1699 ps,
    ωτ 4.1282 = Q exactly, formal f_r 0.5935 GHz arithmetic
    only (no cited crossover); fat only τ > T, lossless
    τ Infinity, GHz-as-MHz leaves τ and collapses ωτ.

42. Exercise AN (Advance 117): grade a charge-relaxation report
    by signature with `grade_charge_relaxation(...)` — see
    `docs/cocalc-exercise-charge-relaxation-grading.md`. The full
    (τ ps, ωτ, formal f_r GHz) triple for muscle 2.45 GHz
    separates GHz-as-MHz (correct τ, ωτ 0.0041) and the |ε|
    near-miss 275.9259 ps only on ωτ; UNKNOWN means log both
    input sets, never force a diagnosis.

43. Exercise AO (Advance 120): recompute conduction vs
    displacement current density per unit E-field in Python
    with `calculate(...)` — see
    `docs/cocalc-exercise-conduction-displacement-current.md`.
    Muscle at 2.45 GHz must match the browser node: J_c 1.7400,
    J_d 7.1830, |J| 7.3907 A/m² per V/m, J_c/J_d = tan δ
    exactly, phase(J/E) 76.3830° = 90° − loss angle;
    displacement dominates every cited point while only J_c
    dissipates, lossless phase 90°, scalar sum 8.9230 is an
    error, and |J| is never a dose.

44. Exercise AP (Advance 123): grade a conduction-vs-
    displacement report by signature with
    `grade_conduction_displacement(...)` — see
    `docs/cocalc-exercise-conduction-displacement-grading.md`.
    The full (J_c, J_d, |J|, J_c/J_d, phase) quintuple for
    muscle 2.45 GHz separates MAGNITUDE_EPS (J_d 7.3907 = |J|
    itself) on ratio/phase and GHz-as-MHz (correct J_c 1.7400,
    J_d 0.0072) only on the full set; UNKNOWN means log both
    input sets, never force a diagnosis.

45. Exercise AQ (Advance 126): recompute the complex Poynting
    vector / time-average power density per unit RMS E-field in
    Python with `calculate(...)` — see
    `docs/cocalc-exercise-complex-poynting.md`. Muscle at
    2.45 GHz must match the browser node: S_c 19.4085 + j2.3172
    mW/m² per (V/m)², |S_c| 19.5464, phase +6.8085° = η phase,
    Im/Re 0.1194 = κ/n′ not tan δ; S_c = conj(Y),
    2α·Re(S_c) = σ_eff, peak-phasor values exactly half,
    lossless reactive exactly zero, and <S> is never a dose.

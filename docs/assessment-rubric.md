# Assessment rubric

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real published data, real computation, real endpoint checks.

| Level | Evidence required |
|---|---|
| 1 — Operator | Runs the console on real published points for all five tissues; records ε″, α, skin depth, wavelength; states what is real vs UNAVAILABLE unprompted |
| 2 — Analyst | Explains ε″ = σ/(ωε₀) for published effective σ, why extra tan δ double-counts, and predicts sweep direction before checking |
| 3 — Developer | Forks the repo from Android, adds a cited published value with source, runs `node tests/test_calculator.js` and shows passing output |
| 4 — Lab steward | Walks discover → revoke on the real registry, validates with the live fetch panel (LIVE + timestamp or honest UNAVAILABLE), writes a revocation log entry |
| Qualification | Levels 1–4 evidence in the lab notebook, reviewed by an instructor; no fake-live claim anywhere in the evidence |

Worked item: `docs/assessment-dual-node-ratios.md` (Advance 7) scores the
dual-node ratios at Levels 1-2, with its Question 5 as the honesty gate.
Second worked item: `docs/assessment-unknown-cases.md` (Advance 10) scores
Exercise D UNKNOWN handling — forced labels and averaging fail.
Third worked item: `docs/assessment-interface-gamma.md` (Advance 13) scores
interface Γ direction and power split — field-vs-power confusion, a scaled
blood 5.8 GHz point, or calling crossing power a dose all fail.
Sixth worked item: `docs/assessment-tau-unknown-cases.md` (Advance 22)
scores Exercise H UNKNOWN handling — forced labels, averaging, and
widening the ±0.10 power tolerance all fail.
Fourth worked item: `docs/assessment-gamma-unknown-cases.md` (Advance 16)
scores Exercise F UNKNOWN handling — forced labels and averaging fail.
Fifth worked item: `docs/assessment-transmission-tau.md` (Advance 19)
scores τ direction and power definitions — |τ|² reported as a power
fraction, a scaled blood 5.8 GHz point, or calling the Poynting ratio a
dose all fail.

Seventh worked item: `docs/assessment-return-loss.md` (Advance 25)
scores return-loss / VSWR / mismatch-loss direction and ordering —
inverting the RL ranking, a scaled blood 5.8 GHz point, or calling
mismatch loss a dose all fail.
Eighth worked item: `docs/assessment-return-loss-unknown-cases.md`
(Advance 28) scores Exercise J UNKNOWN handling — forced labels,
averaging, and widening the ±0.002 VSWR tolerance all fail.

Ninth worked item: `docs/assessment-phase.md` (Advance 31) scores
Γ / η phase direction and convention — averaging phases across
conventions, magnitude-only 0°/180° as the computed phase, Γ phase
0.00° for Γ = 0, a scaled blood 5.8 GHz phase, or calling an angle a
dose all fail.

Tenth worked item: `docs/assessment-phase-unknown-cases.md`
(Advance 34) scores Exercise L UNKNOWN handling — forced labels,
averaging across conventions, and widening the ±0.10° tolerance all fail.

Eleventh worked item: `docs/assessment-beta-velocity.md`
(Advance 37) scores β / phase-velocity ordering — ranking vp with β,
carrying an α near-tie into β, reporting vp ≥ c as a result, quoting
a finite-difference group velocity, a scaled blood 5.8 GHz β/vp, or
calling vp a signal delay or a dose all fail.

Twelfth worked item: `docs/assessment-beta-unknown-cases.md`
(Advance 40) scores Exercise N UNKNOWN handling — forced labels,
averaging CORRECT with LOSSLESS_BETA, and widening the β ±0.50 /
vp ±0.05 / slowing ±0.010 tolerances all fail.

Thirteenth worked item: `docs/assessment-attenuation-db.md`
(Advance 43) scores attenuation-dB ordering — ranking half-power
distance with dB/m, separate field/power rates (194.68 / 778.70),
half-field 15.46 mm as half-power, a scaled blood 5.8 GHz dB rate,
or calling dB/cm a dose or safe depth all fail.

Fourteenth worked item: `docs/assessment-attenuation-unknown-cases.md`
(Advance 46) scores Exercise P UNKNOWN handling — forced labels,
averaging CORRECT with HALF_RATE, and widening the half-power
±0.005 mm tolerance to merge the 7.71 mm THREE_DB_NEAR_MISS into
CORRECT all fail.

Fifteenth worked item: `docs/assessment-loss-tangent.md`
(Advance 49) scores loss-tangent ordering — ranking tan δ with α,
calling bone-over-muscle a data error, filing η phase 6.81° as the
loss angle or 13.62 as a length/tan δ, quoting an uncited-frequency
sweep minimum, a scaled blood 5.8 GHz tan δ, or calling Q a safe
depth/shielding choice all fail.

Sixteenth worked item: `docs/assessment-loss-tangent-unknown-cases.md`
(Advance 52) scores Exercise R UNKNOWN handling — forced labels,
averaging CORRECT with DOUBLE_COUNT, and widening the tan δ ±0.0005 /
angle ±0.05° / Q ±0.015 tolerances to merge TAN_HALVED into
TAN_HALF_ANGLE all fail.

Seventeenth worked item: `docs/assessment-complex-refractive-index.md`
(Advance 55) scores complex-refractive-index ordering — ranking κ
with tan δ, calling muscle-over-skin on κ a data error, filing
|N| 7.3637 or √ε′ 7.2595 as n′, merging κ/n′ 0.1194 with tan δ/2
0.1211, quoting an uncited-frequency κ minimum, a scaled blood
5.8 GHz n′/κ, or calling n′ a safe depth/shielding choice all fail.

Eighteenth worked item: `docs/assessment-complex-refractive-index-unknown-cases.md`
(Advance 58) scores Exercise T UNKNOWN handling — forced labels,
averaging CORRECT with DOUBLE_COUNT, and widening the κ ±0.002
tolerance to merge SIGMA_AS_EPS_PP into LOSSLESS_SQRT_EPS all fail.

Nineteenth worked item: `docs/assessment-propagation-constant.md`
(Advance 61) scores propagation-constant ordering — ranking ∠γ with
|γ|, calling fat-over-blood on ∠γ a data error, filing scalar sum
420.27 as |γ| or swapped phase +6.81° as ∠γ, averaging phases across
conventions into 0°, quoting an uncited-frequency ∠γ maximum, a
scaled blood 5.8 GHz γ, or calling ∠γ a safe depth/shielding choice
all fail.

Twentieth worked item: `docs/assessment-propagation-constant-unknown-cases.md`
(Advance 64) scores Exercise V UNKNOWN handling — forced labels,
averaging CORRECT with LOSSLESS, and widening the α ±0.05 / |γ| ±0.05 /
∠γ ±0.05° tolerances to merge SIGMA_AS_EPS_PP into LOSSLESS all fail.

Twenty-first worked item: `docs/assessment-complex-permittivity.md`
(Advance 67) scores complex-permittivity ordering — ranking |∠ε| with
|ε|, calling bone-over-muscle on |∠ε| a data error, filing scalar sum
65.47 as |ε| or σ-as-ε″ 52.73/−1.89° as ε, averaging phases across
conventions into 0°, quoting an uncited-frequency |∠ε| minimum, a
scaled blood 5.8 GHz ε, or calling |ε| a safe depth/shielding choice
all fail.

Twenty-second worked item: `docs/assessment-complex-permittivity-unknown-cases.md`
(Advance 70) scores Exercise X UNKNOWN handling — forced labels,
averaging CORRECT with LOSSLESS, and widening the parts ±0.05 /
∠ε ±0.05° tolerances to merge TAN_DELTA_AS_EPS_PP into LOSSLESS
all fail.

Twenty-third worked item: `docs/assessment-intrinsic-impedance.md`
(Advance 73) scores intrinsic-impedance ordering — ranking ∠η with
|η|, calling bone-over-muscle on ∠η a data error, ranking loss by
Im(η) alone (bone 13.48 Ω), filing scalar sum 56.86 Ω as |η| or
lossless 51.90 + j0 Ω as η, averaging phases across conventions
into 0°, quoting an uncited-frequency ∠η minimum, a scaled blood
5.8 GHz η, or calling |η| a safe depth/shielding choice all fail.

Twenty-fourth worked item: `docs/assessment-intrinsic-impedance-unknown-cases.md`
(Advance 76) scores Exercise Z UNKNOWN handling — forced labels,
averaging CORRECT with LOSSLESS, and widening the parts/|η| ±0.05 Ω
tolerances to merge LOSSLESS into MAGNITUDE_ONLY all fail.

Twenty-fifth worked item: `docs/assessment-intrinsic-admittance.md`
(Advance 79) scores intrinsic-admittance ordering — ranking |∠Y| with
|Y|, calling bone-over-muscle on |∠Y| a data error, ranking loss by
|B| alone (muscle 2.32 > skin 2.28 mS), reading G as σ, filing scalar
sum 17.09 mS as |Y| or lossless 19.27 + j0 mS as Y, averaging phases
across conventions into 0°, quoting an uncited-frequency |∠Y|
minimum, a scaled blood 5.8 GHz Y, or calling |Y| a safe
depth/shielding choice all fail.

Twenty-sixth worked item: `docs/assessment-intrinsic-admittance-unknown-cases.md`
(Advance 82) scores Exercise AB UNKNOWN handling — forced labels,
averaging CORRECT with LOSSLESS, and widening the parts/|Y| ±0.05 mS
tolerances to merge LOSSLESS into MAGNITUDE_ONLY all fail.

Twenty-seventh worked item: `docs/assessment-gamma-from-admittance.md`
(Advance 85) scores Γ-from-admittances ordering — ranking by the raw
|Y| gap, ranking phase closeness with |Γ| (blood→muscle −31.11° is
farthest from the axis at the smallest |Γ|), filing the η-order copy
−Γ, |Y|-only −0.522239, or the 2Y₂ τ, averaging Γ across directions
into 0, a scaled blood 5.8 GHz Γ, or calling reflected % a dose or
safe interface all fail.

Twenty-eighth worked item: `docs/assessment-gamma-from-admittance-unknown-cases.md`
(Advance 88) scores Exercise AD UNKNOWN handling — forced labels,
averaging CORRECT with LOSSLESS, and widening the parts ±0.0005 /
reflected ±0.05 tolerances to merge G_ONLY into MAGNITUDE_Y_ONLY all fail.

Twenty-ninth worked item: `docs/assessment-gamma-from-refractive-index.md`
(Advance 91) scores Γ-from-refractive-indices ordering — ranking by the
raw |N| gap, ranking phase closeness with |Γ| (blood→muscle −31.11° is
farthest from the axis at the smallest |Γ|), filing the η-order copy
−Γ, |N|-only −0.522239, n′-only −0.520711, κ-only −0.665859,
conjugated N at −178.29°, or the 2N₂ τ, applying the N form at
unequal μr, averaging Γ across directions into 0, a scaled blood
5.8 GHz Γ, or calling reflected % a dose or safe interface all fail.

Thirtieth worked item: `docs/assessment-gamma-from-refractive-index-unknown-cases.md`
(Advance 94) scores Exercise AF UNKNOWN handling — forced labels,
averaging CORRECT with EPSILON_AS_N, filing the ε-as-N pair beside
the correct phase, and widening the parts ±0.0005 / reflected ±0.05
tolerances to merge N_PRIME_ONLY into MAGNITUDE_N_ONLY all fail.

Thirty-first worked item: `docs/assessment-attenuation-per-wavelength.md`
(Advance 97) scores attenuation-per-wavelength ordering — filing the
α ranking per wavelength (skin/bone pass muscle per cycle), ranking
field-left with α·λ instead of its exact reverse, filing field-left
47.23% as power-left, the free-space-λ 5.4851 / missing-2π 0.1194 /
tan-δ-for-tan(δ/2) 1.5220 slips, quoting an uncited-frequency sweep
minimum, averaging disagreeing nodes, a scaled blood 5.8 GHz α·λ, or
calling field-left/δ/λ a safe depth/shielding choice all fail.

Thirty-second worked item: `docs/assessment-attenuation-per-wavelength-unknown-cases.md`
(Advance 100) scores Exercise AH UNKNOWN handling — forced labels,
averaging CORRECT with LOSSLESS_LAMBDA, filing the lossless-λ α·λ
beside the correct derived fields, and widening the Np/λ ±0.0005 /
dB/λ ±0.05 / field-power ±0.05 / δ/λ ±0.005 tolerances to merge
LOSSLESS_LAMBDA into CORRECT all fail.

Thirty-third worked item: `docs/assessment-wavelength-in-medium.md`
(Advance 103) scores wavelength-in-medium ordering — filing the λ
ranking for compression/cycles (both reverse it exactly), reading λ
off the α near-tie (skin/muscle λ ratio 1.1747 vs α ratio 0.9857),
the free-space-λ 122.36 / missing-2π 2.66 / lossless-λ 16.86 /
|N| 16.62 / ε′-as-n′ 2.32 / λ/2-as-λ 8.37 slips, β 375.45 filed as
cycles/m, the 1/f sweep ratio 6.444 for 6.038, an interpolated
uncited-frequency λ, averaging disagreeing nodes, a scaled blood
5.8 GHz λ, or calling λ/4 a safe depth/build thickness all fail.

Thirty-fourth worked item: `docs/assessment-wavelength-in-medium-unknown-cases.md`
(Advance 106) scores Exercise AJ UNKNOWN handling — forced labels,
averaging CORRECT with LOSSLESS_LAMBDA, filing the lossless λ
16.8558 mm beside the correct derived fields, and widening the
λ/λ/2/λ/4 ±0.01 mm / compression ±0.005 / cycles/m ±0.05 /
α ±0.05 tolerances to merge LOSSLESS_LAMBDA (or SIGMA_AS_EPS_PP,
λ 0.0023 mm away) into CORRECT all fail.

Thirty-fifth worked item: `docs/assessment-phase-delay.md`
(Advance 109) scores phase-delay ordering — filing the delay
ranking for vp (reverses it) or λ/vp (= T = 0.4082 ns, orders
nothing), reading delay off the α near-tie (skin/muscle delay ratio
0.8513 vs α ratio 0.9857), k₀ or T varying by tissue, the
free-space 3.3356 / lossless 24.2150 / σ-as-ε″ 24.2183 / |N| 24.5627
/ ε′-as-n′ 175.7883 / double-count 24.8790 slips, β 375.45 filed as
k₀, the 1/f sweep ratio 6.444 for 1.0673, a finite-difference group
delay, an interpolated uncited-frequency delay, averaging
disagreeing nodes, a scaled blood 5.8 GHz delay, or calling delay a
signal-arrival/safe timing all fail.

Thirty-sixth worked item: `docs/assessment-phase-delay-unknown-cases.md`
(Advance 112) scores Exercise AL UNKNOWN handling — forced labels,
averaging CORRECT with LOSSLESS_DELAY, filing the lossless delay
24.2150 ns/m beside the correct derived fields, and widening the
delay ±0.01 / k₀ ±0.05 / T and λ/vp ±0.005 / α ±0.05 tolerances to
merge LOSSLESS_DELAY (or SIGMA_AS_EPS_PP, delay 0.0033 ns/m away)
into CORRECT all fail.

Thirty-seventh worked item: `docs/assessment-charge-relaxation.md`
(Advance 115) scores charge-relaxation ordering — filing the τ
ranking for tan δ or formal f_r (both reverse it), reading τ off
the α near-tie (skin/muscle τ ratio 0.8593 vs α ratio 0.9857),
density entering τ, the 5.0886 / 64.9612 / 408.1633 / 1684.9614 /
42.6806 / 134.0850 / 1967.5030 ps slips, a finite lossless τ, the
frequency ratio 6.444 for the sweep τ ratio 5.991, a crossover
claim at formal f_r, an interpolated uncited-frequency τ,
averaging disagreeing nodes, a scaled blood 5.8 GHz τ, or calling
τ a dose/measured decay/safe timing all fail.

Thirty-eighth worked item:
`docs/assessment-charge-relaxation-unknown-cases.md` (Advance 118)
scores Exercise AN UNKNOWN handling — forced labels, averaging
CORRECT with DOUBLE_COUNT, filing the |ε| τ 275.9259 ps beside the
correct ωτ and formal f_r, and widening the τ ±0.05 ps / ωτ ±0.005 /
formal f_r ±0.005 GHz tolerances to merge MAGNITUDE_EPS (or
GHZ_AS_MHZ, sharing the correct τ and formal f_r) into CORRECT all
fail.

Thirty-ninth worked item:
`docs/assessment-conduction-displacement-current.md` (Advance 121)
scores conduction-vs-displacement ordering — filing the |J| ranking
for J_c/J_d or phase(J/E) (skin and bone pass muscle on the ratio,
phase reverses the loss angle), reading |J| off the α near-tie
(skin/muscle |J| ratio 0.7281 vs α ratio 0.9857), density entering
J, the 8.9230 / 5.4430 / 0.1363 / 13.6170° / 4.1282 slips, a finite
lossless J_d/J_c, the frequency ratio 6.444 for the sweep |J| ratio
5.6377, a conduction-dominance or interpolated uncited-frequency
claim, averaging disagreeing nodes, a scaled blood 5.8 GHz |J|, or
calling |J| a dose/heating rate or phase a safe depth all fail.

Fortieth worked item:
`docs/assessment-conduction-displacement-unknown-cases.md` (Advance 124)
scores Exercise AP UNKNOWN handling — forced labels, averaging
CORRECT with SCALAR_SUM, filing the |ε| J_d 7.3907 beside the
correct |J|, ratio, and phase, and widening the currents ±0.005 /
ratio ±0.0005 / phase ±0.05° tolerances to merge MAGNITUDE_EPS (or
GHZ_AS_MHZ, sharing the correct J_c) into CORRECT all fail.

Fail conditions at any level: inventing or interpolating a data value,
presenting a computed estimate as a measurement, committing a credential or
coordinate, or claiming LIVE/connected where the check shows UNAVAILABLE.

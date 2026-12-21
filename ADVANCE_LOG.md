# Advance log

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

- 2026-12-20 — Advance 1 (from the shared "Create RF Training Module"
  conversation): built the complete local project — training console,
  dielectric calculator/simulator with tests, synthetic material library,
  service lifecycle checklist, Android-only steps, CoCalc exercises
  (cocalc.ai in the phone browser, no separate app), troubleshooting table,
  assessment rubric, `health.json` (`SIMULATED`,
  `external_actions_enabled=false`).
- Publish state at Advance 1: repository creation + push + GitHub Pages are
  the next steps and are only claimed live after live verification.
- Queued advances: frequency-sweep chart, dual-node exercise page, printable
  lab-notebook template, instructor answer key — each verified before it is
  called done.

- 2026-12-20 — Advance 2 (REAL conversion, Erik: "do not do simulated, do
  real"): synthetic phantom library removed entirely. Real published tissue
  data with citations (Gabriel et al. 1996 via Rashed et al. 2020 at
  900 MHz/1.8/3.0 GHz; Moqadam & Kazemi 2023 at 2.45 GHz; Bouamra et al.
  2022/IFAC-CNR at 5.8 GHz; IT'IS database as reference basis) for muscle,
  skin (dry), fat (not infiltrated), blood, cortical bone; blood 5.8 GHz
  UNAVAILABLE, not interpolated. Calculator relabelled real computation
  (homogeneous plane wave; ε″ = σ/(ωε₀) for published effective σ; SAR =
  computed estimate from entered E-field, not a measurement/compliance).
  Console now loads `data/materials.json` live, renders a frequency sweep
  over real points only, and actually fetches `health.json` + the GitHub API
  repo endpoint — LIVE only on successful response with timestamp, else
  UNAVAILABLE. Service registry now lists Erik's real authorized services
  (GitHub repo/Pages, CoCalc); live RF hardware UNAVAILABLE until Erik
  connects a real calibrated device. `health.json` mode
  REAL_PUBLISHED_DATA_AND_COMPUTATION, `external_actions_enabled=false`.
  Tests updated to assert cited values + hand-checked muscle 2.45 GHz case.
- Queued advances: dual-node exercise page, printable lab-notebook template,
  instructor answer key, real-device (NanoVNA/probe) intake checklist —
  each verified before it is called done.

- 2026-12-20 — Advance 3 (hourly loop, real only): added printable
  lab-notebook template + real-device intake checklist
  (`docs/lab-notebook-template.md`) with the hand-checked muscle 2.45 GHz
  real example, blood 5.8 GHz still UNAVAILABLE (no verified point found
  this cycle; not invented), calibration gate before any LIVE claim, and
  tests asserting attribution / `external_actions_enabled=false` /
  UNAVAILABLE labelling / no email addresses. Real endpoint check
  2026-12-20 03:35 CST: Pages HTTP 200 serving REAL/UNAVAILABLE console,
  GitHub API repo endpoint responded (public repo; its description still
  says SIMULATED/synthetic from Advance 1 and needs updating on push).
  Live RF measurement remains UNAVAILABLE. Push queued for Erik's
  approval tap; not claimed live until pushed and re-verified.
- Queued advances: dual-node exercise page, instructor answer key,
  verified blood 5.8 GHz point if an authoritative tabulated source is
  found — each verified before it is called done.

- 2026-12-20 — Advance 4 (prepared locally, NOT pushed yet; ChatGPT Cycle 2
  harvest, real version): `models/real_dielectric_lab.py` (stdlib only)
  reads the cited points in `data/materials.json`, refuses any uncited
  point, runs the same homogeneous plane-wave computation as the console,
  and emits a JSON report (`--out`). Blood 5.8 GHz stays UNAVAILABLE, not
  interpolated; live RF UNAVAILABLE; `external_actions_enabled=false`.
  Tests: `tests/test_real_dielectric_lab.py` 6/6 (hand-checked muscle
  2.45 GHz, vacuum, invalid-input rejection, 24 cited points, uncited
  refusal); existing suites still pass (JS 118/118, CoCalc self-check).
  Push queued for Erik's approval tap; not claimed live until pushed and
  the live page is re-verified.
- Queued advances: dual-node exercise page, instructor answer key,
  verified blood 5.8 GHz point if an authoritative tabulated source is
  found — each verified before it is called done.

- 2026-12-20 — Advance 5 (hourly loop, real only): instructor answer key
  (`docs/instructor-answer-key.md`) for CoCalc Exercises A-C, every value
  computed by `models/real_dielectric_lab.py` from the cited points in
  `data/materials.json` (2.45 GHz skin-depth ordering blood 16.14 mm <
  muscle 22.31 < dry skin 22.63 < cortical bone 46.32 < fat 111.22;
  muscle sweep alpha 23.54 -> 132.61 Np/m across the five real points).
  Blood 5.8 GHz search this cycle found only a 5.9 GHz table, which is
  not a 5.8 GHz point and was not substituted; blood 5.8 GHz stays
  UNAVAILABLE, never invented or interpolated. Live RF UNAVAILABLE;
  `external_actions_enabled=false`. Push queued for Erik's approval tap;
  not claimed live until pushed and the live page is re-verified.
- Queued advances: dual-node exercise page, verified blood 5.8 GHz point
  if an authoritative tabulated source is found — each verified before it
  is called done.

- 2026-12-20 — Advance 6 (hourly loop, real only): dual-node exercise
  (`docs/dual-node-exercise.md`, linked from the console) — Node A Pages
  console vs Node B CoCalc/Python model on the same cited 2.45 GHz points
  (Moqadam & Kazemi 2023 Table 2): muscle vs fat (alpha 44.83 vs 8.99 Np/m,
  ratio 4.985; skin depth 22.31 vs 111.22 mm; lambda ratio 3.173) and dry
  skin vs cortical bone (alpha 44.18 vs 21.59 Np/m), agreement required to
  printed precision, mismatch logged with both input sets. Blood 5.8 GHz
  stays UNAVAILABLE, not used; live RF UNAVAILABLE;
  `external_actions_enabled=false`. Advance 5 was still unpushed at this
  cycle (remote main b0c6b8b = Advance 4), so no duplicate push was queued:
  Advances 5+6 ride the same pending approval tap; not claimed live until
  pushed and the live page is re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, assessment item on the dual-node ratios —
  each verified before it is called done.

- 2026-12-20 — Advance 7 (hourly loop, real only): assessment item on the
  dual-node ratios (`docs/assessment-dual-node-ratios.md`, linked from the
  console and the assessment rubric) — five questions on the cited 2.45 GHz
  points (Moqadam & Kazemi 2023 Table 2) with instructor key computed by
  `models/real_dielectric_lab.py`: alpha ratio muscle/fat 4.985 = inverse
  skin-depth ratio, lambda ratio 3.173 vs lossless shortcut 3.159 (loss
  tangents 0.242 vs 0.153), skin/muscle alpha 0.986 near-tie diagnosis,
  skin/bone alpha 2.046, impedance ratios fat/muscle 3.186 and bone/skin
  1.833, plus a pass/fail honesty gate. Blood 5.8 GHz stays UNAVAILABLE,
  never scaled/interpolated; live RF UNAVAILABLE;
  `external_actions_enabled=false`. Tests JS 150/150 + Python 6/6 + CoCalc
  self-check PASS, scrub clean. Real endpoint check 2026-12-20 06:35 CST:
  live Pages console loaded (crawled 12:35 UTC) still serving the
  pre-Advance-5 console (no dual-node section), so Advances 5+6 are still
  unpushed and no duplicate push was queued: Advances 5+6+7 ride the same
  pending approval tap; not claimed live until pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, troubleshooting case from a dual-node mismatch
  log — each verified before it is called done.

- 2026-12-20 — Advance 8 (hourly loop, real only): troubleshooting case
  from a dual-node mismatch (`docs/troubleshooting-dual-node-mismatch.md`,
  linked from the console and `docs/troubleshooting.md`) — three mismatch
  signatures on the cited muscle 2.45 GHz point (Moqadam & Kazemi 2023
  Table 2), each recomputed in the tests: extra tan δ double-count
  (ε″ 12.766 → 25.532, α 44.83 → 87.89 Np/m, ratio 1.961), GHz-as-MHz
  unit error (ε″ 12765.992, λ medium 1528.43 mm vs 122.36 mm free space),
  and wrong-point/sweep-reading, plus a resolution procedure (log both
  input sets, fix only the diagnosed input, never average or edit cited
  values). Wrong-input values are labelled diagnostics, not data. Blood
  5.8 GHz stays UNAVAILABLE; live RF UNAVAILABLE;
  `external_actions_enabled=false`. Tests JS 164/164 + Python 6/6 +
  CoCalc self-check PASS, scrub clean. Real endpoint check 2026-12-20
  07:35 CST: live Pages console loaded (crawled 13:38 UTC) still serving
  the pre-Advance-5 console (no dual-node section), so Advances 5+6+7
  are still unpushed and no duplicate push was queued: Advances 5+6+7+8
  ride the same pending approval tap; not claimed live until pushed and
  re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, CoCalc exercise grading the mismatch
  signatures — each verified before it is called done.

- 2026-12-20 — Advance 9 (hourly loop, real only): CoCalc Exercise D
  grading the mismatch signatures (`docs/cocalc-exercise-mismatch-grading.md`,
  linked from the console and `docs/cocalc-exercises.md`;
  `grade_mismatch(...)` in `notebooks/cocalc_exercises.py`) — classifies a
  reported (ε″, α, λ) triple within 1% as CORRECT (12.766, 44.83, 16.74),
  TAN_DELTA_DOUBLE_COUNT (25.532, 87.89, 16.41), GHZ_AS_MHZ (12765.992,
  4.09, 1528.43), or WRONG_POINT_3GHZ (12.822, 55.46, 13.75, from the cited
  3.0 GHz muscle point), else UNKNOWN_LOG_BOTH_INPUT_SETS — never forced,
  never averaged. Wrong-input values are diagnostics, not data. Blood
  5.8 GHz stays UNAVAILABLE; live RF UNAVAILABLE;
  `external_actions_enabled=false`. Tests JS 178/178 + Python 6/6 +
  CoCalc self-check (incl. Exercise D) PASS, scrub clean (policy words
  only). Real endpoint check 2026-12-20 08:35 CST: live Pages console
  loaded (crawled 14:36 UTC) still serving the pre-Advance-5 console (no
  dual-node section), so Advances 5–8 are still unpushed and no duplicate
  push was queued: Advances 5+6+7+8+9 ride the same pending approval tap;
  not claimed live until pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, assessment item grading Exercise D UNKNOWN
  cases — each verified before it is called done.

- 2026-12-20 — Advance 10 (hourly loop, real only): assessment item grading
  Exercise D UNKNOWN cases (`docs/assessment-unknown-cases.md`, linked from
  the console and `docs/assessment-rubric.md`; extra self-checks in
  `notebooks/cocalc_exercises.py`) — rounding within 1% is CORRECT
  (12.700, 44.90, 16.80), while near-miss α (12.766, 60.00, 16.74), mixed
  signature (25.532, 44.83, 16.74), and averaged triple (19.149, 66.36,
  16.575) all stay UNKNOWN_LOG_BOTH_INPUT_SETS; scaled blood 5.8 GHz is a
  fail, never graded. Blood 5.8 GHz stays UNAVAILABLE; live RF UNAVAILABLE;
  `external_actions_enabled=false`. Tests JS 191/191 + Python 6/6 + CoCalc
  self-check PASS, scrub clean. Real endpoint check 2026-12-20 09:35 CST:
  live Pages console loaded (crawled 15:36 UTC) still serving the
  pre-Advance-5 console (no dual-node section), so Advances 5–9 are still
  unpushed and no duplicate push was queued: Advances 5–10 ride the same
  pending approval tap; not claimed live until pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, interface reflection computation between two
  cited tissues at one frequency — each verified before it is called done.

- 2026-12-20 — Advance 11 (hourly loop, real only): interface reflection
  between two cited tissues at one frequency (`docs/interface-reflection.md`,
  linked from the console; `interfaceReflection(...)` in
  `assets/calculator.js`) — complex η = √(μ₀/(ε₀(ε′−jε″))) and
  Γ = (η₂−η₁)/(η₂+η₁) on the cited 2.45 GHz points (Moqadam & Kazemi
  2023 Table 2): fat→muscle |Γ| 0.5226, 27.32% power reflected / 72.68%
  crossing at the interface; direction flips Γ sign, not |Γ|;
  skin→muscle 0.64% and blood→muscle 0.12% reflected; muscle→bone
  |Γ| 0.3647. Flat-interface model only, crossing power is before
  attenuation inside medium 2. Blood 5.8 GHz stays UNAVAILABLE; live RF
  UNAVAILABLE; `external_actions_enabled=false`. Tests JS 213/213 +
  Python 6/6 + CoCalc self-check PASS, scrub clean. Real endpoint check
  2026-12-20 10:35 CST: live Pages console loaded (crawled 16:36 UTC)
  still serving the pre-Advance-5 console (no dual-node section), so
  Advances 5–10 are still unpushed and no duplicate push was queued:
  Advances 5–11 ride the same pending approval tap; not claimed live
  until pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, CoCalc exercise computing interface Γ —
  each verified before it is called done.

- 2026-12-20 — Advance 12 (hourly loop, real only): CoCalc Exercise E
  computing interface Γ in Python (`docs/cocalc-exercise-interface-gamma.md`,
  linked from the console and `docs/cocalc-exercises.md`;
  `interface_reflection(...)` in `notebooks/cocalc_exercises.py`, stdlib
  `cmath`) — the second node for Advance 11, same cited 2.45 GHz points
  (Moqadam & Kazemi 2023 Table 2): fat→muscle Γ −0.522414 + 0.015634j,
  |Γ| 0.5226, 27.32% reflected, VSWR 3.190; direction flips sign not
  |Γ|; same medium both sides Γ = 0 exactly; skin→fat |Γ| 0.4632,
  21.45%. Blood 5.8 GHz stays UNAVAILABLE; live RF UNAVAILABLE;
  `external_actions_enabled=false`. Tests JS 228/228 + Python 6/6 +
  CoCalc self-check (incl. Exercise E) PASS, scrub clean (policy words
  only). Real endpoint check 2026-12-20 11:35 CST: live Pages console
  loaded (crawled 17:36 UTC) still serving the pre-Advance-5 console
  (no dual-node section), so Advances 5–11 are still unpushed and no
  duplicate push was queued: Advances 5–12 ride the same pending
  approval tap; not claimed live until pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, assessment item on interface Γ direction
  and power split — each verified before it is called done.

- 2026-12-20 — Advance 13 (hourly loop, real only): assessment item on
  interface Γ direction and power split
  (`docs/assessment-interface-gamma.md`, linked from the console and
  `docs/assessment-rubric.md`) — five questions on the cited 2.45 GHz
  points (Moqadam & Kazemi 2023 Table 2) with instructor key recomputed
  in the tests: direction negates Γ, not |Γ| (0.5226); |Γ| is a field
  ratio, reflected power is |Γ|² = 27.32% with 72.68% crossing before
  attenuation; reflected-power ordering blood→fat 29.70% (|Γ| 0.5449) >
  fat→muscle 27.32% > skin→fat 21.45% > muscle→bone 13.30% >
  blood→muscle 0.12%; VSWR 3.190 inverts to |Γ| 0.5227 and discards
  sign/phase; honesty gate fails a scaled blood 5.8 GHz interface and
  calling crossing power a dose. Blood 5.8 GHz stays UNAVAILABLE; live
  RF UNAVAILABLE; `external_actions_enabled=false`. Tests JS 242/242 +
  Python 6/6 + CoCalc self-check PASS, scrub clean. Real endpoint check
  2026-12-20 12:35 CST: live Pages console loaded (crawled 18:36 UTC)
  still serving the pre-Advance-5 console (no dual-node section), so
  Advances 5–12 are still unpushed and no duplicate push was queued:
  Advances 5–13 ride the same pending approval tap; not claimed live
  until pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, troubleshooting case from interface-Γ
  errors (magnitude-only η, field-vs-power) — each verified before it
  is called done.

- 2026-12-20 — Advance 14 (hourly loop, real only): troubleshooting case
  from interface-Γ errors (`docs/troubleshooting-interface-gamma.md`,
  linked from the console and `docs/troubleshooting.md`) — four signatures
  on the cited 2.45 GHz points (Moqadam & Kazemi 2023 Table 2):
  magnitude-only η Γ −0.5222 real (missing +0.015634j; blood→muscle
  0.0299 vs correct 0.0349, ~14% low); lossless η Γ −0.5191, 26.95%
  reflected; field-as-power 52.26%/47.74% vs correct |Γ|² 27.32%/72.68%;
  10·log return loss 2.82 dB, half the correct 5.64 dB. Resolution
  procedure compares ε″ first. Blood 5.8 GHz stays UNAVAILABLE; live RF
  UNAVAILABLE; `external_actions_enabled=false`. Tests JS 258/258 +
  Python 6/6 + CoCalc self-check PASS, scrub clean. Real endpoint check
  2026-12-20 13:35 CST: live Pages console loaded (crawled 19:36 UTC)
  still serving the pre-Advance-5 console (no dual-node section), so
  Advances 5–13 are still unpushed and no duplicate push was queued:
  Advances 5–14 ride the same pending approval tap; not claimed live
  until pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, CoCalc Exercise F grading interface-Γ
  signatures — each verified before it is called done.

- 2026-12-20 — Advance 15 (hourly loop, real only): CoCalc Exercise F
  grading interface-Γ signatures (`docs/cocalc-exercise-gamma-grading.md`,
  linked from the console and `docs/cocalc-exercises.md`; `grade_gamma(...)`
  in `notebooks/cocalc_exercises.py`) — five signatures on the cited
  fat→muscle 2.45 GHz points (Moqadam & Kazemi 2023 Table 2): CORRECT
  (−0.522414, +0.015634, 27.32%), DIRECTION_FLIPPED (+0.522414, −0.015634,
  27.32%), MAGNITUDE_ONLY_ETA (−0.522239, 0, 27.27%), LOSSLESS_ETA
  (−0.519148, 0, 26.95%), FIELD_AS_POWER (−0.522414, +0.015634, 52.26%).
  Absolute tolerances (Γ 0.001, power 0.15 points) keep the close
  magnitude-only/lossless windows from overlapping; between-signature
  (−0.5207, 0, 27.11) and mixed triples stay UNKNOWN_LOG_BOTH_INPUT_SETS.
  Blood 5.8 GHz stays UNAVAILABLE; live RF UNAVAILABLE;
  `external_actions_enabled=false`. Tests JS 274/274 + Python 6/6 + CoCalc
  self-check (incl. Exercise F) PASS, scrub clean. Real endpoint check
  2026-12-20 14:35 CST: live Pages console loaded (crawled 20:36 UTC)
  still serving the pre-Advance-5 console (no dual-node section), so
  Advances 5–14 are still unpushed and no duplicate push was queued:
  Advances 5–15 ride the same pending approval tap; not claimed live
  until pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, assessment item grading Exercise F UNKNOWN
  cases — each verified before it is called done.

- 2026-12-20 — Advance 16 (hourly loop, real only): assessment item
  grading Exercise F UNKNOWN cases
  (`docs/assessment-gamma-unknown-cases.md`, linked from the console and
  `docs/assessment-rubric.md`; notebook self-checks) — rounding
  (−0.523, +0.015, 27.4) grades CORRECT (diffs 0.000586 / 0.000634 /
  0.08 points); near-miss power 30.00, mixed direction-flipped Γ with
  field-as-power 52.26%, and averaged CORRECT/LOSSLESS_ETA
  (−0.520781, +0.007817, 27.135) all stay
  UNKNOWN_LOG_BOTH_INPUT_SETS; scaled blood 5.8 GHz and calling crossing
  power a dose fail the honesty gate. Blood 5.8 GHz stays UNAVAILABLE;
  live RF UNAVAILABLE; `external_actions_enabled=false`. Tests JS
  289/289 + Python 6/6 + CoCalc self-check PASS, scrub clean (policy
  word only). Real endpoint check 2026-12-20 15:35 CST: live Pages
  console loaded (crawled 21:36 UTC) still serving the pre-Advance-5
  console (no dual-node section), so Advances 5–15 are still unpushed
  and no duplicate push was queued: Advances 5–16 ride the same pending
  approval tap; not claimed live until pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, transmission coefficient τ = 1 + Γ
  between cited tissues — each verified before it is called done.

- 2026-12-20 — Advance 17 (hourly loop, real only): transmission
  coefficient τ = 1 + Γ between cited tissues
  (`docs/transmission-coefficient-tau.md`, linked from the console and
  README; `tauReal`/`tauImag`/`tauMagnitude`/`tauPhaseDeg` on
  `interfaceReflection(...)` in `assets/calculator.js`) — fat→muscle
  τ 0.477586 + 0.015634j (|τ| 0.4778), muscle→fat τ 1.522414 − 0.015634j
  (|τ| 1.5225 > 1, a field ratio into higher η, not power; |τ|² 2.3180
  is never a power fraction), τ_reverse = 1 − Γ_forward, same-medium
  τ = 1 exactly. Also distinctly named `transmittedPoyntingRatio`
  |τ|²·Re(1/η₂)/Re(1/η₁): fat→muscle 72.45%, muscle→fat 73.06%,
  skin→fat 79.22%, blood→muscle 100.44% — differs from the Advances
  11–16 1 − |Γ|² crossing convention because both media are lossy
  (incident/reflected not power-orthogonal); definitions must not be
  mixed, prior reflected-power keys unchanged. Blood 5.8 GHz stays
  UNAVAILABLE; live RF UNAVAILABLE; `external_actions_enabled=false`.
  Tests JS 317/317 + Python 6/6 + CoCalc self-check PASS, scrub clean
  (policy word only). Real endpoint check 2026-12-20 16:35 CST: live
  Pages console loaded (crawled 22:39 UTC) still serving the
  pre-Advance-5 console (no dual-node section), so Advances 5–16 are
  still unpushed and no duplicate push was queued: Advances 5–17 ride
  the same pending approval tap; not claimed live until pushed and
  re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, CoCalc Exercise G computing τ in Python
  as the second node — each verified before it is called done.

- 2026-12-20 — Advance 18 (hourly loop, real only): CoCalc Exercise G
  computing τ = 1 + Γ in Python as the second node
  (`docs/cocalc-exercise-tau.md`, linked from the console, README, and
  `docs/cocalc-exercises.md`; `tau`/`tau_magnitude`/`tau_phase_deg`/
  `transmitted_poynting_ratio` added to `interface_reflection(...)` in
  `notebooks/cocalc_exercises.py`) — fat→muscle τ 0.477586 + 0.015634j
  (|τ| 0.4778, Poynting ratio 72.45%), muscle→fat τ 1.522414 −
  0.015634j (|τ| 1.5225 > 1 field ratio, Poynting 73.06%),
  skin→fat 79.22%, blood→muscle 100.44%, same-medium τ = 1 and
  Poynting ratio exactly 1; τ_reverse = 1 − Γ_forward; Poynting ratio
  kept distinct from the 1 − |Γ|² crossing convention. Blood 5.8 GHz
  stays UNAVAILABLE; live RF UNAVAILABLE;
  `external_actions_enabled=false`. Tests JS 334/334 + Python 6/6 +
  CoCalc self-check PASS, scrub clean (policy word only). Real
  endpoint check 2026-12-20 17:35 CST: live Pages console loaded
  (crawled 23:35 UTC) still serving the pre-Advance-5 console (no
  dual-node section), so Advances 5–17 are still unpushed and no
  duplicate push was queued: Advances 5–18 ride the same pending
  approval tap; not claimed live until pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, assessment item on τ direction/power
  definitions — each verified before it is called done.

- 2026-12-20 — Advance 19 (hourly loop, real only): assessment item
  on τ direction and power definitions
  (`docs/assessment-transmission-tau.md`, linked from the console,
  README, and `docs/assessment-rubric.md`) — reversing negates Γ, not
  τ (τ_forward + τ_reverse = 2 exactly; fat→muscle 0.477586 +
  0.015634j vs muscle→fat 1.522414 − 0.015634j); |τ|² = 2.3180 is
  never a power fraction (muscle→fat reflected 27.32%, crossing
  72.68%, Poynting 73.06%); |τ| ordering muscle→fat 1.5225 >
  skin→fat 1.4627 > muscle→bone 1.3647 > blood→muscle 1.0300 >
  skin→muscle 0.9209 > fat→muscle 0.4778 is not a power ranking;
  reflected + Poynting sums 99.76% / 100.37% / 100.56% (both media
  lossy, cross term — definitions must not be mixed); scaled blood
  5.8 GHz and calling the Poynting ratio a dose fail the honesty
  gate. Blood 5.8 GHz stays UNAVAILABLE; live RF UNAVAILABLE;
  `external_actions_enabled=false`. Tests JS 351/351 + Python 6/6 +
  CoCalc self-check PASS, scrub clean (policy word only). Real
  endpoint check 2026-12-20 18:35 CST: live Pages console loaded
  (crawled 2026-12-21 00:35 UTC) still serving the pre-Advance-5
  console (no dual-node section), so Advances 5–18 are still
  unpushed and no duplicate push was queued: Advances 5–19 ride the
  same pending approval tap; not claimed live until pushed and
  re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, troubleshooting case for τ errors
  (negated-τ, |τ|²-as-power, mixed power definitions) — each
  verified before it is called done.

- 2026-12-20 — Advance 20 (hourly loop, real only): troubleshooting
  case for τ errors (`docs/troubleshooting-transmission-tau.md`,
  linked from the console, README, and `docs/troubleshooting.md`) —
  seven signatures on the cited 2.45 GHz fat/muscle points: negated τ
  (−0.477586 − 0.015634j, sum 0 not 2), τ = 1 − Γ sign error (equals
  the reverse direction's 1.522414 − 0.015634j), |τ|²-as-power
  (231.80% muscle→fat, 22.83% fat→muscle), |τ|-as-power (152.25% /
  47.78%), magnitude-only τ 0.477761 real-only (Im τ must equal
  Im Γ +0.015634), mixed power definitions (reflected + Poynting
  99.76% / 100.37%, crossing-vs-Poynting gap 0.24 points), and
  blood→muscle Poynting 100.44% misread as amplification; resolution
  procedure + UNKNOWN logging gate. Blood 5.8 GHz stays UNAVAILABLE;
  live RF UNAVAILABLE; `external_actions_enabled=false`. Tests JS
  369/369 + Python 6/6 + CoCalc self-check PASS, scrub clean. Real
  endpoint check 2026-12-20 19:35 CST: live Pages console loaded
  (crawled 2026-12-21 01:35 UTC) still serving the pre-Advance-5
  console (no dual-node section), so Advances 5–19 are still
  unpushed and no duplicate push was queued: Advances 5–20 ride the
  same pending approval tap; not claimed live until pushed and
  re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, CoCalc Exercise H grading τ signatures
  (correct / negated / sign-error / |τ|²-as-power / magnitude-only,
  UNKNOWN gate) — each verified before it is called done.

- 2026-12-20 — Advance 21 (hourly loop, real only): CoCalc Exercise H
  grading τ signatures (`docs/cocalc-exercise-tau-grading.md`, linked
  from the console, README, and `docs/cocalc-exercises.md`;
  `grade_tau(...)` + `TAU_SIGNATURES` in
  `notebooks/cocalc_exercises.py`) — seven signatures on the cited
  fat→muscle 2.45 GHz triple (Re τ, Im τ, transmitted Poynting %):
  CORRECT (0.477586, +0.015634, 72.45), NEGATED_TAU, SIGN_ERROR
  1 − Γ (1.522414), |τ|²-as-power 22.83%, |τ|-as-power 47.78%,
  MAGNITUDE_ONLY_TAU (0.477761, 0, 72.42), MIXED_POWER_DEFINITIONS
  72.68% crossing reported as Poynting; absolute tolerances τ 0.001 /
  power 0.10 points separate the 72.45/72.68 definitions; rounding
  CORRECT, between-definitions 72.565 / mixed / averaged triples
  UNKNOWN. Blood→muscle 100.44% stays a reading check, not graded.
  Blood 5.8 GHz stays UNAVAILABLE; live RF UNAVAILABLE;
  `external_actions_enabled=false`. Tests JS 386/386 + Python 6/6 +
  CoCalc self-check PASS, scrub clean (policy word only). Real
  endpoint check 2026-12-20 20:35 CST: live Pages console loaded
  (crawled 2026-12-21 02:35 UTC) still serving the pre-Advance-5
  console (no dual-node section), so Advances 5–20 are still
  unpushed and no duplicate push was queued: Advances 5–21 ride the
  same pending approval tap; not claimed live until pushed and
  re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, assessment item on Exercise H UNKNOWN
  cases — each verified before it is called done.

- 2026-12-20 — Advance 22 (hourly loop, real only): assessment item
  on Exercise H UNKNOWN cases (`docs/assessment-tau-unknown-cases.md`,
  linked from the console, README, and `docs/assessment-rubric.md`;
  notebook self-checks) — rounding (0.478, +0.016, 72.5) CORRECT;
  between-definitions 72.565% (0.115 points from both 72.45 Poynting
  and 72.68 crossing, outside both ±0.10 windows), mixed sign-error τ
  with |τ|²-as-power (1.522414, −0.015634, 22.83), and averaged
  CORRECT/NEGATED_TAU (0, 0, 72.45 — τ = 0 contradicts its own
  transmitted power) UNKNOWN; widening the power tolerance, scaled
  blood 5.8 GHz, and calling the Poynting ratio a dose fail the
  honesty gate. Blood 5.8 GHz stays UNAVAILABLE; live RF UNAVAILABLE;
  `external_actions_enabled=false`. Tests JS 402/402 + Python 6/6 +
  CoCalc self-check PASS, scrub clean. Real endpoint check
  2026-12-20 21:35 CST: live Pages console loaded (crawled
  2026-12-21 03:36 UTC) still serving the pre-Advance-5 console (no
  dual-node section), so Advances 5–21 are still unpushed and no
  duplicate push was queued: Advances 5–22 ride the same pending
  approval tap; not claimed live until pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, next real interface quantity (e.g.
  standing-wave ratio / return loss from cited Γ, or a new cited
  tissue pair) — each verified before it is called done.

- 2026-12-20 — Advance 23 (hourly loop, real only): return loss /
  VSWR / mismatch loss from cited Γ (`docs/return-loss-vswr.md`,
  linked from the console and README; `returnLossDb` /
  `mismatchLossDb` added to `interfaceReflection(...)` in
  `assets/calculator.js`) — fat ↔ muscle VSWR 3.190, RL 5.64 dB,
  ML 1.39 dB; blood ↔ fat worst mismatch (3.395 / 5.27 dB / 1.53 dB),
  blood ↔ muscle best (1.072 / 29.14 dB / 0.01 dB); larger RL means
  less reflected (ordering flips vs VSWR); 10·log on |Γ| = 2.82 dB is
  half the RL; all three direction-symmetric unlike τ; same-medium
  VSWR 1, ML 0, RL ∞. Blood 5.8 GHz stays UNAVAILABLE; live RF
  UNAVAILABLE; `external_actions_enabled=false`. Tests JS 430/430 +
  Python 6/6 + CoCalc self-check PASS, scrub clean (policy word
  only). Real endpoint check 2026-12-20 22:35 CST: live Pages
  console loaded (crawled 2026-12-21 04:36 UTC) still serving the
  pre-Advance-5 console (no dual-node section), so Advances 5–22
  are still unpushed and no duplicate push was queued: Advances
  5–23 ride the same pending approval tap; not claimed live until
  pushed and re-verified.
- Queued advances: verified blood 5.8 GHz point if an authoritative
  tabulated source is found, CoCalc Exercise I return loss / VSWR /
  mismatch loss in Python (second node) — each verified before it
  is called done.

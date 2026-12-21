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

Fail conditions at any level: inventing or interpolating a data value,
presenting a computed estimate as a measurement, committing a credential or
coordinate, or claiming LIVE/connected where the check shows UNAVAILABLE.

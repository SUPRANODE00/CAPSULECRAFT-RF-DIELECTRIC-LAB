# Troubleshooting

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real published data, real computation, real endpoint checks.

| Symptom | Likely cause | Check |
|---|---|---|
| Connection panel UNAVAILABLE | Network down, Pages building, or GitHub API rate limit | Read the error + timestamp, then Recheck. Never call it LIVE without a successful fetch |
| Data status UNAVAILABLE | `data/materials.json` fetch failed (e.g. opened as a local file) | Serve over HTTP(S) — use the GitHub Pages URL; no values are invented as a fallback |
| ε″ far larger than expected | Extra tan δ non-zero double-counts loss already in published σ | Set extra tan δ to 0 for published points; ε″ = σ/(ωε₀) |
| Wavelength longer than free space | ε′ entered below 1, or GHz typed as Hz | Real tissue ε′ here is 4.954–61.36; frequency in Hz in code (2.45 GHz = 2450000000) |
| Skin depth shows ∞ | Lossless inputs (tan δ = 0 and σ = 0) | No real tissue point here is lossless; check you loaded a published point |
| Missing frequency point | UNAVAILABLE in the verified sources (e.g. blood 5.8 GHz) | Do not interpolate or invent; find a citable published source first |
| SAR estimate looks alarming/tiny | Entered E-field is not a measurement | It is a computed estimate σ|E|²/ρ only — never a safety/compliance value |
| Console vs CoCalc disagree | Different points, or stale page | Same real point both sides; hard-refresh; compare ε″ first |
| Registry validation fails | Endpoint fetch failed / identity mismatch | Stop. Do not bind. Escalate |
| Live RF shows UNAVAILABLE | No device connected — correct state | Opens only when Erik connects a real, calibrated device he owns |

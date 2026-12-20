# Troubleshooting

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — SIMULATED training.

| Symptom | Likely cause | Check |
|---|---|---|
| Wavelength longer than free space | ε′ entered below 1, or GHz typed as Hz | ε′ ≥ 1 for these phantoms; frequency in Hz (2.45 GHz = 2450000000) |
| Skin depth shows ∞ | Lossless inputs (tan δ = 0 and σ = 0) | Expected in the model; add a loss term to see finite depth |
| ε″ far larger than expected | σ term dominates at low frequency: σ/(ωε₀) | Recompute by hand at your frequency; check σ units (S/m) |
| Console vs CoCalc disagree | Different inputs, or stale page | Same inputs both sides; hard-refresh; compare ε″ first |
| SAR estimate looks alarming/tiny | E-field is a simulated lab input, not a measurement | It is a teaching number only — never a safety value |
| Calculator rejects input | Zero/negative frequency, ε′, density, or negative σ | Read the error; SI units only |
| Pages site blank | Pages not enabled yet, or JS blocked | Check repo Settings → Pages; try Chrome with JS on |
| Registry validation fails | Calibration expired / identity mismatch | Stop. Do not bind. Escalate per your lab procedure |

# Printable lab-notebook template + real-device intake checklist

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Advance 3. Copy one entry per session. Print or paste into CoCalc / a notes
app. **Mode: REAL published data + REAL computation + REAL endpoint checks.
`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE** until
Erik connects a real calibrated device he owns and completes the intake
checklist below. No simulated/synthetic values are recorded as real; a
missing value is written `UNAVAILABLE`, never invented or interpolated.

## Session entry (copy this block)

```text
Date/time (with timezone): ____
Operator: ____
Objective (one sentence): ____
Data source used (citation + table + frequency + basis): ____
  e.g. Moqadam & Kazemi 2023, Table 2, 2.45 GHz, Gabriel 37 C basis
Material / tissue label exactly as in data/materials.json: ____
eps' (relative permittivity, published): ____
sigma (effective conductivity S/m, published): ____
rho (density kg/m3, published): ____
Entered E-field (V/m, for computed estimate only): ____
Computed (calculator.js): eps'' ____  alpha (Np/m) ____
  skin depth (mm) ____  wavelength in medium (mm) ____
  SAR computed estimate (W/kg) ____  [not a measurement, not compliance]
Endpoint check (URL + HTTP status + timestamp, or UNAVAILABLE + error): ____
Tests run (command + result, e.g. node tests/test_calculator.js): ____
What was UNAVAILABLE this session and why: ____
Next single step: ____
```

Worked real example (already hand-checked in `tests/test_calculator.js`):
muscle at 2.45 GHz, eps' 52.7, sigma 1.74 S/m, rho 1090 kg/m3
(Moqadam & Kazemi 2023 Table 2; density Rashed et al. 2020 Table 1)
-> eps'' 12.766, alpha 44.83 Np/m, skin depth 22.31 mm,
wavelength in medium 16.74 mm. Blood at 5.8 GHz stays `UNAVAILABLE`
(no verified point in the sources used; not interpolated).

## Real-device intake checklist (all boxes before any live claim)

Live RF stays UNAVAILABLE until every box is checked with real evidence
recorded in the notebook. Authorized equipment only: a device Erik owns.

- [ ] Device named exactly (make/model/serial recorded privately, not in repo)
- [ ] Ownership/authorization confirmed: Erik's own device, lab use only
- [ ] Calibration recorded: method (e.g. SOLT for a VNA, or probe
      calibration with known standards), standards used, date, operator
- [ ] Reference check recorded: known standard measured, result vs expected
- [ ] Connection path recorded: how readings reach the notebook
      (manual entry is fine; no credentials in chat or files)
- [ ] First real reading logged with timestamp, frequency, units, and
      uncertainty note; anything unmeasured written `UNAVAILABLE`
- [ ] Boundaries re-read: no RF jamming, no intercepting communications,
      no targeting, no RF transmission or tissue-exposure procedure,
      `external_actions_enabled=false`

Only after this checklist is complete may a reading be called LIVE, and
only with its timestamp. Otherwise the honest label is UNAVAILABLE.

## Boundaries (every session)

- Erik's own authorized services/equipment only; unknown service/device =
  stop and escalate, do not probe, bind, or transmit.
- No credentials, personal coordinates, or addresses in the notebook copy
  that goes into the repo. Contact via GitHub Issues.
- Sponsor amounts: UNSET — nothing is collected here.

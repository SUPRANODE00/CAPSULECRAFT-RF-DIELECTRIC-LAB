# CoCalc Exercise G: transmission coefficient τ in Python (Advance 18)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE.
Blood at 5.8 GHz is `UNAVAILABLE` and is not used here. SAR anywhere in
this lab is a computed estimate from an entered E-field — not a
measurement, not compliance, and this page is not exposure guidance.

## Task

Advance 17 computed τ = 1 + Γ in the browser node
(`docs/transmission-coefficient-tau.md`). Exercise G is the second
node: recompute it in Python/CoCalc from the same cited 2.45 GHz
points (Moqadam & Kazemi 2023 Table 2, in `data/materials.json` and
`notebooks/cocalc_exercises.py`). `interface_reflection(...)` now also
returns `tau`, `tau_magnitude`, `tau_phase_deg`, and the distinctly
named `transmitted_poynting_ratio` = |τ|²·Re(1/η₂)/Re(1/η₁).

Run `notebooks/cocalc_exercises.py` in CoCalc (Erik signs in himself;
no credentials in this repo) or locally. The self-checks must print
the Exercise G PASS line; then evaluate, for example:

```python
fm = interface_reflection(2.45e9, 5.28, 0.11, 52.7, 1.74)   # fat -> muscle
mf = interface_reflection(2.45e9, 52.7, 1.74, 5.28, 0.11)   # muscle -> fat
print(fm["tau"], abs(fm["tau"]), fm["transmitted_poynting_ratio"])
print(mf["tau"], abs(mf["tau"]), mf["transmitted_poynting_ratio"])
```

## Expected results (medium 1 → medium 2, 2.45 GHz)

| Interface | τ = 1 + Γ | \|τ\| | Poynting ratio | 1 − \|Γ\|² convention |
|---|---|---|---|---|
| Fat → muscle | 0.477586 + 0.015634j | 0.4778 | 72.45% | 72.68% |
| Muscle → fat | 1.522414 − 0.015634j | 1.5225 | 73.06% | 72.68% |
| Skin (dry) → fat | 1.462529 − 0.024200j | 1.4627 | 79.22% | 78.55% |
| Blood → muscle | 1.029891 − 0.018041j | 1.0300 | 100.44% | 99.88% |
| Muscle → muscle | 1 | 1.0000 | 100.00% | 100.00% |

Every number above is asserted in the notebook self-checks and
cross-checked against the browser values in `tests/test_calculator.js`.

## Checks that must hold

- τ_reverse = 1 − Γ_forward exactly (reversing negates Γ, not τ):
  muscle → fat τ 1.522414 − 0.015634j versus fat → muscle
  τ 0.477586 + 0.015634j. |Γ| and reflected power (27.32%) are the
  same both ways; τ is not.
- |τ| > 1 (muscle → fat 1.5225) is a field ratio into a higher-η
  medium, not power creation. |τ|² = 2.3180 is never a power
  fraction — reporting it as one fails the exercise.
- Same medium both sides: Γ = 0 exactly, τ = 1 exactly, Poynting
  ratio exactly 1.
- The Poynting ratio and the 1 − |Γ|² crossing convention are
  different definitions (both media lossy: incident/reflected waves
  in medium 1 are not power-orthogonal). Name which one a report
  uses; never add reflected |Γ|² to the Poynting ratio expecting
  100%. Blood → muscle Poynting ratio 100.44% is a ratio to the
  incident wave alone, not a share of a conserved split.

## Honesty gates

- Both sides must be cited points at the same frequency; a missing
  point (blood 5.8 GHz) stays UNAVAILABLE — never scaled from another
  frequency.
- If Python and browser disagree, log both input sets in the lab
  notebook; never average, never edit cited values to force a match.
- τ and both power ratios are interface model quantities before
  attenuation inside medium 2 — not a dose, not a measurement. No
  transmission, no exposure procedure, no device: live RF
  UNAVAILABLE until Erik connects a real calibrated device he owns.

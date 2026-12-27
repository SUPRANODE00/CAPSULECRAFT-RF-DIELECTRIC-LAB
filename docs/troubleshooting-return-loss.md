# Troubleshooting case: return-loss / VSWR / mismatch-loss error signatures (Advance 26)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Real published data, real computation, real endpoint checks.
`external_actions_enabled=false`. Live RF measurement: UNAVAILABLE
(no device connected; opens only when Erik connects a real, calibrated
device he owns). Blood at 5.8 GHz is `UNAVAILABLE` in the verified
sources and is never interpolated, scaled, or substituted. SAR anywhere
in this lab is a computed estimate σ|E|²/ρ from an entered E-field —
not a measurement, not compliance, and never a dose.

## Reference (correct) values — cited 2.45 GHz points only

Fat (ε′ 5.28, σ 0.11 S/m) and muscle (ε′ 52.7, σ 1.74 S/m), Moqadam &
Kazemi (2023) Table 2, computed with complex η (Advances 11 and 23):

| Quantity | Value (both directions) |
|---|---|
| \|Γ\| | 0.5226 |
| VSWR = (1 + \|Γ\|) / (1 − \|Γ\|) | 3.190 |
| Return loss RL = −20·log₁₀\|Γ\| | 5.64 dB |
| Mismatch loss ML = −10·log₁₀(1 − \|Γ\|²) | 1.39 dB |
| Reflected \|Γ\|² / crossing 1 − \|Γ\|² | 27.32% / 72.68% |

Three range checks diagnose almost every error below before any other
check: VSWR ≥ 1 always; RL ≥ 0 dB in this lab's positive convention,
with larger RL meaning less reflected; ML ≥ 0 dB and, for any
|Γ| < 1, ML < RL here (1.39 dB < 5.64 dB). All three depend on |Γ|
alone, so all three are direction-symmetric — unlike Γ and τ.

## Error signatures

| # | Symptom (reported) | Diagnosis | Why it is wrong / fix |
|---|---|---|---|
| 1 | fat ↔ muscle VSWR = 0.314 | Inverted ratio: computed (1 − \|Γ\|) / (1 + \|Γ\|) | VSWR is ≥ 1 by construction; a value below 1 is the reciprocal (1 / 3.190 = 0.314), never a "better than perfect" match. Flip numerator and denominator; do not relabel it |
| 2 | fat ↔ muscle VSWR = 1.752 | Power ratio substituted for field ratio: (1 + \|Γ\|²) / (1 − \|Γ\|²) | VSWR is built from the field ratio \|Γ\|, not \|Γ\|². Squaring first shrinks the mismatch (1.752 vs 3.190) and silently disagrees with RL/ML from the same Γ |
| 3 | RL = 2.82 dB, or RL = 11.27 dB | Wrong log factor for the quantity: 10·log on the field ratio \|Γ\| gives exactly half the RL (2.82 dB); 20·log on the power fraction \|Γ\|² gives exactly double (11.27 dB) | 20·log belongs to field ratios, 10·log to power ratios. Both routes agree when paired correctly: −20·log₁₀(0.5226) = −10·log₁₀(0.2732) = 5.64 dB. A result at exactly half or double is the tell |
| 4 | RL = −5.64 dB, or ML = −1.39 dB | Sign dropped: reported the reflected level 20·log₁₀\|Γ\| = −RL, or 10·log₁₀(1 − \|Γ\|²) = −ML | In this lab RL and ML are positive losses. −5.64 dB is a level relative to incident, a different named quantity — state which one is being reported instead of flipping signs silently |
| 5 | ML = 5.64 dB, or ML = 2.77 dB | Wrong fraction, or wrong factor: −10·log₁₀(\|Γ\|²) = 5.64 dB is the return loss, not ML; −20·log₁₀(1 − \|Γ\|²) = 2.77 dB is exactly double the ML | ML uses the crossing fraction with 10·log: −10·log₁₀(0.7268) = 1.39 dB. ML equal to RL, or at exactly double, localises the error to this step, not the data |
| 6 | "RL fat → muscle 6.41 dB but muscle → fat −3.65 dB, so direction matters" | τ substituted for Γ: computed −20·log₁₀\|τ\| (6.41 dB from \|τ\| 0.4778; −3.65 dB from \|τ\| 1.5225) | Return loss is defined on Γ alone and is direction-symmetric (5.64 dB both ways). A negative RL here is the tell that a field ratio above 1 — τ into higher η — was fed into a Γ formula |
| 7 | VSWR 3.159 / RL 5.69 dB / ML 1.36 dB, or VSWR 3.186 / RL 5.64 dB / ML 1.38 dB | Upstream Γ error propagating: lossless η (\|Γ\| 0.519148) in the first triple, magnitude-only η (\|Γ\| 0.522239) in the second (Advance 14) | The RL/VSWR/ML formulas are fine; Γ is not. The magnitude-only triple is a near-miss — RL even rounds to the correct 5.64 dB — so check Im Γ (+0.015634 fat → muscle) before trusting agreement at printed precision |
| 8 | "blood ↔ muscle RL 29.14 dB is the worst mismatch; same-medium RL = 0 dB is the best" | Ordering inverted at both ends | Larger RL means less reflected: blood ↔ muscle (VSWR 1.072, RL 29.14 dB, ML 0.01 dB) is the best match in the Advance 25 ranking, and a perfect same-medium match has VSWR 1, ML 0 dB, RL ∞ dB — RL 0 dB would mean \|Γ\| = 1, total reflection |

## Resolution procedure

1. Recompute Γ first (Advance 14 signatures) — VSWR, RL, and ML
   inherit every Γ error, and signature 7 shows a wrong Γ can still
   round to a right-looking RL.
2. Apply the range checks: VSWR ≥ 1, RL ≥ 0 dB, ML ≥ 0 dB, and all
   three identical when direction is reversed. Any failure localises
   the error to formula handling, not the cited data.
3. Pair the log factor with the quantity by name: 20·log on field
   ratios (|Γ|), 10·log on power fractions (|Γ|², 1 − |Γ|²). A result
   at exactly half or double the expected dB value is that pairing
   flipped.
4. If a value still disagrees, log both input sets in the lab notebook
   (Advance 3) as UNKNOWN — do not average, scale, or substitute a
   point. Blood at 5.8 GHz stays `UNAVAILABLE`, and mismatch loss is
   never a dose.

Boundaries: authorized equipment/services only (Erik's own
GitHub/CoCalc/endpoints); no RF jamming, no intercepting
communications, no targeting, no RF transmission or tissue-exposure
instructions; sponsor amounts UNSET, nothing collected.

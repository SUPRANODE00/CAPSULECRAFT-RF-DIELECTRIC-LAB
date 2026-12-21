# Troubleshooting case: interface-Γ errors (Advance 14)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real published
data, real computation, real endpoint checks. `external_actions_enabled=false`.
Live RF measurement: UNAVAILABLE. Blood at 5.8 GHz is `UNAVAILABLE` in the
verified sources and is not used anywhere below. SAR = σ|E|²/ρ remains a
computed estimate from an entered E-field — not a measurement, not compliance.

Worked on the cited 2.45 GHz points (Moqadam & Kazemi, *Scientific Reports*
2023, Table 2, in `data/materials.json`): fat ε′ 5.28, σ 0.11 S/m; muscle
ε′ 52.7, σ 1.74 S/m; blood ε′ 58.2, σ 2.54 S/m. Complex intrinsic impedance
η = √(μ₀/(ε₀(ε′ − jε″))), ε″ = σ/(ωε₀); Γ = (η₂ − η₁)/(η₂ + η₁).
Flat-interface model only; crossing power is before attenuation in medium 2.

Correct fat→muscle reference: η_fat 162.54 + 12.35j Ω (|η| 163.01 Ω),
η_muscle 50.80 + 6.07j Ω (|η| 51.16 Ω), Γ −0.522414 + 0.015634j,
|Γ| 0.5226, reflected power |Γ|² = 27.32%, crossing 72.68%,
return loss −20·log₁₀|Γ| = 5.64 dB.

## Signature 1 — magnitude-only η

Using only |η| as real numbers: Γ ≈ (51.16 − 163.01)/(51.16 + 163.01)
= −0.5222, purely real. Here it looks deceptively close to the correct
|Γ| 0.5226 — which is exactly why it survives review. The tell is the
missing imaginary part (+0.015634j) and phase (178.29°, not 180°).
Where |η| values are close, the shortcut fails outright: blood→muscle
correct |Γ| 0.0349 (0.12% reflected) vs magnitude-only 0.0299
(0.089% reflected), about 14% low in |Γ| — the phase difference between
the two η values is doing real work there. Fix: keep η complex end to end;
never round η to |η| before forming Γ.

## Signature 2 — lossless η (σ dropped)

η = 377/√ε′ gives η_fat 163.95 Ω, η_muscle 51.89 Ω, Γ −0.5191,
reflected 26.95%. Tell: η values are real and slightly high, and Γ is
real. Published σ is effective conductivity and must enter through ε″;
dropping it understates reflected power by 0.37 percentage points here.
Fix: ε″ = σ/(ωε₀) first (muscle ε″ 12.766 at 2.45 GHz), then complex η.

## Signature 3 — field ratio reported as power

Reporting "|Γ| = 0.5226, so 52.26% reflected, 47.74% crossing" is wrong:
|Γ| is a field-amplitude ratio. Reflected power fraction is |Γ|² =
27.32%; crossing is 72.68% before attenuation. Tell: reflected + crossing
still sums to 100%, so the arithmetic looks tidy — check whether the
number quoted was squared. Fix: square for power, never for field.

## Signature 4 — return loss with 10·log instead of 20·log

−10·log₁₀|Γ| = 2.82 dB is exactly half the correct return loss
−20·log₁₀|Γ| = 5.64 dB. Tell: a return loss that is half the expected
value, or equivalently 10·log₁₀ of the power ratio applied to a field
ratio. Fix: 20·log₁₀ for field ratios (|Γ|), 10·log₁₀ only for power
ratios (|Γ|²); both give 5.64 dB when used on the right quantity.

## Resolution procedure

1. Recompute ε″ for both sides from cited σ; compare ε″ first
   (fat 0.807, muscle 12.766 at 2.45 GHz).
2. Recompute complex η both sides; confirm non-zero imaginary parts.
3. Form Γ complex; check direction (fat→muscle negative real part,
   muscle→fat its exact negation, same |Γ|).
4. Square |Γ| for reflected power; crossing = 1 − |Γ|², labelled
   "before attenuation", never a dose.
5. If any input point is missing (e.g. blood 5.8 GHz), stop:
   UNAVAILABLE — do not scale, interpolate, or substitute a nearby point.

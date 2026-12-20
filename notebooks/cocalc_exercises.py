#!/usr/bin/env python3
"""CoCalc exercises — CAPSULECRAFT RF Dielectric Lab (SIMULATED).

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"
Standard library only. Synthetic phantom teaching values; not measured data,
not exposure/safety guidance. external_actions_enabled=false.
Paste into a CoCalc (cocalc.ai) Python notebook or run: python3 cocalc_exercises.py
"""
import math

EPS0 = 8.8541878128e-12
MU0 = 4 * math.pi * 1e-7
C0 = 299792458.0

MATERIALS = [
    ("Phantom A low-loss (SIMULATED)", 1.0e9, 40, 0.1, 0.5),
    ("Phantom B mid-loss (SIMULATED)", 2.45e9, 52, 0.2, 1.5),
    ("Phantom C high-water (SIMULATED)", 5.0e9, 65, 0.3, 3.0),
    ("Dry foam spacer (SIMULATED)", 1.0e9, 1.2, 0.001, 0.0),
    ("Ceramic lab load (SIMULATED)", 1.0e9, 9.5, 0.002, 0.0),
]


def calculate(frequency_hz, eps_r, loss_tangent, conductivity):
    omega = 2 * math.pi * frequency_hz
    eps_pp = eps_r * loss_tangent + conductivity / (omega * EPS0)
    ratio = eps_pp / eps_r
    root = math.sqrt(1 + ratio * ratio)
    alpha = omega * math.sqrt((MU0 * EPS0 * eps_r / 2) * (root - 1))
    beta = omega * math.sqrt((MU0 * EPS0 * eps_r / 2) * (root + 1))
    return {
        "eps_double_prime": eps_pp,
        "effective_loss_tangent": ratio,
        "skin_depth_m": (1 / alpha if alpha > 0 else math.inf),
        "wavelength_in_medium_m": 2 * math.pi / beta,
    }


def main():
    # Self-check: vacuum wavelength at 1 GHz
    vac = calculate(1.0e9, 1.0, 0.0, 0.0)
    assert abs(vac["wavelength_in_medium_m"] - C0 / 1.0e9) < 1e-9
    assert vac["skin_depth_m"] == math.inf
    print("self-check PASS (vacuum case)")
    for label, f, eps_r, tan_d, sigma in MATERIALS:
        r = calculate(f, eps_r, tan_d, sigma)
        print(
            f"{label}: f={f/1e9:.2f} GHz eps''={r['eps_double_prime']:.4f} "
            f"tan_eff={r['effective_loss_tangent']:.4f} "
            f"skin_depth={r['skin_depth_m']*1000:.2f} mm "
            f"lambda_medium={r['wavelength_in_medium_m']*1000:.2f} mm"
        )
    print("Mode: SIMULATED, external_actions_enabled=false")


if __name__ == "__main__":
    main()

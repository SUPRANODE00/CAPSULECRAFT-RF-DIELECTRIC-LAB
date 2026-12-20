#!/usr/bin/env python3
"""CoCalc exercises — CAPSULECRAFT RF Dielectric Lab (REAL published data).

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"
Standard library only. Real published tissue values with citations (same
points as data/materials.json); real homogeneous plane-wave computation.
Literature reference values, not a measurement of any person, not
safety/compliance data. external_actions_enabled=false. Live RF: UNAVAILABLE.
Paste into a CoCalc (cocalc.ai) Python notebook or run: python3 cocalc_exercises.py

Sources: gabriel1996-via-rashed2020 = Gabriel et al. (1996) via Rashed et
al., Phys. Med. Biol. 65 (2020) Table 1; moqadam-kazemi2023 = Scientific
Reports (2023) Table 2 at 2.45 GHz; bouamra2022-ifac = Intl. J. Electronics
and Telecommunications 68(2) (2022) Table I at 5.8 GHz. Blood at 5.8 GHz is
UNAVAILABLE in these sources and is not interpolated.
"""
import math

EPS0 = 8.8541878128e-12
MU0 = 4 * math.pi * 1e-7
C0 = 299792458.0

# (label, frequency_hz, eps_prime, sigma_s_per_m, density_kg_m3, source)
POINTS = [
    ("Muscle (real published tissue data)", 9e+08, 55.03, 0.94, 1090, "gabriel1996-via-rashed2020"),
    ("Muscle (real published tissue data)", 1.8e+09, 53.55, 1.34, 1090, "gabriel1996-via-rashed2020"),
    ("Muscle (real published tissue data)", 2.45e+09, 52.7, 1.74, 1090, "moqadam-kazemi2023"),
    ("Muscle (real published tissue data)", 3e+09, 52.06, 2.14, 1090, "gabriel1996-via-rashed2020"),
    ("Muscle (real published tissue data)", 5.8e+09, 48.485, 4.962, 1090, "bouamra2022-ifac"),
    ("Skin, dry (real published tissue data)", 9e+08, 41.41, 0.87, 1109, "gabriel1996-via-rashed2020"),
    ("Skin, dry (real published tissue data)", 1.8e+09, 38.87, 1.18, 1109, "gabriel1996-via-rashed2020"),
    ("Skin, dry (real published tissue data)", 2.45e+09, 38, 1.46, 1109, "moqadam-kazemi2023"),
    ("Skin, dry (real published tissue data)", 3e+09, 37.45, 1.74, 1109, "gabriel1996-via-rashed2020"),
    ("Skin, dry (real published tissue data)", 5.8e+09, 35.114, 3.717, 1109, "bouamra2022-ifac"),
    ("Fat, not infiltrated (real published tissue data)", 9e+08, 5.46, 0.05, 911, "gabriel1996-via-rashed2020"),
    ("Fat, not infiltrated (real published tissue data)", 1.8e+09, 5.35, 0.08, 911, "gabriel1996-via-rashed2020"),
    ("Fat, not infiltrated (real published tissue data)", 2.45e+09, 5.28, 0.11, 911, "moqadam-kazemi2023"),
    ("Fat, not infiltrated (real published tissue data)", 3e+09, 5.22, 0.13, 911, "gabriel1996-via-rashed2020"),
    ("Fat, not infiltrated (real published tissue data)", 5.8e+09, 4.954, 0.293, 911, "bouamra2022-ifac"),
    ("Blood (real published tissue data)", 9e+08, 61.36, 1.54, 1050, "gabriel1996-via-rashed2020"),
    ("Blood (real published tissue data)", 1.8e+09, 59.37, 2.04, 1050, "gabriel1996-via-rashed2020"),
    ("Blood (real published tissue data)", 2.45e+09, 58.2, 2.54, 1050, "moqadam-kazemi2023"),
    ("Blood (real published tissue data)", 3e+09, 57.35, 3.05, 1050, "gabriel1996-via-rashed2020"),
    ("Bone, cortical (real published tissue data)", 9e+08, 12.45, 0.14, 1908, "gabriel1996-via-rashed2020"),
    ("Bone, cortical (real published tissue data)", 1.8e+09, 11.78, 0.28, 1908, "gabriel1996-via-rashed2020"),
    ("Bone, cortical (real published tissue data)", 2.45e+09, 11.4, 0.39, 1908, "moqadam-kazemi2023"),
    ("Bone, cortical (real published tissue data)", 3e+09, 11.07, 0.51, 1908, "gabriel1996-via-rashed2020"),
    ("Bone, cortical (real published tissue data)", 5.8e+09, 9.674, 1.154, 1908, "bouamra2022-ifac"),
]


def calculate(frequency_hz, eps_r, conductivity):
    """Published sigma is effective conductivity: eps'' = sigma/(omega*eps0)."""
    omega = 2 * math.pi * frequency_hz
    eps_pp = conductivity / (omega * EPS0)
    ratio = eps_pp / eps_r
    root = math.sqrt(1 + ratio * ratio)
    alpha = omega * math.sqrt((MU0 * EPS0 * eps_r / 2) * (root - 1))
    beta = omega * math.sqrt((MU0 * EPS0 * eps_r / 2) * (root + 1))
    return {
        "eps_double_prime": eps_pp,
        "effective_loss_tangent": ratio,
        "attenuation_np_per_m": alpha,
        "skin_depth_m": (1 / alpha if alpha > 0 else math.inf),
        "wavelength_in_medium_m": 2 * math.pi / beta,
    }


def main():
    # Self-checks: vacuum case + hand-checked muscle 2.45 GHz real point
    vac = calculate(1.0e9, 1.0, 0.0)
    assert abs(vac["wavelength_in_medium_m"] - C0 / 1.0e9) < 1e-9
    m = calculate(2.45e9, 52.7, 1.74)
    assert abs(m["eps_double_prime"] - 12.765992) < 1e-5, m
    assert abs(m["attenuation_np_per_m"] - 44.8257) < 1e-3, m
    assert abs(m["skin_depth_m"] * 1000 - 22.3086) < 1e-3, m
    assert abs(m["wavelength_in_medium_m"] * 1000 - 16.7352) < 1e-3, m
    print("self-check PASS (vacuum + muscle 2.45 GHz hand-checked)")
    for label, f, eps_r, sigma, rho, source in POINTS:
        r = calculate(f, eps_r, sigma)
        print(
            f"{label} @ {f/1e9:.2f} GHz [{source}]: eps'={eps_r} sigma={sigma} "
            f"eps''={r['eps_double_prime']:.4f} tan_eff={r['effective_loss_tangent']:.4f} "
            f"alpha={r['attenuation_np_per_m']:.2f} Np/m "
            f"skin_depth={r['skin_depth_m']*1000:.2f} mm "
            f"lambda_medium={r['wavelength_in_medium_m']*1000:.2f} mm"
        )
    print("Blood @ 5.80 GHz: UNAVAILABLE (no verified point; not interpolated)")
    print("Mode: REAL_PUBLISHED_DATA_AND_COMPUTATION, external_actions_enabled=false, live RF UNAVAILABLE")


if __name__ == "__main__":
    main()

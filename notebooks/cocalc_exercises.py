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
import cmath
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


# Exercise D (Advance 9): grade a dual-node mismatch by signature.
# Reference is the cited muscle 2.45 GHz point (Moqadam & Kazemi 2023
# Table 2: eps' 52.7, sigma 1.74 S/m). Wrong-input signatures below are
# diagnostics recomputed from that cited point, not data. An unmatched
# report is UNKNOWN: log both input sets, never average or edit cited
# values. Blood 5.8 GHz stays UNAVAILABLE and is not graded.
SIGNATURES = [
    ("CORRECT", 12.766, 44.83, 16.74),
    ("TAN_DELTA_DOUBLE_COUNT", 25.532, 87.89, 16.41),
    ("GHZ_AS_MHZ", 12765.992, 4.09, 1528.43),
    ("WRONG_POINT_3GHZ", 12.822, 55.46, 13.75),
]


def grade_mismatch(eps_double_prime, alpha_np_per_m, lambda_medium_mm,
                   rel_tol=0.01):
    """Return the signature name matching a reported triple within
    rel_tol on every field, else UNKNOWN_LOG_BOTH_INPUT_SETS."""
    for name, eps_pp, alpha, lam in SIGNATURES:
        if (abs(eps_double_prime - eps_pp) <= rel_tol * eps_pp
                and abs(alpha_np_per_m - alpha) <= rel_tol * alpha
                and abs(lambda_medium_mm - lam) <= rel_tol * lam):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise E (Advance 12): interface reflection Gamma in Python, the
# second node for Advance 11's browser computation. Same cited 2.45 GHz
# points (Moqadam & Kazemi 2023 Table 2); complex eta via cmath.
# Blood 5.8 GHz stays UNAVAILABLE and is not used.
def interface_reflection(frequency_hz, eps1, sigma1, eps2, sigma2):
    """Gamma = (eta2-eta1)/(eta2+eta1), eta = sqrt(mu0/(eps0*(eps'-j eps''))).
    Reflected power fraction |Gamma|^2; crossing at the interface is
    1-|Gamma|^2, before attenuation inside medium 2."""
    def eta(eps_r, sigma):
        eps_pp = sigma / (2 * math.pi * frequency_hz * EPS0)
        return cmath.sqrt(MU0 / (EPS0 * complex(eps_r, -eps_pp)))
    eta1, eta2 = eta(eps1, sigma1), eta(eps2, sigma2)
    gamma = (eta2 - eta1) / (eta2 + eta1)
    # Exercise G (Advance 18): tau = 1+Gamma = 2*eta2/(eta1+eta2), an
    # E-field ratio (can exceed 1 into higher eta; |tau|^2 is never a
    # power fraction), plus the distinctly named transmitted/incident
    # Poynting ratio |tau|^2*Re(1/eta2)/Re(1/eta1), which differs from
    # the 1-|Gamma|^2 crossing convention when both media are lossy.
    tau = 1 + gamma
    return {"eta1": eta1, "eta2": eta2, "gamma": gamma,
            "gamma_magnitude": abs(gamma),
            "tau": tau, "tau_magnitude": abs(tau),
            "tau_phase_deg": math.degrees(cmath.phase(tau)),
            "reflected_power_fraction": abs(gamma) ** 2,
            "transmitted_power_fraction_at_interface": 1 - abs(gamma) ** 2,
            "transmitted_poynting_ratio": abs(tau) ** 2
            * (1 / eta2).real / (1 / eta1).real,
            "vswr": (1 + abs(gamma)) / (1 - abs(gamma))}


# Exercise F (Advance 15): grade an interface-Gamma report by signature.
# Reference is fat->muscle at the cited 2.45 GHz points (Moqadam &
# Kazemi 2023 Table 2: fat eps' 5.28, sigma 0.11; muscle eps' 52.7,
# sigma 1.74). Wrong-method signatures are diagnostics recomputed from
# those cited points, not data. Absolute tolerances (Gamma components
# 0.001, reflected power 0.15 percentage points) separate the close
# magnitude-only and lossless signatures; a report between them, or a
# mixed triple, is UNKNOWN: log both input sets, never force a
# diagnosis. Blood 5.8 GHz stays UNAVAILABLE and is not graded.
GAMMA_SIGNATURES = [
    ("CORRECT", -0.522414, 0.015634, 27.32),
    ("DIRECTION_FLIPPED", 0.522414, -0.015634, 27.32),
    ("MAGNITUDE_ONLY_ETA", -0.522239, 0.0, 27.27),
    ("LOSSLESS_ETA", -0.519148, 0.0, 26.95),
    ("FIELD_AS_POWER", -0.522414, 0.015634, 52.26),
]


def grade_gamma(gamma_real, gamma_imag, reflected_power_percent,
                gamma_tol=0.001, power_tol=0.15):
    """Return the signature name matching a reported (Re Gamma,
    Im Gamma, reflected power %) triple within the absolute
    tolerances on every field, else UNKNOWN_LOG_BOTH_INPUT_SETS."""
    for name, re, im, power in GAMMA_SIGNATURES:
        if (abs(gamma_real - re) <= gamma_tol
                and abs(gamma_imag - im) <= gamma_tol
                and abs(reflected_power_percent - power) <= power_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


# Exercise H (Advance 21): grade a transmission-coefficient report by
# signature. Reference is fat->muscle at the cited 2.45 GHz points
# (Moqadam & Kazemi 2023 Table 2: fat eps' 5.28, sigma 0.11; muscle
# eps' 52.7, sigma 1.74); third field is the reported transmitted
# Poynting ratio in percent (Advance 17 definition, distinct from
# the 1-|Gamma|^2 crossing convention). Wrong-method signatures are
# diagnostics recomputed from those cited points, not data. Absolute
# tolerances (tau components 0.001, power 0.10 percentage points)
# separate CORRECT (72.45%) from MIXED_POWER_DEFINITIONS (72.68%
# crossing reported as Poynting); magnitude-only tau is separated by
# Im tau = 0 vs +0.015634. A report between signatures, or a mixed
# triple, is UNKNOWN: log both input sets, never force a diagnosis.
# Blood 5.8 GHz stays UNAVAILABLE and is not graded.
TAU_SIGNATURES = [
    ("CORRECT", 0.477586, 0.015634, 72.45),
    ("NEGATED_TAU", -0.477586, -0.015634, 72.45),
    ("SIGN_ERROR_1_MINUS_GAMMA", 1.522414, -0.015634, 72.45),
    ("TAU_SQUARED_AS_POWER", 0.477586, 0.015634, 22.83),
    ("TAU_MAGNITUDE_AS_POWER", 0.477586, 0.015634, 47.78),
    ("MAGNITUDE_ONLY_TAU", 0.477761, 0.0, 72.42),
    ("MIXED_POWER_DEFINITIONS", 0.477586, 0.015634, 72.68),
]


def grade_tau(tau_real, tau_imag, transmitted_poynting_percent,
              tau_tol=0.001, power_tol=0.10):
    """Return the signature name matching a reported (Re tau, Im tau,
    transmitted Poynting %) triple within the absolute tolerances on
    every field, else UNKNOWN_LOG_BOTH_INPUT_SETS."""
    for name, re, im, power in TAU_SIGNATURES:
        if (abs(tau_real - re) <= tau_tol
                and abs(tau_imag - im) <= tau_tol
                and abs(transmitted_poynting_percent - power) <= power_tol):
            return name
    return "UNKNOWN_LOG_BOTH_INPUT_SETS"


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
    # Exercise D self-checks: each signature grades to itself; an
    # in-between report is UNKNOWN, never forced into a diagnosis.
    assert grade_mismatch(12.766, 44.83, 16.74) == "CORRECT"
    assert grade_mismatch(25.532, 87.89, 16.41) == "TAN_DELTA_DOUBLE_COUNT"
    assert grade_mismatch(12765.992, 4.09, 1528.43) == "GHZ_AS_MHZ"
    assert grade_mismatch(12.822, 55.46, 13.75) == "WRONG_POINT_3GHZ"
    assert grade_mismatch(12.766, 60.0, 16.74) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    # Advance 10 UNKNOWN assessment cases: rounding within 1% is CORRECT;
    # mixed and averaged triples stay UNKNOWN, never forced.
    assert grade_mismatch(12.7, 44.9, 16.8) == "CORRECT"
    assert grade_mismatch(25.532, 44.83, 16.74) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_mismatch(19.149, 66.36, 16.575) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    print("exercise D grading self-check PASS (4 signatures + UNKNOWN gate)")
    # Exercise E self-checks: fat->muscle matches the browser node
    # (Advance 11); direction flips sign, not magnitude; same medium
    # both sides is exactly Gamma = 0.
    fm = interface_reflection(2.45e9, 5.28, 0.11, 52.7, 1.74)
    assert abs(fm["eta1"] - complex(162.5384, 12.3502)) < 1e-3, fm
    assert abs(fm["eta2"] - complex(50.7996, 6.0651)) < 1e-3, fm
    assert abs(fm["gamma"] - complex(-0.522414, 0.015634)) < 1e-5, fm
    assert abs(fm["gamma_magnitude"] - 0.5226) < 1e-4, fm
    assert abs(fm["reflected_power_fraction"] * 100 - 27.32) < 0.01, fm
    assert abs(fm["vswr"] - 3.190) < 0.001, fm
    mf = interface_reflection(2.45e9, 52.7, 1.74, 5.28, 0.11)
    assert abs(mf["gamma"] + fm["gamma"]) < 1e-12, mf
    assert abs(mf["gamma_magnitude"] - fm["gamma_magnitude"]) < 1e-12, mf
    same = interface_reflection(2.45e9, 52.7, 1.74, 52.7, 1.74)
    assert same["gamma"] == 0j and same["reflected_power_fraction"] == 0, same
    bm = interface_reflection(2.45e9, 58.2, 2.54, 52.7, 1.74)
    assert abs(bm["reflected_power_fraction"] * 100 - 0.12) < 0.01, bm
    print("exercise E interface Gamma self-check PASS (fat->muscle |Gamma| 0.5226, 27.32% reflected)")
    # Exercise F self-checks: each signature grades to itself; rounding
    # within tolerance is CORRECT; a report between the magnitude-only
    # and lossless signatures, and a mixed triple (correct Gamma with
    # lossless power), stay UNKNOWN, never forced.
    assert grade_gamma(-0.522414, 0.015634, 27.32) == "CORRECT"
    assert grade_gamma(0.522414, -0.015634, 27.32) == "DIRECTION_FLIPPED"
    assert grade_gamma(-0.522239, 0.0, 27.27) == "MAGNITUDE_ONLY_ETA"
    assert grade_gamma(-0.519148, 0.0, 26.95) == "LOSSLESS_ETA"
    assert grade_gamma(-0.522414, 0.015634, 52.26) == "FIELD_AS_POWER"
    assert grade_gamma(-0.522, 0.016, 27.3) == "CORRECT"
    assert grade_gamma(-0.5207, 0.0, 27.11) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma(-0.522414, 0.015634, 26.95) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    # Advance 16 assessment cases: rounding CORRECT; near-miss, mixed,
    # and averaged triples stay UNKNOWN.
    assert grade_gamma(-0.523, 0.015, 27.4) == "CORRECT"
    assert grade_gamma(-0.522414, 0.015634, 30.00) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma(0.522414, -0.015634, 52.26) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_gamma(-0.520781, 0.007817, 27.135) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    print("exercise F Gamma grading self-check PASS (5 signatures + UNKNOWN gate)")
    # Exercise G self-checks: tau in Python matches the browser node
    # (Advance 17); tau_reverse = 1-Gamma_forward; same medium tau=1
    # and Poynting ratio exactly 1; |tau|>1 muscle->fat is a field
    # ratio, and the Poynting ratio stays distinct from 1-|Gamma|^2.
    assert abs(fm["tau"] - complex(0.477586, 0.015634)) < 1e-5, fm
    assert abs(fm["tau_magnitude"] - 0.4778) < 1e-4, fm
    assert abs(fm["tau_phase_deg"] - 1.87) < 0.01, fm
    assert abs(mf["tau"] - complex(1.522414, -0.015634)) < 1e-5, mf
    assert abs(mf["tau_magnitude"] - 1.5225) < 1e-4 and mf["tau_magnitude"] > 1, mf
    assert abs(mf["tau"] - (1 - fm["gamma"])) < 1e-12, mf
    assert same["tau"] == 1 and same["transmitted_poynting_ratio"] == 1, same
    assert abs(fm["transmitted_poynting_ratio"] * 100 - 72.45) < 0.01, fm
    assert abs(mf["transmitted_poynting_ratio"] * 100 - 73.06) < 0.01, mf
    sf = interface_reflection(2.45e9, 38, 1.46, 5.28, 0.11)
    assert abs(sf["tau"] - complex(1.462529, -0.024200)) < 1e-5, sf
    assert abs(sf["transmitted_poynting_ratio"] * 100 - 79.22) < 0.01, sf
    assert abs(bm["tau"] - complex(1.029891, -0.018041)) < 1e-5, bm
    assert abs(bm["transmitted_poynting_ratio"] * 100 - 100.44) < 0.01, bm
    assert abs(fm["transmitted_poynting_ratio"]
               - fm["transmitted_power_fraction_at_interface"]) > 0.001, fm
    print("exercise G tau self-check PASS (fat->muscle tau 0.477586+0.015634j, muscle->fat |tau| 1.5225)")
    # Exercise H self-checks: each signature grades to itself; rounding
    # within tolerance is CORRECT; a power midway between the Poynting
    # and crossing definitions, a mixed triple (negated tau with
    # |tau|^2-as-power), and an averaged CORRECT/MAGNITUDE_ONLY_TAU
    # triple stay UNKNOWN, never forced.
    assert grade_tau(0.477586, 0.015634, 72.45) == "CORRECT"
    assert grade_tau(-0.477586, -0.015634, 72.45) == "NEGATED_TAU"
    assert grade_tau(1.522414, -0.015634, 72.45) == "SIGN_ERROR_1_MINUS_GAMMA"
    assert grade_tau(0.477586, 0.015634, 22.83) == "TAU_SQUARED_AS_POWER"
    assert grade_tau(0.477586, 0.015634, 47.78) == "TAU_MAGNITUDE_AS_POWER"
    assert grade_tau(0.477761, 0.0, 72.42) == "MAGNITUDE_ONLY_TAU"
    assert grade_tau(0.477586, 0.015634, 72.68) == "MIXED_POWER_DEFINITIONS"
    assert grade_tau(0.478, 0.016, 72.5) == "CORRECT"
    assert grade_tau(0.477586, 0.015634, 72.565) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_tau(-0.477586, -0.015634, 22.83) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_tau(0.477674, 0.007817, 72.435) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    # Advance 22 assessment cases: mixed sign-error tau with
    # |tau|^2-as-power, and the averaged CORRECT/NEGATED_TAU triple
    # (tau = 0, contradicting its own 72.45% transmitted power), stay
    # UNKNOWN, never forced.
    assert grade_tau(1.522414, -0.015634, 22.83) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    assert grade_tau(0.0, 0.0, 72.45) == "UNKNOWN_LOG_BOTH_INPUT_SETS"
    print("exercise H tau grading self-check PASS (7 signatures + UNKNOWN gate)")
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

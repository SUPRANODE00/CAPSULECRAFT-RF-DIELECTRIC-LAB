#!/usr/bin/env python3
"""Real dielectric lab model — CAPSULECRAFT RF Dielectric Lab (Advance 4).

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Standard library only. Reads the cited published tissue points in
``data/materials.json`` (never invents or interpolates a point), runs the
same homogeneous plane-wave lossy-dielectric computation as
``assets/calculator.js``, and emits a JSON report. Literature reference
values only: not a measurement of any person, not medical/safety/compliance
data, not exposure guidance. ``external_actions_enabled=false``.
Live RF measurement: UNAVAILABLE (no device connected).

Run from the repo root (phone Termux, CoCalc, or desktop):
    python3 models/real_dielectric_lab.py
    python3 models/real_dielectric_lab.py --out real_dielectric_report.json
"""
import argparse
import json
import math
import sys
from pathlib import Path

EPS0 = 8.8541878128e-12  # F/m
MU0 = 4 * math.pi * 1e-7  # H/m
C0 = 299792458.0  # m/s
ATTRIBUTION = 'by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"'
DEFAULT_DATA = Path(__file__).resolve().parent.parent / "data" / "materials.json"


def _positive(name, value):
    if not isinstance(value, (int, float)) or not math.isfinite(value) or value <= 0:
        raise ValueError(f"{name} must be a finite number > 0")
    return float(value)


def _non_negative(name, value):
    if not isinstance(value, (int, float)) or not math.isfinite(value) or value < 0:
        raise ValueError(f"{name} must be a finite number >= 0")
    return float(value)


def calculate(frequency_hz, eps_prime, conductivity_s_per_m, mu_r=1.0):
    """Homogeneous plane-wave computation from a real published point.

    Published sigma is effective conductivity, so eps'' = sigma/(omega*eps0)
    with no extra dielectric loss term (adding one would double-count).
    Assumptions: homogeneous, isotropic, single frequency point, no geometry,
    no near-field, no layering. All inputs SI.
    """
    f = _positive("frequency_hz", frequency_hz)
    eps_r = _positive("eps_prime", eps_prime)
    sigma = _non_negative("conductivity_s_per_m", conductivity_s_per_m)
    mu_r = _positive("mu_r", mu_r)
    omega = 2 * math.pi * f
    eps_pp = sigma / (omega * EPS0)
    ratio = eps_pp / eps_r
    root = math.sqrt(1 + ratio * ratio)
    mu = MU0 * mu_r
    eps_abs = EPS0 * eps_r
    alpha = omega * math.sqrt((mu * eps_abs / 2) * (root - 1))  # Np/m
    beta = omega * math.sqrt((mu * eps_abs / 2) * (root + 1))  # rad/m
    return {
        "omega_rad_per_s": omega,
        "eps_double_prime": eps_pp,
        "effective_loss_tangent": ratio,
        "attenuation_np_per_m": alpha,
        "attenuation_db_per_m": alpha * 8.685889638,
        "phase_constant_rad_per_m": beta,
        "skin_depth_m": (1 / alpha if alpha > 0 else None),
        "wavelength_free_space_m": C0 / f,
        "wavelength_in_medium_m": 2 * math.pi / beta,
        "phase_velocity_m_per_s": omega / beta,
        "intrinsic_impedance_magnitude_ohm": math.sqrt(mu / eps_abs)
        / (1 + ratio * ratio) ** 0.25,
    }


def build_report(data):
    """Build the report dict from parsed materials.json content."""
    if data.get("external_actions_enabled") is not False:
        raise ValueError("data must declare external_actions_enabled=false")
    sources = data.get("sources") or {}
    rows, unavailable = [], []
    for material in data.get("materials", []):
        for point in material.get("points", []):
            source = point.get("source")
            if source not in sources:
                raise ValueError(f"uncited source {source!r} — refusing to compute")
            result = calculate(
                point["frequencyHz"],
                point["relativePermittivity"],
                point["conductivitySPerM"],
                material.get("relativePermeability", 1),
            )
            rows.append(
                {
                    "material_id": material["id"],
                    "label": material["label"],
                    "frequency_hz": point["frequencyHz"],
                    "eps_prime": point["relativePermittivity"],
                    "conductivity_s_per_m": point["conductivitySPerM"],
                    "density_kg_m3": material.get("densityKgM3"),
                    "source": source,
                    **result,
                }
            )
        for missing in material.get("unavailable", []):
            unavailable.append(
                {
                    "material_id": material["id"],
                    "frequency_hz": missing["frequencyHz"],
                    "status": missing["status"],
                }
            )
    if not rows:
        raise ValueError("no cited real points found — nothing to compute")
    return {
        "attribution": ATTRIBUTION,
        "mode": "REAL_PUBLISHED_DATA_AND_COMPUTATION",
        "external_actions_enabled": False,
        "live_rf": "UNAVAILABLE",
        "assumptions": "homogeneous plane wave, lossy dielectric, single "
        "frequency point; published sigma is effective conductivity",
        "notice": data.get("notice"),
        "point_count": len(rows),
        "points": rows,
        "unavailable": unavailable,
    }


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", default=str(DEFAULT_DATA),
                        help="path to data/materials.json")
    parser.add_argument("--out", help="also write the JSON report to this path")
    args = parser.parse_args(argv)
    data = json.loads(Path(args.data).read_text(encoding="utf-8"))
    report = build_report(data)
    text = json.dumps(report, indent=2, ensure_ascii=False)
    if args.out:
        Path(args.out).write_text(text + "\n", encoding="utf-8")
    for row in report["points"]:
        print(
            f"{row['label']} @ {row['frequency_hz']/1e9:.2f} GHz "
            f"[{row['source']}]: eps'={row['eps_prime']} "
            f"sigma={row['conductivity_s_per_m']} S/m "
            f"eps''={row['eps_double_prime']:.4f} "
            f"alpha={row['attenuation_np_per_m']:.2f} Np/m "
            f"skin_depth={row['skin_depth_m']*1000:.2f} mm "
            f"lambda_medium={row['wavelength_in_medium_m']*1000:.2f} mm"
        )
    for missing in report["unavailable"]:
        print(
            f"{missing['material_id']} @ {missing['frequency_hz']/1e9:.2f} GHz: "
            f"{missing['status']}"
        )
    print(
        f"{report['point_count']} real cited points computed; "
        "mode REAL_PUBLISHED_DATA_AND_COMPUTATION, "
        "external_actions_enabled=false, live RF UNAVAILABLE"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())

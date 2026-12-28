#!/usr/bin/env python3
"""MUSE-sidekick — GitHub Actions substitute module for the RF Dielectric Lab.

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

What this is: a deterministic, read-only guardian that runs in GitHub
Actions between Muse cycles. It validates the cited real data, recomputes
reference quantities, checks the honesty gates (blood 5.8 GHz UNAVAILABLE,
live RF UNAVAILABLE, external_actions_enabled=false), scrubs for secret
patterns, and emits a JSON + Markdown status report.

What this is not: it does not author new advances, does not invent or
interpolate data, does not push, publish, send, or call external services.
New advances still come from Erik-directed Muse cycles with his approval
tap on every push. Standard library only.
"""
import argparse
import json
import math
import re
import sys
from pathlib import Path

ATTRIBUTION = 'by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"'
EPS0 = 8.8541878128e-12
SECRET_RE = re.compile(
    r"(password|api[_-]?key|secret|access[_-]?token)\s*[:=]\s*['\"][^'\"]{6,}['\"]",
    re.IGNORECASE,
)


def check(name, ok, detail):
    return {"check": name, "ok": bool(ok), "detail": detail}


def load_json(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def validate_materials(root):
    data = load_json(root / "data" / "materials.json")
    checks = []
    checks.append(check("materials.external_actions_enabled",
                        data.get("external_actions_enabled") is False,
                        "must stay false"))
    checks.append(check("materials.attribution",
                        data.get("attribution") == ATTRIBUTION,
                        "Erik attribution exact"))
    points = []
    for mat in data.get("materials", []):
        for pt in mat.get("points", []):
            points.append((mat["id"], pt))
    checks.append(check("materials.point_count", len(points) == 24,
                        f"{len(points)} cited points (expected 24)"))
    uncited = [f"{mid}@{pt.get('frequencyHz')}" for mid, pt in points
               if not pt.get("source")]
    checks.append(check("materials.all_cited", not uncited,
                        f"uncited: {uncited or 'none'}"))
    bad = [f"{mid}@{pt.get('frequencyHz')}" for mid, pt in points
           if not (pt.get("relativePermittivity", 0) > 0
                   and pt.get("conductivitySPerM", -1) >= 0
                   and pt.get("frequencyHz", 0) > 0)]
    checks.append(check("materials.values_sane", not bad,
                        f"insane: {bad or 'none'}"))
    blood58 = [pt for mid, pt in points
               if mid == "blood" and pt.get("frequencyHz") == 5800000000]
    checks.append(check("honesty.blood_5p8ghz_unavailable", not blood58,
                        "no verified tabulated source; never interpolated"))
    return data, points, checks


def recompute_reference(points):
    muscle = next(pt for mid, pt in points
                  if mid == "muscle" and pt["frequencyHz"] == 2450000000)
    omega = 2 * math.pi * muscle["frequencyHz"]
    eps_pp = muscle["conductivitySPerM"] / (omega * EPS0)
    tan_delta = eps_pp / muscle["relativePermittivity"]
    checks = [
        check("reference.muscle_eps_prime",
              muscle["relativePermittivity"] == 52.7, "52.7 cited"),
        check("reference.muscle_sigma",
              muscle["conductivitySPerM"] == 1.74, "1.74 S/m cited"),
        check("reference.muscle_tan_delta",
              abs(tan_delta - 0.2422) < 0.001, f"tan delta {tan_delta:.4f}"),
    ]
    return {"muscle_2p45ghz_eps_double_prime": round(eps_pp, 4),
            "muscle_2p45ghz_tan_delta": round(tan_delta, 4)}, checks


def validate_health(root):
    health = load_json(root / "health.json")
    return [
        check("health.external_actions_enabled",
              health.get("external_actions_enabled") is False, "must stay false"),
        check("health.live_rf_unavailable",
              str(health.get("live_rf", "")).startswith("UNAVAILABLE"),
              "no device connected; never faked"),
        check("health.mode_real",
              health.get("mode") == "REAL_PUBLISHED_DATA_AND_COMPUTATION",
              "real published data + computation"),
    ]


def validate_docs(root):
    log = (root / "ADVANCE_LOG.md").read_text(encoding="utf-8")
    advances = [int(n) for n in re.findall(r"Advance (\d+)", log)]
    latest = max(advances) if advances else 0
    docs = sorted((root / "docs").glob("*.md"))
    checks = [
        check("docs.advance_log_present", latest > 0,
              f"latest advance in log: {latest}"),
        check("docs.count", len(docs) >= 40, f"{len(docs)} docs"),
    ]
    return {"latest_advance_in_log": latest, "doc_count": len(docs)}, checks


def scrub(root):
    hits = []
    for path in root.rglob("*"):
        if path.is_file() and path.suffix in {".md", ".js", ".py", ".json",
                                             ".html", ".yml", ".yaml"}:
            if "__pycache__" in path.parts:
                continue
            text = path.read_text(encoding="utf-8", errors="ignore")
            if SECRET_RE.search(text):
                hits.append(str(path.relative_to(root)))
    return [check("scrub.no_secret_assignments", not hits,
                  f"hits: {hits or 'none'}")]


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", default=str(Path(__file__).resolve().parent.parent))
    parser.add_argument("--out", help="write JSON report to this path")
    parser.add_argument("--summary", help="write Markdown summary to this path")
    args = parser.parse_args(argv)
    root = Path(args.root)

    _, points, checks = validate_materials(root)
    reference, ref_checks = recompute_reference(points)
    checks += ref_checks
    checks += validate_health(root)
    docs_info, doc_checks = validate_docs(root)
    checks += doc_checks
    checks += scrub(root)

    ok = all(c["ok"] for c in checks)
    report = {
        "module": "MUSE-sidekick",
        "attribution": ATTRIBUTION,
        "external_actions_enabled": False,
        "live_rf": "UNAVAILABLE",
        "blood_5p8ghz": "UNAVAILABLE",
        "ok": ok,
        "reference": reference,
        **docs_info,
        "checks": checks,
    }
    text = json.dumps(report, indent=2, ensure_ascii=False)
    if args.out:
        Path(args.out).write_text(text + "\n", encoding="utf-8")
    if args.summary:
        lines = ["# MUSE-sidekick status", "", ATTRIBUTION, "",
                 f"- Overall: {'PASS' if ok else 'FAIL'}",
                 f"- Latest advance in log: {docs_info['latest_advance_in_log']}",
                 f"- Docs: {docs_info['doc_count']}",
                 "- Live RF: UNAVAILABLE; blood 5.8 GHz: UNAVAILABLE",
                 "- external_actions_enabled: false", ""]
        lines += [f"- {'PASS' if c['ok'] else 'FAIL'} {c['check']}: {c['detail']}"
                  for c in checks]
        Path(args.summary).write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(text)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())

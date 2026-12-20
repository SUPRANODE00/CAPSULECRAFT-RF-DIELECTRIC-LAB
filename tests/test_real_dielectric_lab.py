#!/usr/bin/env python3
"""Tests for models/real_dielectric_lab.py (Advance 4, real data only).

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"
external_actions_enabled=false. Live RF: UNAVAILABLE.
Run: python3 -m unittest tests.test_real_dielectric_lab
     (or) python3 tests/test_real_dielectric_lab.py
"""
import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from models.real_dielectric_lab import build_report, calculate  # noqa: E402

DATA = json.loads(
    (Path(__file__).resolve().parent.parent / "data" / "materials.json")
    .read_text(encoding="utf-8")
)


class RealDielectricLabTest(unittest.TestCase):
    def test_hand_checked_muscle_245(self):
        r = calculate(2.45e9, 52.7, 1.74)
        self.assertAlmostEqual(r["eps_double_prime"], 12.765992, places=5)
        self.assertAlmostEqual(r["attenuation_np_per_m"], 44.8257, places=3)
        self.assertAlmostEqual(r["skin_depth_m"] * 1000, 22.3086, places=3)
        self.assertAlmostEqual(r["wavelength_in_medium_m"] * 1000, 16.7352, places=3)

    def test_vacuum(self):
        r = calculate(1.0e9, 1.0, 0.0)
        self.assertAlmostEqual(r["wavelength_in_medium_m"], 0.299792458, places=9)
        self.assertIsNone(r["skin_depth_m"])

    def test_invalid_inputs_rejected(self):
        for args in [(0, 1, 0), (1e9, 0, 0), (1e9, 1, -1), (1e9, float("nan"), 0)]:
            with self.assertRaises(ValueError):
                calculate(*args)

    def test_report_real_points_only(self):
        report = build_report(DATA)
        self.assertEqual(report["point_count"], 24)
        self.assertFalse(report["external_actions_enabled"])
        self.assertEqual(report["live_rf"], "UNAVAILABLE")
        self.assertIn("ERIK IVAN RIVERA", report["attribution"])
        for row in report["points"]:
            self.assertIn(row["source"], DATA["sources"])

    def test_blood_58_unavailable_not_invented(self):
        report = build_report(DATA)
        blood = [p for p in report["points"] if p["material_id"] == "blood"]
        self.assertEqual(len(blood), 4)
        self.assertTrue(
            any(u["material_id"] == "blood" and u["frequency_hz"] == 5800000000
                for u in report["unavailable"])
        )

    def test_uncited_point_refused(self):
        bad = json.loads(json.dumps(DATA))
        bad["materials"][0]["points"][0]["source"] = "made-up"
        with self.assertRaises(ValueError):
            build_report(bad)


if __name__ == "__main__":
    unittest.main(verbosity=2)

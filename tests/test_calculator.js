"use strict";
/* Real-data tests — by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" */
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { calculate, sinusoidal, C0 } = require("../assets/calculator.js");
let n = 0;
function ok(cond, msg) { assert.ok(cond, msg); n++; }
function near(a, b, tol, msg) { assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`); n++; }
function throws(fn, msg) { assert.throws(fn, RangeError, msg); n++; }

// 1 vacuum lossless sanity (physics check, not a data value)
let r = calculate({ frequencyHz: 1e9, relativePermittivity: 1, lossTangent: 0, conductivity: 0 });
near(r.wavelengthInMediumM, C0 / 1e9, 1e-9, "vacuum wavelength");
near(r.attenuationNpPerM, 0, 1e-12, "lossless alpha");
ok(r.skinDepthM === Infinity, "lossless skin depth infinite");
near(r.intrinsicImpedanceMagnitudeOhm, 376.73, 0.5, "free-space impedance ~377 ohm");
ok(r.mode === "REAL_PUBLISHED_DATA_AND_COMPUTATION" && r.external_actions_enabled === false, "honest real labels");

// 2 hand-checked real point: muscle 2.45 GHz, eps' 52.7, sigma 1.74, rho 1090
//    (Moqadam & Kazemi 2023 Table 2; density Rashed et al. 2020 Table 1)
r = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, lossTangent: 0,
  conductivity: 1.74, densityKgM3: 1090, eFieldVPerM: 10 });
near(r.relativePermittivityDoublePrime, 12.765992, 1e-5, "muscle eps'' = sigma/(omega eps0)");
near(r.effectiveLossTangent, 0.242239, 1e-5, "muscle effective loss tangent");
near(r.attenuationNpPerM, 44.8257, 1e-3, "muscle alpha Np/m");
near(r.skinDepthM * 1000, 22.3086, 1e-3, "muscle skin depth mm");
near(r.wavelengthInMediumM * 1000, 16.7352, 1e-3, "muscle wavelength in medium mm");
near(r.sarLabEstimateWPerKg, 1.74 * 100 / 1090, 1e-12, "SAR computed estimate sigma E^2/rho");
ok(/computed estimate/.test(r.sarLabel) && /not a measurement/.test(r.sarLabel), "SAR labelled computed estimate, not measurement");

// 3 real published data file: cited values, no synthetic phantoms
const data = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "materials.json"), "utf8"));
ok(data.mode === "REAL_PUBLISHED_DATA" && data.external_actions_enabled === false, "materials mode real");
ok(!/phantom|synthetic/i.test(JSON.stringify(data.materials)), "no synthetic phantom materials remain");
const byId = {}; data.materials.forEach(m => { byId[m.id] = m; });
function point(id, ghz) { return byId[id].points.find(p => Math.abs(p.frequencyHz / 1e9 - ghz) < 1e-9); }
function assertPoint(id, ghz, eps, sigma, source) {
  const p = point(id, ghz);
  ok(!!p, `${id} ${ghz} GHz point exists`);
  near(p.relativePermittivity, eps, 1e-12, `${id} ${ghz} GHz eps' cited`);
  near(p.conductivitySPerM, sigma, 1e-12, `${id} ${ghz} GHz sigma cited`);
  ok(p.source === source && !!data.sources[source], `${id} ${ghz} GHz source cited`);
}
// Gabriel et al. 1996 via Rashed et al. 2020 Table 1
assertPoint("muscle", 0.9, 55.03, 0.94, "gabriel1996-via-rashed2020");
assertPoint("skin-dry", 0.9, 41.41, 0.87, "gabriel1996-via-rashed2020");
assertPoint("fat-not-infiltrated", 0.9, 5.46, 0.05, "gabriel1996-via-rashed2020");
assertPoint("blood", 1.8, 59.37, 2.04, "gabriel1996-via-rashed2020");
assertPoint("bone-cortical", 3.0, 11.07, 0.51, "gabriel1996-via-rashed2020");
// Moqadam & Kazemi 2023 Table 2 at 2.45 GHz
assertPoint("muscle", 2.45, 52.7, 1.74, "moqadam-kazemi2023");
assertPoint("skin-dry", 2.45, 38, 1.46, "moqadam-kazemi2023");
assertPoint("fat-not-infiltrated", 2.45, 5.28, 0.11, "moqadam-kazemi2023");
assertPoint("blood", 2.45, 58.2, 2.54, "moqadam-kazemi2023");
assertPoint("bone-cortical", 2.45, 11.4, 0.39, "moqadam-kazemi2023");
// Bouamra et al. 2022 Table I at 5.8 GHz
assertPoint("muscle", 5.8, 48.485, 4.962, "bouamra2022-ifac");
assertPoint("skin-dry", 5.8, 35.114, 3.717, "bouamra2022-ifac");
assertPoint("fat-not-infiltrated", 5.8, 4.954, 0.293, "bouamra2022-ifac");
assertPoint("bone-cortical", 5.8, 9.674, 1.154, "bouamra2022-ifac");
// blood 5.8 GHz honestly UNAVAILABLE, not invented
ok(!point("blood", 5.8), "blood 5.8 GHz not invented");
ok((byId["blood"].unavailable || []).some(u => /UNAVAILABLE/.test(u.status)), "blood 5.8 GHz marked UNAVAILABLE");
// densities from Rashed et al. 2020 Table 1
near(byId["muscle"].densityKgM3, 1090, 0, "muscle density cited");
near(byId["bone-cortical"].densityKgM3, 1908, 0, "cortical bone density cited");
// every point in the file carries a known source
data.materials.forEach(m => m.points.forEach(p =>
  ok(!!data.sources[p.source], `${m.id} point source known: ${p.source}`)));

// 4 sweep sanity over real muscle points: alpha rises with frequency
const alphas = byId["muscle"].points.map(p => calculate({
  frequencyHz: p.frequencyHz, relativePermittivity: p.relativePermittivity,
  conductivity: p.conductivitySPerM, densityKgM3: byId["muscle"].densityKgM3
}).attenuationNpPerM);
ok(alphas.every((a, i) => i === 0 || a > alphas[i - 1]), "muscle alpha increases across real sweep points");

// 5 health + registry honesty
const health = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "health.json"), "utf8"));
ok(health.mode === "REAL_PUBLISHED_DATA_AND_COMPUTATION", "health mode real");
ok(/UNAVAILABLE/.test(health.live_rf) && health.external_actions_enabled === false, "health live_rf UNAVAILABLE");
const registry = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "data", "service-registry.example.json"), "utf8"));
ok(registry.services.some(s => s.endpoint === "https://api.github.com/repos/SUPRANODE00/CAPSULECRAFT-RF-DIELECTRIC-LAB"),
  "registry has real GitHub API endpoint");
ok(registry.services.some(s => /UNAVAILABLE/.test(s.endpoint)), "registry RF hardware UNAVAILABLE");

// 6 sinusoid + validation
near(sinusoidal(0, 5, 1e9, 0), 0, 1e-12, "sinusoid at t=0");
near(sinusoidal(0.25e-9, 5, 1e9, 0), 5, 1e-9, "sinusoid quarter period");
throws(() => calculate({ frequencyHz: 0, relativePermittivity: 1 }), "zero frequency rejected");
throws(() => calculate({ frequencyHz: 1e9, relativePermittivity: -1 }), "negative eps rejected");
throws(() => calculate({ frequencyHz: 1e9, relativePermittivity: 1, conductivity: -1 }), "negative sigma rejected");
throws(() => calculate({ frequencyHz: NaN, relativePermittivity: 1 }), "NaN rejected");


// 7 Advance 3 lab-notebook template honesty
const notebook = fs.readFileSync(path.join(__dirname, "..", "docs", "lab-notebook-template.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(notebook), "notebook attribution");
ok(/external_actions_enabled=false/.test(notebook), "notebook external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(notebook), "notebook live RF UNAVAILABLE");
ok(/never invented or interpolated/.test(notebook), "notebook no invented values");
ok(/not a measurement, not compliance/.test(notebook), "notebook SAR labelled estimate");
ok(/Moqadam & Kazemi 2023/.test(notebook) && /52\.7/.test(notebook), "notebook real cited example");
ok(/Blood at 5\.8 GHz stays `UNAVAILABLE`/.test(notebook), "notebook blood 5.8 UNAVAILABLE");
ok(/SOLT/.test(notebook) && /calibration/i.test(notebook), "notebook device calibration intake");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(notebook), "notebook no email addresses");

console.log(`PASS ${n}/${n} calculator + real-data tests`);

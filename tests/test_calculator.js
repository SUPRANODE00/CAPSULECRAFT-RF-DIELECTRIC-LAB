"use strict";
/* Real-data tests — by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" */
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const { calculate, interfaceReflection, sinusoidal, C0 } = require("../assets/calculator.js");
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


// 8 Advance 5 instructor answer key honesty + computed values
const key = fs.readFileSync(path.join(__dirname, "..", "docs", "instructor-answer-key.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(key), "answer key attribution");
ok(/external_actions_enabled=false/.test(key), "answer key external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(key), "answer key live RF UNAVAILABLE");
ok(/16\.14/.test(key) && /111\.22/.test(key), "answer key 2.45 GHz skin depths blood/fat");
ok(/132\.61/.test(key) && /7\.54/.test(key), "answer key muscle 5.8 GHz alpha/skin depth");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(key), "answer key blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(key), "answer key SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(key), "answer key no email addresses");

// 9 Advance 6 dual-node exercise honesty + computed pair values
const dual = fs.readFileSync(path.join(__dirname, "..", "docs", "dual-node-exercise.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(dual), "dual-node attribution");
ok(/external_actions_enabled=false/.test(dual), "dual-node external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(dual), "dual-node live RF UNAVAILABLE");
ok(/44\.83/.test(dual) && /8\.99/.test(dual) && /4\.985/.test(dual), "dual-node muscle/fat alpha + ratio");
ok(/44\.18/.test(dual) && /21\.59/.test(dual), "dual-node skin/bone alpha");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(dual), "dual-node blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(dual), "dual-node SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(dual), "dual-node no email addresses");
const indexHtml = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
ok(/dual-node-exercise\.md/.test(indexHtml) && /Dual-node exercise \(Advance 6\)/.test(indexHtml),
  "console links dual-node exercise");
// recompute the printed Pair 1 ratio from cited inputs, not from the doc
const mA = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 1.74, densityKgM3: 1090 });
const fA = calculate({ frequencyHz: 2.45e9, relativePermittivity: 5.28, conductivity: 0.11, densityKgM3: 911 });
near(mA.attenuationNpPerM / fA.attenuationNpPerM, 4.985, 0.001, "dual-node alpha ratio recomputed");
near(fA.wavelengthInMediumM / mA.wavelengthInMediumM, 3.173, 0.001, "dual-node lambda ratio recomputed");


// 10 Advance 7 assessment item: dual-node ratios recomputed from cited inputs
const assess = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-dual-node-ratios.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(assess), "assessment attribution");
ok(/external_actions_enabled=false/.test(assess), "assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(assess), "assessment live RF UNAVAILABLE");
ok(/Blood at\s+5\.8 GHz is `UNAVAILABLE`/.test(assess), "assessment blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(assess), "assessment SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(assess), "assessment no email addresses");
ok(/assessment-dual-node-ratios\.md/.test(indexHtml), "console links assessment item");
const sA = calculate({ frequencyHz: 2.45e9, relativePermittivity: 38, conductivity: 1.46, densityKgM3: 1109 });
const bA = calculate({ frequencyHz: 2.45e9, relativePermittivity: 11.4, conductivity: 0.39, densityKgM3: 1908 });
near(sA.attenuationNpPerM / mA.attenuationNpPerM, 0.986, 0.001, "assessment skin/muscle alpha ratio recomputed");
near(sA.attenuationNpPerM / bA.attenuationNpPerM, 2.046, 0.001, "assessment skin/bone alpha ratio recomputed");
near(fA.intrinsicImpedanceMagnitudeOhm / mA.intrinsicImpedanceMagnitudeOhm, 3.186, 0.001, "assessment fat/muscle impedance ratio recomputed");
near(bA.intrinsicImpedanceMagnitudeOhm / sA.intrinsicImpedanceMagnitudeOhm, 1.833, 0.001, "assessment bone/skin impedance ratio recomputed");
near(Math.sqrt(52.7 / 5.28), 3.159, 0.001, "assessment lossless lambda shortcut recomputed");
ok(/4\.985/.test(assess) && /3\.173/.test(assess) && /2\.046/.test(assess) && /3\.186/.test(assess),
  "assessment printed ratios present");

// 11 Advance 8 troubleshooting case: mismatch signatures recomputed from cited inputs
const mismatch = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-dual-node-mismatch.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(mismatch), "mismatch case attribution");
ok(/external_actions_enabled=false/.test(mismatch), "mismatch case external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(mismatch), "mismatch case live RF UNAVAILABLE");
ok(/Blood at\s+5\.8 GHz is `UNAVAILABLE`/.test(mismatch), "mismatch case blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(mismatch), "mismatch case SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(mismatch), "mismatch case no email addresses");
ok(/troubleshooting-dual-node-mismatch\.md/.test(indexHtml), "console links mismatch case");
const doubled = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 1.74, densityKgM3: 1090, lossTangent: mA.effectiveLossTangent });
near(doubled.relativePermittivityDoublePrime, 25.532, 0.001, "mismatch doubled eps'' recomputed");
near(doubled.attenuationNpPerM, 87.89, 0.01, "mismatch doubled alpha recomputed");
near(doubled.attenuationNpPerM / mA.attenuationNpPerM, 1.961, 0.001, "mismatch alpha ratio recomputed");
const mhz = calculate({ frequencyHz: 2.45e6, relativePermittivity: 52.7, conductivity: 1.74, densityKgM3: 1090 });
near(mhz.relativePermittivityDoublePrime, 12765.992, 0.01, "mismatch MHz eps'' recomputed");
near(mhz.wavelengthInMediumM * 1000, 1528.43, 0.01, "mismatch MHz lambda recomputed");
near(mA.wavelengthFreeSpaceM * 1000, 122.36, 0.01, "mismatch free-space lambda recomputed");
ok(/25\.532/.test(mismatch) && /87\.89/.test(mismatch) && /12765\.992/.test(mismatch),
  "mismatch printed signatures present");


// 12 Advance 9 CoCalc Exercise D grading doc + wrong-point signature recomputed
const grading = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-mismatch-grading.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(grading), "grading doc attribution");
ok(/external_actions_enabled=false/.test(grading), "grading doc external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(grading), "grading doc live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(grading), "grading doc blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(grading), "grading doc SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(grading), "grading doc no email addresses");
ok(/cocalc-exercise-mismatch-grading\.md/.test(indexHtml), "console links grading exercise");
const wrongPt = calculate({ frequencyHz: 3e9, relativePermittivity: 52.06, conductivity: 2.14, densityKgM3: 1090 });
near(wrongPt.relativePermittivityDoublePrime, 12.822, 0.001, "grading wrong-point eps'' recomputed");
near(wrongPt.attenuationNpPerM, 55.46, 0.01, "grading wrong-point alpha recomputed");
near(wrongPt.wavelengthInMediumM * 1000, 13.75, 0.01, "grading wrong-point lambda recomputed");
near(doubled.wavelengthInMediumM * 1000, 16.41, 0.01, "grading doubled lambda recomputed");
near(mhz.attenuationNpPerM, 4.09, 0.01, "grading MHz alpha recomputed");
ok(/UNKNOWN_LOG_BOTH_INPUT_SETS/.test(grading) && /25\.532/.test(grading) && /12765\.992/.test(grading),
  "grading printed signatures present");
const nbPy = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/def grade_mismatch/.test(nbPy) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(nbPy),
  "notebook carries Exercise D grader");

// 13 Advance 10 assessment: UNKNOWN cases stay UNKNOWN, rounding passes
const unknown = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-unknown-cases.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(unknown), "unknown assessment attribution");
ok(/external_actions_enabled=false/.test(unknown), "unknown assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(unknown), "unknown assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(unknown), "unknown assessment blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(unknown), "unknown assessment SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(unknown), "unknown assessment no email addresses");
ok(/assessment-unknown-cases\.md/.test(indexHtml), "console links unknown assessment");
ok(/19\.149/.test(unknown) && /66\.36/.test(unknown) && /16\.575/.test(unknown),
  "unknown averaged triple printed");
near((12.766 + 25.532) / 2, 19.149, 0.001, "unknown averaged eps'' recomputed");
near((44.83 + 87.89) / 2, 66.36, 0.001, "unknown averaged alpha recomputed");
near(Math.abs(12.7 - 12.766) / 12.766 * 100, 0.52, 0.01, "unknown rounding eps'' pct recomputed");
near(Math.abs(60.0 - 44.83) / 44.83 * 100, 33.8, 0.1, "unknown near-miss alpha pct recomputed");
ok(/grade_mismatch\(19\.149, 66\.36, 16\.575\)/.test(nbPy),
  "notebook self-checks averaged UNKNOWN case");

// 14 Advance 11 interface reflection between cited tissues at 2.45 GHz
const iface = fs.readFileSync(path.join(__dirname, "..", "docs", "interface-reflection.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(iface), "interface doc attribution");
ok(/external_actions_enabled=false/.test(iface), "interface doc external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(iface), "interface doc live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(iface), "interface doc blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(iface), "interface doc SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(iface), "interface doc no email addresses");
ok(/interface-reflection\.md/.test(indexHtml), "console links interface reflection");
const T = { muscle:[52.7,1.74], skin:[38,1.46], fat:[5.28,0.11], blood:[58.2,2.54], bone:[11.4,0.39] };
const med = t => ({ relativePermittivity: T[t][0], conductivity: T[t][1] });
const fm = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("fat"), medium2: med("muscle") });
near(fm.eta1.magnitudeOhm, 163.01, 0.01, "interface fat |eta| recomputed");
near(fm.eta2.re, 50.80, 0.01, "interface muscle eta real recomputed");
near(fm.eta2.im, 6.07, 0.01, "interface muscle eta imag recomputed");
near(fm.gammaMagnitude, 0.5226, 0.0001, "interface fat->muscle |Gamma| recomputed");
near(fm.reflectedPowerFraction * 100, 27.32, 0.01, "interface fat->muscle reflected % recomputed");
near(fm.transmittedPowerFractionAtInterface * 100, 72.68, 0.01, "interface crossing % recomputed");
const mf = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("muscle"), medium2: med("fat") });
near(mf.gammaMagnitude, fm.gammaMagnitude, 1e-12, "interface |Gamma| direction-symmetric");
near(mf.gammaReal, -fm.gammaReal, 1e-12, "interface Gamma sign flips with direction");
const sm = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("skin"), medium2: med("muscle") });
near(sm.gammaMagnitude, 0.0797, 0.0001, "interface skin->muscle |Gamma| recomputed");
near(sm.reflectedPowerFraction * 100, 0.64, 0.01, "interface skin->muscle reflected % recomputed");
const mb = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("muscle"), medium2: med("bone") });
near(mb.gammaMagnitude, 0.3647, 0.0001, "interface muscle->bone |Gamma| recomputed");
const bm = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("blood"), medium2: med("muscle") });
near(bm.reflectedPowerFraction * 100, 0.12, 0.01, "interface blood->muscle reflected % recomputed");
ok(fm.external_actions_enabled === false, "interface external actions false");
throws(() => interfaceReflection({ frequencyHz: 2.45e9, medium1: med("fat") }), "interface missing medium2 throws");
ok(/0\.5226/.test(iface) && /27\.32%/.test(iface) && /0\.12%/.test(iface),
  "interface printed values present");

// 15 Advance 12 CoCalc Exercise E: interface Gamma in Python, second node
const gammaDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-interface-gamma.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(gammaDoc), "exercise E attribution");
ok(/external_actions_enabled=false/.test(gammaDoc), "exercise E external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaDoc), "exercise E live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaDoc), "exercise E blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(gammaDoc), "exercise E SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaDoc), "exercise E no email addresses");
ok(/cocalc-exercise-interface-gamma\.md/.test(indexHtml), "console links exercise E");
ok(/def interface_reflection/.test(nbPy) && /exercise E interface Gamma self-check/.test(nbPy),
  "notebook carries Exercise E");
near(fm.gammaReal, -0.522414, 0.000001, "exercise E fat->muscle gamma real recomputed");
near(fm.gammaImag, 0.015634, 0.000001, "exercise E fat->muscle gamma imag recomputed");
near(fm.vswr, 3.190, 0.001, "exercise E fat->muscle VSWR recomputed");
const sf = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("skin"), medium2: med("fat") });
near(sf.gammaMagnitude, 0.4632, 0.0001, "exercise E skin->fat |Gamma| recomputed");
near(sf.reflectedPowerFraction * 100, 21.45, 0.01, "exercise E skin->fat reflected % recomputed");
const sameMed = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("muscle"), medium2: med("muscle") });
ok(sameMed.gammaMagnitude === 0 && sameMed.reflectedPowerFraction === 0,
  "exercise E same medium Gamma exactly zero");
ok(/0\.522414/.test(gammaDoc) && /27\.32%/.test(gammaDoc) && /3\.190/.test(gammaDoc),
  "exercise E printed values present");


// 16 Advance 13 assessment: interface Gamma direction and power split
const gammaAssess = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-interface-gamma.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(gammaAssess), "gamma assessment attribution");
ok(/external_actions_enabled=false/.test(gammaAssess), "gamma assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaAssess), "gamma assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaAssess), "gamma assessment blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(gammaAssess), "gamma assessment SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaAssess), "gamma assessment no email addresses");
ok(/assessment-interface-gamma\.md/.test(indexHtml), "console links gamma assessment");
const bf = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("blood"), medium2: med("fat") });
near(bf.gammaMagnitude, 0.5449, 0.0001, "gamma assessment blood->fat |Gamma| recomputed");
near(bf.reflectedPowerFraction * 100, 29.70, 0.01, "gamma assessment blood->fat reflected % recomputed");
ok(bf.reflectedPowerFraction > fm.reflectedPowerFraction &&
   fm.reflectedPowerFraction > sf.reflectedPowerFraction &&
   sf.reflectedPowerFraction > mb.reflectedPowerFraction &&
   mb.reflectedPowerFraction > bm.reflectedPowerFraction,
  "gamma assessment reflected-power ordering recomputed");
near((3.190 - 1) / (3.190 + 1), 0.5227, 0.0001, "gamma assessment VSWR inverse recomputed");
near((163.01 - 51.16) / (163.01 + 51.16), 0.5222, 0.0001, "gamma assessment magnitude-only shortcut recomputed");
near(mf.gammaImag, -fm.gammaImag, 1e-12, "gamma assessment Gamma imag sign flips with direction");
ok(/29\.70%/.test(gammaAssess) && /0\.5449/.test(gammaAssess) && /72\.68%/.test(gammaAssess),
  "gamma assessment printed values present");

// 17 Advance 14 troubleshooting: interface-Gamma error signatures
const gammaTrouble = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-interface-gamma.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(gammaTrouble), "gamma trouble attribution");
ok(/external_actions_enabled=false/.test(gammaTrouble), "gamma trouble external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaTrouble), "gamma trouble live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaTrouble), "gamma trouble blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(gammaTrouble), "gamma trouble SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaTrouble), "gamma trouble no email addresses");
ok(/troubleshooting-interface-gamma\.md/.test(indexHtml), "console links gamma trouble");
const troubleMd = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8");
ok(/troubleshooting-interface-gamma\.md/.test(troubleMd), "troubleshooting table links gamma case");
near((51.160421 - 163.006972) / (51.160421 + 163.006972), -0.5222, 0.0001, "gamma trouble magnitude-only recomputed");
near((51.894969 - 163.950825) / (51.894969 + 163.950825), -0.5191, 0.0001, "gamma trouble lossless recomputed");
near(Math.pow((51.894969 - 163.950825) / (51.894969 + 163.950825), 2) * 100, 26.95, 0.01, "gamma trouble lossless reflected % recomputed");
near(fm.gammaMagnitude * 100, 52.26, 0.01, "gamma trouble field-as-power wrong % recomputed");
near(-20 * Math.log10(fm.gammaMagnitude), 5.64, 0.01, "gamma trouble return loss 20log recomputed");
near(-10 * Math.log10(fm.gammaMagnitude), 2.82, 0.01, "gamma trouble return loss 10log half recomputed");
near(bm.gammaMagnitude, 0.0349, 0.0001, "gamma trouble blood->muscle |Gamma| recomputed");
ok(/52\.26%/.test(gammaTrouble) && /5\.64 dB/.test(gammaTrouble) && /26\.95%/.test(gammaTrouble),
  "gamma trouble printed values present");


// 18 Advance 15 CoCalc Exercise F: grade interface-Gamma signatures
const gammaGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-gamma-grading.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(gammaGradeDoc), "exercise F attribution");
ok(/external_actions_enabled=false/.test(gammaGradeDoc), "exercise F external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaGradeDoc), "exercise F live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaGradeDoc), "exercise F blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(gammaGradeDoc), "exercise F SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaGradeDoc), "exercise F no email addresses");
ok(/cocalc-exercise-gamma-grading\.md/.test(indexHtml), "console links exercise F");
const cocalcMd = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8");
ok(/cocalc-exercise-gamma-grading\.md/.test(cocalcMd), "cocalc exercises list links exercise F");
ok(/def grade_gamma/.test(nbPy) && /exercise F Gamma grading self-check/.test(nbPy),
  "notebook carries Exercise F");
near((51.160421 - 163.006972) / (51.160421 + 163.006972), -0.522239, 0.000001,
  "exercise F magnitude-only signature recomputed");
near(Math.pow((51.160421 - 163.006972) / (51.160421 + 163.006972), 2) * 100, 27.27, 0.01,
  "exercise F magnitude-only power recomputed");
near((51.894969 - 163.950825) / (51.894969 + 163.950825), -0.519148, 0.000001,
  "exercise F lossless signature recomputed");
ok(Math.abs(-0.522239 - -0.519148) > 2 * 0.001,
  "exercise F magnitude-only/lossless windows do not overlap");
ok(Math.abs(27.27 - 26.95) > 2 * 0.15,
  "exercise F magnitude-only/lossless power windows do not overlap");
near(mf.gammaReal, 0.522414, 0.000001, "exercise F direction-flipped signature recomputed");
ok(/52\.26%/.test(gammaGradeDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(gammaGradeDoc),
  "exercise F printed values present");


// 19 Advance 16 assessment: Exercise F UNKNOWN cases stay UNKNOWN, rounding passes
const gammaUnknown = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-gamma-unknown-cases.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(gammaUnknown), "gamma unknown assessment attribution");
ok(/external_actions_enabled=false/.test(gammaUnknown), "gamma unknown assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaUnknown), "gamma unknown assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaUnknown), "gamma unknown assessment blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(gammaUnknown), "gamma unknown assessment SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaUnknown), "gamma unknown assessment no email addresses");
ok(/assessment-gamma-unknown-cases\.md/.test(indexHtml), "console links gamma unknown assessment");
const rubricMd = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8");
ok(/assessment-gamma-unknown-cases\.md/.test(rubricMd), "rubric links gamma unknown assessment");
ok(/0\.520781/.test(gammaUnknown) && /0\.007817/.test(gammaUnknown) && /27\.135/.test(gammaUnknown),
  "gamma unknown averaged triple printed");
near((-0.522414 + -0.519148) / 2, -0.520781, 0.000001, "gamma unknown averaged Re recomputed");
near((0.015634 + 0) / 2, 0.007817, 0.000001, "gamma unknown averaged Im recomputed");
near((27.32 + 26.95) / 2, 27.135, 0.001, "gamma unknown averaged power recomputed");
near(Math.abs(-0.523 - -0.522414), 0.000586, 0.000001, "gamma unknown rounding Re diff recomputed");
ok(Math.abs(30.00 - 27.32) > 0.15, "gamma unknown near-miss power outside tolerance");
ok(/grade_gamma\(-0\.520781, 0\.007817, 27\.135\)/.test(nbPy),
  "notebook self-checks averaged gamma UNKNOWN case");

// 20 Advance 17 transmission coefficient tau = 1 + Gamma, field vs power
const tauDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "transmission-coefficient-tau.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(tauDoc), "tau doc attribution");
ok(/external_actions_enabled=false/.test(tauDoc), "tau doc external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tauDoc), "tau doc live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tauDoc), "tau doc blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(tauDoc), "tau doc SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tauDoc), "tau doc no email addresses");
ok(/transmission-coefficient-tau\.md/.test(indexHtml), "console links tau doc");
ok(/transmission-coefficient-tau\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links tau doc");
near(fm.tauReal, 0.477586, 0.000001, "tau fat->muscle real recomputed");
near(fm.tauImag, 0.015634, 0.000001, "tau fat->muscle imag recomputed");
near(fm.tauMagnitude, 0.4778, 0.0001, "tau fat->muscle magnitude recomputed");
near(fm.tauPhaseDeg, 1.87, 0.01, "tau fat->muscle phase recomputed");
near(mf.tauReal, 1.522414, 0.000001, "tau muscle->fat real recomputed");
near(mf.tauMagnitude, 1.5225, 0.0001, "tau muscle->fat magnitude >1 recomputed");
ok(mf.tauMagnitude > 1 && mf.reflectedPowerFraction < 1, "tau >1 creates no power");
near(mf.tauReal, 1 - fm.gammaReal, 1e-12, "tau reverse = 1 - Gamma forward");
near(mf.tauImag, -fm.gammaImag, 1e-12, "tau reverse imag = -Gamma forward imag");
near(sf.tauMagnitude, 1.4627, 0.0001, "tau skin->fat magnitude recomputed");
near(sm.tauReal, 0.920832, 0.000001, "tau skin->muscle real recomputed");
near(mb.tauMagnitude, 1.3647, 0.0001, "tau muscle->bone magnitude recomputed");
near(bm.tauMagnitude, 1.0300, 0.0001, "tau blood->muscle magnitude recomputed");
ok(sameMed.tauReal === 1 && sameMed.tauImag === 0 && sameMed.tauMagnitude === 1,
  "tau same medium exactly 1");
near(fm.transmittedPoyntingRatio * 100, 72.45, 0.01, "poynting ratio fat->muscle recomputed");
near(mf.transmittedPoyntingRatio * 100, 73.06, 0.01, "poynting ratio muscle->fat recomputed");
near(sf.transmittedPoyntingRatio * 100, 79.22, 0.01, "poynting ratio skin->fat recomputed");
near(bm.transmittedPoyntingRatio * 100, 100.44, 0.01, "poynting ratio blood->muscle recomputed");
ok(Math.abs(fm.transmittedPoyntingRatio - fm.transmittedPowerFractionAtInterface) > 0.001,
  "poynting ratio distinct from 1-|Gamma|^2 convention, both lossy");
ok(/1\.5225/.test(tauDoc) && /72\.45%/.test(tauDoc) && /100\.44%/.test(tauDoc),
  "tau printed values present");

// 21 Advance 18 CoCalc Exercise G: tau + Poynting ratio in Python, second node
const tauExerciseDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-tau.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(tauExerciseDoc), "exercise G attribution");
ok(/external_actions_enabled=false/.test(tauExerciseDoc), "exercise G external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tauExerciseDoc), "exercise G live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tauExerciseDoc), "exercise G blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(tauExerciseDoc), "exercise G SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tauExerciseDoc), "exercise G no email addresses");
ok(/cocalc-exercise-tau\.md/.test(indexHtml), "console links exercise G");
ok(/cocalc-exercise-tau\.md/.test(cocalcMd), "cocalc exercises list links exercise G");
ok(/cocalc-exercise-tau\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links exercise G");
ok(/"tau": tau/.test(nbPy) && /transmitted_poynting_ratio/.test(nbPy)
  && /exercise G tau self-check/.test(nbPy), "notebook carries Exercise G");
near(fm.tauReal, 0.477586, 0.000001, "exercise G fat->muscle tau real cross-check");
near(mf.tauMagnitude, 1.5225, 0.0001, "exercise G muscle->fat |tau| cross-check");
near(sf.tauReal, 1.462529, 0.000001, "exercise G skin->fat tau real cross-check");
near(sf.tauImag, -0.024200, 0.000001, "exercise G skin->fat tau imag cross-check");
near(bm.tauReal, 1.029891, 0.000001, "exercise G blood->muscle tau real cross-check");
near(bm.transmittedPoyntingRatio * 100, 100.44, 0.01, "exercise G blood->muscle poynting cross-check");
ok(/0\.477586 \+ 0\.015634j/.test(tauExerciseDoc) && /100\.44%/.test(tauExerciseDoc)
  && /never a power/.test(tauExerciseDoc), "exercise G printed values present");

// 22 Advance 19 assessment: tau direction and power definitions
const tauAssess = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-transmission-tau.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(tauAssess), "tau assessment attribution");
ok(/external_actions_enabled=false/.test(tauAssess), "tau assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tauAssess), "tau assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tauAssess), "tau assessment blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(tauAssess), "tau assessment SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tauAssess), "tau assessment no email addresses");
ok(/assessment-transmission-tau\.md/.test(indexHtml), "console links tau assessment");
ok(/assessment-transmission-tau\.md/.test(rubricMd), "rubric links tau assessment");
ok(/assessment-transmission-tau\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links tau assessment");
near(fm.tauReal + mf.tauReal, 2, 1e-12, "tau assessment forward+reverse tau real = 2");
near(fm.tauImag + mf.tauImag, 0, 1e-12, "tau assessment forward+reverse tau imag cancels");
near(mf.tauMagnitude * mf.tauMagnitude, 2.3180, 0.0001, "tau assessment |tau|^2 muscle->fat recomputed");
ok(mf.tauMagnitude > sf.tauMagnitude && sf.tauMagnitude > mb.tauMagnitude
  && mb.tauMagnitude > bm.tauMagnitude && bm.tauMagnitude > sm.tauMagnitude
  && sm.tauMagnitude > fm.tauMagnitude,
  "tau assessment |tau| ordering recomputed");
near((fm.reflectedPowerFraction + fm.transmittedPoyntingRatio) * 100, 99.76, 0.01,
  "tau assessment fat->muscle reflected+poynting sum recomputed");
near((mf.reflectedPowerFraction + mf.transmittedPoyntingRatio) * 100, 100.37, 0.01,
  "tau assessment muscle->fat reflected+poynting sum recomputed");
near((bm.reflectedPowerFraction + bm.transmittedPoyntingRatio) * 100, 100.56, 0.01,
  "tau assessment blood->muscle reflected+poynting sum recomputed");
ok(/99\.76%/.test(tauAssess) && /100\.37%/.test(tauAssess) && /100\.56%/.test(tauAssess)
  && /never a power fraction/.test(tauAssess), "tau assessment printed values present");


// 23 Advance 20 troubleshooting: tau error signatures
const tauTrouble = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-transmission-tau.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(tauTrouble), "tau troubleshooting attribution");
ok(/external_actions_enabled=false/.test(tauTrouble), "tau troubleshooting external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tauTrouble), "tau troubleshooting live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tauTrouble), "tau troubleshooting blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(tauTrouble), "tau troubleshooting SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tauTrouble), "tau troubleshooting no email addresses");
ok(/troubleshooting-transmission-tau\.md/.test(indexHtml), "console links tau troubleshooting");
ok(/troubleshooting-transmission-tau\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links tau troubleshooting");
ok(/troubleshooting-transmission-tau\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")),
  "troubleshooting table links tau case");
near(-fm.tauReal, -0.477586, 0.000001, "tau negated signature recomputed");
ok(Math.abs(fm.tauReal + (-fm.tauReal)) < 1e-12 && Math.abs(fm.tauReal + mf.tauReal - 2) < 1e-12,
  "tau negated sum 0 vs correct sum 2");
near(1 - fm.gammaReal, mf.tauReal, 1e-12, "tau 1-Gamma sign error equals reverse tau");
near(mf.tauMagnitude * mf.tauMagnitude * 100, 231.80, 0.01, "tau |tau|^2-as-power muscle->fat recomputed");
near(fm.tauMagnitude * fm.tauMagnitude * 100, 22.83, 0.01, "tau |tau|^2-as-power fat->muscle recomputed");
near(1 - 0.522239, 0.477761, 0.000001, "tau magnitude-only signature recomputed");
ok(fm.tauImag !== 0 && Math.abs(fm.tauImag - fm.gammaImag) < 1e-12, "tau Im tau = Im Gamma check");
near((fm.transmittedPowerFractionAtInterface - fm.transmittedPoyntingRatio) * 100, 0.24, 0.01,
  "tau crossing vs poynting gap recomputed");
ok(/231\.80%/.test(tauTrouble) && /0\.477761/.test(tauTrouble) && /100\.44%/.test(tauTrouble),
  "tau troubleshooting printed values present");


// 24 Advance 21 CoCalc Exercise H: grade tau signatures
const tauGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-tau-grading.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(tauGradeDoc), "exercise H attribution");
ok(/external_actions_enabled=false/.test(tauGradeDoc), "exercise H external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tauGradeDoc), "exercise H live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tauGradeDoc), "exercise H blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(tauGradeDoc), "exercise H SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tauGradeDoc), "exercise H no email addresses");
ok(/cocalc-exercise-tau-grading\.md/.test(indexHtml), "console links exercise H");
ok(/cocalc-exercise-tau-grading\.md/.test(cocalcMd), "cocalc exercises list links exercise H");
ok(/cocalc-exercise-tau-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links exercise H");
ok(/def grade_tau/.test(nbPy) && /TAU_SIGNATURES/.test(nbPy)
  && /exercise H tau grading self-check/.test(nbPy), "notebook carries Exercise H");
near(fm.transmittedPoyntingRatio * 100, 72.45, 0.01, "exercise H CORRECT poynting recomputed");
near(fm.transmittedPowerFractionAtInterface * 100, 72.68, 0.01, "exercise H MIXED crossing recomputed");
ok((fm.transmittedPowerFractionAtInterface - fm.transmittedPoyntingRatio) * 100 > 0.20,
  "exercise H poynting/crossing windows do not overlap");
near(fm.tauMagnitude * fm.tauMagnitude * 100, 22.83, 0.01, "exercise H |tau|^2-as-power recomputed");
near(fm.tauMagnitude * 100, 47.78, 0.01, "exercise H |tau|-as-power recomputed");
near(1 - 0.522239, 0.477761, 0.000001, "exercise H magnitude-only tau recomputed");
ok(/72\.565/.test(tauGradeDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(tauGradeDoc)
  && /force a match/.test(tauGradeDoc), "exercise H UNKNOWN cases printed");


// 25 Advance 22 assessment: Exercise H UNKNOWN cases
const tauUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-tau-unknown-cases.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(tauUnknownDoc), "tau UNKNOWN assessment attribution");
ok(/external_actions_enabled=false/.test(tauUnknownDoc), "tau UNKNOWN external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tauUnknownDoc), "tau UNKNOWN live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tauUnknownDoc), "tau UNKNOWN blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(tauUnknownDoc), "tau UNKNOWN SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tauUnknownDoc), "tau UNKNOWN no email addresses");
ok(/assessment-tau-unknown-cases\.md/.test(indexHtml), "console links tau UNKNOWN assessment");
ok(/assessment-tau-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links tau UNKNOWN assessment");
ok(/assessment-tau-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")),
  "rubric links tau UNKNOWN assessment");
ok(/grade_tau\(1\.522414, -0\.015634, 22\.83\)/.test(nbPy)
  && /grade_tau\(0\.0, 0\.0, 72\.45\)/.test(nbPy), "notebook carries Advance 22 UNKNOWN cases");
near(fm.transmittedPoyntingRatio * 100, 72.45, 0.01, "tau UNKNOWN CORRECT poynting recomputed");
near((fm.transmittedPoyntingRatio + fm.transmittedPowerFractionAtInterface) * 50, 72.565, 0.01,
  "tau UNKNOWN between-definitions midpoint recomputed");
ok(Math.abs(72.565 - fm.transmittedPoyntingRatio * 100) > 0.10
  && Math.abs(72.68 - 72.565) > 0.10, "tau UNKNOWN midpoint outside both power windows");
near(fm.tauReal + (-fm.tauReal), 0, 1e-12, "tau UNKNOWN averaged tau is zero");
ok(/72\.565/.test(tauUnknownDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(tauUnknownDoc)
  && /widen/.test(tauUnknownDoc), "tau UNKNOWN cases printed");
ok(/never a dose/.test(tauUnknownDoc) && /honesty gate/.test(tauUnknownDoc),
  "tau UNKNOWN honesty gate printed");

// 26 Advance 23 return loss / VSWR / mismatch loss from cited Gamma
const rlDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "return-loss-vswr.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(rlDoc), "return-loss doc attribution");
ok(/external_actions_enabled=false/.test(rlDoc), "return-loss external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(rlDoc), "return-loss live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(rlDoc), "return-loss blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(rlDoc), "return-loss SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(rlDoc), "return-loss no email addresses");
ok(/return-loss-vswr\.md/.test(indexHtml), "console links return-loss doc");
ok(/return-loss-vswr\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links return-loss doc");
near(fm.vswr, 3.190, 0.001, "return-loss fat-muscle VSWR recomputed");
near(fm.returnLossDb, 5.64, 0.01, "return-loss fat-muscle RL recomputed");
near(fm.mismatchLossDb, 1.39, 0.01, "return-loss fat-muscle ML recomputed");
near(bf.vswr, 3.395, 0.001, "return-loss blood-fat VSWR recomputed");
near(bf.returnLossDb, 5.27, 0.01, "return-loss blood-fat RL recomputed");
near(bf.mismatchLossDb, 1.53, 0.01, "return-loss blood-fat ML recomputed");
near(sf.returnLossDb, 6.69, 0.01, "return-loss skin-fat RL recomputed");
near(mb.returnLossDb, 8.76, 0.01, "return-loss muscle-bone RL recomputed");
near(sm.returnLossDb, 21.97, 0.01, "return-loss skin-muscle RL recomputed");
near(bm.returnLossDb, 29.14, 0.01, "return-loss blood-muscle RL recomputed");
near(bm.vswr, 1.072, 0.001, "return-loss blood-muscle VSWR recomputed");
near(mf.returnLossDb, fm.returnLossDb, 1e-12, "return-loss direction-symmetric unlike tau");
near(mf.mismatchLossDb, fm.mismatchLossDb, 1e-12, "mismatch loss direction-symmetric");
ok(bf.returnLossDb < fm.returnLossDb && fm.returnLossDb < bm.returnLossDb
  && bf.vswr > fm.vswr && fm.vswr > bm.vswr,
  "return-loss ordering flips vs VSWR ordering");
near(-10 * Math.log10(fm.gammaMagnitude), fm.returnLossDb / 2, 1e-12,
  "10log on |Gamma| is half the return loss");
near((fm.vswr - 1) / (fm.vswr + 1), fm.gammaMagnitude, 1e-12, "VSWR inverse recovers |Gamma|");
near(Math.pow(10, -fm.returnLossDb / 20), fm.gammaMagnitude, 1e-12, "RL inverse recovers |Gamma|");
near(Math.pow(10, -fm.mismatchLossDb / 10), fm.transmittedPowerFractionAtInterface, 1e-12,
  "ML inverse recovers crossing fraction");
ok(sameMed.vswr === 1 && sameMed.mismatchLossDb === 0 && sameMed.returnLossDb === Infinity,
  "same medium VSWR 1, ML 0, RL Infinity");
ok(/5\.64 dB/.test(rlDoc) && /29\.14 dB/.test(rlDoc) && /3\.395/.test(rlDoc)
  && /larger RL means/.test(rlDoc), "return-loss printed values present");

console.log(`PASS ${n}/${n} calculator + real-data tests`);

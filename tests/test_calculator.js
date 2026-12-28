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


// 27 Advance 24 CoCalc Exercise I: return loss / VSWR / mismatch loss in Python
const rlPyDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-return-loss.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(rlPyDoc), "exercise I attribution");
ok(/external_actions_enabled=false/.test(rlPyDoc), "exercise I external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(rlPyDoc), "exercise I live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(rlPyDoc), "exercise I blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(rlPyDoc), "exercise I SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(rlPyDoc), "exercise I no email addresses");
ok(/cocalc-exercise-return-loss\.md/.test(indexHtml), "console links exercise I");
ok(/cocalc-exercise-return-loss\.md/.test(cocalcMd), "cocalc exercises list links exercise I");
ok(/cocalc-exercise-return-loss\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links exercise I");
ok(/return_loss_db/.test(nbPy) && /mismatch_loss_db/.test(nbPy)
  && /exercise I return-loss self-check/.test(nbPy), "notebook carries Exercise I");
near(fm.vswr, 3.190, 0.001, "exercise I fat-muscle VSWR recomputed");
near(fm.returnLossDb, 5.64, 0.01, "exercise I fat-muscle RL recomputed");
near(fm.mismatchLossDb, 1.39, 0.01, "exercise I fat-muscle ML recomputed");
near(bf.returnLossDb, 5.27, 0.01, "exercise I blood-fat RL recomputed");
near(bm.returnLossDb, 29.14, 0.01, "exercise I blood-muscle RL recomputed");
near(mf.returnLossDb, fm.returnLossDb, 1e-12, "exercise I RL direction-symmetric");
ok(/5\.64 dB/.test(rlPyDoc) && /29\.14 dB/.test(rlPyDoc) && /3\.395/.test(rlPyDoc)
  && /larger return loss means less reflected/.test(rlPyDoc), "exercise I printed values present");


// 28 Advance 25 assessment: return-loss direction and ordering
const rlAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-return-loss.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(rlAssessDoc), "return-loss assessment attribution");
ok(/external_actions_enabled=false/.test(rlAssessDoc), "return-loss assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(rlAssessDoc), "return-loss assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(rlAssessDoc), "return-loss assessment blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(rlAssessDoc), "return-loss assessment SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(rlAssessDoc), "return-loss assessment no email addresses");
ok(/assessment-return-loss\.md/.test(indexHtml), "console links return-loss assessment");
ok(/assessment-return-loss\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links return-loss assessment");
ok(/assessment-return-loss\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")),
  "rubric links return-loss assessment");
near(mf.vswr, fm.vswr, 1e-12, "assessment VSWR direction-symmetric");
near(mf.returnLossDb, fm.returnLossDb, 1e-12, "assessment RL direction-symmetric");
near(mf.mismatchLossDb, fm.mismatchLossDb, 1e-12, "assessment ML direction-symmetric");
ok(bf.vswr > fm.vswr && fm.vswr > sf.vswr && sf.vswr > mb.vswr && mb.vswr > sm.vswr && sm.vswr > bm.vswr,
  "assessment VSWR worst-to-best ordering");
ok(bf.returnLossDb < fm.returnLossDb && fm.returnLossDb < sf.returnLossDb
  && sf.returnLossDb < mb.returnLossDb && mb.returnLossDb < sm.returnLossDb
  && sm.returnLossDb < bm.returnLossDb, "assessment RL ordering flips vs VSWR");
ok(bf.mismatchLossDb > fm.mismatchLossDb && fm.mismatchLossDb > sf.mismatchLossDb
  && sf.mismatchLossDb > mb.mismatchLossDb && mb.mismatchLossDb > sm.mismatchLossDb
  && sm.mismatchLossDb > bm.mismatchLossDb, "assessment ML worst-to-best ordering");
near(sf.vswr, 2.726, 0.001, "assessment skin-fat VSWR recomputed");
near(mb.vswr, 2.148, 0.001, "assessment muscle-bone VSWR recomputed");
near(sm.vswr, 1.173, 0.001, "assessment skin-muscle VSWR recomputed");
near(sf.mismatchLossDb, 1.05, 0.01, "assessment skin-fat ML recomputed");
near(mb.mismatchLossDb, 0.62, 0.01, "assessment muscle-bone ML recomputed");
near(sm.mismatchLossDb, 0.03, 0.01, "assessment skin-muscle ML recomputed");
near(bm.mismatchLossDb, 0.01, 0.01, "assessment blood-muscle ML recomputed");
near(-10 * Math.log10(fm.gammaMagnitude), 2.82, 0.01, "assessment 10log error is half RL");
near(20 * Math.log10(fm.gammaMagnitude), -5.64, 0.01, "assessment reflected level is -RL");
near((3.190 - 1) / (3.190 + 1), 0.5227, 0.0001, "assessment inverse from printed VSWR");
near(Math.pow(10, -5.64 / 20), 0.5224, 0.0001, "assessment inverse from printed RL");
near(Math.pow(10, -1.39 / 10), 0.7261, 0.0001, "assessment inverse from printed ML");
ok(sameMed.returnLossDb === Infinity && sameMed.vswr === 1 && sameMed.mismatchLossDb === 0,
  "assessment same-medium RL Infinity never 0");
ok(/29\.14 dB/.test(rlAssessDoc) && /never a dose/.test(rlAssessDoc)
  && /Honesty gate/.test(rlAssessDoc), "assessment printed values + honesty gate present");


// 29 Advance 26 troubleshooting: return-loss / VSWR / mismatch-loss signatures
const rlTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-return-loss.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(rlTroubleDoc), "return-loss troubleshooting attribution");
ok(/external_actions_enabled=false/.test(rlTroubleDoc), "return-loss troubleshooting external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(rlTroubleDoc), "return-loss troubleshooting live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(rlTroubleDoc), "return-loss troubleshooting blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(rlTroubleDoc), "return-loss troubleshooting SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(rlTroubleDoc), "return-loss troubleshooting no email addresses");
ok(/troubleshooting-return-loss\.md/.test(indexHtml), "console links return-loss troubleshooting");
ok(/troubleshooting-return-loss\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links return-loss troubleshooting");
ok(/troubleshooting-return-loss\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")),
  "troubleshooting table links return-loss case");
const gFm = fm.gammaMagnitude;
near((1 - gFm) / (1 + gFm), 0.314, 0.001, "troubleshooting inverted VSWR recomputed");
near(1 / fm.vswr, (1 - gFm) / (1 + gFm), 1e-12, "troubleshooting inverted VSWR is reciprocal");
near((1 + gFm * gFm) / (1 - gFm * gFm), 1.752, 0.001, "troubleshooting power-ratio VSWR recomputed");
near(-10 * Math.log10(gFm), 2.82, 0.01, "troubleshooting 10log field is half RL");
near(-20 * Math.log10(gFm * gFm), 11.27, 0.01, "troubleshooting 20log power is double RL");
near(-20 * Math.log10(gFm), -10 * Math.log10(gFm * gFm), 1e-12,
  "troubleshooting field/power RL routes agree when paired correctly");
near(20 * Math.log10(gFm), -5.64, 0.01, "troubleshooting reflected level is -RL");
near(10 * Math.log10(1 - gFm * gFm), -1.39, 0.01, "troubleshooting sign-dropped ML recomputed");
near(-10 * Math.log10(gFm * gFm), fm.returnLossDb, 1e-12, "troubleshooting ML-as-RL signature recomputed");
near(-20 * Math.log10(1 - gFm * gFm), 2.77, 0.01, "troubleshooting double ML recomputed");
near(-20 * Math.log10(1 - gFm * gFm), 2 * fm.mismatchLossDb, 1e-12,
  "troubleshooting double ML is exactly 2x ML");
near(-20 * Math.log10(Math.hypot(fm.tauReal, fm.tauImag)), 6.41, 0.01,
  "troubleshooting RL-from-tau fat-muscle recomputed");
near(-20 * Math.log10(Math.hypot(mf.tauReal, mf.tauImag)), -3.65, 0.01,
  "troubleshooting RL-from-tau muscle-fat negative tell recomputed");
near((1 + 0.519148) / (1 - 0.519148), 3.159, 0.001, "troubleshooting lossless VSWR recomputed");
near(-20 * Math.log10(0.519148), 5.69, 0.01, "troubleshooting lossless RL recomputed");
near(-10 * Math.log10(1 - 0.519148 * 0.519148), 1.36, 0.01, "troubleshooting lossless ML recomputed");
near((1 + 0.522239) / (1 - 0.522239), 3.186, 0.001, "troubleshooting magnitude-only VSWR recomputed");
near(-20 * Math.log10(0.522239), 5.64, 0.01, "troubleshooting magnitude-only RL rounds to correct");
near(-10 * Math.log10(1 - 0.522239 * 0.522239), 1.38, 0.01, "troubleshooting magnitude-only ML recomputed");
ok(fm.vswr >= 1 && fm.returnLossDb >= 0 && fm.mismatchLossDb >= 0
  && fm.mismatchLossDb < fm.returnLossDb, "troubleshooting range checks hold for correct values");
ok(bm.returnLossDb > fm.returnLossDb && bm.vswr < fm.vswr,
  "troubleshooting larger RL is better match, ordering not inverted");
ok(sameMed.returnLossDb === Infinity && sameMed.vswr === 1 && sameMed.mismatchLossDb === 0,
  "troubleshooting same-medium RL Infinity never 0");
ok(/0\.314/.test(rlTroubleDoc) && /11\.27 dB/.test(rlTroubleDoc) && /3\.65 dB/.test(rlTroubleDoc)
  && /never a dose/.test(rlTroubleDoc), "troubleshooting printed signatures + honesty gate present");

// 30 Advance 27 CoCalc Exercise J: grade return-loss signatures
const rlGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-return-loss-grading.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(rlGradeDoc), "return-loss grading attribution");
ok(/external_actions_enabled=false/.test(rlGradeDoc), "return-loss grading external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(rlGradeDoc), "return-loss grading live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(rlGradeDoc), "return-loss grading blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(rlGradeDoc), "return-loss grading SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(rlGradeDoc), "return-loss grading no email addresses");
ok(/cocalc-exercise-return-loss-grading\.md/.test(indexHtml), "console links return-loss grading");
ok(/cocalc-exercise-return-loss-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links return-loss grading");
ok(/cocalc-exercise-return-loss-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")),
  "cocalc exercises list links Exercise J");
const nb = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/def grade_return_loss/.test(nb) && /RETURN_LOSS_SIGNATURES/.test(nb),
  "notebook carries grade_return_loss");
near(fm.vswr, 3.190, 0.001, "grading CORRECT VSWR recomputed");
near(fm.returnLossDb, 5.64, 0.01, "grading CORRECT RL recomputed");
near(fm.mismatchLossDb, 1.39, 0.01, "grading CORRECT ML recomputed");
near(1 / fm.vswr, 0.314, 0.001, "grading INVERTED_VSWR recomputed");
near((1 + gFm * gFm) / (1 - gFm * gFm), 1.752, 0.001, "grading POWER_RATIO_VSWR recomputed");
near(fm.returnLossDb / 2, 2.82, 0.01, "grading HALF_RETURN_LOSS recomputed");
near(2 * fm.returnLossDb, 11.27, 0.01, "grading DOUBLE_RETURN_LOSS recomputed");
near(2 * fm.mismatchLossDb, 2.77, 0.01, "grading DOUBLE_MISMATCH_LOSS recomputed");
const tauMagFm = Math.hypot(fm.tauReal, fm.tauImag);
near((1 + tauMagFm) / (1 - tauMagFm), 2.830, 0.001, "grading TAU_AS_GAMMA VSWR recomputed");
near(-20 * Math.log10(tauMagFm), 6.41, 0.01, "grading TAU_AS_GAMMA RL recomputed");
near(-10 * Math.log10(1 - tauMagFm * tauMagFm), 1.13, 0.01, "grading TAU_AS_GAMMA ML recomputed");
near((1 + 0.519148) / (1 - 0.519148), 3.159, 0.001, "grading LOSSLESS_ETA VSWR recomputed");
near((1 + 0.522239) / (1 - 0.522239), 3.186, 0.001, "grading MAGNITUDE_ONLY_ETA VSWR recomputed");
ok(Math.abs(3.190 - 3.186) > 2 * 0.002 - 1e-9 && Math.abs(3.190 - 3.186) <= 0.004 + 1e-9,
  "grading VSWR window separates CORRECT from magnitude-only");
ok(/UNKNOWN_LOG_BOTH_INPUT_SETS/.test(rlGradeDoc) && /never a dose/.test(rlGradeDoc)
  && /must not be widened|widening the window/.test(rlGradeDoc),
  "grading UNKNOWN gate + honesty gate present");

// 31 Advance 28 assessment: Exercise J UNKNOWN cases
const rlUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-return-loss-unknown-cases.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(rlUnknownDoc), "return-loss UNKNOWN assessment attribution");
ok(/external_actions_enabled=false/.test(rlUnknownDoc), "return-loss UNKNOWN assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(rlUnknownDoc), "return-loss UNKNOWN assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(rlUnknownDoc), "return-loss UNKNOWN assessment blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance/.test(rlUnknownDoc), "return-loss UNKNOWN assessment SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(rlUnknownDoc), "return-loss UNKNOWN assessment no email addresses");
ok(/assessment-return-loss-unknown-cases\.md/.test(indexHtml), "console links return-loss UNKNOWN assessment");
ok(/assessment-return-loss-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links return-loss UNKNOWN assessment");
ok(/assessment-return-loss-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")),
  "rubric links return-loss UNKNOWN assessment");
ok(Math.abs(3.191 - 3.190) <= 0.002 && Math.abs(5.66 - 5.64) <= 0.05 && Math.abs(1.38 - 1.39) <= 0.05,
  "assessment rounding triple inside every tolerance");
near(1 / fm.vswr, 0.314, 0.001, "assessment mixed-case inverted VSWR recomputed");
near(2 * fm.mismatchLossDb, 2.77, 0.01, "assessment mixed-case double ML recomputed");
ok(Math.abs(0.314 - 3.190) > 0.002 && Math.abs(2.77 - 1.39) > 0.05,
  "assessment mixed triple matches neither parent signature");
near((5.64 + -5.64) / 2, 0, 1e-12, "assessment averaged RL is exactly 0");
ok(Math.abs(0 - 5.64) > 0.05 && Math.abs(0 - -5.64) > 0.05,
  "assessment averaged RL outside both parent windows");
near(Math.pow(10, -0 / 20), 1, 1e-12, "assessment RL 0 dB implies |Gamma| 1 total reflection");
ok(fm.gammaMagnitude < 1 && fm.vswr > 1, "assessment averaged triple internally impossible vs cited Gamma");
near((1 + 0.522239) / (1 - 0.522239), 3.186, 0.001, "assessment magnitude-only VSWR recomputed");
ok(Math.abs(3.186 - 3.190) > 0.002, "assessment magnitude-only outside CORRECT VSWR window");
ok(Math.abs(3.186 - 3.190) <= 0.005, "assessment widened window would merge magnitude-only into CORRECT");
near(-20 * Math.log10(0.522239), 5.64, 0.01, "assessment magnitude-only RL rounds to correct");
ok(/UNKNOWN_LOG_BOTH_INPUT_SETS/.test(rlUnknownDoc) && /never a dose/.test(rlUnknownDoc)
  && /MAGNITUDE_ONLY_ETA/.test(rlUnknownDoc),
  "assessment UNKNOWN gate + honesty gate present");


// 32 Advance 29: Gamma and eta phase angles from the cited points
const phaseDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "gamma-eta-phase.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(phaseDoc), "phase doc attribution");
ok(/external_actions_enabled=false/.test(phaseDoc), "phase doc external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(phaseDoc), "phase doc live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(phaseDoc), "phase doc blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(phaseDoc), "phase doc SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(phaseDoc), "phase doc no email addresses");
ok(/gamma-eta-phase\.md/.test(indexHtml), "console links phase doc");
ok(/gamma-eta-phase\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links phase doc");
// eta phase = 0.5*atan(eps''/eps') under e^(jwt), orders by loss tangent
near(fm.eta1.phaseDeg, 4.35, 0.01, "phase fat eta phase recomputed");
near(fm.eta2.phaseDeg, 6.81, 0.01, "phase muscle eta phase recomputed");
near(bm.eta1.phaseDeg, 8.88, 0.01, "phase blood eta phase recomputed");
near(sm.eta1.phaseDeg, 7.87, 0.01, "phase skin eta phase recomputed");
near(mb.eta2.phaseDeg, 7.05, 0.01, "phase bone eta phase recomputed");
ok(bm.eta1.phaseDeg > sm.eta1.phaseDeg && sm.eta1.phaseDeg > mb.eta2.phaseDeg
  && mb.eta2.phaseDeg > fm.eta2.phaseDeg && fm.eta2.phaseDeg > fm.eta1.phaseDeg,
  "phase eta phase orders by loss tangent, not sigma or |eta|");
near(2 * fm.eta2.phaseDeg, 13.62, 0.01, "phase dropping the half doubles muscle eta phase");
ok(fm.eta1.phaseDeg > 0 && fm.eta2.phaseDeg > 0, "phase passive eta phase positive in e^(jwt)");
// Gamma phase: direction shifts by exactly 180, magnitudes do not move
near(fm.gammaPhaseDeg, 178.29, 0.01, "phase fat->muscle Gamma phase recomputed");
near(mf.gammaPhaseDeg, -1.71, 0.01, "phase muscle->fat Gamma phase recomputed");
near(fm.gammaPhaseDeg - mf.gammaPhaseDeg, 180, 1e-9, "phase reversal shifts Gamma phase by exactly 180");
near(fm.tauPhaseDeg, 1.87, 0.01, "phase fat->muscle tau phase recomputed");
near(mf.tauPhaseDeg, -0.59, 0.01, "phase muscle->fat tau phase recomputed");
ok(Math.abs((fm.tauPhaseDeg - mf.tauPhaseDeg) - 180) > 90,
  "phase tau phase does not shift by 180 on reversal");
const bfPhase = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("blood"), medium2: med("fat") });
const sfPhase = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("skin"), medium2: med("fat") });
near(bfPhase.gammaPhaseDeg, -2.93, 0.01, "phase blood->fat Gamma phase recomputed");
near(sfPhase.gammaPhaseDeg, -3.00, 0.01, "phase skin->fat Gamma phase recomputed");
near(mb.gammaPhaseDeg, 0.28, 0.01, "phase muscle->bone Gamma phase recomputed");
near(sm.gammaPhaseDeg, -173.36, 0.01, "phase skin->muscle Gamma phase recomputed");
// small |Gamma| phase fragility: blood->muscle -31.11 deg, magnitude-only says 0
near(bm.gammaPhaseDeg, -31.11, 0.01, "phase blood->muscle Gamma phase recomputed");
ok(bm.gammaMagnitude < fm.gammaMagnitude && Math.abs(bm.gammaPhaseDeg) > Math.abs(180 - fm.gammaPhaseDeg),
  "phase smallest |Gamma| has largest departure from 0/180");
// Gamma = 0 has no phase: NaN, never a fabricated 0; tau = 1 phase 0 is real
ok(Number.isNaN(sameMed.gammaPhaseDeg), "phase same-medium Gamma phase is NaN undefined");
near(sameMed.tauPhaseDeg, 0, 1e-12, "phase same-medium tau phase 0 recomputed");
ok(/178\.29/.test(phaseDoc) && /31\.11/.test(phaseDoc) && /never a dose/.test(phaseDoc)
  && /undefined/.test(phaseDoc), "phase printed values + honesty gate present");

// 33 Advance 30: CoCalc Exercise K phase angles in Python, second node
const phaseExDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-phase.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(phaseExDoc), "phase exercise attribution");
ok(/external_actions_enabled=false/.test(phaseExDoc), "phase exercise external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(phaseExDoc), "phase exercise live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(phaseExDoc), "phase exercise blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(phaseExDoc), "phase exercise SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(phaseExDoc), "phase exercise no email addresses");
ok(/cocalc-exercise-phase\.md/.test(indexHtml), "console links phase exercise");
ok(/cocalc-exercise-phase\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links phase exercise");
ok(/cocalc-exercise-phase\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")),
  "CoCalc exercises list links phase exercise");
const notebookSrc = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/"eta1_phase_deg"/.test(notebookSrc) && /"eta2_phase_deg"/.test(notebookSrc)
  && /"gamma_phase_deg"/.test(notebookSrc), "notebook returns Exercise K phase fields");
ok(/gamma != 0 else math\.nan/.test(notebookSrc),
  "notebook same-medium Gamma phase is math.nan, not cmath.phase(0j)");
ok(/exercise K phase self-check PASS/.test(notebookSrc), "notebook Exercise K self-check present");
// Printed Exercise K values recomputed on the browser node (must match Python)
near(fm.eta1.phaseDeg, 4.35, 0.01, "phase exercise fat eta phase recomputed");
near(fm.eta2.phaseDeg, 6.81, 0.01, "phase exercise muscle eta phase recomputed");
near(bm.eta1.phaseDeg, 8.88, 0.01, "phase exercise blood eta phase recomputed");
near(sm.eta1.phaseDeg, 7.87, 0.01, "phase exercise skin eta phase recomputed");
near(mb.eta2.phaseDeg, 7.04, 0.01, "phase exercise bone eta phase recomputed");
near(fm.gammaPhaseDeg, 178.29, 0.01, "phase exercise fat->muscle Gamma phase recomputed");
near(mf.gammaPhaseDeg, -1.71, 0.01, "phase exercise muscle->fat Gamma phase recomputed");
near(bfPhase.gammaPhaseDeg, -2.93, 0.01, "phase exercise blood->fat Gamma phase recomputed");
near(sfPhase.gammaPhaseDeg, -3.00, 0.01, "phase exercise skin->fat Gamma phase recomputed");
near(mb.gammaPhaseDeg, 0.28, 0.01, "phase exercise muscle->bone Gamma phase recomputed");
near(sm.gammaPhaseDeg, -173.36, 0.01, "phase exercise skin->muscle Gamma phase recomputed");
near(bm.gammaPhaseDeg, -31.11, 0.01, "phase exercise blood->muscle Gamma phase recomputed");
ok(Number.isNaN(sameMed.gammaPhaseDeg), "phase exercise same-medium Gamma phase undefined both nodes");
ok(/178\.29/.test(phaseExDoc) && /31\.11/.test(phaseExDoc) && /never a dose/.test(phaseExDoc)
  && /math\.nan/.test(phaseExDoc), "phase exercise printed values + honesty gate present");

// 34 Advance 31 assessment: Gamma/eta phase direction and convention
const phaseAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-phase.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(phaseAssessDoc), "phase assessment attribution");
ok(/external_actions_enabled=false/.test(phaseAssessDoc), "phase assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(phaseAssessDoc), "phase assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(phaseAssessDoc), "phase assessment blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(phaseAssessDoc), "phase assessment SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(phaseAssessDoc), "phase assessment no email addresses");
ok(/assessment-phase\.md/.test(indexHtml), "console links phase assessment");
ok(/assessment-phase\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links phase assessment");
ok(/assessment-phase\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")),
  "rubric links phase assessment");
// Q1 direction: Gamma phase shifts exactly 180, tau phase only 2.46
near(fm.gammaPhaseDeg - mf.gammaPhaseDeg, 180, 1e-9, "phase assessment Gamma shift exactly 180");
near(fm.tauPhaseDeg - mf.tauPhaseDeg, 2.46, 0.01, "phase assessment tau shift only 2.46");
near(fm.gammaMagnitude, mf.gammaMagnitude, 1e-12, "phase assessment |Gamma| direction-symmetric");
near(fm.vswr, mf.vswr, 1e-12, "phase assessment VSWR direction-symmetric");
// Q2 eta ordering by loss tangent, dropped half doubles
ok(bm.eta1.phaseDeg > sm.eta1.phaseDeg && sm.eta1.phaseDeg > mb.eta2.phaseDeg
  && mb.eta2.phaseDeg > fm.eta2.phaseDeg && fm.eta2.phaseDeg > fm.eta1.phaseDeg,
  "phase assessment eta ranking by loss tangent");
near(2 * bm.eta1.phaseDeg, 17.76, 0.02, "phase assessment dropped half doubles blood eta phase");
near(2 * fm.eta1.phaseDeg, 8.70, 0.02, "phase assessment dropped half doubles fat eta phase");
// Q3 opposite convention negates phases, magnitudes unchanged, never averaged
near(-fm.gammaPhaseDeg, -178.29, 0.01, "phase assessment conjugate fat->muscle Gamma phase");
near(-fm.eta2.phaseDeg, -6.81, 0.01, "phase assessment conjugate muscle eta phase");
near(-bm.gammaPhaseDeg, 31.11, 0.01, "phase assessment conjugate blood->muscle Gamma phase");
near((fm.gammaPhaseDeg + -fm.gammaPhaseDeg) / 2, 0, 1e-12,
  "phase assessment averaging conventions fabricates 0");
// Q4 departures from 0/180 and same-medium undefined phase
near(180 - fm.gammaPhaseDeg, 1.71, 0.01, "phase assessment fat->muscle departure 1.71");
near(Math.abs(bm.gammaPhaseDeg), 31.11, 0.01, "phase assessment blood->muscle departure 31.11");
ok(Number.isNaN(sameMed.gammaPhaseDeg), "phase assessment same-medium Gamma phase undefined");
near(sameMed.tauPhaseDeg, 0, 1e-12, "phase assessment same-medium tau phase 0 real");
ok(/178\.29/.test(phaseAssessDoc) && /31\.11/.test(phaseAssessDoc) && /never a dose/.test(phaseAssessDoc)
  && /undefined/.test(phaseAssessDoc), "phase assessment printed values + honesty gate present");

// 35 Advance 32 troubleshooting: Gamma/eta phase error signatures
const phaseTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-phase.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(phaseTroubleDoc), "phase troubleshooting attribution");
ok(/external_actions_enabled=false/.test(phaseTroubleDoc), "phase troubleshooting external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(phaseTroubleDoc), "phase troubleshooting live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(phaseTroubleDoc), "phase troubleshooting blood 5.8 UNAVAILABLE");
ok(/not a\s+measurement, not compliance/.test(phaseTroubleDoc), "phase troubleshooting SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(phaseTroubleDoc), "phase troubleshooting no email addresses");
ok(/troubleshooting-phase\.md/.test(indexHtml), "console links phase troubleshooting");
ok(/troubleshooting-phase\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links phase troubleshooting");
ok(/troubleshooting-phase\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")),
  "troubleshooting table links phase case");
// atan loses quadrant II: fat->muscle -1.71 = reverse phase; hides when Re Gamma > 0
near(Math.atan(fm.gammaImag / fm.gammaReal) * 180 / Math.PI, -1.71, 0.01,
  "phase trouble atan fat->muscle loses quadrant");
near(Math.atan(fm.gammaImag / fm.gammaReal) * 180 / Math.PI, mf.gammaPhaseDeg, 1e-9,
  "phase trouble atan value equals reverse-direction phase");
near(Math.atan(bm.gammaImag / bm.gammaReal) * 180 / Math.PI, bm.gammaPhaseDeg, 1e-9,
  "phase trouble atan hides when Re Gamma positive blood->muscle");
// magnitude-only eta: exact 180/0, errors 1.71 and 31.11
const magGammaFm = (fm.eta2.magnitudeOhm - fm.eta1.magnitudeOhm) / (fm.eta2.magnitudeOhm + fm.eta1.magnitudeOhm);
const magGammaBm = (bm.eta2.magnitudeOhm - bm.eta1.magnitudeOhm) / (bm.eta2.magnitudeOhm + bm.eta1.magnitudeOhm);
ok(magGammaFm < 0 && magGammaBm > 0, "phase trouble magnitude-only Gamma purely real sign");
near(180 - fm.gammaPhaseDeg, 1.71, 0.01, "phase trouble magnitude-only fat->muscle error 1.71");
near(Math.abs(bm.gammaPhaseDeg - 0), 31.11, 0.01, "phase trouble magnitude-only blood->muscle error 31.11");
// dropped half doubles eta phase: fat 8.69, muscle 13.62, blood 17.75
near(2 * fm.eta1.phaseDeg, 8.69, 0.01, "phase trouble dropped half fat eta 8.69");
near(2 * fm.eta2.phaseDeg, 13.62, 0.01, "phase trouble dropped half muscle eta 13.62");
near(2 * bm.eta1.phaseDeg, 17.75, 0.01, "phase trouble dropped half blood eta 17.75");
// radians reported as degrees: 3.112, -0.543, 0.119
near(fm.gammaPhaseDeg * Math.PI / 180, 3.112, 0.001, "phase trouble fat->muscle radians 3.112");
near(bm.gammaPhaseDeg * Math.PI / 180, -0.543, 0.001, "phase trouble blood->muscle radians -0.543");
near(fm.eta2.phaseDeg * Math.PI / 180, 0.119, 0.001, "phase trouble muscle eta radians 0.119");
// opposite convention negates; averaging fabricates 0; eta phase >= 0 in e^(jwt)
near(-fm.gammaPhaseDeg, -178.29, 0.01, "phase trouble conjugate Gamma phase -178.29");
near((fm.gammaPhaseDeg + -fm.gammaPhaseDeg) / 2, 0, 1e-12, "phase trouble averaging conventions fabricates 0");
ok(fm.eta1.phaseDeg >= 0 && fm.eta2.phaseDeg >= 0 && bm.eta1.phaseDeg >= 0,
  "phase trouble passive eta phase non-negative in e^(jwt)");
// unwrapped reversal 358.29 = -1.71 modulo 360
near(fm.gammaPhaseDeg + 180, 358.29, 0.01, "phase trouble unwrapped reversal 358.29");
near(fm.gammaPhaseDeg + 180 - 360, mf.gammaPhaseDeg, 1e-9, "phase trouble wrapped reversal equals -1.71");
// tau phase does not shift 180: assumed -178.13 vs correct -0.59
near(fm.tauPhaseDeg - 180, -178.13, 0.01, "phase trouble assumed tau shift -178.13");
near(mf.tauPhaseDeg, -0.59, 0.01, "phase trouble correct reverse tau phase -0.59");
// Gamma = 0 phase undefined, tau phase 0 real; magnitudes unmoved by phase errors
ok(Number.isNaN(sameMed.gammaPhaseDeg), "phase trouble same-medium Gamma phase undefined not 0");
near(sameMed.tauPhaseDeg, 0, 1e-12, "phase trouble same-medium tau phase 0 real");
near(fm.gammaMagnitude, 0.5226, 0.0001, "phase trouble |Gamma| unmoved 0.5226");
near(fm.vswr, 3.190, 0.001, "phase trouble VSWR unmoved 3.190");
near(fm.returnLossDb, 5.64, 0.01, "phase trouble return loss unmoved 5.64");
ok(/178\.29/.test(phaseTroubleDoc) && /31\.11/.test(phaseTroubleDoc) && /never a dose/.test(phaseTroubleDoc)
  && /undefined/.test(phaseTroubleDoc), "phase troubleshooting printed values + honesty gate present");

// 36 Advance 33 CoCalc Exercise L: grade Gamma/eta phase signatures
const phaseGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-phase-grading.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(phaseGradeDoc), "phase grading attribution");
ok(/external_actions_enabled=false/.test(phaseGradeDoc), "phase grading external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(phaseGradeDoc), "phase grading live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(phaseGradeDoc), "phase grading blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance, and never a dose/.test(phaseGradeDoc), "phase grading SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(phaseGradeDoc), "phase grading no email addresses");
ok(/cocalc-exercise-phase-grading\.md/.test(indexHtml), "console links phase grading");
ok(/cocalc-exercise-phase-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links phase grading");
ok(/cocalc-exercise-phase-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")),
  "CoCalc exercises list links phase grading");
// CORRECT triple from the cited fat->muscle points
near(fm.gammaPhaseDeg, 178.29, 0.01, "phase grade CORRECT Gamma phase 178.29");
near(fm.eta1.phaseDeg, 4.35, 0.01, "phase grade CORRECT eta1 fat 4.35");
near(fm.eta2.phaseDeg, 6.81, 0.01, "phase grade CORRECT eta2 muscle 6.81");
// quadrant loss and direction flip share Gamma phase -1.71; eta order separates them
near(Math.atan(fm.gammaImag / fm.gammaReal) * 180 / Math.PI, -1.71, 0.01,
  "phase grade quadrant-loss Gamma phase -1.71");
near(mf.gammaPhaseDeg, -1.71, 0.01, "phase grade direction-flipped Gamma phase -1.71");
near(mf.eta1.phaseDeg, fm.eta2.phaseDeg, 1e-12, "phase grade flipped eta1 is muscle 6.81");
near(mf.eta2.phaseDeg, fm.eta1.phaseDeg, 1e-12, "phase grade flipped eta2 is fat 4.35");
ok(Math.abs(fm.eta1.phaseDeg - mf.eta1.phaseDeg) > 0.10,
  "phase grade eta order separates quadrant loss from direction flip beyond tolerance");
// magnitude-only / lossless share (180, 0, 0); Gamma-only window past 0.86 would merge toward CORRECT
near(180 - fm.gammaPhaseDeg, 1.71, 0.01, "phase grade magnitude-only Gamma error 1.71");
ok((180 - fm.gammaPhaseDeg) / 2 < 0.86 && (180 - fm.gammaPhaseDeg) / 2 > 0.10,
  "phase grade 0.10 window keeps CORRECT and magnitude-only apart");
// dropped half doubles eta only
near(2 * fm.eta1.phaseDeg, 8.69, 0.01, "phase grade dropped-half eta1 8.69");
near(2 * fm.eta2.phaseDeg, 13.62, 0.01, "phase grade dropped-half eta2 13.62");
// radians as degrees
near(fm.gammaPhaseDeg * Math.PI / 180, 3.112, 0.001, "phase grade radians Gamma 3.112");
near(fm.eta1.phaseDeg * Math.PI / 180, 0.076, 0.001, "phase grade radians eta1 0.076");
near(fm.eta2.phaseDeg * Math.PI / 180, 0.119, 0.001, "phase grade radians eta2 0.119");
// opposite convention negates all three; averaging fabricates (0,0,0)
near(-fm.gammaPhaseDeg, -178.29, 0.01, "phase grade negated Gamma -178.29");
near(-fm.eta1.phaseDeg, -4.35, 0.01, "phase grade negated eta1 -4.35");
near((fm.gammaPhaseDeg + -fm.gammaPhaseDeg) / 2, 0, 1e-12,
  "phase grade averaged conventions fabricate 0");
// unwrapped -181.71 is the same angle outside (-180, 180]
near(fm.gammaPhaseDeg - 360, -181.71, 0.01, "phase grade unwrapped Gamma -181.71");
near(fm.gammaPhaseDeg - 360 + 360, fm.gammaPhaseDeg, 1e-12,
  "phase grade unwrapped wraps back to CORRECT");
// tau phase filed as Gamma phase
near(fm.tauPhaseDeg, 1.87, 0.01, "phase grade tau phase 1.87");
ok(Math.abs(fm.tauPhaseDeg - mf.gammaPhaseDeg) > 0.10,
  "phase grade tau-as-Gamma distinct from quadrant loss beyond tolerance");
// averaged CORRECT/magnitude-only triple stays between signatures
near((fm.gammaPhaseDeg + 180) / 2, 179.14, 0.01, "phase grade averaged Gamma 179.14");
near(fm.eta1.phaseDeg / 2, 2.17, 0.01, "phase grade averaged eta1 2.17");
near(fm.eta2.phaseDeg / 2, 3.40, 0.01, "phase grade averaged eta2 3.40");
// same-medium Gamma phase undefined, never the fabricated 0
ok(Number.isNaN(sameMed.gammaPhaseDeg), "phase grade same-medium Gamma phase undefined not 0");
ok(/178\.29/.test(phaseGradeDoc) && /QUADRANT_LOSS_ATAN/.test(phaseGradeDoc)
  && /DIRECTION_FLIPPED/.test(phaseGradeDoc) && /never a dose/.test(phaseGradeDoc),
  "phase grading printed signatures + honesty gate present");

// 37 Advance 34 assessment: Exercise L UNKNOWN cases
const phaseUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-phase-unknown-cases.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(phaseUnknownDoc), "phase UNKNOWN attribution");
ok(/external_actions_enabled=false/.test(phaseUnknownDoc), "phase UNKNOWN external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(phaseUnknownDoc), "phase UNKNOWN live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(phaseUnknownDoc), "phase UNKNOWN blood 5.8 UNAVAILABLE");
ok(/not a measurement, not compliance, and never a dose/.test(phaseUnknownDoc), "phase UNKNOWN SAR labelled estimate");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(phaseUnknownDoc), "phase UNKNOWN no email addresses");
ok(/assessment-phase-unknown-cases\.md/.test(indexHtml), "console links phase UNKNOWN");
ok(/assessment-phase-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links phase UNKNOWN");
ok(/assessment-phase-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")),
  "rubric links phase UNKNOWN");
// rounding triple within +-0.10 deg of CORRECT on every field
ok(Math.abs(178.3 - fm.gammaPhaseDeg) <= 0.10, "phase UNKNOWN rounding Gamma within tol");
ok(Math.abs(4.4 - fm.eta1.phaseDeg) <= 0.10, "phase UNKNOWN rounding eta1 within tol");
ok(Math.abs(6.8 - fm.eta2.phaseDeg) <= 0.10, "phase UNKNOWN rounding eta2 within tol");
// mixed: quadrant-loss Gamma with dropped-half eta matches no signature
near(Math.atan(fm.gammaImag / fm.gammaReal) * 180 / Math.PI, -1.71, 0.01,
  "phase UNKNOWN mixed Gamma is quadrant-loss -1.71");
near(2 * fm.eta1.phaseDeg, 8.69, 0.01, "phase UNKNOWN mixed eta1 dropped-half 8.69");
near(2 * fm.eta2.phaseDeg, 13.62, 0.01, "phase UNKNOWN mixed eta2 dropped-half 13.62");
ok(Math.abs(-1.71 - fm.gammaPhaseDeg) > 0.10, "phase UNKNOWN mixed Gamma outside CORRECT tol");
// convention average fabricates (0,0,0), far from every signature
near((fm.gammaPhaseDeg + -fm.gammaPhaseDeg) / 2, 0, 1e-12,
  "phase UNKNOWN averaged conventions fabricate 0");
ok(Math.abs(0 - fm.gammaPhaseDeg) > 0.10 && Math.abs(0 - 180) > 0.10,
  "phase UNKNOWN averaged 0 far from CORRECT and magnitude-only");
// magnitude-only (180,0,0): widening to +-7 merges into CORRECT, +-0.10 keeps apart
near(180 - fm.gammaPhaseDeg, 1.71, 0.01, "phase UNKNOWN magnitude-only Gamma diff 1.71");
ok(1.71 > 0.10 && fm.eta1.phaseDeg > 0.10 && fm.eta2.phaseDeg > 0.10,
  "phase UNKNOWN magnitude-only outside +-0.10 on every field");
ok(1.71 <= 7.00 && fm.eta1.phaseDeg <= 7.00 && fm.eta2.phaseDeg <= 7.00,
  "phase UNKNOWN widened +-7 would merge magnitude-only into CORRECT");
ok(/UNKNOWN_LOG_BOTH_INPUT_SETS/.test(phaseUnknownDoc)
  && /MAGNITUDE_ONLY_OR_LOSSLESS_ETA/.test(phaseUnknownDoc)
  && /never a dose/.test(phaseUnknownDoc),
  "phase UNKNOWN printed grades + honesty gate present");


// 38 Advance 35: phase constant beta + phase velocity from cited points
const betaDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "phase-constant-velocity.md"), "utf8");
ok(/ERIK IVAN RIVERA/.test(betaDoc), "beta/vp attribution");
ok(/external_actions_enabled=false/.test(betaDoc), "beta/vp external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(betaDoc), "beta/vp live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(betaDoc), "beta/vp blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(betaDoc), "beta/vp never a dose");
ok(/Group velocity is UNAVAILABLE/.test(betaDoc), "beta/vp group velocity UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(betaDoc), "beta/vp no email addresses");
ok(/phase-constant-velocity\.md/.test(indexHtml), "console links beta/vp");
ok(/phase-constant-velocity\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")),
  "README links beta/vp");
// cited 2.45 GHz points (Moqadam & Kazemi 2023 Table 2): beta, lambda, vp
const beta245 = [
  ["blood", 58.2, 2.54, 396.60, 15.84, 38.81, 0.1295, 7.724, 22.72],
  ["muscle", 52.7, 1.74, 375.45, 16.74, 41.00, 0.1368, 7.312, 21.51],
  ["skin-dry", 38, 1.46, 319.60, 19.66, 48.17, 0.1607, 6.224, 18.31],
  ["bone-cortical", 11.4, 0.39, 174.71, 35.96, 88.11, 0.2939, 3.402, 10.01],
  ["fat-not-infiltrated", 5.28, 0.11, 118.33, 53.10, 130.09, 0.4339, 2.304, 6.78]
];
const betaCalc = {};
beta245.forEach(([id, eps, sigma, beta, lamMm, vpMm, vpC, slow, degMm]) => {
  const c = calculate({ frequencyHz: 2.45e9, relativePermittivity: eps, conductivity: sigma });
  betaCalc[id] = c;
  near(c.phaseConstantRadPerM, beta, 0.01, `beta ${id} 2.45 GHz`);
  near(c.wavelengthInMediumM * 1000, lamMm, 0.01, `lambda ${id} 2.45 GHz`);
  near(c.phaseVelocityMPerS / 1e6, vpMm, 0.01, `vp ${id} 2.45 GHz`);
  near(c.phaseVelocityMPerS / C0, vpC, 0.0001, `vp/c ${id} 2.45 GHz`);
  near(c.slowingFactor, slow, 0.001, `slowing factor ${id} 2.45 GHz`);
  near(c.phaseAdvanceDegPerMm, degMm, 0.01, `phase advance ${id} 2.45 GHz`);
  ok(c.phaseVelocityMPerS < C0, `vp below c ${id}`);
  // identities: beta^2-alpha^2 = k0^2 eps', 2 alpha beta = k0^2 eps''
  const k0 = 2 * Math.PI * 2.45e9 / C0;
  near(c.phaseConstantRadPerM ** 2 - c.attenuationNpPerM ** 2, k0 * k0 * eps, 0.01,
    `beta identity ${id}`);
  near(2 * c.attenuationNpPerM * c.phaseConstantRadPerM,
    k0 * k0 * c.relativePermittivityDoublePrime, 0.01, `alpha-beta identity ${id}`);
  near(c.phaseVelocityMPerS, 2.45e9 * c.wavelengthInMediumM, 1, `vp = f lambda ${id}`);
});
// beta ordering and exact vp reversal
ok(betaCalc.blood.phaseConstantRadPerM > betaCalc.muscle.phaseConstantRadPerM
  && betaCalc.muscle.phaseConstantRadPerM > betaCalc["skin-dry"].phaseConstantRadPerM
  && betaCalc["skin-dry"].phaseConstantRadPerM > betaCalc["bone-cortical"].phaseConstantRadPerM
  && betaCalc["bone-cortical"].phaseConstantRadPerM > betaCalc["fat-not-infiltrated"].phaseConstantRadPerM,
  "beta ordering blood>muscle>skin>bone>fat");
near(betaCalc["fat-not-infiltrated"].phaseVelocityMPerS
  / betaCalc.blood.phaseVelocityMPerS, 3.35, 0.01, "vp fat/blood spread 3.35x");
// lossless shortcut under-reports beta, ordering by loss tangent
const k0245 = 2 * Math.PI * 2.45e9 / C0;
near(k0245 * Math.sqrt(52.7), 372.76, 0.01, "lossless beta muscle 372.76 near-miss");
near((betaCalc.muscle.phaseConstantRadPerM - k0245 * Math.sqrt(52.7))
  / betaCalc.muscle.phaseConstantRadPerM * 100, 0.72, 0.01, "lossless beta muscle -0.72%");
near((betaCalc.blood.phaseConstantRadPerM - k0245 * Math.sqrt(58.2))
  / betaCalc.blood.phaseConstantRadPerM * 100, 1.23, 0.01, "lossless beta blood -1.23%");
near((betaCalc["fat-not-infiltrated"].phaseConstantRadPerM - k0245 * Math.sqrt(5.28))
  / betaCalc["fat-not-infiltrated"].phaseConstantRadPerM * 100, 0.29, 0.01,
  "lossless beta fat -0.29%");
// gross shortcuts: missing square root, alpha filed as beta
near(k0245 * 52.7, 2706.05, 0.01, "beta k0 eps' muscle 2706.05 gross error");
near(C0 / 52.7 / 1e6, 5.69, 0.01, "vp c/eps' muscle 5.69 gross error");
ok(2 * Math.PI * 2.45e9 / betaCalc.muscle.attenuationNpPerM > C0,
  "alpha as beta gives vp above c, an error signature");
// muscle cited sweep: beta up, lambda down, vp slowly up, beta/f down
const muscleSweep = [[0.90, 55.03, 0.94, 141.89, 44.28, 39.85],
  [1.80, 53.55, 1.34, 278.18, 22.59, 40.66],
  [2.45, 52.7, 1.74, 375.45, 16.74, 41.00],
  [3.00, 52.06, 2.14, 457.04, 13.75, 41.24],
  [5.80, 48.485, 4.962, 856.76, 7.33, 42.54]];
let prevBeta = 0, prevVp = 0, prevBetaPerF = Infinity;
muscleSweep.forEach(([ghz, eps, sigma, beta, lamMm, vpMm]) => {
  const c = calculate({ frequencyHz: ghz * 1e9, relativePermittivity: eps, conductivity: sigma });
  near(c.phaseConstantRadPerM, beta, 0.01, `muscle beta ${ghz} GHz`);
  near(c.wavelengthInMediumM * 1000, lamMm, 0.01, `muscle lambda ${ghz} GHz`);
  near(c.phaseVelocityMPerS / 1e6, vpMm, 0.01, `muscle vp ${ghz} GHz`);
  ok(c.phaseConstantRadPerM > prevBeta && c.phaseVelocityMPerS > prevVp,
    `muscle beta and vp rise ${ghz} GHz`);
  ok(c.phaseConstantRadPerM / ghz < prevBetaPerF, `muscle beta/f falls ${ghz} GHz`);
  prevBeta = c.phaseConstantRadPerM; prevVp = c.phaseVelocityMPerS;
  prevBetaPerF = c.phaseConstantRadPerM / ghz;
});
ok(/396\.60/.test(betaDoc) && /0\.4339c/.test(betaDoc) && /343\.41/.test(betaDoc),
  "beta/vp printed values present");

// Advance 36: Exercise M doc + Python second node for beta/vp
const betaExDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-beta-velocity.md"), "utf8");
const pySrc = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/Exercise M/.test(betaExDoc) && /Advance 36/.test(betaExDoc), "exercise M doc titled");
ok(/ERIK IVAN RIVERA/.test(betaExDoc), "exercise M attribution");
ok(/external_actions_enabled=false/.test(betaExDoc), "exercise M external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(betaExDoc), "exercise M live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(betaExDoc), "exercise M blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(betaExDoc), "exercise M never a dose");
ok(/Group velocity is UNAVAILABLE/.test(betaExDoc), "exercise M group velocity UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(betaExDoc), "exercise M no email addresses");
ok(/375\.45/.test(betaExDoc) && /41\.00/.test(betaExDoc) && /343\.41/.test(betaExDoc), "exercise M printed values");
ok(/cocalc-exercise-beta-velocity\.md/.test(indexHtml), "console links exercise M");
ok(/cocalc-exercise-beta-velocity\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise M");
ok(/cocalc-exercise-beta-velocity\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise M");
["phase_constant_rad_per_m", "phase_velocity_m_per_s", "slowing_factor", "phase_advance_deg_per_mm"].forEach((k) => {
  ok(pySrc.includes(k), `python calculate returns ${k}`);
});
ok(/exercise M beta\/vp self-check PASS/.test(pySrc), "python exercise M self-check present");

// Advance 37: assessment beta / phase-velocity ordering
const betaAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-beta-velocity.md"), "utf8");
ok(/Advance 37/.test(betaAssessDoc), "beta assessment titled");
ok(/ERIK IVAN RIVERA/.test(betaAssessDoc), "beta assessment attribution");
ok(/external_actions_enabled=false/.test(betaAssessDoc), "beta assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(betaAssessDoc), "beta assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(betaAssessDoc), "beta assessment blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(betaAssessDoc), "beta assessment never a dose");
ok(/Group velocity is UNAVAILABLE|group velocity is UNAVAILABLE/.test(betaAssessDoc), "beta assessment group velocity UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(betaAssessDoc), "beta assessment no email addresses");
ok(/assessment-beta-velocity\.md/.test(indexHtml), "console links beta assessment");
ok(/assessment-beta-velocity\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links beta assessment");
ok(/assessment-beta-velocity\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links beta assessment");
// exact reversal: beta ratio blood/fat equals vp ratio fat/blood
near(betaCalc.blood.phaseConstantRadPerM / betaCalc["fat-not-infiltrated"].phaseConstantRadPerM,
  3.3516, 0.0001, "beta blood/fat ratio 3.3516");
near(betaCalc["fat-not-infiltrated"].phaseVelocityMPerS / betaCalc.blood.phaseVelocityMPerS,
  3.3516, 0.0001, "vp fat/blood ratio 3.3516");
// alpha near-tie muscle/skin is not a beta near-tie
near(betaCalc.muscle.attenuationNpPerM / betaCalc["skin-dry"].attenuationNpPerM,
  1.0145, 0.0001, "alpha muscle/skin ratio 1.0145 near-tie");
near(betaCalc.muscle.phaseConstantRadPerM / betaCalc["skin-dry"].phaseConstantRadPerM,
  1.1747, 0.0001, "beta muscle/skin ratio 1.1747");
// lossless vp near-miss and alpha-as-beta gross error size
near(C0 / Math.sqrt(52.7) / 1e6, 41.30, 0.01, "lossless vp muscle 41.30 near-miss");
near((2 * Math.PI * 2.45e9 / betaCalc.muscle.attenuationNpPerM) / C0,
  1.1455, 0.0001, "alpha-as-beta vp 1.1455c gross error");
// muscle sweep beta ratio below frequency ratio; vp rise
const m09 = calculate({ frequencyHz: 0.90e9, relativePermittivity: 55.03, conductivity: 0.94 });
const m58 = calculate({ frequencyHz: 5.80e9, relativePermittivity: 48.485, conductivity: 4.962 });
near(m58.phaseConstantRadPerM / m09.phaseConstantRadPerM, 6.038, 0.001, "muscle beta sweep ratio 6.038");
ok(m58.phaseConstantRadPerM / m09.phaseConstantRadPerM < 5.80 / 0.90,
  "muscle beta ratio below frequency ratio 6.444");
near((m58.phaseVelocityMPerS / m09.phaseVelocityMPerS - 1) * 100, 6.73, 0.01,
  "muscle vp sweep rise 6.73%");
near(m09.phaseConstantRadPerM / 0.90, 157.66, 0.01, "muscle beta/f 0.90 GHz");
near(m58.phaseConstantRadPerM / 5.80, 147.72, 0.01, "muscle beta/f 5.80 GHz");
ok(/3\.3516/.test(betaAssessDoc) && /1\.1747/.test(betaAssessDoc) && /6\.038/.test(betaAssessDoc),
  "beta assessment printed ratios present");


// Advance 38: troubleshooting beta / phase-velocity signatures (muscle 2.45 GHz)
const betaTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-beta-velocity.md"), "utf8");
ok(/Advance 38/.test(betaTroubleDoc), "beta troubleshooting titled");
ok(/ERIK IVAN RIVERA/.test(betaTroubleDoc), "beta troubleshooting attribution");
ok(/external_actions_enabled=false/.test(betaTroubleDoc), "beta troubleshooting external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(betaTroubleDoc), "beta troubleshooting live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(betaTroubleDoc), "beta troubleshooting blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(betaTroubleDoc), "beta troubleshooting never a dose");
ok(/Group velocity is UNAVAILABLE|group velocity is UNAVAILABLE/.test(betaTroubleDoc), "beta troubleshooting group velocity UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(betaTroubleDoc), "beta troubleshooting no email addresses");
ok(/troubleshooting-beta-velocity\.md/.test(indexHtml), "console links beta troubleshooting");
ok(/troubleshooting-beta-velocity\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links beta troubleshooting");
ok(/troubleshooting-beta-velocity\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")), "troubleshooting table links beta case");
const mBeta = betaCalc.muscle, w245 = 2 * Math.PI * 2.45e9, k0245b = w245 / C0;
const epsPpM = mBeta.relativePermittivityDoublePrime;
// alpha-as-beta and lossless / magnitude bracket around correct beta
near(w245 / mBeta.attenuationNpPerM / 1e6, 343.41, 0.01, "alpha-as-beta vp 343.41");
near(k0245b * Math.sqrt(52.7), 372.76, 0.01, "lossless beta 372.76 below correct");
near(k0245b * Math.sqrt(Math.hypot(52.7, epsPpM)), 378.11, 0.01, "magnitude beta 378.11 above correct");
ok(k0245b * Math.sqrt(52.7) < mBeta.phaseConstantRadPerM
  && mBeta.phaseConstantRadPerM < k0245b * Math.sqrt(Math.hypot(52.7, epsPpM)),
  "correct beta bracketed by lossless and magnitude near-misses");
near(w245 / (k0245b * Math.sqrt(Math.hypot(52.7, epsPpM))) / 1e6, 40.71, 0.01, "magnitude vp 40.71");
// dropped root / wrong permittivity under root
near(k0245b * 52.7, 2706.05, 0.01, "k0 eps prime no sqrt 2706.05");
near(w245 / (k0245b * 52.7) / 1e6, 5.69, 0.01, "no-sqrt vp 5.69");
near(k0245b * Math.sqrt(epsPpM), 183.46, 0.01, "k0 sqrt eps double prime 183.46");
near(w245 / (k0245b * Math.sqrt(epsPpM)) / 1e6, 83.91, 0.01, "sqrt eps double prime vp 83.91");
// dropped 2pi and free-space k0
near(1 / mBeta.wavelengthInMediumM, 59.75, 0.01, "one over lambda 59.75");
near(w245 / (1 / mBeta.wavelengthInMediumM) / 1e6, 257.62, 0.01, "one-over-lambda vp 257.62");
near(2.45e9 / mBeta.phaseConstantRadPerM / 1e6, 6.53, 0.01, "f over beta vp 6.53 missing 2pi");
near(k0245b, 51.35, 0.01, "free-space k0 51.35");
near(w245 / k0245b, C0, 1, "k0 as beta gives vp exactly c");
// deg/mm filed as rad/m and beta in degrees
near(mBeta.phaseAdvanceDegPerMm, 21.51, 0.01, "phase advance 21.51 deg per mm");
near(w245 / mBeta.phaseAdvanceDegPerMm / C0, 2.387, 0.001, "deg per mm as beta vp 2.387c");
near(mBeta.phaseConstantRadPerM * 180 / Math.PI, 21511.51, 0.01, "beta in deg per m 21511.51");
near(w245 / (mBeta.phaseConstantRadPerM * 180 / Math.PI) / 1e6, 0.72, 0.01, "beta degrees vp 0.72");
// inverted slowing factor
near(C0 * mBeta.slowingFactor / 1e6, 2192.02, 0.01, "c times slowing 2192.02");
near(mBeta.slowingFactor, 7.312, 0.001, "slowing factor 7.312 dimensionless");
// wrong cited point: 3.00 GHz beta with 2.45 GHz omega
const m30 = calculate({ frequencyHz: 3.00e9, relativePermittivity: 52.06, conductivity: 2.14 });
near(m30.phaseConstantRadPerM, 457.04, 0.01, "muscle 3 GHz beta 457.04");
near(w245 / m30.phaseConstantRadPerM / 1e6, 33.68, 0.01, "mixed point vp 33.68");
near(m30.phaseVelocityMPerS / 1e6, 41.24, 0.01, "muscle 3 GHz vp 41.24 hides mix-up");
ok(/378\.11/.test(betaTroubleDoc) && /2706\.05/.test(betaTroubleDoc)
  && /715\.61/.test(betaTroubleDoc) && /33\.68/.test(betaTroubleDoc),
  "beta troubleshooting printed signatures present");

// Advance 39: CoCalc Exercise N grading beta / phase-velocity signatures
const betaGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-beta-grading.md"), "utf8");
ok(/Exercise N/.test(betaGradeDoc) && /Advance 39/.test(betaGradeDoc), "exercise N doc titled");
ok(/ERIK IVAN RIVERA/.test(betaGradeDoc), "exercise N attribution");
ok(/external_actions_enabled=false/.test(betaGradeDoc), "exercise N external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(betaGradeDoc), "exercise N live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(betaGradeDoc), "exercise N blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(betaGradeDoc), "exercise N never a dose");
ok(/Group velocity is\s+UNAVAILABLE/.test(betaGradeDoc), "exercise N group velocity UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(betaGradeDoc), "exercise N no email addresses");
ok(/cocalc-exercise-beta-grading\.md/.test(indexHtml), "console links exercise N");
ok(/cocalc-exercise-beta-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise N");
ok(/cocalc-exercise-beta-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise N");
ok(/def grade_beta/.test(pySrc) && /BETA_SIGNATURES/.test(pySrc), "python grade_beta present");
ok(/exercise N beta grading self-check PASS/.test(pySrc), "python exercise N self-check present");
// signature slowing factors recomputed as c/vp from the cited point
near(C0 / (w245 / mBeta.attenuationNpPerM), 0.873, 0.001, "alpha-as-beta slowing 0.873");
near(C0 / (C0 / Math.sqrt(52.7)), 7.259, 0.001, "lossless slowing 7.259");
near(Math.sqrt(Math.hypot(52.7, epsPpM)), 7.364, 0.001, "magnitude slowing 7.364");
near(C0 / (w245 / (k0245b * 52.7)), 52.700, 0.001, "no-sqrt slowing is eps prime 52.700");
near(Math.sqrt(epsPpM), 3.573, 0.001, "sqrt eps double prime slowing 3.573");
near(C0 / (w245 / (1 / mBeta.wavelengthInMediumM)), 1.164, 0.001, "one-over-lambda slowing 1.164");
near(C0 / (w245 / mBeta.phaseAdvanceDegPerMm), 0.419, 0.001, "deg-per-mm slowing 0.419");
near(C0 / (w245 / (mBeta.phaseConstantRadPerM * 180 / Math.PI)), 418.934, 0.001, "beta-in-degrees slowing 418.934");
near(C0 / (2.45e9 / mBeta.phaseConstantRadPerM), 45.941, 0.001, "missing-2pi slowing 45.941");
near(C0 / (w245 / m30.phaseConstantRadPerM), 8.901, 0.001, "wrong-point slowing 8.901");
// tolerance windows stay far below the lossless/magnitude bracket gaps
ok(mBeta.phaseConstantRadPerM - k0245b * Math.sqrt(52.7) > 2 * 0.50,
  "beta window does not merge lossless into correct");
ok(k0245b * Math.sqrt(Math.hypot(52.7, epsPpM)) - mBeta.phaseConstantRadPerM > 2 * 0.50,
  "beta window does not merge magnitude into correct");
ok(/375\.45/.test(betaGradeDoc) && /21511\.51/.test(betaGradeDoc)
  && /2192\.02/.test(betaGradeDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(betaGradeDoc),
  "exercise N printed signatures present");


// Advance 40: assessment Exercise N UNKNOWN cases
const betaUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-beta-unknown-cases.md"), "utf8");
ok(/Advance 40/.test(betaUnknownDoc) && /Exercise N UNKNOWN/.test(betaUnknownDoc), "beta unknown assessment titled");
ok(/ERIK IVAN RIVERA/.test(betaUnknownDoc), "beta unknown attribution");
ok(/external_actions_enabled=false/.test(betaUnknownDoc), "beta unknown external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(betaUnknownDoc), "beta unknown live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(betaUnknownDoc), "beta unknown blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(betaUnknownDoc), "beta unknown never a dose");
ok(/Group velocity is UNAVAILABLE/.test(betaUnknownDoc), "beta unknown group velocity UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(betaUnknownDoc), "beta unknown no email addresses");
ok(/assessment-beta-unknown-cases\.md/.test(indexHtml), "console links beta unknown assessment");
ok(/assessment-beta-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links beta unknown assessment");
ok(/assessment-beta-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links beta unknown assessment");
// rounding triple inside every window; mixed/averaged outside all
ok(Math.abs(375.5 - 375.45) <= 0.50 && Math.abs(41.0 - 41.00) <= 0.05
  && Math.abs(7.31 - 7.312) <= 0.010, "rounding triple within beta windows");
ok(Math.abs(44.83 - 375.45) > 0.50 && Math.abs(41.00 - 343.41) > 0.05,
  "mixed alpha-beta/correct-vp matches no signature");
near((375.45 + 372.76) / 2, 374.11, 0.01, "averaged beta 374.11");
ok(Math.abs(374.11 - 375.45) > 0.50 && Math.abs(374.11 - 372.76) > 0.50,
  "averaged beta outside both bracket windows");
// lossless diffs: outside real windows, inside the proposed widened ones
near(375.45 - 372.76, 2.69, 0.01, "lossless beta gap 2.69");
near(41.30 - 41.00, 0.30, 0.01, "lossless vp gap 0.30");
near(7.312 - 7.259, 0.053, 0.001, "lossless slowing gap 0.053");
ok(2.69 > 0.50 && 2.69 <= 3.00 && 0.30 > 0.05 && 0.30 <= 0.35
  && 0.053 > 0.010 && 0.053 <= 0.060,
  "widened windows would wrongly merge lossless into correct");
// magnitude bracket merges from the other side under the same proposal
near(378.11 - 375.45, 2.66, 0.01, "magnitude beta gap 2.66");
ok(378.11 - 375.45 <= 3.00 && 41.00 - 40.71 <= 0.35 && 7.364 - 7.312 <= 0.060,
  "widened windows would wrongly merge magnitude into correct");
ok(/374\.11/.test(betaUnknownDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(betaUnknownDoc)
  && /LOSSLESS_BETA/.test(betaUnknownDoc),
  "beta unknown printed cases present");

// Advance 41: attenuation in dB per metre / cm / mm from cited alpha
const attenDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "attenuation-db-per-metre.md"), "utf8");
ok(/Advance 41/.test(attenDoc), "attenuation doc titled");
ok(/ERIK IVAN RIVERA/.test(attenDoc), "attenuation attribution");
ok(/external_actions_enabled=false/.test(attenDoc), "attenuation external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(attenDoc), "attenuation live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(attenDoc), "attenuation blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(attenDoc), "attenuation never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(attenDoc), "attenuation no email addresses");
ok(/attenuation-db-per-metre\.md/.test(indexHtml), "console links attenuation doc");
ok(/attenuation-db-per-metre\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links attenuation doc");
// field 20log10 and power 10log10 give the identical dB rate
near(20 * Math.log10(Math.E), 8.685889638, 1e-9, "field dB factor 8.685889638");
near(10 * Math.log10(Math.E * Math.E), 8.685889638, 1e-9, "power dB factor identical");
// cited 2.45 GHz points: dB/m, dB/cm, half-power and 10 dB distances
const atten245 = {};
[["blood", 58.2, 2.54, 538.05, 5.60, 18.59], ["muscle", 52.7, 1.74, 389.35, 7.73, 25.68],
 ["skin", 38, 1.46, 383.78, 7.84, 26.06], ["bone", 11.4, 0.39, 187.54, 16.05, 53.32],
 ["fat", 5.28, 0.11, 78.10, 38.55, 128.05]].forEach(([id, eps, sig, dbm, half, ten]) => {
  const a = calculate({ frequencyHz: 2.45e9, relativePermittivity: eps, conductivity: sig });
  atten245[id] = a;
  near(a.attenuationDbPerM, dbm, 0.01, id + " dB per m");
  near(a.attenuationDbPerCm, dbm / 100, 0.001, id + " dB per cm");
  near(a.attenuationDbPerMm, dbm / 1000, 0.0001, id + " dB per mm");
  near(a.halfPowerDistanceM * 1000, half, 0.01, id + " half-power mm");
  near(a.tenDbDistanceM * 1000, ten, 0.01, id + " 10 dB mm");
  // skin depth is exactly the 8.686 dB distance; half-power is 3.0103 dB
  near(a.attenuationDbPerM * a.skinDepthM, 8.685889638, 1e-6, id + " skin depth is 8.686 dB");
  near(a.attenuationDbPerM * a.halfPowerDistanceM, 10 * Math.log10(2), 1e-9, id + " half-power is 3.0103 dB");
  ok(a.halfPowerDistanceM < a.skinDepthM && a.skinDepthM < a.tenDbDistanceM, id + " distance ordering");
});
ok(atten245.blood.attenuationDbPerM > atten245.muscle.attenuationDbPerM
  && atten245.muscle.attenuationDbPerM > atten245.skin.attenuationDbPerM
  && atten245.skin.attenuationDbPerM > atten245.bone.attenuationDbPerM
  && atten245.bone.attenuationDbPerM > atten245.fat.attenuationDbPerM, "dB ordering equals alpha ordering");
near(atten245.muscle.attenuationDbPerM / atten245.skin.attenuationDbPerM, 1.0145, 0.001, "muscle/skin dB near-tie ratio");
// model 10 mm ratios and error signatures (muscle 2.45 GHz)
near(Math.exp(-atten245.muscle.attenuationNpPerM * 0.01), 0.6387, 0.0001, "muscle field 10mm 63.87%");
near(Math.exp(-2 * atten245.muscle.attenuationNpPerM * 0.01), 0.4080, 0.0001, "muscle power 10mm 40.80%");
near(4.342944819 * atten245.muscle.attenuationNpPerM, 194.68, 0.01, "half-rate error 194.68");
near(17.371779276 * atten245.muscle.attenuationNpPerM, 778.70, 0.01, "double-rate error 778.70");
near(Math.log(2) / atten245.muscle.attenuationNpPerM * 1000, 15.46, 0.01, "half-field distance 15.46 mm");
// muscle cited sweep dB rates
[[0.9, 55.03, 0.94, 204.45], [1.8, 53.55, 1.34, 297.32], [3.0, 52.06, 2.14, 481.68],
 [5.8, 48.485, 4.962, 1151.87]].forEach(([ghz, eps, sig, dbm]) => {
  near(calculate({ frequencyHz: ghz * 1e9, relativePermittivity: eps, conductivity: sig }).attenuationDbPerM,
    dbm, 0.01, "muscle " + ghz + " GHz dB per m");
});
ok(/389\.35/.test(attenDoc) && /194\.68/.test(attenDoc) && /778\.70/.test(attenDoc)
  && /1151\.87/.test(attenDoc), "attenuation printed signatures present");

// Advance 42: CoCalc Exercise O attenuation dB in Python, second node
const attenPyDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-attenuation-db.md"), "utf8");
ok(/Advance 42/.test(attenPyDoc) && /Exercise O/.test(attenPyDoc), "exercise O titled");
ok(/ERIK IVAN RIVERA/.test(attenPyDoc), "exercise O attribution");
ok(/external_actions_enabled=false/.test(attenPyDoc), "exercise O external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(attenPyDoc), "exercise O live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(attenPyDoc), "exercise O blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(attenPyDoc), "exercise O never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(attenPyDoc), "exercise O no email addresses");
ok(/cocalc-exercise-attenuation-db\.md/.test(indexHtml), "console links exercise O");
ok(/cocalc-exercise-attenuation-db\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise O");
ok(/cocalc-exercise-attenuation-db\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise O");
ok(/attenuation_db_per_m/.test(pySrc) && /half_power_distance_m/.test(pySrc)
  && /ten_db_distance_m/.test(pySrc), "python dB fields present");
ok(/exercise O attenuation dB self-check PASS/.test(pySrc), "python exercise O self-check present");
// browser node values the Python node must match (cited 2.45 GHz)
near(atten245.muscle.attenuationDbPerCm, 3.8935, 0.0001, "muscle dB per cm 3.8935");
near(atten245.muscle.attenuationDbPerMm, 0.38935, 0.00001, "muscle dB per mm 0.38935");
near(atten245.fat.halfPowerDistanceM * 1000, 38.55, 0.01, "fat half-power 38.55 mm");
near(atten245.blood.tenDbDistanceM * 1000, 18.59, 0.01, "blood 10 dB 18.59 mm");
ok(/389\.35/.test(attenPyDoc) && /194\.68/.test(attenPyDoc)
  && /778\.70/.test(attenPyDoc) && /1151\.87/.test(attenPyDoc),
  "exercise O printed signatures present");

// Advance 43: assessment attenuation-dB ordering
const attenAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-attenuation-db.md"), "utf8");
ok(/Advance 43/.test(attenAssessDoc), "assessment attenuation titled");
ok(/ERIK IVAN RIVERA/.test(attenAssessDoc), "assessment attenuation attribution");
ok(/external_actions_enabled=false/.test(attenAssessDoc), "assessment attenuation external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(attenAssessDoc), "assessment attenuation live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(attenAssessDoc), "assessment attenuation blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(attenAssessDoc), "assessment attenuation never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(attenAssessDoc), "assessment attenuation no email addresses");
ok(/assessment-attenuation-db\.md/.test(indexHtml), "console links assessment attenuation");
ok(/assessment-attenuation-db\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links assessment attenuation");
ok(/assessment-attenuation-db\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links assessment attenuation");
near(atten245.blood.attenuationDbPerM / atten245.fat.attenuationDbPerM, 6.8895, 0.001, "blood/fat dB ratio 6.8895");
ok(atten245.fat.halfPowerDistanceM > atten245.bone.halfPowerDistanceM
  && atten245.bone.halfPowerDistanceM > atten245.skin.halfPowerDistanceM
  && atten245.skin.halfPowerDistanceM > atten245.muscle.halfPowerDistanceM
  && atten245.muscle.halfPowerDistanceM > atten245.blood.halfPowerDistanceM, "half-power ordering reverses dB ordering");
near(atten245.blood.halfPowerDistanceM * 1000, 5.59, 0.01, "blood half-power 5.59 mm");
near(atten245.muscle.halfPowerDistanceM / atten245.muscle.tenDbDistanceM, 0.30103, 0.00001, "half-power/10dB ratio 0.30103");
near(atten245.muscle.tenDbDistanceM / atten245.muscle.skinDepthM, 1.15129, 0.00001, "10dB/delta ratio 1.15129");
ok(/538\.05/.test(attenAssessDoc) && /6\.8895/.test(attenAssessDoc)
  && /194\.68/.test(attenAssessDoc) && /15\.46/.test(attenAssessDoc),
  "assessment attenuation printed signatures present");


// Advance 44: troubleshooting attenuation-dB error signatures
const attenTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-attenuation-db.md"), "utf8");
ok(/Advance 44/.test(attenTroubleDoc), "troubleshooting attenuation titled");
ok(/ERIK IVAN RIVERA/.test(attenTroubleDoc), "troubleshooting attenuation attribution");
ok(/external_actions_enabled=false/.test(attenTroubleDoc), "troubleshooting attenuation external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(attenTroubleDoc), "troubleshooting attenuation live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(attenTroubleDoc), "troubleshooting attenuation blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(attenTroubleDoc), "troubleshooting attenuation never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(attenTroubleDoc), "troubleshooting attenuation no email addresses");
ok(/troubleshooting-attenuation-db\.md/.test(indexHtml), "console links troubleshooting attenuation");
ok(/troubleshooting-attenuation-db\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links troubleshooting attenuation");
ok(/troubleshooting-attenuation-db\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")), "troubleshooting table links attenuation case");
const mAlpha = atten245.muscle.attenuationNpPerM;
near(mAlpha * Math.log(10), 103.21, 0.01, "ln10 slip 103.21");
near(8.685889638 * atten245.muscle.phaseConstantRadPerM, 3261.09, 0.01, "beta-as-alpha 3261.09");
near(8.685889638 * 1.74, 15.11, 0.01, "sigma-as-alpha 15.11");
near(3 / atten245.muscle.attenuationDbPerM * 1000, 7.71, 0.01, "3dB near-miss 7.71 mm");
near(10 / mAlpha * 1000, 223.09, 0.01, "10-over-alpha 223.09 mm");
near(1 / atten245.muscle.attenuationDbPerM * 1000, 2.57, 0.01, "1dB distance 2.57 mm");
near(Math.exp(-1) * 100, 36.79, 0.01, "field at delta 36.79%");
near(Math.exp(-2) * 100, 13.53, 0.01, "power at delta 13.53%");
ok(/103\.21/.test(attenTroubleDoc) && /3261\.09/.test(attenTroubleDoc)
  && /223\.09/.test(attenTroubleDoc) && /7\.71/.test(attenTroubleDoc),
  "troubleshooting attenuation printed signatures present");


// Advance 45: CoCalc Exercise P grading attenuation-dB signatures
const attenGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-attenuation-grading.md"), "utf8");
ok(/Advance 45/.test(attenGradeDoc) && /Exercise P/.test(attenGradeDoc), "exercise P titled");
ok(/ERIK IVAN RIVERA/.test(attenGradeDoc), "exercise P attribution");
ok(/external_actions_enabled=false/.test(attenGradeDoc), "exercise P external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(attenGradeDoc), "exercise P live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(attenGradeDoc), "exercise P blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(attenGradeDoc), "exercise P never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(attenGradeDoc), "exercise P no email addresses");
ok(/cocalc-exercise-attenuation-grading\.md/.test(indexHtml), "console links exercise P");
ok(/cocalc-exercise-attenuation-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise P");
ok(/cocalc-exercise-attenuation-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise P");
ok(/grade_attenuation/.test(pySrc) && /ATTENUATION_SIGNATURES/.test(pySrc), "python grade_attenuation present");
ok(/exercise P attenuation grading self-check PASS/.test(pySrc), "python exercise P self-check present");
// signature distances recomputed from the cited muscle point
near(3010.299957 / 194.6754, 15.46, 0.01, "half-rate half-power 15.46 mm");
near(10000 / 194.6754, 51.37, 0.01, "half-rate 10 dB 51.37 mm");
near(3010.299957 / mAlpha, 67.16, 0.01, "alpha-as-dB half-power 67.16 mm");
near(3010.299957 / (8.685889638 * 1.74), 199.18, 0.01, "sigma-as-alpha half-power 199.18 mm");
near((389.35 + 194.68) / 2, 292.02, 0.01, "averaged rate 292.02 UNKNOWN case");
ok(/3261\.09/.test(attenGradeDoc) && /THREE_DB_NEAR_MISS/.test(attenGradeDoc)
  && /292\.02/.test(attenGradeDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(attenGradeDoc),
  "exercise P printed signatures present");


// Advance 46: assessment Exercise P UNKNOWN cases
const attenUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-attenuation-unknown-cases.md"), "utf8");
ok(/Advance 46/.test(attenUnknownDoc) && /Exercise P/.test(attenUnknownDoc), "assessment attenuation UNKNOWN titled");
ok(/ERIK IVAN RIVERA/.test(attenUnknownDoc), "assessment attenuation UNKNOWN attribution");
ok(/external_actions_enabled=false/.test(attenUnknownDoc), "assessment attenuation UNKNOWN external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(attenUnknownDoc), "assessment attenuation UNKNOWN live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(attenUnknownDoc), "assessment attenuation UNKNOWN blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(attenUnknownDoc), "assessment attenuation UNKNOWN never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(attenUnknownDoc), "assessment attenuation UNKNOWN no email addresses");
ok(/assessment-attenuation-unknown-cases\.md/.test(indexHtml), "console links assessment attenuation UNKNOWN");
ok(/assessment-attenuation-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links assessment attenuation UNKNOWN");
ok(/assessment-attenuation-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links assessment attenuation UNKNOWN");
near(3 / atten245.muscle.attenuationDbPerM * 1000, 7.71, 0.01, "3 dB distance 7.71 mm near-miss");
near(atten245.muscle.halfPowerDistanceM * 1000 - 3 / atten245.muscle.attenuationDbPerM * 1000, 0.02, 0.01, "half-power minus 3dB gap 0.02 mm");
near((389.35 + 194.68) / 2, 292.02, 0.01, "averaged rate 292.02 UNKNOWN");
near((7.73 + 15.46) / 2, 11.60, 0.01, "averaged half-power 11.60 UNKNOWN");
near((25.68 + 51.37) / 2, 38.53, 0.01, "averaged 10 dB 38.53 UNKNOWN");
ok(/THREE_DB_NEAR_MISS/.test(attenUnknownDoc) && /292\.02/.test(attenUnknownDoc)
  && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(attenUnknownDoc),
  "assessment attenuation UNKNOWN printed signatures present");

// Advance 47: loss tangent tan delta, loss angle, Q
const tanDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "loss-tangent.md"), "utf8");
ok(/Advance 47/.test(tanDoc), "loss tangent titled");
ok(/ERIK IVAN RIVERA/.test(tanDoc), "loss tangent attribution");
ok(/external_actions_enabled=false/.test(tanDoc), "loss tangent external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tanDoc), "loss tangent live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tanDoc), "loss tangent blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(tanDoc), "loss tangent never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tanDoc), "loss tangent no email addresses");
ok(/loss-tangent\.md/.test(indexHtml), "console links loss tangent");
ok(/loss-tangent\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links loss tangent");
near(atten245.muscle.effectiveLossTangent, 0.2422, 0.0001, "muscle tan delta 0.2422");
near(atten245.muscle.lossAngleDeg, 13.62, 0.01, "muscle loss angle 13.62 deg");
near(atten245.muscle.qualityFactor, 4.128, 0.001, "muscle Q 4.128");
near(atten245.blood.effectiveLossTangent, 0.3202, 0.0001, "blood tan delta 0.3202");
near(atten245.fat.qualityFactor, 6.542, 0.001, "fat Q 6.542");
ok(atten245.blood.effectiveLossTangent > atten245.skin.effectiveLossTangent
  && atten245.skin.effectiveLossTangent > atten245.bone.effectiveLossTangent
  && atten245.bone.effectiveLossTangent > atten245.muscle.effectiveLossTangent
  && atten245.muscle.effectiveLossTangent > atten245.fat.effectiveLossTangent,
  "tan delta ordering blood>skin>bone>muscle>fat, not alpha ordering");
ok(atten245.fat.qualityFactor > atten245.muscle.qualityFactor
  && atten245.muscle.qualityFactor > atten245.bone.qualityFactor
  && atten245.bone.qualityFactor > atten245.skin.qualityFactor
  && atten245.skin.qualityFactor > atten245.blood.qualityFactor,
  "Q ordering reverses tan delta");
near(atten245.blood.effectiveLossTangent / atten245.fat.effectiveLossTangent, 2.0948, 0.001, "blood/fat tan ratio 2.0948");
near(atten245.skin.effectiveLossTangent / atten245.muscle.effectiveLossTangent, 1.1637, 0.001, "skin/muscle tan ratio 1.1637");
near(1.74 / 52.7, 0.0330, 0.0001, "sigma/eps slip 0.0330");
near(atten245.muscle.effectiveLossTangent * 100, 24.22, 0.01, "percent form 24.22");
const tanDouble = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 1.74, lossTangent: atten245.muscle.effectiveLossTangent, densityKgM3: 1090 });
near(tanDouble.effectiveLossTangent, 0.4845, 0.0001, "double-count tan 0.4845");
near(tanDouble.qualityFactor, 2.064, 0.001, "double-count Q 2.064");
const tanLossless = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 0, densityKgM3: 1090 });
ok(tanLossless.effectiveLossTangent === 0 && tanLossless.lossAngleDeg === 0
  && tanLossless.qualityFactor === Infinity, "lossless tan 0 angle 0 Q Infinity");
ok(/0\.3202/.test(tanDoc) && /0\.4845/.test(tanDoc) && /6\.542/.test(tanDoc),
  "loss tangent printed signatures present");

// Advance 48: CoCalc Exercise Q loss tangent in Python
const tanPyDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-loss-tangent.md"), "utf8");
ok(/Advance 48/.test(tanPyDoc) && /Exercise Q/.test(tanPyDoc), "exercise Q titled");
ok(/ERIK IVAN RIVERA/.test(tanPyDoc), "exercise Q attribution");
ok(/external_actions_enabled=false/.test(tanPyDoc), "exercise Q external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tanPyDoc), "exercise Q live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tanPyDoc), "exercise Q blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(tanPyDoc), "exercise Q never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tanPyDoc), "exercise Q no email addresses");
ok(/cocalc-exercise-loss-tangent\.md/.test(indexHtml), "console links exercise Q");
ok(/cocalc-exercise-loss-tangent\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise Q");
ok(/cocalc-exercise-loss-tangent\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise Q");
const notebookPy = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/"loss_angle_deg"/.test(notebookPy) && /"quality_factor"/.test(notebookPy), "python returns loss angle + Q");
ok(/exercise Q loss tangent self-check PASS/.test(notebookPy), "python exercise Q self-check present");
near(atten245.muscle.effectiveLossTangent * atten245.muscle.qualityFactor, 1, 1e-12, "tan delta * Q = 1");
near(Math.tan(atten245.muscle.lossAngleDeg * Math.PI / 180), atten245.muscle.effectiveLossTangent, 1e-12, "tan(loss angle) = tan delta");
ok(atten245.bone.effectiveLossTangent > atten245.muscle.effectiveLossTangent
  && atten245.bone.attenuationNpPerM < atten245.muscle.attenuationNpPerM,
  "bone beats muscle on tan delta, loses on alpha");
ok(/0\.3202/.test(tanPyDoc) && /0\.4845/.test(tanPyDoc) && /6\.542/.test(tanPyDoc),
  "exercise Q printed signatures present");


// Advance 49: assessment loss-tangent ordering
const tanAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-loss-tangent.md"), "utf8");
ok(/Advance 49/.test(tanAssessDoc), "assessment loss tangent titled");
ok(/ERIK IVAN RIVERA/.test(tanAssessDoc), "assessment loss tangent attribution");
ok(/external_actions_enabled=false/.test(tanAssessDoc), "assessment loss tangent external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tanAssessDoc), "assessment loss tangent live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tanAssessDoc), "assessment loss tangent blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(tanAssessDoc), "assessment loss tangent never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tanAssessDoc), "assessment loss tangent no email addresses");
ok(/assessment-loss-tangent\.md/.test(indexHtml), "console links assessment loss tangent");
ok(/assessment-loss-tangent\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links assessment loss tangent");
ok(/assessment-loss-tangent\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links assessment loss tangent");
near(atten245.bone.effectiveLossTangent / atten245.muscle.effectiveLossTangent, 1.0361, 0.0001, "bone/muscle tan ratio 1.0361");
near(atten245.fat.effectiveLossTangent, 0.1528, 0.0001, "fat tan delta 0.1528");
near(atten245.muscle.lossAngleDeg / 2, 6.81, 0.01, "eta phase half loss angle 6.81");
ok(atten245.bone.effectiveLossTangent > atten245.muscle.effectiveLossTangent
  && atten245.muscle.attenuationNpPerM > atten245.skin.attenuationNpPerM
  && atten245.skin.effectiveLossTangent > atten245.muscle.effectiveLossTangent,
  "tan ordering differs from alpha ordering");
ok(/0\.3202/.test(tanAssessDoc) && /1\.0361/.test(tanAssessDoc) && /2\.0948/.test(tanAssessDoc),
  "assessment loss tangent printed signatures present");


// Advance 50: troubleshooting loss-tangent error signatures
const tanTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-loss-tangent.md"), "utf8");
ok(/Advance 50/.test(tanTroubleDoc), "troubleshooting loss tangent titled");
ok(/ERIK IVAN RIVERA/.test(tanTroubleDoc), "troubleshooting loss tangent attribution");
ok(/external_actions_enabled=false/.test(tanTroubleDoc), "troubleshooting loss tangent external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tanTroubleDoc), "troubleshooting loss tangent live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tanTroubleDoc), "troubleshooting loss tangent blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(tanTroubleDoc), "troubleshooting loss tangent never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tanTroubleDoc), "troubleshooting loss tangent no email addresses");
ok(/troubleshooting-loss-tangent\.md/.test(indexHtml), "console links troubleshooting loss tangent");
ok(/troubleshooting-loss-tangent\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links troubleshooting loss tangent");
ok(/troubleshooting-loss-tangent\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")), "troubleshooting table links loss tangent case");
const tanM = atten245.muscle.effectiveLossTangent;
near(Math.sqrt(tanM), 0.4922, 0.0001, "sqrt tan delta 0.4922 vs double-count 0.4845");
near(Math.tan(atten245.muscle.lossAngleDeg / 2 * Math.PI / 180), 0.1194, 0.0001, "tan half loss angle 0.1194");
near(tanM / 2, 0.1211, 0.0001, "half tan delta 0.1211");
near(Math.sin(atten245.muscle.lossAngleDeg * Math.PI / 180), 0.2354, 0.0001, "sin delta 0.2354");
near(atten245.muscle.lossAngleDeg * Math.PI / 180, 0.2377, 0.0001, "loss angle radians 0.2377");
near(tanM * 1000, 242.24, 0.01, "GHz as MHz tan 242.24");
near(10 * Math.log10(tanM), -6.16, 0.01, "10log tan delta -6.16 dB");
near(1 / tanM, atten245.muscle.qualityFactor, 1e-12, "inverted ratio equals Q");
ok(/0\.4922/.test(tanTroubleDoc) && /0\.1194/.test(tanTroubleDoc) && /242\.24/.test(tanTroubleDoc),
  "troubleshooting loss tangent printed signatures present");

// Advance 51: CoCalc Exercise R grading loss-tangent signatures
const tanGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-loss-tangent-grading.md"), "utf8");
ok(/Advance 51/.test(tanGradeDoc) && /Exercise R/.test(tanGradeDoc), "exercise R titled");
ok(/ERIK IVAN RIVERA/.test(tanGradeDoc), "exercise R attribution");
ok(/external_actions_enabled=false/.test(tanGradeDoc), "exercise R external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tanGradeDoc), "exercise R live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tanGradeDoc), "exercise R blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(tanGradeDoc), "exercise R never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tanGradeDoc), "exercise R no email addresses");
ok(/cocalc-exercise-loss-tangent-grading\.md/.test(indexHtml), "console links exercise R");
ok(/cocalc-exercise-loss-tangent-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise R");
ok(/cocalc-exercise-loss-tangent-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise R");
ok(/grade_loss_tangent/.test(notebookPy) && /LOSS_TANGENT_SIGNATURES/.test(notebookPy), "python grade_loss_tangent present");
ok(/exercise R loss tangent grading self-check PASS/.test(notebookPy), "python exercise R self-check present");
near(Math.sqrt(tanM) - 2 * tanM, 0.0077, 0.0001, "sqrt minus double-count gap 0.0077");
near(tanM / 2 - Math.tan(atten245.muscle.lossAngleDeg / 2 * Math.PI / 180), 0.0017, 0.0001, "half pair gap 0.0017");
near((tanM + 2 * tanM) / 2, 0.3634, 0.0001, "averaged correct/double tan 0.3634 UNKNOWN");
near(Math.atan(2 * tanM) * 180 / Math.PI, 25.85, 0.01, "double-count angle 25.85 deg");
near(Math.atan(Math.sqrt(tanM)) * 180 / Math.PI, 26.21, 0.01, "sqrt tan angle 26.21 deg");
ok(/DOUBLE_COUNT/.test(tanGradeDoc) && /0\.3634/.test(tanGradeDoc)
  && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(tanGradeDoc),
  "exercise R printed signatures present");

// Advance 52: assessment Exercise R UNKNOWN cases
const tanUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-loss-tangent-unknown-cases.md"), "utf8");
ok(/Advance 52/.test(tanUnknownDoc) && /Exercise R/.test(tanUnknownDoc), "assessment loss tangent UNKNOWN titled");
ok(/ERIK IVAN RIVERA/.test(tanUnknownDoc), "assessment loss tangent UNKNOWN attribution");
ok(/external_actions_enabled=false/.test(tanUnknownDoc), "assessment loss tangent UNKNOWN external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(tanUnknownDoc), "assessment loss tangent UNKNOWN live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(tanUnknownDoc), "assessment loss tangent UNKNOWN blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(tanUnknownDoc), "assessment loss tangent UNKNOWN never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(tanUnknownDoc), "assessment loss tangent UNKNOWN no email addresses");
ok(/assessment-loss-tangent-unknown-cases\.md/.test(indexHtml), "console links assessment loss tangent UNKNOWN");
ok(/assessment-loss-tangent-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links assessment loss tangent UNKNOWN");
ok(/assessment-loss-tangent-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links assessment loss tangent UNKNOWN");
near(Math.abs(0.242 - tanM), 0.0002, 0.0001, "rounding tan diff 0.0002 within 0.0005");
near(1.74 / 52.7, 0.0330, 0.0001, "mixed sigma/eps tan 0.0330");
near((tanM + 2 * tanM) / 2 - tanM, 0.1211, 0.0001, "averaged tan 0.1211 from CORRECT");
near(Math.atan((tanM + 2 * tanM) / 2) * 180 / Math.PI, 19.97, 0.01, "averaged tan angle 19.97");
near(1 / ((tanM + 2 * tanM) / 2), 2.752, 0.001, "averaged tan Q 2.752");
near(tanM / 2 - Math.tan(atten245.muscle.lossAngleDeg / 2 * Math.PI / 180), 0.0017, 0.0001, "TAN_HALVED vs TAN_HALF_ANGLE gap 0.0017");
ok(/TAN_HALVED/.test(tanUnknownDoc) && /0\.3634/.test(tanUnknownDoc)
  && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(tanUnknownDoc),
  "assessment loss tangent UNKNOWN printed cases present");


// Advance 53: complex refractive index N = n' - j*kappa
const refrDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "complex-refractive-index.md"), "utf8");
ok(/Advance 53/.test(refrDoc), "complex refractive index titled");
ok(/ERIK IVAN RIVERA/.test(refrDoc), "complex refractive index attribution");
ok(/external_actions_enabled=false/.test(refrDoc), "complex refractive index external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(refrDoc), "complex refractive index live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(refrDoc), "complex refractive index blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(refrDoc), "complex refractive index never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(refrDoc), "complex refractive index no email addresses");
ok(/complex-refractive-index\.md/.test(indexHtml), "console links complex refractive index");
ok(/complex-refractive-index\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links complex refractive index");
[["blood", 7.7237, 1.2064, 7.8173], ["muscle", 7.3118, 0.8730, 7.3637],
 ["skin", 6.2242, 0.8605, 6.2834], ["bone", 3.4025, 0.4205, 3.4284],
 ["fat", 2.3045, 0.1751, 2.3111]].forEach(([id, np, kap, mag]) => {
  near(atten245[id].refractiveIndexReal, np, 0.0001, id + " n prime");
  near(atten245[id].extinctionCoefficient, kap, 0.0001, id + " kappa");
  near(atten245[id].refractiveIndexMagnitude, mag, 0.0001, id + " |N|");
  near(atten245[id].refractiveIndexReal ** 2 - atten245[id].extinctionCoefficient ** 2,
    atten245[id].relativePermittivityPrime, 1e-9, id + " n^2-kappa^2 = eps prime");
  near(2 * atten245[id].refractiveIndexReal * atten245[id].extinctionCoefficient,
    atten245[id].relativePermittivityDoublePrime, 1e-9, id + " 2 n kappa = eps double prime");
  near(atten245[id].refractiveIndexReal, atten245[id].slowingFactor, 1e-6, id + " n prime = slowing factor");
});
near(atten245.muscle.extinctionCoefficient / atten245.muscle.refractiveIndexReal, 0.1194, 0.0001, "kappa/n = tan half loss angle 0.1194");
near(Math.sqrt(52.7), 7.2595, 0.0001, "lossless sqrt eps prime 7.2595 near-miss");
ok(atten245.muscle.extinctionCoefficient > atten245.skin.extinctionCoefficient
  && atten245.skin.effectiveLossTangent > atten245.muscle.effectiveLossTangent,
  "kappa ordering follows alpha, not tan delta");
ok(/7\.3118/.test(refrDoc) && /0\.8730/.test(refrDoc) && /7\.2595/.test(refrDoc),
  "complex refractive index printed signatures present");

// Advance 55: assessment complex-refractive-index ordering
const refrAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-complex-refractive-index.md"), "utf8");
ok(/Advance 55/.test(refrAssessDoc), "assessment refractive index titled");
ok(/ERIK IVAN RIVERA/.test(refrAssessDoc), "assessment refractive index attribution");
ok(/external_actions_enabled=false/.test(refrAssessDoc), "assessment refractive index external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(refrAssessDoc), "assessment refractive index live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(refrAssessDoc), "assessment refractive index blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(refrAssessDoc), "assessment refractive index never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(refrAssessDoc), "assessment refractive index no email addresses");
ok(/assessment-complex-refractive-index\.md/.test(indexHtml), "console links assessment refractive index");
ok(/assessment-complex-refractive-index\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links assessment refractive index");
ok(/assessment-complex-refractive-index\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links assessment refractive index");
near(atten245.blood.refractiveIndexReal / atten245.fat.refractiveIndexReal, 3.3516, 0.0001, "n blood/fat 3.3516");
near(atten245.muscle.extinctionCoefficient / atten245.skin.extinctionCoefficient, 1.0145, 0.0001, "kappa muscle/skin 1.0145");
ok(atten245.muscle.extinctionCoefficient > atten245.skin.extinctionCoefficient
  && atten245.skin.effectiveLossTangent > atten245.muscle.effectiveLossTangent,
  "muscle passes skin on kappa only");
near(atten245.muscle.refractiveIndexMagnitude - atten245.muscle.refractiveIndexReal, 0.0519, 0.0001, "|N|-n muscle gap");
near(atten245.muscle.refractiveIndexReal - Math.sqrt(52.7), 0.0523, 0.0001, "n minus lossless sqrt gap 0.0523");
ok(/3\.3516/.test(refrAssessDoc) && /1\.0145/.test(refrAssessDoc) && /0\.1194/.test(refrAssessDoc),
  "assessment refractive index printed signatures present");


// Advance 56: troubleshooting complex-refractive-index signatures
const refrTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-complex-refractive-index.md"), "utf8");
ok(/Advance 56/.test(refrTroubleDoc), "troubleshooting refractive index titled");
ok(/ERIK IVAN RIVERA/.test(refrTroubleDoc), "troubleshooting refractive index attribution");
ok(/external_actions_enabled=false/.test(refrTroubleDoc), "troubleshooting refractive index external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(refrTroubleDoc), "troubleshooting refractive index live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(refrTroubleDoc), "troubleshooting refractive index blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(refrTroubleDoc), "troubleshooting refractive index never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(refrTroubleDoc), "troubleshooting refractive index no email addresses");
ok(/troubleshooting-complex-refractive-index\.md/.test(indexHtml), "console links troubleshooting refractive index");
ok(/troubleshooting-complex-refractive-index\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links troubleshooting refractive index");
near(atten245.muscle.refractiveIndexMagnitude, 7.3637, 0.0001, "|N| as n signature 7.3637");
near(2 * atten245.muscle.extinctionCoefficient, 1.7459, 0.0001, "2 kappa near sigma 1.7459 not 1.74");
near(Math.sqrt(atten245.muscle.relativePermittivityDoublePrime), 3.5730, 0.0001, "sqrt eps double prime 3.5730");
const sigmaAsEps = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, lossTangent: 1.74 / 52.7 });
near(sigmaAsEps.refractiveIndexReal, 7.2605, 0.0001, "sigma as eps double prime n 7.2605");
near(sigmaAsEps.extinctionCoefficient, 0.1198, 0.0001, "sigma as eps double prime kappa 0.1198");
const refrDouble = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 1.74, lossTangent: atten245.muscle.effectiveLossTangent });
near(refrDouble.refractiveIndexReal, 7.4585, 0.0001, "double-count n 7.4585");
near(refrDouble.extinctionCoefficient, 1.7116, 0.0001, "double-count kappa 1.7116");
near(refrDouble.refractiveIndexMagnitude, 7.6524, 0.0001, "double-count |N| 7.6524");
near(atten245.muscle.attenuationNpPerM, 44.83, 0.01, "alpha as kappa signature 44.83");
near(atten245.muscle.phaseConstantRadPerM, 375.45, 0.01, "beta as n signature 375.45");
near(atten245.muscle.refractiveIndexReal ** 2, 53.4621, 0.0001, "n squared signature 53.4621");
near(Math.hypot(52.7, atten245.muscle.relativePermittivityDoublePrime), 54.2242, 0.0001, "|eps| signature 54.2242");
near(1 / atten245.muscle.refractiveIndexReal, 0.1368, 0.0001, "reciprocal n signature 0.1368");
const refrMHz = calculate({ frequencyHz: 2.45e6, relativePermittivity: 52.7, conductivity: 1.74 });
near(refrMHz.refractiveIndexReal, 80.0587, 0.0001, "GHz as MHz n 80.0587");
near(refrMHz.extinctionCoefficient, 79.7289, 0.0001, "GHz as MHz kappa 79.7289");
const refr180 = calculate({ frequencyHz: 1.8e9, relativePermittivity: 53.55, conductivity: 1.34 });
near(refr180.refractiveIndexReal, 7.3738, 0.0001, "wrong point 1.8 GHz n 7.3738");
near(refr180.extinctionCoefficient, 0.9074, 0.0001, "wrong point 1.8 GHz kappa 0.9074");
const refr300 = calculate({ frequencyHz: 3.0e9, relativePermittivity: 52.06, conductivity: 2.14 });
near(refr300.refractiveIndexReal, 7.2690, 0.0001, "wrong point 3.0 GHz n 7.2690");
near(refr300.extinctionCoefficient, 0.8820, 0.0001, "wrong point 3.0 GHz kappa 0.8820");
ok(/7\.3637/.test(refrTroubleDoc) && /7\.2605/.test(refrTroubleDoc) && /80\.0587/.test(refrTroubleDoc),
  "troubleshooting refractive index printed signatures present");

// Advance 57: CoCalc Exercise T grading complex-refractive-index signatures
const refrGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-complex-refractive-index-grading.md"), "utf8");
ok(/Advance 57/.test(refrGradeDoc) && /Exercise T/.test(refrGradeDoc), "exercise T titled");
ok(/ERIK IVAN RIVERA/.test(refrGradeDoc), "exercise T attribution");
ok(/external_actions_enabled=false/.test(refrGradeDoc), "exercise T external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(refrGradeDoc), "exercise T live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(refrGradeDoc), "exercise T blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(refrGradeDoc), "exercise T never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(refrGradeDoc), "exercise T no email addresses");
ok(/cocalc-exercise-complex-refractive-index-grading\.md/.test(indexHtml), "console links exercise T");
ok(/cocalc-exercise-complex-refractive-index-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise T");
near(Math.hypot(7.3637, 0.8730), 7.4153, 0.0001, "magnitude-as-n implied |N| 7.4153");
near(Math.hypot(7.3118, 0.2422), 7.3158, 0.0001, "tan-delta-as-kappa implied |N| 7.3158");
near(Math.hypot(7.3118, 1.74), 7.5160, 0.0001, "sigma-as-kappa implied |N| 7.5160");
near(Math.hypot(7.2605, 0.1198), 7.2615, 0.0001, "sigma-as-eps implied |N| 7.2615");
near(7.2605 - 7.2595, 0.0010, 0.0001, "lossless vs sigma-as-eps n gap 0.0010");
near(0.8820 - atten245.muscle.extinctionCoefficient, 0.0090, 0.0001, "wrong-point 3 GHz kappa gap 0.0090");
near(Math.hypot(80.0587, 79.7289), 112.9871, 0.0001, "GHz-as-MHz implied |N| 112.9871");
near((7.3118 + 7.4585) / 2, 7.3851, 0.0001, "averaged n 7.3851 UNKNOWN case");
ok(/PARTS_SWAPPED/.test(refrGradeDoc) && /7\.3851/.test(refrGradeDoc)
  && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(refrGradeDoc),
  "exercise T printed signatures present");

// Advance 58: assessment Exercise T UNKNOWN cases
const refrUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-complex-refractive-index-unknown-cases.md"), "utf8");
ok(/Advance 58/.test(refrUnknownDoc) && /Exercise T/.test(refrUnknownDoc), "assessment refractive UNKNOWN titled");
ok(/ERIK IVAN RIVERA/.test(refrUnknownDoc), "assessment refractive UNKNOWN attribution");
ok(/external_actions_enabled=false/.test(refrUnknownDoc), "assessment refractive UNKNOWN external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(refrUnknownDoc), "assessment refractive UNKNOWN live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(refrUnknownDoc), "assessment refractive UNKNOWN blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(refrUnknownDoc), "assessment refractive UNKNOWN never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(refrUnknownDoc), "assessment refractive UNKNOWN no email addresses");
ok(/assessment-complex-refractive-index-unknown-cases\.md/.test(indexHtml), "console links assessment refractive UNKNOWN");
ok(/assessment-complex-refractive-index-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links assessment refractive UNKNOWN");
ok(/assessment-complex-refractive-index-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links assessment refractive UNKNOWN");
near(7.2615 - 7.2595, 0.0020, 0.0001, "lossless vs sigma-as-eps |N| gap 0.0020 in-window");
near(0.1198 - 0, 0.1198, 0.0001, "kappa sole separator 0.1198");
near(Math.hypot(7.3637, 0.8730) - 7.3637, 0.0516, 0.0001, "mixed triple implied |N| overshoot 0.0516");
near(7.3851 - 7.3118, 0.0733, 0.0001, "averaged n above CORRECT 0.0733");
near(7.4585 - 7.3851, 0.0734, 0.0001, "averaged n below DOUBLE_COUNT 0.0734");
near(7.3851 ** 2 - 1.2923 ** 2, 52.8697, 0.0001, "averaged identity 52.8697 not eps 52.7");
ok(/SIGMA_AS_EPS_PP/.test(refrUnknownDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(refrUnknownDoc)
  && /7\.3851/.test(refrUnknownDoc), "assessment refractive UNKNOWN printed cases present");

// Advance 59: propagation constant gamma = alpha + j*beta
const propGammaDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "propagation-constant-gamma.md"), "utf8");
ok(/Advance 59/.test(propGammaDoc), "gamma doc titled");
ok(/ERIK IVAN RIVERA/.test(propGammaDoc), "gamma attribution");
ok(/external_actions_enabled=false/.test(propGammaDoc), "gamma external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(propGammaDoc), "gamma live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(propGammaDoc), "gamma blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(propGammaDoc), "gamma never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(propGammaDoc), "gamma no email addresses");
ok(/propagation-constant-gamma\.md/.test(indexHtml), "console links gamma");
ok(/propagation-constant-gamma\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma");
near(atten245.muscle.propagationConstantReal, 44.8257, 0.001, "muscle gamma real = alpha");
near(atten245.muscle.propagationConstantImag, 375.4466, 0.001, "muscle gamma imag = beta");
near(atten245.muscle.propagationConstantMagnitudePerM, 378.1131, 0.001, "muscle |gamma| 378.1131");
near(atten245.muscle.propagationConstantPhaseDeg, 83.1915, 0.001, "muscle gamma phase 83.1915");
near(atten245.blood.propagationConstantMagnitudePerM, 401.4060, 0.001, "blood |gamma| 401.4060");
near(atten245.blood.propagationConstantPhaseDeg, 81.1226, 0.001, "blood gamma phase 81.1226 lowest");
near(atten245.fat.propagationConstantMagnitudePerM, 118.6724, 0.001, "fat |gamma| 118.6724");
near(atten245.fat.propagationConstantPhaseDeg, 85.6548, 0.001, "fat gamma phase 85.6548 highest");
ok(atten245.blood.propagationConstantMagnitudePerM > atten245.muscle.propagationConstantMagnitudePerM
  && atten245.muscle.propagationConstantMagnitudePerM > atten245.skin.propagationConstantMagnitudePerM
  && atten245.skin.propagationConstantMagnitudePerM > atten245.bone.propagationConstantMagnitudePerM
  && atten245.bone.propagationConstantMagnitudePerM > atten245.fat.propagationConstantMagnitudePerM,
  "|gamma| ordering blood>muscle>skin>bone>fat");
near(atten245.muscle.propagationConstantReal + atten245.muscle.propagationConstantImag, 420.2723, 0.001, "scalar sum signature 420.2723 not |gamma|");
near(Math.atan2(atten245.muscle.propagationConstantReal, atten245.muscle.propagationConstantImag) * 180 / Math.PI,
  6.8085, 0.001, "swapped-parts phase 6.8085 = eta phase");
near(atten245.muscle.propagationConstantPhaseDeg + 6.8085, 90, 0.001, "gamma phase + eta phase = 90");
near(atten245.muscle.propagationConstantReal ** 2 - atten245.muscle.propagationConstantImag ** 2,
  -138950.82, 0.01, "gamma^2 real identity");
near(2 * atten245.muscle.propagationConstantReal * atten245.muscle.propagationConstantImag,
  33659.30, 0.01, "gamma^2 imag identity");
const gammaLossless = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 0 });
near(gammaLossless.propagationConstantMagnitudePerM, 372.7611, 0.001, "lossless |gamma| 372.7611 near-miss");
near(gammaLossless.propagationConstantPhaseDeg, 90, 1e-9, "lossless gamma phase exactly 90");
ok(/420\.27/.test(propGammaDoc) && /378\.11/.test(propGammaDoc) && /83\.19/.test(propGammaDoc),
  "gamma printed signatures present");


// Advance 61: assessment propagation-constant ordering
const propAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-propagation-constant.md"), "utf8");
ok(/Advance 61/.test(propAssessDoc), "assessment propagation titled");
ok(/ERIK IVAN RIVERA/.test(propAssessDoc), "assessment propagation attribution");
ok(/external_actions_enabled=false/.test(propAssessDoc), "assessment propagation external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(propAssessDoc), "assessment propagation live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(propAssessDoc), "assessment propagation blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(propAssessDoc), "assessment propagation never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(propAssessDoc), "assessment propagation no email addresses");
ok(/assessment-propagation-constant\.md/.test(indexHtml), "console links assessment propagation");
ok(/assessment-propagation-constant\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links assessment propagation");
ok(/assessment-propagation-constant\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links assessment propagation");
ok(atten245.fat.propagationConstantPhaseDeg > atten245.muscle.propagationConstantPhaseDeg
  && atten245.muscle.propagationConstantPhaseDeg > atten245.bone.propagationConstantPhaseDeg
  && atten245.bone.propagationConstantPhaseDeg > atten245.skin.propagationConstantPhaseDeg
  && atten245.skin.propagationConstantPhaseDeg > atten245.blood.propagationConstantPhaseDeg,
  "gamma phase ordering fat>muscle>bone>skin>blood");
near(atten245.blood.propagationConstantMagnitudePerM / atten245.fat.propagationConstantMagnitudePerM, 3.3825, 0.0001, "blood/fat |gamma| ratio 3.3825");
near(atten245.muscle.propagationConstantMagnitudePerM / atten245.skin.propagationConstantMagnitudePerM, 1.1719, 0.0001, "muscle/skin |gamma| ratio 1.1719");
near(atten245.skin.propagationConstantPhaseDeg, 82.1288, 0.001, "skin gamma phase 82.1288");
near(atten245.bone.propagationConstantPhaseDeg, 82.9551, 0.001, "bone gamma phase 82.9551");
near(atten245.muscle.propagationConstantMagnitudePerM - 372.7611, 5.3520, 0.001, "lossless |gamma| low by 5.3520");
ok(/420\.27/.test(propAssessDoc) && /3\.3825/.test(propAssessDoc) && /85\.65/.test(propAssessDoc),
  "assessment propagation printed values present");


// Advance 62: troubleshooting propagation-constant signatures
const propTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-propagation-constant.md"), "utf8");
ok(/Advance 62/.test(propTroubleDoc), "troubleshooting propagation titled");
ok(/ERIK IVAN RIVERA/.test(propTroubleDoc), "troubleshooting propagation attribution");
ok(/external_actions_enabled=false/.test(propTroubleDoc), "troubleshooting propagation external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(propTroubleDoc), "troubleshooting propagation live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(propTroubleDoc), "troubleshooting propagation blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(propTroubleDoc), "troubleshooting propagation never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(propTroubleDoc), "troubleshooting propagation no email addresses");
ok(/troubleshooting-propagation-constant\.md/.test(indexHtml), "console links troubleshooting propagation");
ok(/troubleshooting-propagation-constant\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links troubleshooting propagation");
near(atten245.muscle.propagationConstantImag - atten245.muscle.propagationConstantReal, 330.6209, 0.001, "difference signature 330.6209 not |gamma|");
near(atten245.muscle.propagationConstantMagnitudePerM - atten245.muscle.propagationConstantImag, 2.6665, 0.001, "|gamma|-beta gap 2.6665");
near(atten245.muscle.propagationConstantMagnitudePerM - atten245.muscle.propagationConstantReal, 333.2874, 0.001, "|gamma|-alpha gap 333.2874");
const gammaSigmaAsEps = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, lossTangent: 1.74 / 52.7 });
near(gammaSigmaAsEps.propagationConstantReal, 6.1529, 0.001, "sigma-as-eps gamma real 6.1529");
near(gammaSigmaAsEps.propagationConstantImag, 372.8119, 0.001, "sigma-as-eps gamma imag 372.8119");
near(gammaSigmaAsEps.propagationConstantMagnitudePerM, 372.8626, 0.001, "sigma-as-eps |gamma| 372.8626");
near(gammaSigmaAsEps.propagationConstantPhaseDeg, 89.0545, 0.001, "sigma-as-eps gamma phase 89.0545 not 90");
const gammaDouble = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 1.74, lossTangent: atten245.muscle.effectiveLossTangent });
near(gammaDouble.propagationConstantReal, 87.8875, 0.001, "double-count gamma real 87.8875");
near(gammaDouble.propagationConstantImag, 382.9818, 0.001, "double-count gamma imag 382.9818");
near(gammaDouble.propagationConstantMagnitudePerM, 392.9367, 0.001, "double-count |gamma| 392.9367");
near(gammaDouble.propagationConstantPhaseDeg, 77.0754, 0.001, "double-count gamma phase 77.0754");
near(atten245.muscle.attenuationDbPerM, 389.3509, 0.001, "dB/m as alpha signature 389.3509");
near(51.3482 * atten245.muscle.refractiveIndexMagnitude, atten245.muscle.propagationConstantMagnitudePerM, 0.01, "|gamma| = k0|N| identity");
const gammaMHz = calculate({ frequencyHz: 2.45e6, relativePermittivity: 52.7, conductivity: 1.74 });
near(gammaMHz.propagationConstantReal, 4.0939, 0.001, "GHz-as-MHz gamma real 4.0939");
near(gammaMHz.propagationConstantImag, 4.1109, 0.001, "GHz-as-MHz gamma imag 4.1109");
near(gammaMHz.propagationConstantMagnitudePerM, 5.8017, 0.001, "GHz-as-MHz |gamma| 5.8017");
near(gammaMHz.propagationConstantPhaseDeg, 45.1183, 0.001, "GHz-as-MHz gamma phase 45.1183");
const gamma180 = calculate({ frequencyHz: 1.8e9, relativePermittivity: 53.55, conductivity: 1.34 });
near(gamma180.propagationConstantMagnitudePerM, 280.2773, 0.001, "wrong point 1.8 GHz |gamma| 280.2773");
near(gamma180.propagationConstantPhaseDeg, 82.9849, 0.001, "wrong point 1.8 GHz phase 82.9849");
const gamma300 = calculate({ frequencyHz: 3.0e9, relativePermittivity: 52.06, conductivity: 2.14 });
near(gamma300.propagationConstantMagnitudePerM, 460.3910, 0.001, "wrong point 3.0 GHz |gamma| 460.3910");
near(gamma300.propagationConstantPhaseDeg, 83.0818, 0.001, "wrong point 3.0 GHz phase 83.0818");
near(atten245.muscle.propagationConstantReal / atten245.muscle.propagationConstantImag, 0.1194, 0.0001, "alpha/beta = kappa/n 0.1194");
ok(/420\.27/.test(propTroubleDoc) && /372\.86/.test(propTroubleDoc) && /45\.12/.test(propTroubleDoc),
  "troubleshooting propagation printed signatures present");

// Advance 63: Exercise V grading doc + signature separations.
const propGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs/cocalc-exercise-propagation-constant-grading.md"), "utf8");
ok(/Advance 63/.test(propGradeDoc), "exercise V titled");
ok(/ERIK IVAN RIVERA/.test(propGradeDoc), "exercise V attribution");
ok(/external_actions_enabled=false/.test(propGradeDoc), "exercise V external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(propGradeDoc), "exercise V live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(propGradeDoc), "exercise V blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(propGradeDoc), "exercise V never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(propGradeDoc), "exercise V no email addresses");
ok(/grade_propagation_constant/.test(propGradeDoc), "exercise V names grader");
ok(/cocalc-exercise-propagation-constant-grading\.md/.test(indexHtml), "console links exercise V");
ok(/cocalc-exercise-propagation-constant-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise V");
near(Math.hypot(389.3509, 375.4466), 540.8829, 0.001, "dB-as-alpha implied |gamma| 540.8829");
near(Math.hypot(378.1131, 375.4466), 532.8505, 0.001, "magnitude-as-alpha implied |gamma| 532.8505");
near(Math.hypot(44.8257, 378.1131), 380.7609, 0.001, "magnitude-as-beta implied |gamma| 380.7609");
ok(/420\.27/.test(propGradeDoc) && /372\.86/.test(propGradeDoc) && /142969\.50/.test(propGradeDoc),
  "exercise V printed signatures present");

// Advance 64: assessment Exercise V UNKNOWN cases.
const propUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-propagation-constant-unknown-cases.md"), "utf8");
ok(/Advance 64/.test(propUnknownDoc), "exercise V unknown titled");
ok(/ERIK IVAN RIVERA/.test(propUnknownDoc), "exercise V unknown attribution");
ok(/external_actions_enabled=false/.test(propUnknownDoc), "exercise V unknown external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(propUnknownDoc), "exercise V unknown live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(propUnknownDoc), "exercise V unknown blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(propUnknownDoc), "exercise V unknown never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(propUnknownDoc), "exercise V unknown no email addresses");
ok(/assessment-propagation-constant-unknown-cases\.md/.test(indexHtml), "console links exercise V unknown");
ok(/assessment-propagation-constant-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise V unknown");
ok(/assessment-propagation-constant-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links exercise V unknown");
near(Math.hypot(375.45, 44.83), 378.1170, 0.001, "mixed swapped parts imply |gamma| 378.1170");
near(420.27 - Math.hypot(375.45, 44.83), 42.1530, 0.001, "mixed scalar-sum overshoot 42.1530");
near(Math.hypot(22.41, 374.10), 374.7706, 0.001, "averaged parts imply |gamma| 374.7706");
near(372.81 - 372.76, 0.05, 0.0001, "sigma-as-eps beta gap 0.05 at boundary");
near(372.86 - 372.76, 0.10, 0.0001, "sigma-as-eps magnitude gap 0.10");
near(90.00 - 89.05, 0.95, 0.0001, "sigma-as-eps phase gap 0.95");
ok(/42\.15/.test(propUnknownDoc) && /374\.77/.test(propUnknownDoc) && /SIGMA_AS_EPS_PP/.test(propUnknownDoc),
  "exercise V unknown printed cases present");

// Advance 65: complex permittivity eps = eps' - j*eps''.
const epsDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "complex-permittivity.md"), "utf8");
ok(/Advance 65/.test(epsDoc), "complex permittivity titled");
ok(/ERIK IVAN RIVERA/.test(epsDoc), "complex permittivity attribution");
ok(/external_actions_enabled=false/.test(epsDoc), "complex permittivity external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(epsDoc), "complex permittivity live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(epsDoc), "complex permittivity blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(epsDoc), "complex permittivity never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(epsDoc), "complex permittivity no email addresses");
ok(/complex-permittivity\.md/.test(indexHtml), "console links complex permittivity");
ok(/complex-permittivity\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links complex permittivity");
const eps245 = {
  blood: calculate({ frequencyHz: 2.45e9, relativePermittivity: 58.2, conductivity: 2.54 }),
  muscle: calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 1.74 }),
  skin: calculate({ frequencyHz: 2.45e9, relativePermittivity: 38, conductivity: 1.46 }),
  bone: calculate({ frequencyHz: 2.45e9, relativePermittivity: 11.4, conductivity: 0.39 }),
  fat: calculate({ frequencyHz: 2.45e9, relativePermittivity: 5.28, conductivity: 0.11 })
};
near(eps245.blood.complexPermittivityMagnitude, 61.1107, 0.001, "blood |eps| 61.1107");
near(eps245.muscle.complexPermittivityMagnitude, 54.2242, 0.001, "muscle |eps| 54.2242");
near(eps245.skin.complexPermittivityMagnitude, 39.4809, 0.001, "skin |eps| 39.4809");
near(eps245.bone.complexPermittivityMagnitude, 11.7536, 0.001, "bone |eps| 11.7536");
near(eps245.fat.complexPermittivityMagnitude, 5.3413, 0.001, "fat |eps| 5.3413");
near(eps245.blood.complexPermittivityPhaseDeg, -17.7549, 0.001, "blood eps phase -17.7549");
near(eps245.skin.complexPermittivityPhaseDeg, -15.7424, 0.001, "skin eps phase -15.7424");
near(eps245.bone.complexPermittivityPhaseDeg, -14.0899, 0.001, "bone eps phase -14.0899");
near(eps245.muscle.complexPermittivityPhaseDeg, -13.6170, 0.001, "muscle eps phase -13.6170");
near(eps245.fat.complexPermittivityPhaseDeg, -8.6904, 0.001, "fat eps phase -8.6904");
ok(eps245.blood.complexPermittivityMagnitude > eps245.muscle.complexPermittivityMagnitude &&
   eps245.muscle.complexPermittivityMagnitude > eps245.skin.complexPermittivityMagnitude &&
   eps245.skin.complexPermittivityMagnitude > eps245.bone.complexPermittivityMagnitude &&
   eps245.bone.complexPermittivityMagnitude > eps245.fat.complexPermittivityMagnitude,
   "|eps| follows eps' ordering");
ok(Math.abs(eps245.bone.complexPermittivityPhaseDeg) > Math.abs(eps245.muscle.complexPermittivityPhaseDeg),
   "|eps phase| bone > muscle (tan delta ordering, swap vs |eps|)");
near(eps245.muscle.complexPermittivityPhaseDeg, -eps245.muscle.lossAngleDeg, 1e-12, "eps phase = -loss angle");
near(90 + eps245.muscle.complexPermittivityPhaseDeg / 2, eps245.muscle.propagationConstantPhaseDeg, 1e-9, "gamma phase = 90 + eps phase/2");
near(eps245.muscle.refractiveIndexReal ** 2 - eps245.muscle.extinctionCoefficient ** 2, 52.7, 1e-9, "N^2 real = eps'");
near(2 * eps245.muscle.refractiveIndexReal * eps245.muscle.extinctionCoefficient, 12.7660, 0.001, "N^2 imag magnitude = eps''");
near(eps245.blood.complexPermittivityMagnitude / eps245.fat.complexPermittivityMagnitude, 11.4411, 0.001, "blood/fat |eps| ratio 11.4411");
const epsLossless = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 0 });
near(epsLossless.complexPermittivityMagnitude, 52.7, 1e-12, "lossless |eps| = eps'");
near(epsLossless.complexPermittivityPhaseDeg, 0, 1e-12, "lossless eps phase exactly 0");
const epsDouble = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 1.74, lossTangent: 0.242239 });
near(epsDouble.complexPermittivityMagnitude, 58.5591, 0.001, "double-count |eps| 58.5591");
near(epsDouble.complexPermittivityPhaseDeg, -25.8492, 0.001, "double-count eps phase -25.8492");
const epsMHz = calculate({ frequencyHz: 2.45e6, relativePermittivity: 52.7, conductivity: 1.74 });
near(epsMHz.complexPermittivityMagnitude, 12766.1007, 0.001, "GHz-as-MHz |eps| 12766.1007");
near(epsMHz.complexPermittivityPhaseDeg, -89.7635, 0.001, "GHz-as-MHz eps phase -89.7635");
near(Math.hypot(52.7, 1.74), 52.7287, 0.001, "sigma-as-eps'' |eps| 52.7287");
ok(/65\.47/.test(epsDoc) && /52\.73/.test(epsDoc) && /12766\.10/.test(epsDoc),
  "complex permittivity printed signatures present");

// Advance 67: assessment complex-permittivity ordering.
const epsAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-complex-permittivity.md"), "utf8");
ok(/Advance 67/.test(epsAssessDoc), "eps assessment titled");
ok(/ERIK IVAN RIVERA/.test(epsAssessDoc), "eps assessment attribution");
ok(/external_actions_enabled=false/.test(epsAssessDoc), "eps assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(epsAssessDoc), "eps assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(epsAssessDoc), "eps assessment blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(epsAssessDoc), "eps assessment never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(epsAssessDoc), "eps assessment no email addresses");
ok(/assessment-complex-permittivity\.md/.test(indexHtml), "console links eps assessment");
ok(/assessment-complex-permittivity\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links eps assessment");
ok(/assessment-complex-permittivity\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links eps assessment");
near(eps245.blood.complexPermittivityMagnitude / eps245.fat.complexPermittivityMagnitude, 11.4411, 0.001, "blood/fat |eps| 11.4411");
near(eps245.bone.effectiveLossTangent / eps245.muscle.effectiveLossTangent, 1.0361, 0.001, "bone/muscle tan delta ratio 1.0361");
ok(Math.abs(eps245.blood.complexPermittivityPhaseDeg) > Math.abs(eps245.skin.complexPermittivityPhaseDeg) &&
   Math.abs(eps245.skin.complexPermittivityPhaseDeg) > Math.abs(eps245.bone.complexPermittivityPhaseDeg) &&
   Math.abs(eps245.bone.complexPermittivityPhaseDeg) > Math.abs(eps245.muscle.complexPermittivityPhaseDeg) &&
   Math.abs(eps245.muscle.complexPermittivityPhaseDeg) > Math.abs(eps245.fat.complexPermittivityPhaseDeg),
   "|eps phase| follows tan delta ordering");
near(52.7 + 12.7660, 65.4660, 0.001, "scalar sum signature 65.4660");
near(Math.hypot(52.7, 1.74), 52.7287, 0.001, "sigma-as-eps'' |eps| 52.7287 in assessment");
ok(/11\.4411/.test(epsAssessDoc) && /65\.47/.test(epsAssessDoc) && /1\.0361/.test(epsAssessDoc),
  "eps assessment printed values present");


// Advance 68: troubleshooting complex-permittivity signatures.
const epsTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-complex-permittivity.md"), "utf8");
ok(/Advance 68/.test(epsTroubleDoc), "eps troubleshooting titled");
ok(/ERIK IVAN RIVERA/.test(epsTroubleDoc), "eps troubleshooting attribution");
ok(/external_actions_enabled=false/.test(epsTroubleDoc), "eps troubleshooting external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(epsTroubleDoc), "eps troubleshooting live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(epsTroubleDoc), "eps troubleshooting blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(epsTroubleDoc), "eps troubleshooting never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(epsTroubleDoc), "eps troubleshooting no email addresses");
ok(/troubleshooting-complex-permittivity\.md/.test(indexHtml), "console links eps troubleshooting");
ok(/troubleshooting-complex-permittivity\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links eps troubleshooting");
near(52.7 - 12.7660, 39.9340, 0.001, "difference signature 39.9340");
near(Math.atan2(-52.7, 12.7660) * 180 / Math.PI, -76.3830, 0.001, "swapped-parts phase -76.3830");
near(Math.atan(12.7660 / 52.7), 0.2377, 0.001, "loss angle radians 0.2377");
near(Math.hypot(52.7, 0.2422), 52.7006, 0.001, "tan-delta-as-eps'' |eps| 52.7006");
near(Math.atan2(-0.2422, 52.7) * 180 / Math.PI, -0.2634, 0.001, "tan-delta-as-eps'' phase -0.2634");
near(eps245.muscle.complexPermittivityMagnitude ** 2, 2940.2606, 0.001, "eps-squared magnitude 2940.2606");
near(2 * eps245.muscle.complexPermittivityPhaseDeg, -27.2339, 0.001, "eps-squared phase -27.2339");
near(52.7 * 8.8541878128e-12, 4.6662e-10, 1e-13, "absolute eps' 4.6662e-10");
const eps180 = calculate({ frequencyHz: 1.8e9, relativePermittivity: 53.55, conductivity: 1.34 });
near(eps180.complexPermittivityMagnitude, 55.1966, 0.001, "wrong-point 1.80 GHz |eps| 55.1966");
const eps300 = calculate({ frequencyHz: 3.0e9, relativePermittivity: 52.06, conductivity: 2.14 });
near(eps300.complexPermittivityMagnitude, 53.6158, 0.001, "wrong-point 3.00 GHz |eps| 53.6158");
ok(/65\.47/.test(epsTroubleDoc) && /39\.93/.test(epsTroubleDoc) && /2940\.26/.test(epsTroubleDoc) && /12766\.10/.test(epsTroubleDoc),
  "eps troubleshooting printed signatures present");


// Advance 69: Exercise X complex-permittivity grading doc + signatures.
const epsGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-complex-permittivity-grading.md"), "utf8");
ok(/Advance 69/.test(epsGradeDoc), "eps grading titled");
ok(/ERIK IVAN RIVERA/.test(epsGradeDoc), "eps grading attribution");
ok(/external_actions_enabled=false/.test(epsGradeDoc), "eps grading external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(epsGradeDoc), "eps grading live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(epsGradeDoc), "eps grading blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(epsGradeDoc), "eps grading never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(epsGradeDoc), "eps grading no email addresses");
ok(/cocalc-exercise-complex-permittivity-grading\.md/.test(indexHtml), "console links eps grading");
ok(/cocalc-exercise-complex-permittivity-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links eps grading");
ok(/grade_complex_permittivity/.test(fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8")), "notebook has grade_complex_permittivity");
near(Math.hypot(52.7, 12.7660), 54.2242, 0.001, "correct |eps| 54.2242");
near(Math.hypot(52.7, 25.5320), 58.5591, 0.001, "double-count |eps| 58.5591");
near(Math.atan2(-25.5320, 52.7) * 180 / Math.PI, -25.8492, 0.001, "double-count phase -25.8492");
near(Math.hypot(7.3118, 0.8730), 7.3637, 0.001, "N-as-eps |eps| 7.3637");
near(52.7 + 12.7660, 65.4660, 0.001, "scalar sum 65.4660");
ok(Math.abs(0.2422 - 0) > 2 * 0.05 && Math.abs(-0.2633 - 0) > 2 * 0.05, "lossless vs tan-delta-as-eps separated at stated tolerances");
ok(/65\.47/.test(epsGradeDoc) && /2940\.26/.test(epsGradeDoc) && /12766\.10/.test(epsGradeDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(epsGradeDoc),
  "eps grading printed signatures present");

// Advance 70: assessment Exercise X UNKNOWN cases.
const epsUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-complex-permittivity-unknown-cases.md"), "utf8");
ok(/Advance 70/.test(epsUnknownDoc), "exercise X unknown titled");
ok(/ERIK IVAN RIVERA/.test(epsUnknownDoc), "exercise X unknown attribution");
ok(/external_actions_enabled=false/.test(epsUnknownDoc), "exercise X unknown external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(epsUnknownDoc), "exercise X unknown live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(epsUnknownDoc), "exercise X unknown blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(epsUnknownDoc), "exercise X unknown never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(epsUnknownDoc), "exercise X unknown no email addresses");
ok(/assessment-complex-permittivity-unknown-cases\.md/.test(indexHtml), "console links exercise X unknown");
ok(/assessment-complex-permittivity-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise X unknown");
ok(/assessment-complex-permittivity-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links exercise X unknown");
near(Math.hypot(12.766, 52.70), 54.2242, 0.001, "mixed swapped parts imply |eps| 54.2242");
near(65.47 - Math.hypot(12.766, 52.70), 11.2458, 0.001, "mixed scalar-sum overshoot 11.2458");
near(Math.hypot(52.70, 6.383), 53.0851, 0.001, "averaged parts imply |eps| 53.0851");
near(Math.atan2(-6.383, 52.70) * 180 / Math.PI, -6.9060, 0.001, "averaged parts imply phase -6.9060");
near(0.2422 - 0, 0.2422, 0.0001, "tan-delta-as-eps imag gap 0.2422");
near(0.26 - 0, 0.26, 0.0001, "tan-delta-as-eps phase gap 0.26");
ok(/11\.25/.test(epsUnknownDoc) && /53\.09/.test(epsUnknownDoc) && /TAN_DELTA_AS_EPS_PP/.test(epsUnknownDoc),
  "exercise X unknown printed cases present");


// Advance 71: intrinsic impedance eta = Re + j*Im from cited points.
const etaDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "intrinsic-impedance.md"), "utf8");
ok(/Advance 71/.test(etaDoc), "intrinsic impedance titled");
ok(/ERIK IVAN RIVERA/.test(etaDoc), "intrinsic impedance attribution");
ok(/external_actions_enabled=false/.test(etaDoc), "intrinsic impedance external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(etaDoc), "intrinsic impedance live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(etaDoc), "intrinsic impedance blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(etaDoc), "intrinsic impedance never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(etaDoc), "intrinsic impedance no email addresses");
ok(/intrinsic-impedance\.md/.test(indexHtml), "console links intrinsic impedance");
ok(/intrinsic-impedance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links intrinsic impedance");
ok(/intrinsicImpedanceRealOhm/.test(fs.readFileSync(path.join(__dirname, "..", "assets", "app.js"), "utf8")), "console shows eta real/imag");
near(eps245.fat.intrinsicImpedanceMagnitudeOhm, 163.0070, 0.001, "fat |eta| 163.0070");
near(eps245.bone.intrinsicImpedanceMagnitudeOhm, 109.8867, 0.001, "bone |eta| 109.8867");
near(eps245.skin.intrinsicImpedanceMagnitudeOhm, 59.9566, 0.001, "skin |eta| 59.9566");
near(eps245.muscle.intrinsicImpedanceMagnitudeOhm, 51.1604, 0.001, "muscle |eta| 51.1604");
near(eps245.blood.intrinsicImpedanceMagnitudeOhm, 48.1917, 0.001, "blood |eta| 48.1917");
near(eps245.muscle.intrinsicImpedanceRealOhm, 50.7996, 0.001, "muscle Re eta 50.7996");
near(eps245.muscle.intrinsicImpedanceImagOhm, 6.0651, 0.001, "muscle Im eta 6.0651");
near(eps245.muscle.intrinsicImpedancePhaseDeg, 6.8085, 0.001, "muscle eta phase 6.8085");
near(eps245.blood.intrinsicImpedancePhaseDeg, 8.8774, 0.001, "blood eta phase 8.8774 highest");
near(eps245.fat.intrinsicImpedancePhaseDeg, 4.3452, 0.001, "fat eta phase 4.3452 lowest");
ok(eps245.fat.intrinsicImpedanceMagnitudeOhm > eps245.bone.intrinsicImpedanceMagnitudeOhm &&
   eps245.bone.intrinsicImpedanceMagnitudeOhm > eps245.skin.intrinsicImpedanceMagnitudeOhm &&
   eps245.skin.intrinsicImpedanceMagnitudeOhm > eps245.muscle.intrinsicImpedanceMagnitudeOhm &&
   eps245.muscle.intrinsicImpedanceMagnitudeOhm > eps245.blood.intrinsicImpedanceMagnitudeOhm,
   "|eta| reverses |eps| ordering");
ok(eps245.blood.intrinsicImpedancePhaseDeg > eps245.skin.intrinsicImpedancePhaseDeg &&
   eps245.skin.intrinsicImpedancePhaseDeg > eps245.bone.intrinsicImpedancePhaseDeg &&
   eps245.bone.intrinsicImpedancePhaseDeg > eps245.muscle.intrinsicImpedancePhaseDeg &&
   eps245.muscle.intrinsicImpedancePhaseDeg > eps245.fat.intrinsicImpedancePhaseDeg,
   "eta phase follows tan delta ordering, bone/muscle swap");
near(Math.hypot(eps245.muscle.intrinsicImpedanceRealOhm, eps245.muscle.intrinsicImpedanceImagOhm),
  eps245.muscle.intrinsicImpedanceMagnitudeOhm, 1e-9, "hypot(Re,Im) = |eta|");
near(eps245.muscle.intrinsicImpedancePhaseDeg, -eps245.muscle.complexPermittivityPhaseDeg / 2, 1e-12, "eta phase = -eps phase/2");
near(eps245.muscle.intrinsicImpedancePhaseDeg, eps245.muscle.lossAngleDeg / 2, 1e-12, "eta phase = loss angle/2");
near(90 - eps245.muscle.intrinsicImpedancePhaseDeg, eps245.muscle.propagationConstantPhaseDeg, 1e-9, "gamma phase = 90 - eta phase");
near(eps245.fat.intrinsicImpedanceMagnitudeOhm / eps245.blood.intrinsicImpedanceMagnitudeOhm, 3.3825, 0.0001, "fat/blood |eta| ratio 3.3825");
near(eps245.fat.intrinsicImpedanceMagnitudeOhm / eps245.muscle.intrinsicImpedanceMagnitudeOhm, 3.1862, 0.0001, "fat/muscle |eta| ratio 3.1862");
near(eps245.muscle.intrinsicImpedanceRealOhm + eps245.muscle.intrinsicImpedanceImagOhm, 56.8648, 0.001, "scalar sum signature 56.8648 not |eta|");
const etaLossless = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 0 });
near(etaLossless.intrinsicImpedanceMagnitudeOhm, 51.8950, 0.001, "lossless |eta| 51.8950 near-miss");
near(etaLossless.intrinsicImpedanceImagOhm, 0, 1e-12, "lossless Im eta exactly 0");
near(etaLossless.intrinsicImpedancePhaseDeg, 0, 1e-12, "lossless eta phase exactly 0");
const etaDouble = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 1.74, lossTangent: 0.242239 });
near(etaDouble.intrinsicImpedanceMagnitudeOhm, 49.2304, 0.001, "double-count |eta| 49.2304");
near(etaDouble.intrinsicImpedancePhaseDeg, 12.9246, 0.001, "double-count eta phase 12.9246");
const etaMHz = calculate({ frequencyHz: 2.45e6, relativePermittivity: 52.7, conductivity: 1.74 });
near(etaMHz.intrinsicImpedanceMagnitudeOhm, 3.3343, 0.001, "GHz-as-MHz |eta| 3.3343");
near(etaMHz.intrinsicImpedancePhaseDeg, 44.8817, 0.001, "GHz-as-MHz eta phase 44.8817");
const etaIface = interfaceReflection({ frequencyHz: 2.45e9,
  medium1: { relativePermittivity: 52.7, conductivity: 1.74 },
  medium2: { relativePermittivity: 52.7, conductivity: 1.74 } });
near(etaIface.eta1.re, eps245.muscle.intrinsicImpedanceRealOhm, 1e-9, "calculate eta matches interfaceReflection eta1 real");
near(etaIface.eta1.im, eps245.muscle.intrinsicImpedanceImagOhm, 1e-9, "calculate eta matches interfaceReflection eta1 imag");
ok(/56\.86/.test(etaDoc) && /51\.90/.test(etaDoc) && /163\.01/.test(etaDoc) && /3\.3825/.test(etaDoc),
  "intrinsic impedance printed signatures present");

// Advance 73: assessment intrinsic-impedance ordering.
const etaAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-intrinsic-impedance.md"), "utf8");
ok(/Advance 73/.test(etaAssessDoc), "eta assessment titled");
ok(/ERIK IVAN RIVERA/.test(etaAssessDoc), "eta assessment attribution");
ok(/external_actions_enabled=false/.test(etaAssessDoc), "eta assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(etaAssessDoc), "eta assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(etaAssessDoc), "eta assessment blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(etaAssessDoc), "eta assessment never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(etaAssessDoc), "eta assessment no email addresses");
ok(/assessment-intrinsic-impedance\.md/.test(indexHtml), "console links eta assessment");
ok(/assessment-intrinsic-impedance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links eta assessment");
ok(/assessment-intrinsic-impedance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links eta assessment");
near(eps245.bone.intrinsicImpedanceImagOhm, 13.4774, 0.001, "bone Im eta 13.4774 highest");
near(eps245.fat.intrinsicImpedanceImagOhm, 12.3502, 0.001, "fat Im eta 12.3502");
near(eps245.skin.intrinsicImpedanceImagOhm, 8.2109, 0.001, "skin Im eta 8.2109");
near(eps245.blood.intrinsicImpedanceImagOhm, 7.4370, 0.001, "blood Im eta 7.4370");
ok(eps245.bone.intrinsicImpedanceImagOhm > eps245.fat.intrinsicImpedanceImagOhm &&
   eps245.fat.intrinsicImpedanceImagOhm > eps245.skin.intrinsicImpedanceImagOhm &&
   eps245.skin.intrinsicImpedanceImagOhm > eps245.blood.intrinsicImpedanceImagOhm &&
   eps245.blood.intrinsicImpedanceImagOhm > eps245.muscle.intrinsicImpedanceImagOhm,
   "Im eta ordering is neither |eta| nor phase ordering");
near(eps245.bone.effectiveLossTangent / eps245.muscle.effectiveLossTangent, 1.0361, 0.0001, "bone/muscle tan delta ratio 1.0361");
ok(/163\.01/.test(etaAssessDoc) && /3\.3825/.test(etaAssessDoc) && /56\.86/.test(etaAssessDoc) && /13\.48/.test(etaAssessDoc),
  "eta assessment printed signatures present");


// Advance 74: troubleshooting intrinsic-impedance signatures.
const etaTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-intrinsic-impedance.md"), "utf8");
ok(/Advance 74/.test(etaTroubleDoc), "eta troubleshooting titled");
ok(/ERIK IVAN RIVERA/.test(etaTroubleDoc), "eta troubleshooting attribution");
ok(/external_actions_enabled=false/.test(etaTroubleDoc), "eta troubleshooting external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(etaTroubleDoc), "eta troubleshooting live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(etaTroubleDoc), "eta troubleshooting blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(etaTroubleDoc), "eta troubleshooting never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(etaTroubleDoc), "eta troubleshooting no email addresses");
ok(/troubleshooting-intrinsic-impedance\.md/.test(indexHtml), "console links eta troubleshooting");
ok(/troubleshooting-intrinsic-impedance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links eta troubleshooting");
ok(/troubleshooting-intrinsic-impedance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")), "troubleshooting index links eta case");
near(eps245.muscle.intrinsicImpedanceRealOhm - eps245.muscle.intrinsicImpedanceImagOhm, 44.7345, 0.001, "difference signature 44.7345 not |eta|");
const omega245 = 2 * Math.PI * 2.45e9, eps0 = 8.8541878128e-12;
const etaSigmaAs = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 1.74 * omega245 * eps0 });
near(etaSigmaAs.intrinsicImpedanceRealOhm, 51.8738, 0.001, "sigma-as-eps Re eta 51.8738");
near(etaSigmaAs.intrinsicImpedanceImagOhm, 0.8561, 0.001, "sigma-as-eps Im eta 0.8561");
near(etaSigmaAs.intrinsicImpedancePhaseDeg, 0.9455, 0.001, "sigma-as-eps eta phase 0.9455");
const etaTanAs = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 0.2422 * omega245 * eps0 });
near(etaTanAs.intrinsicImpedanceImagOhm, 0.1192, 0.001, "tan-delta-as-eps Im eta 0.1192");
near(etaTanAs.intrinsicImpedancePhaseDeg, 0.1317, 0.001, "tan-delta-as-eps eta phase 0.1317");
const etaSwapped = calculate({ frequencyHz: 2.45e9, relativePermittivity: 12.766, conductivity: 52.7 * omega245 * eps0 });
near(etaSwapped.intrinsicImpedanceRealOhm, 40.2095, 0.001, "swapped-parts Re eta 40.2095");
near(etaSwapped.intrinsicImpedanceImagOhm, 31.6321, 0.001, "swapped-parts Im eta 31.6321");
near(etaSwapped.intrinsicImpedanceMagnitudeOhm, eps245.muscle.intrinsicImpedanceMagnitudeOhm, 0.001, "swapped parts keep |eta|");
near(etaSwapped.intrinsicImpedancePhaseDeg, 38.1915, 0.001, "swapped-parts eta phase 38.1915");
near(376.7303 / 52.7, 7.1486, 0.001, "missing-root eta0/eps' 7.1486");
near(376.7303 / Math.hypot(52.7, 12.766), 6.9476, 0.001, "missing-root eta0/|eps| 6.9476");
near(eps245.muscle.lossAngleDeg, 13.6170, 0.001, "dropped-half phase is loss angle 13.6170");
near(eps245.muscle.intrinsicImpedancePhaseDeg * Math.PI / 180, 0.1188, 0.0001, "radians-as-degrees 0.1188");
near(eps245.muscle.intrinsicImpedanceMagnitudeOhm * Math.hypot(52.7, 12.766), 2774.13, 0.01, "inverted-root |eta| 2774.13");
near(1 / eps245.muscle.intrinsicImpedanceMagnitudeOhm, 0.01955, 0.00001, "admittance magnitude 0.01955 S not eta");
ok(/56\.86/.test(etaTroubleDoc) && /44\.73/.test(etaTroubleDoc) && /38\.19/.test(etaTroubleDoc) && /2774\.13/.test(etaTroubleDoc),
  "eta troubleshooting printed signatures present");


// Advance 75: CoCalc Exercise Z grading intrinsic-impedance signatures.
const etaGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-intrinsic-impedance-grading.md"), "utf8");
ok(/Advance 75/.test(etaGradeDoc), "eta grading titled");
ok(/ERIK IVAN RIVERA/.test(etaGradeDoc), "eta grading attribution");
ok(/external_actions_enabled=false/.test(etaGradeDoc), "eta grading external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(etaGradeDoc), "eta grading live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(etaGradeDoc), "eta grading blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(etaGradeDoc), "eta grading never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(etaGradeDoc), "eta grading no email addresses");
ok(/cocalc-exercise-intrinsic-impedance-grading\.md/.test(indexHtml), "console links eta grading");
ok(/cocalc-exercise-intrinsic-impedance-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links eta grading");
ok(/cocalc-exercise-intrinsic-impedance-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links eta grading");
ok(/grade_intrinsic_impedance/.test(fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8")), "notebook defines grade_intrinsic_impedance");
near(eps245.muscle.intrinsicImpedanceRealOhm + eps245.muscle.intrinsicImpedanceImagOhm, 56.86, 0.01, "scalar-sum signature 56.86");
near(eps245.muscle.intrinsicImpedanceMagnitudeOhm, 51.16, 0.01, "magnitude-only signature 51.16");
near(376.7303 / Math.sqrt(52.7), 51.90, 0.01, "lossless signature 51.90");
near(eps245.muscle.lossAngleDeg, 13.62, 0.01, "dropped-half signature 13.62");
near(eps245.muscle.intrinsicImpedanceMagnitudeOhm * Math.hypot(52.7, 12.766), 2774.13, 0.01, "inverted-root signature 2774.13");
ok(/56\.86/.test(etaGradeDoc) && /38\.19/.test(etaGradeDoc) && /2774\.13/.test(etaGradeDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(etaGradeDoc),
  "eta grading printed signatures present");

// Advance 76: assessment Exercise Z UNKNOWN cases.
const etaUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-intrinsic-impedance-unknown-cases.md"), "utf8");
ok(/Advance 76/.test(etaUnknownDoc), "exercise Z unknown titled");
ok(/ERIK IVAN RIVERA/.test(etaUnknownDoc), "exercise Z unknown attribution");
ok(/external_actions_enabled=false/.test(etaUnknownDoc), "exercise Z unknown external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(etaUnknownDoc), "exercise Z unknown live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(etaUnknownDoc), "exercise Z unknown blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(etaUnknownDoc), "exercise Z unknown never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(etaUnknownDoc), "exercise Z unknown no email addresses");
ok(/assessment-intrinsic-impedance-unknown-cases\.md/.test(indexHtml), "console links exercise Z unknown");
ok(/assessment-intrinsic-impedance-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise Z unknown");
ok(/assessment-intrinsic-impedance-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links exercise Z unknown");
near(Math.hypot(40.21, 31.63), 51.1596, 0.001, "mixed swapped parts imply |eta| 51.1596");
near(56.86 - Math.hypot(40.21, 31.63), 5.7004, 0.001, "mixed scalar-sum overshoot 5.7004");
near(Math.hypot(51.35, 3.04), 51.4399, 0.001, "averaged parts imply |eta| 51.4399");
near(Math.atan2(3.04, 51.35) * 180 / Math.PI, 3.3880, 0.001, "averaged parts imply phase 3.3880");
near(51.90 - 51.16, 0.74, 0.0001, "lossless vs magnitude-only gap 0.74");
ok(Math.abs(51.90 - 51.16) > 2 * 0.05, "lossless vs magnitude-only separated at stated tolerances");
ok(/5\.70/.test(etaUnknownDoc) && /51\.44/.test(etaUnknownDoc) && /MAGNITUDE_ONLY/.test(etaUnknownDoc),
  "exercise Z unknown printed cases present");

// Advance 77: intrinsic admittance Y = 1/eta from cited points.
const admDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "intrinsic-admittance.md"), "utf8");
ok(/Advance 77/.test(admDoc), "admittance titled");
ok(/ERIK IVAN RIVERA/.test(admDoc), "admittance attribution");
ok(/external_actions_enabled=false/.test(admDoc), "admittance external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(admDoc), "admittance live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(admDoc), "admittance blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(admDoc), "admittance never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(admDoc), "admittance no email addresses");
ok(/intrinsic-admittance\.md/.test(indexHtml), "console links admittance");
ok(/intrinsic-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links admittance");
near(eps245.muscle.intrinsicAdmittanceRealS * 1000, 19.4085, 0.001, "muscle G 19.4085 mS");
near(eps245.muscle.intrinsicAdmittanceImagS * 1000, -2.3172, 0.001, "muscle B -2.3172 mS");
near(eps245.muscle.intrinsicAdmittanceMagnitudeS * 1000, 19.5464, 0.001, "muscle |Y| 19.5464 mS");
near(eps245.muscle.intrinsicAdmittancePhaseDeg, -6.8085, 0.001, "muscle angle Y -6.8085");
near(eps245.blood.intrinsicAdmittanceMagnitudeS * 1000, 20.7505, 0.001, "blood |Y| 20.7505 highest");
near(eps245.fat.intrinsicAdmittanceMagnitudeS * 1000, 6.1347, 0.001, "fat |Y| 6.1347 lowest");
ok(eps245.blood.intrinsicAdmittanceMagnitudeS > eps245.muscle.intrinsicAdmittanceMagnitudeS &&
   eps245.muscle.intrinsicAdmittanceMagnitudeS > eps245.skin.intrinsicAdmittanceMagnitudeS &&
   eps245.skin.intrinsicAdmittanceMagnitudeS > eps245.bone.intrinsicAdmittanceMagnitudeS &&
   eps245.bone.intrinsicAdmittanceMagnitudeS > eps245.fat.intrinsicAdmittanceMagnitudeS,
   "|Y| ordering reverses |eta| ordering");
near(eps245.blood.intrinsicAdmittanceMagnitudeS / eps245.fat.intrinsicAdmittanceMagnitudeS, 3.3825, 0.0001, "blood/fat |Y| ratio 3.3825");
near(eps245.muscle.intrinsicAdmittanceMagnitudeS * eps245.muscle.intrinsicImpedanceMagnitudeOhm, 1, 1e-12, "|Y|*|eta| = 1");
near(eps245.muscle.intrinsicAdmittancePhaseDeg + eps245.muscle.intrinsicImpedancePhaseDeg, 0, 1e-12, "angle Y = -angle eta");
near(Math.abs(eps245.muscle.intrinsicAdmittanceImagS / eps245.muscle.intrinsicAdmittanceRealS), 0.1194, 0.0001, "|B|/G = kappa/n' 0.1194 not tan delta");
near(1000 / eps245.muscle.intrinsicImpedanceRealOhm, 19.6852, 0.001, "1/Re(eta) 19.6852 mS is not G");
ok(/19\.41/.test(admDoc) && /20\.75/.test(admDoc) && /3\.3825/.test(admDoc) && /17\.09/.test(admDoc),
  "admittance printed signatures present");


// Advance 79: assessment intrinsic-admittance ordering.
const admAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-intrinsic-admittance.md"), "utf8");
ok(/Advance 79/.test(admAssessDoc), "admittance assessment titled");
ok(/ERIK IVAN RIVERA/.test(admAssessDoc), "admittance assessment attribution");
ok(/external_actions_enabled=false/.test(admAssessDoc), "admittance assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(admAssessDoc), "admittance assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(admAssessDoc), "admittance assessment blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(admAssessDoc), "admittance assessment never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(admAssessDoc), "admittance assessment no email addresses");
ok(/assessment-intrinsic-admittance\.md/.test(indexHtml), "console links admittance assessment");
ok(/assessment-intrinsic-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links admittance assessment");
ok(/assessment-intrinsic-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links admittance assessment");
near(Math.abs(eps245.blood.intrinsicAdmittanceImagS) * 1000, 3.2022, 0.001, "blood |B| 3.2022 mS highest");
near(Math.abs(eps245.muscle.intrinsicAdmittanceImagS) * 1000, 2.3172, 0.001, "muscle |B| 2.3172 mS");
near(Math.abs(eps245.skin.intrinsicAdmittanceImagS) * 1000, 2.2841, 0.001, "skin |B| 2.2841 mS below muscle");
near(Math.abs(eps245.bone.intrinsicAdmittanceImagS) * 1000, 1.1161, 0.001, "bone |B| 1.1161 mS");
ok(Math.abs(eps245.muscle.intrinsicAdmittanceImagS) > Math.abs(eps245.skin.intrinsicAdmittanceImagS) &&
   Math.abs(eps245.skin.intrinsicAdmittancePhaseDeg) > Math.abs(eps245.muscle.intrinsicAdmittancePhaseDeg),
   "|B| ordering swaps muscle/skin vs |angle Y| ordering");
ok(eps245.bone.intrinsicAdmittanceMagnitudeS < eps245.muscle.intrinsicAdmittanceMagnitudeS &&
   Math.abs(eps245.bone.intrinsicAdmittancePhaseDeg) > Math.abs(eps245.muscle.intrinsicAdmittancePhaseDeg),
   "bone/muscle swap between |Y| and |angle Y|");
near((eps245.muscle.intrinsicAdmittanceRealS + eps245.muscle.intrinsicAdmittanceImagS) * 1000, 17.0913, 0.001, "scalar sum G+B 17.0913 mS not |Y|");
near(Math.sqrt(52.7) / 376.7303 * 1000, 19.2697, 0.001, "lossless |Y| 19.2697 mS");
ok(/20\.75/.test(admAssessDoc) && /3\.3825/.test(admAssessDoc) && /17\.09/.test(admAssessDoc) && /2\.32/.test(admAssessDoc),
  "admittance assessment printed signatures present");


// Advance 80: troubleshooting intrinsic-admittance signatures.
const admTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-intrinsic-admittance.md"), "utf8");
ok(/Advance 80/.test(admTroubleDoc), "admittance troubleshooting titled");
ok(/ERIK IVAN RIVERA/.test(admTroubleDoc), "admittance troubleshooting attribution");
ok(/external_actions_enabled=false/.test(admTroubleDoc), "admittance troubleshooting external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(admTroubleDoc), "admittance troubleshooting live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(admTroubleDoc), "admittance troubleshooting blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(admTroubleDoc), "admittance troubleshooting never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(admTroubleDoc), "admittance troubleshooting no email addresses");
ok(/troubleshooting-intrinsic-admittance\.md/.test(indexHtml), "console links admittance troubleshooting");
ok(/troubleshooting-intrinsic-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links admittance troubleshooting");
ok(/troubleshooting-intrinsic-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")), "troubleshooting index links admittance case");
near((eps245.muscle.intrinsicAdmittanceRealS - eps245.muscle.intrinsicAdmittanceImagS) * 1000, 21.7258, 0.001, "difference G-B 21.7258 mS not |Y|");
near(1000 / eps245.muscle.intrinsicImpedanceImagOhm, 164.8771, 0.001, "1/Im(eta) 164.8771 mS not B");
near(etaSigmaAs.intrinsicAdmittanceRealS * 1000, 19.2723, 0.001, "sigma-as-eps G 19.2723 mS");
near(etaSigmaAs.intrinsicAdmittanceImagS * 1000, -0.3181, 0.001, "sigma-as-eps B -0.3181 mS");
near(etaSigmaAs.intrinsicAdmittancePhaseDeg, -0.9455, 0.001, "sigma-as-eps angle Y -0.9455");
near(etaTanAs.intrinsicAdmittanceImagS * 1000, -0.0443, 0.001, "tan-delta-as-eps B -0.0443 mS");
near(etaTanAs.intrinsicAdmittancePhaseDeg, -0.1317, 0.001, "tan-delta-as-eps angle Y -0.1317");
near(etaSwapped.intrinsicAdmittanceRealS * 1000, 15.3624, 0.001, "swapped-parts G 15.3624 mS");
near(etaSwapped.intrinsicAdmittanceImagS * 1000, -12.0854, 0.001, "swapped-parts B -12.0854 mS");
near(etaSwapped.intrinsicAdmittanceMagnitudeS, eps245.muscle.intrinsicAdmittanceMagnitudeS, 0.000001, "swapped parts keep |Y|");
near(etaSwapped.intrinsicAdmittancePhaseDeg, -38.1915, 0.001, "swapped-parts angle Y -38.1915");
near(Math.hypot(52.7, 12.766) / 376.7303 * 1000, 143.9337, 0.001, "missing-root |eps|/eta0 143.9337 mS");
near(eps245.muscle.intrinsicAdmittancePhaseDeg * Math.PI / 180, -0.1188, 0.0001, "radians-as-degrees -0.1188");
ok(/17\.09/.test(admTroubleDoc) && /21\.73/.test(admTroubleDoc) && /38\.19/.test(admTroubleDoc) && /143\.93/.test(admTroubleDoc),
  "admittance troubleshooting printed signatures present");



// Advance 81: CoCalc Exercise AB grading intrinsic-admittance signatures.
const admGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-intrinsic-admittance-grading.md"), "utf8");
ok(/Advance 81/.test(admGradeDoc), "admittance grading titled");
ok(/ERIK IVAN RIVERA/.test(admGradeDoc), "admittance grading attribution");
ok(/external_actions_enabled=false/.test(admGradeDoc), "admittance grading external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(admGradeDoc), "admittance grading live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(admGradeDoc), "admittance grading blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(admGradeDoc), "admittance grading never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(admGradeDoc), "admittance grading no email addresses");
ok(/cocalc-exercise-intrinsic-admittance-grading\.md/.test(indexHtml), "console links admittance grading");
ok(/cocalc-exercise-intrinsic-admittance-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links admittance grading");
ok(/cocalc-exercise-intrinsic-admittance-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links admittance grading");
ok(/grade_intrinsic_admittance/.test(fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8")), "python grader present");
near(1000 / eps245.muscle.intrinsicImpedanceRealOhm, 19.6852, 0.001, "reciprocal-parts G 19.6852 mS");
near(Math.hypot(19.6852, 164.8771), 166.0481, 0.001, "reciprocal-parts |Y| 166.0481 mS");
near(Math.atan2(164.8771, 19.6852) * 180 / Math.PI, 83.1910, 0.001, "reciprocal-parts angle +83.1910");
near(eps245.muscle.intrinsicAdmittanceMagnitudeS * 1000, 19.5464, 0.001, "correct |Y| 19.5464 mS");
ok(Math.abs(19.55 - 19.27) > 0.1, "magnitude-only vs lossless G separates beyond 2x tol");
ok(/19\.69/.test(admGradeDoc) && /164\.88/.test(admGradeDoc) && /166\.05/.test(admGradeDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(admGradeDoc),
  "admittance grading printed signatures present");


// Advance 82: assessment Exercise AB UNKNOWN cases.
const admUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-intrinsic-admittance-unknown-cases.md"), "utf8");
ok(/Advance 82/.test(admUnknownDoc), "admittance UNKNOWN assessment titled");
ok(/ERIK IVAN RIVERA/.test(admUnknownDoc), "admittance UNKNOWN attribution");
ok(/external_actions_enabled=false/.test(admUnknownDoc), "admittance UNKNOWN external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(admUnknownDoc), "admittance UNKNOWN live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(admUnknownDoc), "admittance UNKNOWN blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(admUnknownDoc), "admittance UNKNOWN never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(admUnknownDoc), "admittance UNKNOWN no email addresses");
ok(/assessment-intrinsic-admittance-unknown-cases\.md/.test(indexHtml), "console links admittance UNKNOWN assessment");
ok(/assessment-intrinsic-admittance-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links admittance UNKNOWN assessment");
ok(/assessment-intrinsic-admittance-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links admittance UNKNOWN assessment");
near(Math.hypot(15.36, 12.09), 19.5473, 0.001, "mixed swapped parts imply |Y| 19.5473 mS");
near(Math.hypot(15.36, 12.09) - 17.09, 2.4573, 0.001, "mixed filed |Y| undershoots by 2.4573 mS");
near(Math.hypot(19.34, 1.16), 19.3748, 0.001, "averaged parts imply |Y| 19.3748 mS");
near(Math.atan2(-1.16, 19.34) * 180 / Math.PI, -3.4324, 0.001, "averaged parts imply angle -3.4324");
near(19.55 - 19.27, 0.28, 0.0001, "magnitude-only vs lossless gap 0.28 mS");
ok(0.28 > 0.1 && 0.28 <= 0.30, "widening to 0.30 merges lossless into magnitude-only");
ok(/15\.36/.test(admUnknownDoc) && /19\.34/.test(admUnknownDoc) && /0\.28/.test(admUnknownDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(admUnknownDoc),
  "admittance UNKNOWN printed cases present");


// Advance 83: interface Gamma from admittances Gamma=(Y1-Y2)/(Y1+Y2).
const gammaAdmDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "interface-gamma-from-admittance.md"), "utf8");
ok(/Advance 83/.test(gammaAdmDoc), "gamma-from-Y titled");
ok(/ERIK IVAN RIVERA/.test(gammaAdmDoc), "gamma-from-Y attribution");
ok(/external_actions_enabled=false/.test(gammaAdmDoc), "gamma-from-Y external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaAdmDoc), "gamma-from-Y live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaAdmDoc), "gamma-from-Y blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(gammaAdmDoc), "gamma-from-Y never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaAdmDoc), "gamma-from-Y no email addresses");
ok(/interface-gamma-from-admittance\.md/.test(indexHtml), "console links gamma-from-Y");
ok(/interface-gamma-from-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma-from-Y");
near(fm.gammaFromAdmittanceReal, -0.522414, 0.000001, "fat->muscle Gamma-from-Y real");
near(fm.gammaFromAdmittanceImag, 0.015634, 0.000001, "fat->muscle Gamma-from-Y imag");
near(fm.gammaFromAdmittanceMagnitude, fm.gammaMagnitude, 1e-12, "Gamma-from-Y magnitude = Gamma-from-eta");
near(fm.gammaFromAdmittanceReal, fm.gammaReal, 1e-12, "Gamma-from-Y real = eta form");
near(fm.gammaFromAdmittanceImag, fm.gammaImag, 1e-12, "Gamma-from-Y imag = eta form");
near(mf.gammaFromAdmittanceReal, -fm.gammaFromAdmittanceReal, 1e-12, "Gamma-from-Y sign flips with direction");
near(fm.y1.re * 1000, 6.1171, 0.001, "fat Y1 real 6.1171 mS");
near(fm.y2.re * 1000, 19.4085, 0.001, "muscle Y2 real 19.4085 mS");
near(fm.y2.im * 1000, -2.3172, 0.001, "muscle Y2 imag -2.3172 mS");
near(fm.tauFromAdmittanceReal, 0.477586, 0.000001, "fat->muscle tau=2Y1/(Y1+Y2) real");
near(fm.tauFromAdmittanceImag, 0.015634, 0.000001, "fat->muscle tau-from-Y imag");
near(fm.tauFromAdmittanceReal, fm.tauReal, 1e-12, "tau-from-Y = 1+Gamma");
near(1.522414, mf.tauReal, 0.000001, "2Y2 slip equals reverse tau");
near((fm.y1.magnitudeS - fm.y2.magnitudeS) / (fm.y1.magnitudeS + fm.y2.magnitudeS), -0.522239, 0.000001, "magnitude-only Y Gamma -0.522239");
near(bm.gammaFromAdmittanceReal, 0.029891, 0.000001, "blood->muscle Gamma-from-Y real");
near(bm.gammaFromAdmittanceImag, -0.018041, 0.000001, "blood->muscle Gamma-from-Y imag");
near(sameMed.gammaFromAdmittanceMagnitude, 0, 1e-15, "same-medium Gamma-from-Y zero");
ok(Number.isNaN(sameMed.gammaPhaseDeg), "same-medium Gamma phase NaN not fabricated");
ok(/0\.522414/.test(gammaAdmDoc) && /178\.29/.test(gammaAdmDoc) && /0\.477586/.test(gammaAdmDoc),
  "gamma-from-Y printed signatures present");


// Advance 84: CoCalc Exercise AC Gamma from admittances in Python.
const gammaAdmPyDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-gamma-from-admittance.md"), "utf8");
ok(/Advance 84/.test(gammaAdmPyDoc), "gamma-from-Y python titled");
ok(/ERIK IVAN RIVERA/.test(gammaAdmPyDoc), "gamma-from-Y python attribution");
ok(/external_actions_enabled=false/.test(gammaAdmPyDoc), "gamma-from-Y python external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaAdmPyDoc), "gamma-from-Y python live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaAdmPyDoc), "gamma-from-Y python blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(gammaAdmPyDoc), "gamma-from-Y python never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaAdmPyDoc), "gamma-from-Y python no email addresses");
ok(/cocalc-exercise-gamma-from-admittance\.md/.test(indexHtml), "console links gamma-from-Y python");
ok(/cocalc-exercise-gamma-from-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma-from-Y python");
ok(/cocalc-exercise-gamma-from-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links gamma-from-Y python");
ok(/gamma_from_admittance/.test(fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8")), "python gamma_from_admittance present");
near(fm.gammaFromAdmittanceReal, -0.522414, 0.000001, "AC fat->muscle Gamma-from-Y real");
near(fm.gammaFromAdmittanceImag, 0.015634, 0.000001, "AC fat->muscle Gamma-from-Y imag");
near(mf.gammaFromAdmittanceReal, 0.522414, 0.000001, "AC eta-order copy equals reverse Gamma");
near(fm.tauFromAdmittanceReal, 0.477586, 0.000001, "AC tau=2Y1/(Y1+Y2) real");
near(bm.gammaFromAdmittanceImag, -0.018041, 0.000001, "AC blood->muscle Gamma-from-Y imag");
ok(sameMed.gammaFromAdmittanceMagnitude === 0 && Number.isNaN(sameMed.gammaPhaseDeg), "AC same-medium Gamma zero phase NaN");
ok(/0\.522414/.test(gammaAdmPyDoc) && /178\.29/.test(gammaAdmPyDoc) && /0\.477586/.test(gammaAdmPyDoc) && /-0\.522239|−0\.522239/.test(gammaAdmPyDoc),
  "gamma-from-Y python printed signatures present");


// Advance 85: assessment Gamma-from-admittances ordering.
const gammaAdmAssess = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-gamma-from-admittance.md"), "utf8");
ok(/Advance 85/.test(gammaAdmAssess), "gamma-from-Y assessment titled");
ok(/ERIK IVAN RIVERA/.test(gammaAdmAssess), "gamma-from-Y assessment attribution");
ok(/external_actions_enabled=false/.test(gammaAdmAssess), "gamma-from-Y assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaAdmAssess), "gamma-from-Y assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaAdmAssess), "gamma-from-Y assessment blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(gammaAdmAssess), "gamma-from-Y assessment never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaAdmAssess), "gamma-from-Y assessment no email addresses");
ok(/assessment-gamma-from-admittance\.md/.test(indexHtml), "console links gamma-from-Y assessment");
ok(/assessment-gamma-from-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma-from-Y assessment");
ok(/assessment-gamma-from-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links gamma-from-Y assessment");
const fb85 = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("fat"), medium2: med("bone") });
ok(fm.gammaMagnitude > sf.gammaMagnitude && sf.gammaMagnitude > mb.gammaMagnitude &&
   mb.gammaMagnitude > fb85.gammaMagnitude && fb85.gammaMagnitude > sm.gammaMagnitude &&
   sm.gammaMagnitude > bm.gammaMagnitude, "gamma-from-Y |Gamma| ordering recomputed");
near(fm.gammaMagnitude / bm.gammaMagnitude, 14.9699, 0.001, "fat-muscle/blood-muscle |Gamma| ratio 14.9699");
near(fm.reflectedPowerFraction / bm.reflectedPowerFraction, 224.0977, 0.01, "reflected-power ratio is |Gamma| ratio squared 224.0977");
near(bm.gammaPhaseDeg, -31.1133, 0.001, "blood->muscle phase -31.1133 farthest from axis");
near(mb.gammaPhaseDeg, 0.2811, 0.001, "muscle->bone phase 0.2811 yet reflects");
near(mb.reflectedPowerFraction * 100, 13.2976, 0.001, "muscle->bone reflected 13.2976%");
near(fb85.gammaPhaseDeg, 173.3604, 0.001, "fat->bone phase 173.3604");
near(sm.gammaPhaseDeg, -173.3599, 0.001, "skin->muscle phase -173.3599");
ok(Math.abs(bm.gammaPhaseDeg) > 180 - Math.abs(fb85.gammaPhaseDeg) &&
   Math.abs(bm.gammaPhaseDeg) > Math.abs(sf.gammaPhaseDeg), "smallest |Gamma| has farthest phase from axis");
near((fm.gammaReal + mf.gammaReal) / 2, 0, 1e-15, "averaging Gamma across directions fabricates zero");
near(fm.transmittedPowerFractionAtInterface, mf.transmittedPowerFractionAtInterface, 1e-12, "crossing power direction-symmetric despite |tau|");
ok(/14\.97/.test(gammaAdmAssess) && /224\.10/.test(gammaAdmAssess) && /31\.11/.test(gammaAdmAssess) && /0\.522239/.test(gammaAdmAssess),
  "gamma-from-Y assessment printed signatures present");

// Advance 86: troubleshooting Gamma-from-admittances signatures.
const gammaAdmTrouble = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-gamma-from-admittance.md"), "utf8");
ok(/Advance 86/.test(gammaAdmTrouble), "gamma-from-Y troubleshooting titled");
ok(/ERIK IVAN RIVERA/.test(gammaAdmTrouble), "gamma-from-Y troubleshooting attribution");
ok(/external_actions_enabled=false/.test(gammaAdmTrouble), "gamma-from-Y troubleshooting external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaAdmTrouble), "gamma-from-Y troubleshooting live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaAdmTrouble), "gamma-from-Y troubleshooting blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(gammaAdmTrouble), "gamma-from-Y troubleshooting never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaAdmTrouble), "gamma-from-Y troubleshooting no email addresses");
ok(/troubleshooting-gamma-from-admittance\.md/.test(indexHtml), "console links gamma-from-Y troubleshooting");
ok(/troubleshooting-gamma-from-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma-from-Y troubleshooting");
ok(/troubleshooting-gamma-from-admittance\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")), "troubleshooting index links gamma-from-Y case");
near((fm.y1.re - fm.y2.re) / (fm.y1.re + fm.y2.re), -0.520711, 0.000001, "G-only Gamma -0.520711");
near((fm.y1.im - fm.y2.im) / (fm.y1.im + fm.y2.im), -0.665859, 0.000001, "B-only Gamma -0.665859");
near((bm.y1.re - bm.y2.re) / (bm.y1.re + bm.y2.re), 0.027396, 0.000001, "blood G-only Gamma 0.027396");
near((bm.y1.im - bm.y2.im) / (bm.y1.im + bm.y2.im), 0.160341, 0.000001, "blood B-only Gamma 0.160341");
near((Math.sqrt(5.28) - Math.sqrt(52.7)) / (Math.sqrt(5.28) + Math.sqrt(52.7)), -0.519148, 0.000001, "lossless-Y Gamma -0.519148");
near(1 / fm.gammaMagnitude, 1.913332, 0.000001, "reciprocal Gamma magnitude 1.913332");
near(1 / bm.gammaMagnitude, 28.642379, 0.000001, "blood reciprocal Gamma magnitude 28.642379");
near(fm.tauFromAdmittanceReal / 2, 0.238793, 0.000001, "tau missing factor 2 real 0.238793");
near(fm.tauMagnitude * fm.tauMagnitude * 100, 22.833236, 0.000001, "|tau|^2 22.833236% not transmitted power");
near(bm.tauMagnitude * bm.tauMagnitude * 100, 106.100079, 0.000001, "blood |tau|^2 106.100079% over 100");
near(fm.gammaPhaseDeg * Math.PI / 180, 3.111675, 0.000001, "radians-as-degrees 3.111675");
near(Math.abs(sf.y1.magnitudeS - sf.y2.magnitudeS) / Math.abs(mb.y1.magnitudeS - mb.y2.magnitudeS), 1.009376, 0.000001, "skin-fat/muscle-bone |Y| gap ratio 1.009376");
near(sf.gammaMagnitude / mb.gammaMagnitude, 1.270125, 0.000001, "skin-fat/muscle-bone |Gamma| ratio 1.270125");
ok(/0\.665859/.test(gammaAdmTrouble) && /1\.9133/.test(gammaAdmTrouble) && /0\.519211/.test(gammaAdmTrouble) && /52\.26/.test(gammaAdmTrouble),
  "gamma-from-Y troubleshooting printed signatures present");

// Advance 87: CoCalc Exercise AD grading Gamma-from-admittances.
const gammaAdmGrading = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-gamma-from-admittance-grading.md"), "utf8");
ok(/Advance 87/.test(gammaAdmGrading), "gamma-from-Y grading titled");
ok(/ERIK IVAN RIVERA/.test(gammaAdmGrading), "gamma-from-Y grading attribution");
ok(/external_actions_enabled=false/.test(gammaAdmGrading), "gamma-from-Y grading external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaAdmGrading), "gamma-from-Y grading live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaAdmGrading), "gamma-from-Y grading blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(gammaAdmGrading), "gamma-from-Y grading never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaAdmGrading), "gamma-from-Y grading no email addresses");
ok(/cocalc-exercise-gamma-from-admittance-grading\.md/.test(indexHtml), "console links gamma-from-Y grading");
ok(/cocalc-exercise-gamma-from-admittance-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma-from-Y grading");
ok(/cocalc-exercise-gamma-from-admittance-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links gamma-from-Y grading");
const nb87 = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/def grade_gamma_from_admittance/.test(nb87) && /GAMMA_FROM_ADMITTANCE_SIGNATURES/.test(nb87), "notebook grade_gamma_from_admittance present");
near(fm.gammaFromAdmittanceReal, -0.522414, 0.000001, "AD correct Re Gamma -0.522414");
near(fm.gammaFromAdmittanceImag, 0.015634, 0.000001, "AD correct Im Gamma 0.015634");
near(fm.reflectedPowerFraction * 100, 27.3161, 0.001, "AD correct reflected 27.3161%");
near(fm.gammaPhaseDeg, 178.2859, 0.001, "AD correct phase 178.2859");
near(Math.pow(0.522239, 2) * 100, 27.2734, 0.001, "AD |Y|-only reflected 27.2734%");
near(Math.pow(0.520711, 2) * 100, 27.1139, 0.001, "AD G-only reflected 27.1139%");
near(Math.pow(0.665859, 2) * 100, 44.3368, 0.001, "AD B-only reflected 44.3368%");
near(Math.pow(0.519148, 2) * 100, 26.9514, 0.001, "AD lossless reflected 26.9514%");
ok(/ETA_ORDER_COPY/.test(gammaAdmGrading) && /RECIPROCAL_SUM_DIFFERENCE/.test(gammaAdmGrading) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(gammaAdmGrading),
  "gamma-from-Y grading printed signatures present");

// Advance 88: assessment Exercise AD UNKNOWN cases.
const gammaAdmUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-gamma-from-admittance-unknown-cases.md"), "utf8");
ok(/Advance 88/.test(gammaAdmUnknownDoc), "gamma-from-Y UNKNOWN assessment titled");
ok(/ERIK IVAN RIVERA/.test(gammaAdmUnknownDoc), "gamma-from-Y UNKNOWN attribution");
ok(/external_actions_enabled=false/.test(gammaAdmUnknownDoc), "gamma-from-Y UNKNOWN external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaAdmUnknownDoc), "gamma-from-Y UNKNOWN live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaAdmUnknownDoc), "gamma-from-Y UNKNOWN blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(gammaAdmUnknownDoc), "gamma-from-Y UNKNOWN never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaAdmUnknownDoc), "gamma-from-Y UNKNOWN no email addresses");
ok(/assessment-gamma-from-admittance-unknown-cases\.md/.test(indexHtml), "console links gamma-from-Y UNKNOWN assessment");
ok(/assessment-gamma-from-admittance-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma-from-Y UNKNOWN assessment");
ok(/assessment-gamma-from-admittance-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links gamma-from-Y UNKNOWN assessment");
near(Math.abs(-0.520711 - -0.522239), 0.001528, 0.000001, "AD G-only/|Y|-only Re gap 0.001528");
near(Math.abs(27.27 - 27.11), 0.16, 0.000001, "AD G-only/|Y|-only reflected gap 0.16pp");
near((-0.522414 + -0.519148) / 2, -0.520781, 0.000001, "AD averaged Re Gamma -0.520781");
near((0.015634 + 0) / 2, 0.007817, 0.000001, "AD averaged Im Gamma 0.007817");
near(Math.pow(Math.hypot(-0.520781, 0.007817), 2) * 100, 27.1274, 0.001, "AD averaged pair implies 27.1274%");
near(Math.atan2(0.007817, -0.520781) * 180 / Math.PI, 179.1400, 0.001, "AD averaged pair implies 179.1400 deg");
ok(/UNKNOWN_LOG_BOTH_INPUT_SETS/.test(gammaAdmUnknownDoc) && /G_ONLY/.test(gammaAdmUnknownDoc) && /MAGNITUDE_Y_ONLY/.test(gammaAdmUnknownDoc),
  "gamma-from-Y UNKNOWN printed labels present");

// Advance 89: interface Gamma from refractive indices.
const gammaNdoc = fs.readFileSync(path.join(__dirname, "..", "docs", "interface-gamma-from-refractive-index.md"), "utf8");
ok(/Advance 89/.test(gammaNdoc), "gamma-from-N titled");
ok(/ERIK IVAN RIVERA/.test(gammaNdoc), "gamma-from-N attribution");
ok(/external_actions_enabled=false/.test(gammaNdoc), "gamma-from-N external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaNdoc), "gamma-from-N live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaNdoc), "gamma-from-N blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(gammaNdoc), "gamma-from-N never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaNdoc), "gamma-from-N no email addresses");
ok(/interface-gamma-from-refractive-index\.md/.test(indexHtml), "console links gamma-from-N");
ok(/interface-gamma-from-refractive-index\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma-from-N");
near(fm.n1.re, 2.304487, 0.000001, "fat n' 2.304487");
near(fm.n1.im, -0.175103, 0.000001, "fat Im N -0.175103");
near(fm.n2.re, 7.311777, 0.000001, "muscle n' 7.311777");
near(fm.n2.im, -0.872975, 0.000001, "muscle Im N -0.872975");
near(fm.n2.magnitude, 7.363706, 0.000001, "muscle |N| 7.363706");
near(fm.n2.phaseDeg, -6.8085, 0.001, "muscle angle N -6.8085");
near(fm.n2.phaseDeg, -fm.eta2.phaseDeg, 1e-9, "angle N = -angle eta");
near(fm.gammaFromRefractiveIndexReal, -0.522414, 0.000001, "fat-muscle Gamma-from-N real -0.522414");
near(fm.gammaFromRefractiveIndexImag, 0.015634, 0.000001, "fat-muscle Gamma-from-N imag 0.015634");
near(fm.gammaFromRefractiveIndexMagnitude, 0.522648, 0.000001, "fat-muscle |Gamma-from-N| 0.522648");
near(fm.tauFromRefractiveIndexReal, 0.477586, 0.000001, "fat-muscle tau-from-N real 0.477586");
near(fm.tauFromRefractiveIndexImag, 0.015634, 0.000001, "fat-muscle tau-from-N imag 0.015634");
[fm, mf, sm, mb, bm, sf, sameMed].forEach(function (r, i) {
  near(r.gammaFromRefractiveIndexReal, r.gammaReal, 1e-12, "Gamma-from-N = Gamma-from-eta real row " + i);
  near(r.gammaFromRefractiveIndexImag, r.gammaImag, 1e-12, "Gamma-from-N = Gamma-from-eta imag row " + i);
  near(r.gammaFromRefractiveIndexReal, r.gammaFromAdmittanceReal, 1e-12, "Gamma-from-N = Gamma-from-Y real row " + i);
  near(r.tauFromRefractiveIndexReal, r.tauReal, 1e-12, "tau-from-N = tau real row " + i);
});
near((fm.n1.magnitude - fm.n2.magnitude) / (fm.n1.magnitude + fm.n2.magnitude), -0.522239, 0.000001, "|N|-only Gamma -0.522239");
near((fm.n1.re - fm.n2.re) / (fm.n1.re + fm.n2.re), -0.520711, 0.000001, "n'-only Gamma -0.520711");
near((-fm.n1.im + fm.n2.im) / (-fm.n1.im - fm.n2.im), -0.665859, 0.000001, "kappa-only Gamma -0.665859");
near((Math.sqrt(5.28) - Math.sqrt(52.7)) / (Math.sqrt(5.28) + Math.sqrt(52.7)), -0.519148, 0.000001, "lossless-N Gamma -0.519148");
near(bm.gammaFromRefractiveIndexReal, 0.029891, 0.000001, "blood-muscle Gamma-from-N real 0.029891");
near(bm.gammaFromRefractiveIndexImag, -0.018041, 0.000001, "blood-muscle Gamma-from-N imag -0.018041");
near((bm.n1.magnitude - bm.n2.magnitude) / (bm.n1.magnitude + bm.n2.magnitude), 0.029881, 0.000001, "blood |N|-only 0.029881");
// Equal-muR condition: same eps, muR2=4 -> N form -1/3, eta form +1/3.
const muMismatch = interfaceReflection({ frequencyHz: 2.45e9,
  medium1: { relativePermittivity: 52.7, conductivity: 1.74, relativePermeability: 1 },
  medium2: { relativePermittivity: 52.7, conductivity: 1.74, relativePermeability: 4 } });
near(muMismatch.gammaFromRefractiveIndexReal, -1 / 3, 1e-12, "muR mismatch N form -1/3");
near(muMismatch.gammaReal, 1 / 3, 1e-12, "muR mismatch eta form +1/3");
ok(/0\.522239/.test(gammaNdoc) && /0\.665859/.test(gammaNdoc) && /0\.519148/.test(gammaNdoc),
  "gamma-from-N printed signatures present");

// Advance 91: assessment Gamma-from-refractive-indices ordering.
const gammaNAssess = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-gamma-from-refractive-index.md"), "utf8");
ok(/Advance 91/.test(gammaNAssess), "gamma-from-N assessment titled");
ok(/ERIK IVAN RIVERA/.test(gammaNAssess), "gamma-from-N assessment attribution");
ok(/external_actions_enabled=false/.test(gammaNAssess), "gamma-from-N assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaNAssess), "gamma-from-N assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaNAssess), "gamma-from-N assessment blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(gammaNAssess), "gamma-from-N assessment never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaNAssess), "gamma-from-N assessment no email addresses");
ok(/assessment-gamma-from-refractive-index\.md/.test(indexHtml), "console links gamma-from-N assessment");
ok(/assessment-gamma-from-refractive-index\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma-from-N assessment");
ok(/assessment-gamma-from-refractive-index\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links gamma-from-N assessment");
const fb91 = interfaceReflection({ frequencyHz: 2.45e9, medium1: med("fat"), medium2: med("bone") });
ok(fm.gammaFromRefractiveIndexMagnitude > sf.gammaFromRefractiveIndexMagnitude &&
   sf.gammaFromRefractiveIndexMagnitude > mb.gammaFromRefractiveIndexMagnitude &&
   mb.gammaFromRefractiveIndexMagnitude > fb91.gammaFromRefractiveIndexMagnitude &&
   fb91.gammaFromRefractiveIndexMagnitude > sm.gammaFromRefractiveIndexMagnitude &&
   sm.gammaFromRefractiveIndexMagnitude > bm.gammaFromRefractiveIndexMagnitude,
  "gamma-from-N |Gamma| ordering recomputed");
near(fm.gammaFromRefractiveIndexMagnitude / bm.gammaFromRefractiveIndexMagnitude, 14.9699, 0.001, "gamma-from-N |Gamma| ratio 14.9699");
near(fm.reflectedPowerFraction / bm.reflectedPowerFraction, 224.0977, 0.01, "gamma-from-N reflected ratio squared 224.0977");
near(sf.gammaPhaseDeg, -2.9951, 0.001, "skin->fat phase -2.9951");
near(fb91.gammaPhaseDeg, 173.3604, 0.001, "fat->bone phase 173.3604");
near(sm.gammaPhaseDeg, -173.3599, 0.001, "skin->muscle phase -173.3599");
near(bm.gammaPhaseDeg, -31.1133, 0.001, "blood->muscle phase -31.1133 farthest from axis");
near(Math.pow(0.665859, 2) * 100, 44.3368, 0.001, "kappa-only reflected 44.3368% fails outright");
near(-fm.gammaPhaseDeg, -178.2859, 0.001, "conjugated N phase -178.2859");
ok(/14\.97/.test(gammaNAssess) && /224\.10/.test(gammaNAssess) && /31\.11/.test(gammaNAssess) &&
   /0\.522239/.test(gammaNAssess) && /0\.665859/.test(gammaNAssess),
  "gamma-from-N assessment printed signatures present");


// Advance 92: troubleshooting Gamma-from-refractive-indices signatures.
const gammaNTrouble = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-gamma-from-refractive-index.md"), "utf8");
ok(/Advance 92/.test(gammaNTrouble), "gamma-from-N troubleshooting titled");
ok(/ERIK IVAN RIVERA/.test(gammaNTrouble), "gamma-from-N troubleshooting attribution");
ok(/external_actions_enabled=false/.test(gammaNTrouble), "gamma-from-N troubleshooting external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaNTrouble), "gamma-from-N troubleshooting live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaNTrouble), "gamma-from-N troubleshooting blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(gammaNTrouble), "gamma-from-N troubleshooting never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaNTrouble), "gamma-from-N troubleshooting no email addresses");
ok(/troubleshooting-gamma-from-refractive-index\.md/.test(indexHtml), "console links gamma-from-N troubleshooting");
ok(/troubleshooting-gamma-from-refractive-index\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma-from-N troubleshooting");
ok(/troubleshooting-gamma-from-refractive-index\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")), "troubleshooting index links gamma-from-N case");
// Recompute signatures from cited points via calculator N values.
function cdiv(a,b){const d=b[0]*b[0]+b[1]*b[1];return [(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d];}
const nFat=[fm.n1.re,fm.n1.im], nMus=[fm.n2.re,fm.n2.im];
const gEps=cdiv([5.28-52.7, -(0.11-1.74)/(2*Math.PI*2.45e9*8.8541878128e-12)],[5.28+52.7, -(0.11+1.74)/(2*Math.PI*2.45e9*8.8541878128e-12)]);
near(gEps[0], -0.821152, 0.000001, "eps-filed-as-N real -0.821152");
near(gEps[1], 0.014029, 0.000001, "eps-filed-as-N imag 0.014029");
near(Math.hypot(gEps[0],gEps[1]), 0.821272, 0.000001, "eps-filed-as-N |Gamma| 0.821272");
const gRecip=cdiv([nFat[0]+nMus[0],nFat[1]+nMus[1]],[nFat[0]-nMus[0],nFat[1]-nMus[1]]);
near(gRecip[0], -1.912476, 0.000001, "reciprocal N real -1.912476");
near(Math.hypot(gRecip[0],gRecip[1]), 1.913332, 0.000001, "reciprocal N |Gamma| 1.913332");
near((fm.n1.magnitude-fm.n2.magnitude)/(fm.n1.magnitude+fm.n2.magnitude), -0.522239, 0.000001, "|N|-only -0.522239");
near((fm.n1.re-fm.n2.re)/(fm.n1.re+fm.n2.re), -0.520711, 0.000001, "n-prime-only -0.520711");
near(((-fm.n1.im)-(-fm.n2.im))/((-fm.n1.im)+(-fm.n2.im)), -0.665859, 0.000001, "kappa-only -0.665859");
near((Math.sqrt(5.28)-Math.sqrt(52.7))/(Math.sqrt(5.28)+Math.sqrt(52.7)), -0.519148, 0.000001, "lossless N -0.519148");
near(fm.tauFromRefractiveIndexReal, 0.477586, 0.000001, "tau-from-N real 0.477586");
near(1-fm.reflectedPowerFraction, 0.726839, 0.000001, "crossing power 72.68%");
near(sf.n1.magnitude-sf.n2.magnitude, 3.972252, 0.000001, "skin-fat |N| gap 3.972");
near(mb.n1.magnitude-mb.n2.magnitude, 3.935353, 0.000001, "muscle-bone |N| gap 3.935");
ok(/0\.821152/.test(gammaNTrouble) && /1\.9133/.test(gammaNTrouble) && /0\.519211/.test(gammaNTrouble),
  "gamma-from-N troubleshooting printed signatures present");


// Advance 93: CoCalc Exercise AF grading Gamma-from-N signatures.
const gammaNGrade = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-gamma-from-refractive-index-grading.md"), "utf8");
ok(/Advance 93/.test(gammaNGrade), "gamma-from-N grading titled");
ok(/ERIK IVAN RIVERA/.test(gammaNGrade), "gamma-from-N grading attribution");
ok(/external_actions_enabled=false/.test(gammaNGrade), "gamma-from-N grading external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaNGrade), "gamma-from-N grading live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaNGrade), "gamma-from-N grading blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(gammaNGrade), "gamma-from-N grading never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaNGrade), "gamma-from-N grading no email addresses");
ok(/cocalc-exercise-gamma-from-refractive-index-grading\.md/.test(indexHtml), "console links gamma-from-N grading");
ok(/cocalc-exercise-gamma-from-refractive-index-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma-from-N grading");
ok(/cocalc-exercise-gamma-from-refractive-index-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links gamma-from-N grading");
ok(/EPSILON_AS_N/.test(gammaNGrade) && /MAGNITUDE_N_ONLY/.test(gammaNGrade) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(gammaNGrade),
  "gamma-from-N grading signature names present");
// Recompute the unique + near-cluster signatures from cited points.
near(Math.hypot(gEps[0], gEps[1]) ** 2 * 100, 67.4488, 0.001, "EPSILON_AS_N reflected 67.4488%");
near(Math.atan2(gEps[1], gEps[0]) * 180 / Math.PI, 179.0212, 0.001, "EPSILON_AS_N phase 179.0212");
near(fm.gammaFromRefractiveIndexReal, -0.522414, 0.000001, "CORRECT real -0.522414");
near(fm.gammaFromRefractiveIndexImag, 0.015634, 0.000001, "CORRECT imag +0.015634");
near(bm.gammaFromRefractiveIndexReal, 0.029891, 0.000001, "wrong-interface real 0.029891");
near(bm.gammaFromRefractiveIndexImag, -0.018041, 0.000001, "wrong-interface imag -0.018041");
ok(Math.abs(-0.522239 - -0.520711) > 0.001 && Math.abs(-0.520711 - -0.519148) > 0.001,
  "near cluster separations exceed 2x part tolerance");
ok(/0\.821152/.test(gammaNGrade) && /366\.08/.test(gammaNGrade) && /44\.34/.test(gammaNGrade),
  "gamma-from-N grading printed signatures present");

// Advance 94: assessment Exercise AF UNKNOWN cases.
const gammaNUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-gamma-from-refractive-index-unknown-cases.md"), "utf8");
ok(/Advance 94/.test(gammaNUnknownDoc), "gamma-from-N UNKNOWN assessment titled");
ok(/ERIK IVAN RIVERA/.test(gammaNUnknownDoc), "gamma-from-N UNKNOWN attribution");
ok(/external_actions_enabled=false/.test(gammaNUnknownDoc), "gamma-from-N UNKNOWN external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(gammaNUnknownDoc), "gamma-from-N UNKNOWN live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(gammaNUnknownDoc), "gamma-from-N UNKNOWN blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(gammaNUnknownDoc), "gamma-from-N UNKNOWN never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(gammaNUnknownDoc), "gamma-from-N UNKNOWN no email addresses");
ok(/assessment-gamma-from-refractive-index-unknown-cases\.md/.test(indexHtml), "console links gamma-from-N UNKNOWN assessment");
ok(/assessment-gamma-from-refractive-index-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links gamma-from-N UNKNOWN assessment");
ok(/assessment-gamma-from-refractive-index-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links gamma-from-N UNKNOWN assessment");
near(Math.abs(179.02 - 178.29), 0.73, 0.000001, "AF epsilon/correct phase gap 0.73 deg");
near((-0.522414 + -0.821152) / 2, -0.671783, 0.000001, "AF averaged Re Gamma -0.671783");
near((0.015634 + 0.014029) / 2, 0.014832, 0.000001, "AF averaged Im Gamma 0.014832");
near(Math.pow(Math.hypot(-0.671783, 0.014832), 2) * 100, 45.1512, 0.001, "AF averaged pair implies 45.1512%");
near(Math.atan2(0.014832, -0.671783) * 180 / Math.PI, 178.7352, 0.001, "AF averaged pair implies 178.7352 deg");
near(Math.abs(-0.520711 - -0.522239), 0.001528, 0.000001, "AF n-prime/|N|-only Re gap 0.001528");
near(Math.abs(27.27 - 27.11), 0.16, 0.000001, "AF n-prime/|N|-only reflected gap 0.16pp");
ok(/UNKNOWN_LOG_BOTH_INPUT_SETS/.test(gammaNUnknownDoc) && /EPSILON_AS_N/.test(gammaNUnknownDoc) && /N_PRIME_ONLY/.test(gammaNUnknownDoc) && /MAGNITUDE_N_ONLY/.test(gammaNUnknownDoc),
  "gamma-from-N UNKNOWN printed labels present");


// Advance 95: attenuation per wavelength alpha*lambda = 2*pi*kappa/n'.
const perWaveDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "attenuation-per-wavelength.md"), "utf8");
ok(/Advance 95/.test(perWaveDoc), "per-wavelength titled");
ok(/ERIK IVAN RIVERA/.test(perWaveDoc), "per-wavelength attribution");
ok(/external_actions_enabled=false/.test(perWaveDoc), "per-wavelength external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(perWaveDoc), "per-wavelength live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(perWaveDoc), "per-wavelength blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(perWaveDoc), "per-wavelength never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(perWaveDoc), "per-wavelength no email addresses");
ok(/attenuation-per-wavelength\.md/.test(indexHtml), "console links per-wavelength");
ok(/attenuation-per-wavelength\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links per-wavelength");
// Recompute from cited 2.45 GHz points (Moqadam & Kazemi 2023 Table 2).
function pw(eps, sigma) { return calculate({ frequencyHz: 2.45e9, relativePermittivity: eps, conductivity: sigma }); }
const pwBlood = pw(58.2, 2.54), pwSkin = pw(38, 1.46), pwBone = pw(11.4, 0.39),
      pwMuscle = pw(52.7, 1.74), pwFat = pw(5.28, 0.11);
near(pwMuscle.attenuationNpPerWavelength, 0.750168, 1e-6, "muscle alpha*lambda 0.750168");
near(pwMuscle.attenuationDbPerWavelength, 6.515877, 1e-6, "muscle dB/lambda 6.515877");
near(pwMuscle.fieldRemainingAfterOneWavelength * 100, 47.2287, 1e-4, "muscle field left 47.23%");
near(pwMuscle.powerRemainingAfterOneWavelength * 100, 22.3055, 1e-4, "muscle power left 22.31%");
near(pwMuscle.skinDepthInWavelengths, 1.333035, 1e-6, "muscle delta/lambda 1.333035");
near(pwBlood.attenuationDbPerWavelength, 8.524203, 1e-6, "blood dB/lambda 8.524203");
near(pwSkin.attenuationDbPerWavelength, 7.544974, 1e-6, "skin dB/lambda 7.544974");
near(pwBone.attenuationDbPerWavelength, 6.744433, 1e-6, "bone dB/lambda 6.744433");
near(pwFat.attenuationDbPerWavelength, 4.146805, 1e-6, "fat dB/lambda 4.146805");
ok(pwBlood.attenuationNpPerWavelength > pwSkin.attenuationNpPerWavelength &&
   pwSkin.attenuationNpPerWavelength > pwBone.attenuationNpPerWavelength &&
   pwBone.attenuationNpPerWavelength > pwMuscle.attenuationNpPerWavelength &&
   pwMuscle.attenuationNpPerWavelength > pwFat.attenuationNpPerWavelength,
  "per-wavelength ordering blood>skin>bone>muscle>fat (tan delta, not alpha)");
ok(pwMuscle.attenuationNpPerM > pwSkin.attenuationNpPerM,
  "alpha ordering muscle>skin is the reverse tell");
near(pwBlood.attenuationNpPerWavelength / pwFat.attenuationNpPerWavelength, 2.0556, 1e-4, "blood/fat per-wavelength ratio 2.0556");
near(pwMuscle.attenuationNpPerWavelength,
     2 * Math.PI * pwMuscle.extinctionCoefficient / pwMuscle.refractiveIndexReal, 1e-12,
  "alpha*lambda = 2*pi*kappa/n' identity");
near(pwMuscle.powerRemainingAfterOneWavelength,
     pwMuscle.fieldRemainingAfterOneWavelength ** 2, 1e-15, "power left = field left squared");
near(pwMuscle.skinDepthInWavelengths * pwMuscle.attenuationNpPerWavelength, 1, 1e-12,
  "delta/lambda is exact reciprocal of alpha*lambda");
// Muscle sweep non-monotonic, lowest cited at 2.45 GHz.
const pwSweep = [[0.90e9, 55.03, 0.94, 1.042290], [1.80e9, 53.55, 1.34, 0.773157],
                 [3.00e9, 52.06, 2.14, 0.762374], [5.80e9, 48.485, 4.962, 0.972548]];
for (const [f, eps, sigma, expect] of pwSweep) {
  const c = calculate({ frequencyHz: f, relativePermittivity: eps, conductivity: sigma });
  near(c.attenuationNpPerWavelength, expect, 1e-6, `muscle sweep alpha*lambda ${expect}`);
  ok(c.attenuationNpPerWavelength > pwMuscle.attenuationNpPerWavelength,
    "2.45 GHz lowest cited muscle alpha*lambda");
}
// Error signatures + lossless limit.
near(pwMuscle.attenuationNpPerM * pwMuscle.wavelengthFreeSpaceM, 5.485061, 1e-6,
  "free-space lambda slip 5.485061");
near(pwMuscle.attenuationNpPerM / pwMuscle.phaseConstantRadPerM, 0.119393, 1e-6,
  "missing 2pi kappa/n' 0.119393");
near(2 * Math.PI * pwMuscle.effectiveLossTangent, 1.522032, 1e-6, "tan delta for tan(delta/2) 1.522032");
const pwLossless = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 0 });
near(pwLossless.attenuationNpPerWavelength, 0, 1e-15, "lossless alpha*lambda 0");
near(pwLossless.fieldRemainingAfterOneWavelength, 1, 1e-15, "lossless field left 1");
ok(pwLossless.skinDepthInWavelengths === Infinity, "lossless delta/lambda infinite");
ok(/8\.52/.test(perWaveDoc) && /5\.4851/.test(perWaveDoc) && /47\.23/.test(perWaveDoc),
  "per-wavelength printed signatures present");

// Advance 96: CoCalc Exercise AG attenuation per wavelength in Python.
const agDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-attenuation-per-wavelength.md"), "utf8");
ok(/Advance 96/.test(agDoc) && /Exercise AG/.test(agDoc), "exercise AG titled");
ok(/ERIK IVAN RIVERA/.test(agDoc), "exercise AG attribution");
ok(/external_actions_enabled=false/.test(agDoc), "exercise AG external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(agDoc), "exercise AG live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(agDoc), "exercise AG blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(agDoc), "exercise AG never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(agDoc), "exercise AG no email addresses");
ok(/cocalc-exercise-attenuation-per-wavelength\.md/.test(indexHtml), "console links exercise AG");
ok(/cocalc-exercise-attenuation-per-wavelength\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise AG");
ok(/attenuation_np_per_wavelength/.test(agDoc) && /0\.7502/.test(agDoc) && /5\.4851/.test(agDoc) && /47\.23/.test(agDoc),
  "exercise AG printed signatures present");

// Advance 97: assessment attenuation-per-wavelength ordering.
const perWaveAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-attenuation-per-wavelength.md"), "utf8");
ok(/Advance 97/.test(perWaveAssessDoc), "per-wavelength assessment titled");
ok(/ERIK IVAN RIVERA/.test(perWaveAssessDoc), "per-wavelength assessment attribution");
ok(/external_actions_enabled=false/.test(perWaveAssessDoc), "per-wavelength assessment external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(perWaveAssessDoc), "per-wavelength assessment live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(perWaveAssessDoc), "per-wavelength assessment blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(perWaveAssessDoc), "per-wavelength assessment never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(perWaveAssessDoc), "per-wavelength assessment no email addresses");
ok(/assessment-attenuation-per-wavelength\.md/.test(indexHtml), "console links per-wavelength assessment");
ok(/assessment-attenuation-per-wavelength\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links per-wavelength assessment");
ok(/assessment-attenuation-per-wavelength\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links per-wavelength assessment");
ok(pwSkin.attenuationNpPerWavelength / pwMuscle.attenuationNpPerWavelength > 1 &&
   pwSkin.attenuationNpPerM / pwMuscle.attenuationNpPerM < 1, "skin passes muscle per wavelength, not per metre");
near(pwSkin.attenuationNpPerWavelength / pwMuscle.attenuationNpPerWavelength, 1.1579, 1e-4, "skin/muscle alpha*lambda ratio 1.1579");
near(pwBone.attenuationNpPerWavelength / pwMuscle.attenuationNpPerWavelength, 1.0351, 1e-4, "bone/muscle alpha*lambda ratio 1.0351");
near(pwBone.attenuationNpPerM / pwMuscle.attenuationNpPerM, 0.4817, 1e-4, "bone/muscle alpha ratio 0.4817");
ok(pwFat.fieldRemainingAfterOneWavelength > pwMuscle.fieldRemainingAfterOneWavelength &&
   pwMuscle.fieldRemainingAfterOneWavelength > pwBone.fieldRemainingAfterOneWavelength &&
   pwBone.fieldRemainingAfterOneWavelength > pwSkin.fieldRemainingAfterOneWavelength &&
   pwSkin.fieldRemainingAfterOneWavelength > pwBlood.fieldRemainingAfterOneWavelength,
  "field-left exact reverse of alpha*lambda ordering");
ok(pwFat.skinDepthInWavelengths > pwMuscle.skinDepthInWavelengths &&
   pwMuscle.skinDepthInWavelengths > pwBone.skinDepthInWavelengths &&
   pwBone.skinDepthInWavelengths > pwSkin.skinDepthInWavelengths &&
   pwSkin.skinDepthInWavelengths > pwBlood.skinDepthInWavelengths,
  "delta/lambda exact reverse of alpha*lambda ordering");
near(pwMuscle.attenuationDbPerWavelength / 2, 3.2579, 1e-4, "half dB-rate slip 3.26");
near(pwMuscle.attenuationDbPerWavelength * 2, 13.0318, 1e-4, "double dB-rate slip 13.03");
ok(/1\.1579/.test(perWaveAssessDoc) && /1\.0351/.test(perWaveAssessDoc) && /62\.04/.test(perWaveAssessDoc) && /5\.4851/.test(perWaveAssessDoc),
  "per-wavelength assessment printed signatures present");


// Advance 98: troubleshooting attenuation-per-wavelength errors.
const perWaveTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-attenuation-per-wavelength.md"), "utf8");
ok(/Advance 98/.test(perWaveTroubleDoc), "per-wavelength troubleshooting titled");
ok(/ERIK IVAN RIVERA/.test(perWaveTroubleDoc), "per-wavelength troubleshooting attribution");
ok(/external_actions_enabled=false/.test(perWaveTroubleDoc), "per-wavelength troubleshooting external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(perWaveTroubleDoc), "per-wavelength troubleshooting live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(perWaveTroubleDoc), "per-wavelength troubleshooting blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(perWaveTroubleDoc), "per-wavelength troubleshooting never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(perWaveTroubleDoc), "per-wavelength troubleshooting no email addresses");
ok(/troubleshooting-attenuation-per-wavelength\.md/.test(indexHtml), "console links per-wavelength troubleshooting");
ok(/troubleshooting-attenuation-per-wavelength\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links per-wavelength troubleshooting");
ok(/troubleshooting-attenuation-per-wavelength\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")), "troubleshooting index links per-wavelength case");
// Signatures recomputed from cited muscle 2.45 GHz (pwMuscle, Advance 95).
near(pwMuscle.attenuationNpPerM * pwMuscle.wavelengthFreeSpaceM * 8.685889638, 47.6426, 1e-4, "free-space lambda 47.64 dB");
near(Math.exp(-pwMuscle.attenuationNpPerM * pwMuscle.wavelengthFreeSpaceM) * 100, 0.4148, 1e-4, "free-space field left 0.41%");
near(2 * Math.PI * pwMuscle.extinctionCoefficient, 5.485061, 1e-6, "2pi*kappa is free-space slip 5.485061");
near(pwMuscle.attenuationNpPerWavelength * Math.log(10), 1.7273, 1e-4, "ln10 slip 1.73 dB/lambda");
near(pwMuscle.attenuationNpPerM * pwMuscle.wavelengthFreeSpaceM / Math.sqrt(52.7), 0.755573, 1e-6, "lossless-lambda near-miss 0.7556");
function alFromTan(t) { return 2 * Math.PI * Math.tan(Math.atan(t) / 2); }
near(alFromTan(1.74 / 52.7), 0.103698, 1e-6, "sigma-as-epspp 0.1037");
near(alFromTan(2 * pwMuscle.effectiveLossTangent), 1.441879, 1e-6, "double-count 1.4419 not 1.5003");
ok(Math.abs(alFromTan(2 * pwMuscle.effectiveLossTangent) - 2 * pwMuscle.attenuationNpPerWavelength) > 0.05,
  "double-count alpha*lambda is not exactly double");
near(pwMuscle.attenuationNpPerM * pwMuscle.wavelengthInMediumM * 1000, 750.168, 1e-3, "lambda mm as m 750.17");
near(Math.exp(-pwMuscle.attenuationNpPerWavelength / 2) * 100, 68.7232, 1e-4, "half-wavelength field 68.72%");
near((1 - pwMuscle.fieldRemainingAfterOneWavelength) * 100, 52.7713, 1e-4, "field lost 52.77%");
near((1 - pwMuscle.powerRemainingAfterOneWavelength) * 100, 77.6945, 1e-4, "power lost 77.69%");
const pwMHz = calculate({ frequencyHz: 2.45e6, relativePermittivity: 52.7, conductivity: 1.74 });
near(pwMHz.attenuationNpPerWavelength, 6.257301, 1e-6, "GHz-as-MHz alpha*lambda 6.2573");
near(pwMHz.attenuationDbPerWavelength, 54.3502, 1e-4, "GHz-as-MHz 54.35 dB/lambda");
ok(pwMHz.attenuationNpPerWavelength < 2 * Math.PI, "GHz-as-MHz alpha*lambda saturates below 2pi");
ok(/5\.4851/.test(perWaveTroubleDoc) && /0\.7556/.test(perWaveTroubleDoc) &&
   /1\.4419/.test(perWaveTroubleDoc) && /6\.2573/.test(perWaveTroubleDoc) &&
   /750\.17/.test(perWaveTroubleDoc),
  "per-wavelength troubleshooting printed signatures present");


// Advance 99: CoCalc Exercise AH grade attenuation-per-wavelength signatures.
const ahDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-attenuation-per-wavelength-grading.md"), "utf8");
ok(/Advance 99/.test(ahDoc) && /Exercise AH/.test(ahDoc), "exercise AH titled");
ok(/ERIK IVAN RIVERA/.test(ahDoc), "exercise AH attribution");
ok(/external_actions_enabled=false/.test(ahDoc), "exercise AH external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(ahDoc), "exercise AH live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(ahDoc), "exercise AH blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(ahDoc), "exercise AH never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(ahDoc), "exercise AH no email addresses");
ok(/cocalc-exercise-attenuation-per-wavelength-grading\.md/.test(indexHtml), "console links exercise AH");
ok(/cocalc-exercise-attenuation-per-wavelength-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise AH");
ok(/cocalc-exercise-attenuation-per-wavelength-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise AH");
ok(/grade_attenuation_per_wavelength/.test(ahDoc), "exercise AH grader named");
// Signature quintuples recomputed from cited muscle 2.45 GHz (pwMuscle).
function quintuple(al) {
  return [al, 8.685889638 * al, Math.exp(-al) * 100, Math.exp(-2 * al) * 100, 1 / al];
}
const ahCases = [
  [pwMuscle.attenuationNpPerWavelength, 0.7502, 6.52, 47.23, 22.31, 1.333, "CORRECT"],
  [pwMuscle.attenuationNpPerM * pwMuscle.wavelengthFreeSpaceM, 5.4851, 47.64, 0.41, 0.00, 0.182, "FREE_SPACE"],
  [pwMuscle.attenuationNpPerWavelength / (2 * Math.PI), 0.1194, 1.04, 88.75, 78.76, 8.376, "MISSING_2PI"],
  [2 * Math.PI * pwMuscle.effectiveLossTangent, 1.5220, 13.22, 21.83, 4.76, 0.657, "TAN_DELTA"],
  [pwMuscle.attenuationNpPerM * pwMuscle.wavelengthFreeSpaceM / Math.sqrt(52.7), 0.7556, 6.56, 46.97, 22.07, 1.323, "LOSSLESS_LAMBDA"],
  [alFromTan(1.74 / 52.7), 0.1037, 0.90, 90.15, 81.27, 9.643, "SIGMA_AS_EPS_PP"],
  [alFromTan(2 * pwMuscle.effectiveLossTangent), 1.4419, 12.52, 23.65, 5.59, 0.694, "DOUBLE_COUNT"],
  [1.042290, 1.0423, 9.05, 35.26, 12.44, 0.959, "WRONG_POINT_0_90"],
  [0.972548, 0.9725, 8.45, 37.81, 14.30, 1.028, "WRONG_POINT_5_80"],
  [pwMHz.attenuationNpPerWavelength, 6.2573, 54.35, 0.19, 0.00, 0.160, "GHZ_AS_MHZ"],
];
for (const [al, np, db, field, power, delta, name] of ahCases) {
  const q = quintuple(al);
  near(q[0], np, 0.0005, `AH ${name} Np/lambda`);
  near(q[1], db, 0.05, `AH ${name} dB/lambda`);
  near(q[2], field, 0.05, `AH ${name} field-left`);
  near(q[3], power, 0.05, `AH ${name} power-left`);
  near(q[4], delta, 0.005, `AH ${name} delta/lambda`);
}
// One-field slips keep correct alpha*lambda with one wrong derived field.
near(pwMuscle.attenuationDbPerWavelength / 2, 3.26, 0.05, "AH half dB rate 3.26");
near(pwMuscle.attenuationDbPerWavelength * 2, 13.03, 0.05, "AH double dB rate 13.03");
near(pwMuscle.attenuationNpPerWavelength * Math.log(10), 1.73, 0.05, "AH ln10 dB rate 1.73");
near(pwMuscle.powerRemainingAfterOneWavelength * 100, 22.31, 0.05, "AH swapped field-left 22.31");
near(Math.exp(-pwMuscle.attenuationNpPerWavelength / 2) * 100, 68.72, 0.05, "AH half-wavelength field 68.72");
near((1 - pwMuscle.fieldRemainingAfterOneWavelength) * 100, 52.77, 0.05, "AH lost field 52.77");
near(pwMuscle.attenuationNpPerWavelength, 0.750, 0.005, "AH inverted delta 0.750");
near(pwMuscle.attenuationNpPerM, 44.8257, 0.001, "AH per-metre filed 44.8257");
near(pwMuscle.attenuationNpPerM * 8.685889638, 389.35, 0.05, "AH per-metre 389.35 dB");
ok(pwLossless.skinDepthInWavelengths === Infinity, "AH lossless delta/lambda infinite only");
// Near pairs separate beyond grading tolerance on Np/lambda.
ok(Math.abs(0.7556 - 0.7502) > 2 * 0.0005, "AH lossless-lambda separates from correct");
ok(Math.abs(0.1194 - 0.1037) > 2 * 0.0005, "AH missing-2pi separates from sigma-as-epspp");
ok(Math.abs(1.5220 - 1.4419) > 2 * 0.0005, "AH tan-delta separates from double-count");
ok(/0\.7556/.test(ahDoc) && /1\.4419/.test(ahDoc) && /750\.168/.test(ahDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(ahDoc),
  "exercise AH printed signatures present");

// Advance 100: assessment Exercise AH UNKNOWN cases.
const ahUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-attenuation-per-wavelength-unknown-cases.md"), "utf8");
ok(/Advance 100/.test(ahUnknownDoc) && /Exercise AH UNKNOWN/.test(ahUnknownDoc), "AH UNKNOWN titled");
ok(/ERIK IVAN RIVERA/.test(ahUnknownDoc), "AH UNKNOWN attribution");
ok(/external_actions_enabled=false/.test(ahUnknownDoc), "AH UNKNOWN external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(ahUnknownDoc), "AH UNKNOWN live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(ahUnknownDoc), "AH UNKNOWN blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(ahUnknownDoc), "AH UNKNOWN never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(ahUnknownDoc), "AH UNKNOWN no email addresses");
ok(/assessment-attenuation-per-wavelength-unknown-cases\.md/.test(indexHtml), "console links AH UNKNOWN");
ok(/assessment-attenuation-per-wavelength-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links AH UNKNOWN");
ok(/assessment-attenuation-per-wavelength-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links AH UNKNOWN");
// Mixed case: lossless-lambda alpha beside correct derived fields
// is outside tolerance of both signatures on some field.
ok(Math.abs(0.7556 - 0.7502) > 0.0005, "AH UNKNOWN mixed alpha outside CORRECT");
ok(Math.abs(47.23 - 46.97) > 0.05 && Math.abs(1.333 - 1.323) > 0.005,
  "AH UNKNOWN mixed fields outside LOSSLESS_LAMBDA");
// Averaged midpoint sits outside tolerance of both parents.
near((0.7502 + 0.7556) / 2, 0.7529, 1e-9, "AH UNKNOWN midpoint alpha");
ok(Math.abs(0.7529 - 0.7502) > 0.0005 && Math.abs(47.10 - 47.23) > 0.05,
  "AH UNKNOWN midpoint outside both");
// Widened windows would merge LOSSLESS_LAMBDA into CORRECT.
ok(Math.abs(0.7556 - 0.7502) <= 0.006 && Math.abs(6.56 - 6.52) <= 0.10 &&
   Math.abs(46.97 - 47.23) <= 0.30 && Math.abs(22.07 - 22.31) <= 0.30 &&
   Math.abs(1.323 - 1.333) <= 0.015, "AH UNKNOWN widening merges near pair");
ok(/0\.7529/.test(ahUnknownDoc) && /LOSSLESS_LAMBDA/.test(ahUnknownDoc) &&
   /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(ahUnknownDoc),
  "AH UNKNOWN printed cases present");

// Advance 101: wavelength in the medium lambda = 2*pi/beta.
const waveDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "wavelength-in-medium.md"), "utf8");
ok(/Advance 101/.test(waveDoc), "wavelength titled");
ok(/ERIK IVAN RIVERA/.test(waveDoc), "wavelength attribution");
ok(/external_actions_enabled=false/.test(waveDoc), "wavelength external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(waveDoc), "wavelength live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(waveDoc), "wavelength blood 5.8 UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(waveDoc), "wavelength no email addresses");
ok(/wavelength-in-medium\.md/.test(indexHtml), "console links wavelength");
ok(/wavelength-in-medium\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links wavelength");
function waveAt(id, ghz) { const p = point(id, ghz);
  return calculate({ frequencyHz: p.frequencyHz, relativePermittivity: p.relativePermittivity, conductivity: p.conductivitySPerM }); }
const wMuscle = waveAt("muscle", 2.45);
near(wMuscle.wavelengthInMediumM * 1000, 16.7352, 0.001, "101 muscle lambda mm");
near(wMuscle.halfWavelengthInMediumM * 1000, 8.3676, 0.001, "101 muscle lambda/2 mm");
near(wMuscle.quarterWavelengthInMediumM * 1000, 4.1838, 0.001, "101 muscle lambda/4 mm");
near(wMuscle.wavelengthCompressionRatio, 7.3118, 0.001, "101 muscle compression = n'");
near(wMuscle.cyclesPerMetre, 59.7542, 0.001, "101 muscle cycles/m");
near(wMuscle.wavelengthFreeSpaceM * 1000, 122.3643, 0.001, "101 lambda0 mm");
near(wMuscle.wavelengthCompressionRatio, wMuscle.refractiveIndexReal, 1e-6, "101 compression identity n'");
near(wMuscle.cyclesPerMetre * 2 * Math.PI, wMuscle.phaseConstantRadPerM, 1e-9, "101 cycles*2pi = beta");
near(wMuscle.halfWavelengthInMediumM * 2, wMuscle.wavelengthInMediumM, 1e-15, "101 half identity");
near(wMuscle.quarterWavelengthInMediumM * 4, wMuscle.wavelengthInMediumM, 1e-15, "101 quarter identity");
const wOrder = ["fat-not-infiltrated", "bone-cortical", "skin-dry", "muscle", "blood"].map(id => waveAt(id, 2.45));
const wMm = [53.0983, 35.9634, 19.6595, 16.7352, 15.8427];
wOrder.forEach((w, i) => near(w.wavelengthInMediumM * 1000, wMm[i], 0.001, `101 lambda order ${i}`));
ok(wOrder.every((w, i) => i === 0 || w.wavelengthInMediumM < wOrder[i-1].wavelengthInMediumM), "101 lambda descending fat>...>blood");
ok(wOrder.every((w, i) => i === 0 || w.cyclesPerMetre > wOrder[i-1].cyclesPerMetre), "101 cycles ascending reverse");
near(wOrder[0].wavelengthInMediumM / wOrder[4].wavelengthInMediumM, 3.3516, 0.001, "101 fat/blood lambda ratio");
for (const [ghz, mm, comp] of [[0.9,44.2812,7.5224],[1.8,22.5868,7.3738],[2.45,16.7352,7.3118],[3.0,13.7476,7.2690],[5.8,7.3337,7.0481]]) {
  const w = waveAt("muscle", ghz);
  near(w.wavelengthInMediumM * 1000, mm, 0.001, `101 sweep lambda ${ghz}`);
  near(w.wavelengthCompressionRatio, comp, 0.001, `101 sweep compression ${ghz}`);
}
near(waveAt("muscle",0.9).wavelengthInMediumM / waveAt("muscle",5.8).wavelengthInMediumM, 6.038, 0.005, "101 sweep lambda ratio not 6.444");
// Error signatures, muscle 2.45 GHz.
near(1000 / wMuscle.phaseConstantRadPerM, 2.6635, 0.001, "101 missing-2pi 1/beta mm");
near(wMuscle.wavelengthFreeSpaceM / Math.sqrt(52.7) * 1000, 16.8558, 0.001, "101 lossless lambda near-miss");
near(wMuscle.wavelengthFreeSpaceM / wMuscle.refractiveIndexMagnitude * 1000, 16.6172, 0.001, "101 |N| lambda low");
near(wMuscle.wavelengthFreeSpaceM / 52.7 * 1000, 2.3219, 0.001, "101 eps-as-n lambda");
ok(Math.abs(16.8558 - 16.7352) > 0.1, "101 lossless separates at 3 decimals");
ok(/16\.74/.test(waveDoc) && /122\.36/.test(waveDoc) && /59\.75/.test(waveDoc), "101 printed values present");


// Advance 102: CoCalc Exercise AI wavelength in medium in Python.
const aiDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-wavelength-in-medium.md"), "utf8");
ok(/Advance 102/.test(aiDoc) && /Exercise AI/.test(aiDoc), "exercise AI titled");
ok(/ERIK IVAN RIVERA/.test(aiDoc), "exercise AI attribution");
ok(/external_actions_enabled=false/.test(aiDoc), "exercise AI external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(aiDoc), "exercise AI live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(aiDoc), "exercise AI blood 5.8 UNAVAILABLE");
ok(/never an exposure/.test(aiDoc), "exercise AI never exposure instruction");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(aiDoc), "exercise AI no email addresses");
ok(/cocalc-exercise-wavelength-in-medium\.md/.test(indexHtml), "console links exercise AI");
ok(/cocalc-exercise-wavelength-in-medium\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise AI");
ok(/cocalc-exercise-wavelength-in-medium\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise AI");
ok(/half_wavelength_in_medium_m/.test(aiDoc) && /16\.74/.test(aiDoc) && /122\.36/.test(aiDoc) && /59\.75/.test(aiDoc),
  "exercise AI printed signatures present");
const aiNotebook = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/half_wavelength_in_medium_m/.test(aiNotebook) && /wavelength_compression_ratio/.test(aiNotebook) &&
   /cycles_per_metre/.test(aiNotebook) && /exercise AI wavelength-in-medium self-check PASS/.test(aiNotebook),
  "notebook carries exercise AI fields + self-check");

// Advance 103: assessment wavelength-in-medium ordering.
const waveAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-wavelength-in-medium.md"), "utf8");
ok(/Advance 103/.test(waveAssessDoc) && /wavelength-in-medium ordering/.test(waveAssessDoc), "103 titled");
ok(/ERIK IVAN RIVERA/.test(waveAssessDoc), "103 attribution");
ok(/external_actions_enabled=false/.test(waveAssessDoc), "103 external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(waveAssessDoc), "103 live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(waveAssessDoc), "103 blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(waveAssessDoc), "103 never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(waveAssessDoc), "103 no email addresses");
ok(/assessment-wavelength-in-medium\.md/.test(indexHtml), "console links 103");
ok(/assessment-wavelength-in-medium\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links 103");
ok(/assessment-wavelength-in-medium\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links 103");
// Compression and cycles orderings are the exact reverse of lambda.
ok(wOrder.every((w, i) => i === 0 || w.wavelengthCompressionRatio > wOrder[i-1].wavelengthCompressionRatio),
  "103 compression ascending fat<...<blood");
near(wOrder[4].wavelengthCompressionRatio / wOrder[0].wavelengthCompressionRatio, 3.3516, 0.001,
  "103 blood/fat compression ratio = fat/blood lambda ratio");
near(wOrder[0].cyclesPerMetre, 18.8330, 0.001, "103 fat cycles/m");
near(wOrder[4].cyclesPerMetre, 63.1205, 0.001, "103 blood cycles/m");
// Lambda reads epsilon-prime scale, not the alpha near-tie.
near(wOrder[2].wavelengthInMediumM / wMuscle.wavelengthInMediumM, 1.1747, 0.001, "103 skin/muscle lambda ratio");
near(wOrder[2].attenuationNpPerM / wMuscle.attenuationNpPerM, 0.9857, 0.001, "103 skin/muscle alpha ratio");
ok(wOrder[1].attenuationNpPerM < wMuscle.attenuationNpPerM / 2 &&
   wOrder[1].wavelengthInMediumM > 2 * wMuscle.wavelengthInMediumM,
  "103 bone alpha under half, lambda over double muscle");
// Slips separate from the correct muscle lambda at printed precision.
ok(Math.abs(16.8558 - 16.7352) > 0.1 && Math.abs(16.6172 - 16.7352) > 0.1, "103 near slips separate");
near(wMuscle.phaseConstantRadPerM / wMuscle.cyclesPerMetre, 2 * Math.PI, 1e-9, "103 beta/cycles = 2pi");
ok(/53\.10/.test(waveAssessDoc) && /1\.1747/.test(waveAssessDoc) && /6\.038/.test(waveAssessDoc) &&
   /375\.45/.test(waveAssessDoc), "103 printed values present");


// Advance 104: troubleshooting wavelength-in-medium signatures.
const waveTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-wavelength-in-medium.md"), "utf8");
ok(/Advance 104/.test(waveTroubleDoc), "104 titled");
ok(/ERIK IVAN RIVERA/.test(waveTroubleDoc), "104 attribution");
ok(/external_actions_enabled=false/.test(waveTroubleDoc), "104 external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(waveTroubleDoc), "104 live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(waveTroubleDoc), "104 blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(waveTroubleDoc), "104 never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(waveTroubleDoc), "104 no email addresses");
ok(/troubleshooting-wavelength-in-medium\.md/.test(indexHtml), "console links 104");
ok(/troubleshooting-wavelength-in-medium\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links 104");
ok(/troubleshooting-wavelength-in-medium\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")), "troubleshooting index links 104");
// Signatures recomputed from the cited muscle 2.45 GHz point.
near(1 / wMuscle.wavelengthFreeSpaceM, 8.1723, 0.001, "104 free-space cycles/m 8.17");
near(wMuscle.wavelengthInMediumM * 2 * Math.PI * 1000, 105.1505, 0.001, "104 extra-2pi lambda mm");
const wSigma = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 0, lossTangent: 1.74 / 52.7 });
near(wSigma.wavelengthInMediumM * 1000, 16.8535, 0.001, "104 sigma-as-epspp lambda mm");
near(wSigma.attenuationNpPerM, 6.1529, 0.001, "104 sigma-as-epspp alpha");
near(wSigma.wavelengthCompressionRatio, 7.2605, 0.001, "104 sigma-as-epspp compression");
const wLossless = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 0 });
near(wLossless.wavelengthInMediumM * 1000, 16.8558, 0.001, "104 lossless lambda mm");
ok(wLossless.attenuationNpPerM === 0, "104 lossless alpha zero names it");
// Near pair: lossless vs sigma-as-epspp separate only off lambda.
ok(Math.abs(wLossless.wavelengthInMediumM - wSigma.wavelengthInMediumM) * 1000 < 0.01,
  "104 lossless/sigma lambda near pair within 0.01 mm");
ok(Math.abs(wLossless.attenuationNpPerM - wSigma.attenuationNpPerM) > 1,
  "104 lossless/sigma separate on alpha");
const wDouble = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 1.74, lossTangent: wMuscle.effectiveLossTangent });
near(wDouble.wavelengthInMediumM * 1000, 16.4060, 0.001, "104 double-count lambda mm");
near(wDouble.relativePermittivityDoublePrime, 25.5320, 0.001, "104 double-count epspp");
near(wDouble.cyclesPerMetre, 60.9534, 0.001, "104 double-count cycles/m");
near(wMuscle.wavelengthFreeSpaceM / wMuscle.extinctionCoefficient * 1000, 140.1693, 0.001, "104 kappa-as-n lambda mm");
ok(wMuscle.wavelengthFreeSpaceM / wMuscle.extinctionCoefficient > wMuscle.wavelengthFreeSpaceM,
  "104 kappa-as-n lambda exceeds free space");
near(wMuscle.skinDepthM * 1000, 22.3086, 0.001, "104 skin depth filed as lambda mm");
near(1 / wMuscle.wavelengthCompressionRatio, 0.1368, 0.0005, "104 inverted compression");
near(wMuscle.wavelengthCompressionRatio / wMuscle.wavelengthFreeSpaceM, wMuscle.cyclesPerMetre, 1e-9,
  "104 cycles = compression/lambda0");
near(wMuscle.cyclesPerMetre * wMuscle.wavelengthInMediumM, 1, 1e-12, "104 cycles*lambda = 1");
const wMHz = calculate({ frequencyHz: 2.45e6, relativePermittivity: 52.7, conductivity: 1.74 });
near(wMHz.wavelengthInMediumM, 1.5284, 0.001, "104 GHz-as-MHz lambda m");
near(wMHz.wavelengthCompressionRatio, 80.0587, 0.001, "104 GHz-as-MHz compression");
near(wMHz.cyclesPerMetre, 0.6543, 0.001, "104 GHz-as-MHz cycles/m");
ok(/122\.36/.test(waveTroubleDoc) && /16\.8535/.test(waveTroubleDoc) && /140\.17/.test(waveTroubleDoc) &&
   /105\.15/.test(waveTroubleDoc) && /1\.528/.test(waveTroubleDoc),
  "104 printed signatures present");

// Advance 105: CoCalc Exercise AJ grading wavelength signatures.
const ajDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-wavelength-in-medium-grading.md"), "utf8");
ok(/Advance 105/.test(ajDoc) && /Exercise AJ/.test(ajDoc), "exercise AJ titled");
ok(/ERIK IVAN RIVERA/.test(ajDoc), "exercise AJ attribution");
ok(/external_actions_enabled=false/.test(ajDoc), "exercise AJ external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(ajDoc), "exercise AJ live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(ajDoc), "exercise AJ blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(ajDoc), "exercise AJ never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(ajDoc), "exercise AJ no email addresses");
ok(/cocalc-exercise-wavelength-in-medium-grading\.md/.test(indexHtml), "console links exercise AJ");
ok(/cocalc-exercise-wavelength-in-medium-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise AJ");
ok(/cocalc-exercise-wavelength-in-medium-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise AJ");
// Signatures recomputed from the cited muscle 2.45 GHz point.
near(wMuscle.wavelengthInMediumM * 1000, 16.7352, 0.001, "AJ correct lambda");
near(wMuscle.wavelengthFreeSpaceM * 1000 / (1000 / wMuscle.phaseConstantRadPerM), 45.9413, 0.001, "AJ missing-2pi compression");
near(wMuscle.phaseConstantRadPerM, 375.4466, 0.001, "AJ beta-as-cycles / missing-2pi cycles");
near(wDouble.attenuationNpPerM, 87.8875, 0.001, "AJ double-count alpha");
near(wMuscle.refractiveIndexMagnitude, 7.3637, 0.001, "AJ |N| compression");
near(1000 / (wMuscle.skinDepthM * 1000), 44.8257, 0.001, "AJ delta-as-lambda cycles = alpha");
near(waveAt("skin-dry", 2.45).attenuationNpPerM, 44.1846, 0.001, "AJ wrong-tissue skin alpha");
near(waveAt("blood", 2.45).attenuationNpPerM, 61.9455, 0.001, "AJ wrong-tissue blood alpha");
near(waveAt("muscle", 0.9).attenuationNpPerM, 23.5380, 0.001, "AJ wrong-point 0.90 alpha");
near(waveAt("muscle", 5.8).attenuationNpPerM, 132.6135, 0.001, "AJ wrong-point 5.80 alpha");
near(wMHz.attenuationNpPerM, 4.0939, 0.001, "AJ GHz-as-MHz alpha");
// Near pair separates only on alpha, beyond grading tolerance.
ok(Math.abs(16.8558 - 16.8535) <= 0.01, "AJ lossless/sigma lambda within tolerance");
ok(Math.abs(0 - 6.1529) > 2 * 0.05, "AJ lossless/sigma separate on alpha");
ok(Math.abs(16.8558 - 16.7352) > 2 * 0.01, "AJ lossless separates from correct on lambda");
// Rounding stays inside every tolerance; midpoint outside both.
ok(Math.abs(16.74 - 16.7352) <= 0.01 && Math.abs(7.31 - 7.3118) <= 0.005 &&
   Math.abs(59.75 - 59.7542) <= 0.05 && Math.abs(44.83 - 44.8257) <= 0.05,
  "AJ rounding within tolerances");
ok(Math.abs(16.7955 - 16.7352) > 0.01 && Math.abs(16.7955 - 16.8558) > 0.01,
  "AJ midpoint lambda outside both parents");
const ajNotebook = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/grade_wavelength_in_medium/.test(ajNotebook) && /WAVELENGTH_SIGNATURES/.test(ajNotebook) &&
   /exercise AJ wavelength-in-medium grading self-check PASS/.test(ajNotebook),
  "notebook carries exercise AJ grader + self-check");
ok(/16\.8535/.test(ajDoc) && /375\.4466/.test(ajDoc) && /1528\.4313/.test(ajDoc) &&
   /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(ajDoc),
  "exercise AJ printed signatures present");

// Advance 106: assessment Exercise AJ UNKNOWN cases.
const ajUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-wavelength-in-medium-unknown-cases.md"), "utf8");
ok(/Advance 106/.test(ajUnknownDoc) && /Exercise AJ UNKNOWN/.test(ajUnknownDoc), "AJ unknown titled");
ok(/ERIK IVAN RIVERA/.test(ajUnknownDoc), "AJ unknown attribution");
ok(/external_actions_enabled=false/.test(ajUnknownDoc), "AJ unknown external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(ajUnknownDoc), "AJ unknown live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(ajUnknownDoc), "AJ unknown blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(ajUnknownDoc), "AJ unknown never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(ajUnknownDoc), "AJ unknown no email addresses");
ok(/assessment-wavelength-in-medium-unknown-cases\.md/.test(indexHtml), "console links AJ unknown");
ok(/assessment-wavelength-in-medium-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links AJ unknown");
ok(/assessment-wavelength-in-medium-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links AJ unknown");
ok(/16\.7955/.test(ajUnknownDoc) && /22\.4129/.test(ajUnknownDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(ajUnknownDoc), "AJ unknown printed cases present");
ok(Math.abs(16.8558 - 16.7352) > 0.13 - 0.01, "AJ unknown widened lambda window arithmetic");
ok(Math.abs(0 - 44.8257) > 2 * 0.05, "AJ unknown alpha blocks lossless merge");

// Advance 107: phase delay, period, free-space wavenumber k0.
const delayDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "phase-delay.md"), "utf8");
ok(/Advance 107/.test(delayDoc), "107 titled");
ok(/ERIK IVAN RIVERA/.test(delayDoc), "107 attribution");
ok(/external_actions_enabled=false/.test(delayDoc), "107 external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(delayDoc), "107 live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(delayDoc), "107 blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(delayDoc), "107 never a dose");
ok(/group delay/i.test(delayDoc) && /UNAVAILABLE/.test(delayDoc), "107 group delay UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(delayDoc), "107 no email addresses");
ok(/phase-delay\.md/.test(indexHtml), "console links 107");
ok(/phase-delay\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links 107");
near(wMuscle.freeSpaceWavenumberRadPerM, 51.3482, 0.001, "107 muscle k0");
near(wMuscle.periodS * 1e9, 0.4082, 0.001, "107 muscle period ns");
near(wMuscle.phaseDelayPerMetreS * 1e9, 24.3895, 0.001, "107 muscle delay ns/m");
near(wMuscle.phaseDelayPerMmS * 1e12, 24.3895, 0.001, "107 muscle delay ps/mm same digits");
near(wMuscle.phaseDelayFreeSpacePerMetreS * 1e9, 3.3356, 0.001, "107 free-space delay ns/m");
near(wMuscle.phaseDelayPerWavelengthS, wMuscle.periodS, 1e-18, "107 lambda/vp = T identity");
near(wMuscle.refractiveIndexReal * wMuscle.freeSpaceWavenumberRadPerM,
  wMuscle.phaseConstantRadPerM, 1e-6, "107 beta = n' k0 identity");
near(wMuscle.extinctionCoefficient * wMuscle.freeSpaceWavenumberRadPerM,
  wMuscle.attenuationNpPerM, 1e-6, "107 alpha = kappa k0 identity");
near(wMuscle.phaseDelayPerMetreS / wMuscle.phaseDelayFreeSpacePerMetreS,
  wMuscle.refractiveIndexReal, 1e-6, "107 delay ratio = n' identity");
// Ordering follows n'/beta, reverse of lambda; k0 and T tissue-invariant.
const dOrder = ["blood", "muscle", "skin-dry", "bone-cortical", "fat-not-infiltrated"].map(id => waveAt(id, 2.45));
const dNs = [25.7634, 24.3895, 20.7616, 11.3494, 7.6869];
dOrder.forEach((w, i) => near(w.phaseDelayPerMetreS * 1e9, dNs[i], 0.001, `107 delay order ${i}`));
ok(dOrder.every((w, i) => i === 0 || w.phaseDelayPerMetreS < dOrder[i-1].phaseDelayPerMetreS),
  "107 delay descending blood>...>fat");
ok(dOrder.every(w => Math.abs(w.freeSpaceWavenumberRadPerM - 51.3482) < 0.001 &&
  Math.abs(w.periodS * 1e9 - 0.4082) < 0.001), "107 k0/T same every tissue");
near(dOrder[0].phaseDelayPerMetreS / dOrder[1].phaseDelayPerMetreS, 1.0563, 0.001, "107 blood/muscle delay ratio");
near(dOrder[0].phaseDelayPerMetreS / dOrder[4].phaseDelayPerMetreS, 3.3516, 0.001, "107 blood/fat delay ratio");
// Muscle sweep: k0 proportional to f, delay reads n'/c only.
for (const [ghz, k0, tNs, delay] of [[0.9,18.8626,1.1111,25.0922],[1.8,37.7252,0.5556,24.5964],
  [2.45,51.3482,0.4082,24.3895],[3.0,62.8754,0.3333,24.2467],[5.8,121.5590,0.1724,23.5098]]) {
  const w = waveAt("muscle", ghz);
  near(w.freeSpaceWavenumberRadPerM, k0, 0.001, `107 sweep k0 ${ghz}`);
  near(w.periodS * 1e9, tNs, 0.001, `107 sweep T ${ghz}`);
  near(w.phaseDelayPerMetreS * 1e9, delay, 0.001, `107 sweep delay ${ghz}`);
}
near(waveAt("muscle", 5.8).freeSpaceWavenumberRadPerM / waveAt("muscle", 0.9).freeSpaceWavenumberRadPerM,
  6.444, 0.005, "107 sweep k0 ratio = f ratio");
near(waveAt("muscle", 0.9).phaseDelayPerMetreS / waveAt("muscle", 5.8).phaseDelayPerMetreS,
  1.0673, 0.001, "107 sweep delay ratio reads n'");
// Error signatures, muscle 2.45 GHz.
near(Math.sqrt(52.7) / 299792458 * 1e9, 24.2150, 0.001, "107 lossless delay near-miss");
near(wSigma.phaseDelayPerMetreS * 1e9, 24.2183, 0.001, "107 sigma-as-epspp delay beside lossless");
ok(Math.abs(wSigma.phaseDelayPerMetreS - Math.sqrt(52.7) / 299792458) * 1e9 < 0.01,
  "107 lossless/sigma delay near pair");
near(wMuscle.refractiveIndexMagnitude / 299792458 * 1e9, 24.5627, 0.001, "107 |N| delay high");
near(52.7 / 299792458 * 1e9, 175.7883, 0.001, "107 eps-as-n delay gross");
near(wDouble.phaseDelayPerMetreS * 1e9, 24.8790, 0.001, "107 double-count delay high");
near(1 / wMuscle.omegaRadPerS * 1e9, 0.0650, 0.001, "107 1/omega period slip");
near(2 * Math.PI / 2.45, 2.5646, 0.001, "107 2pi/f period slip ns");
ok(/24\.3895/.test(delayDoc) && /51\.3482/.test(delayDoc) && /0\.4082/.test(delayDoc) &&
   /3\.3356/.test(delayDoc), "107 printed values present");

// Advance 108: CoCalc Exercise AK phase delay in Python.
const akDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-phase-delay.md"), "utf8");
ok(/Advance 108/.test(akDoc) && /Exercise AK/.test(akDoc), "exercise AK titled");
ok(/ERIK IVAN RIVERA/.test(akDoc), "exercise AK attribution");
ok(/external_actions_enabled=false/.test(akDoc), "exercise AK external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(akDoc), "exercise AK live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(akDoc), "exercise AK blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(akDoc), "exercise AK never a dose");
ok(/group delay/i.test(akDoc) && /UNAVAILABLE/.test(akDoc), "exercise AK group delay UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(akDoc), "exercise AK no email addresses");
ok(/cocalc-exercise-phase-delay\.md/.test(indexHtml), "console links exercise AK");
ok(/cocalc-exercise-phase-delay\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise AK");
ok(/cocalc-exercise-phase-delay\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise AK");
ok(/phase_delay_per_metre_s/.test(akDoc) && /24\.3895/.test(akDoc) && /51\.3482/.test(akDoc) && /0\.4082/.test(akDoc),
  "exercise AK printed signatures present");
const akNotebook = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/free_space_wavenumber_rad_per_m/.test(akNotebook) && /phase_delay_per_wavelength_s/.test(akNotebook) &&
   /phase_delay_free_space_per_metre_s/.test(akNotebook) && /exercise AK phase-delay self-check PASS/.test(akNotebook),
  "notebook carries exercise AK fields + self-check");

// Advance 109: assessment phase-delay ordering.
const delayAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-phase-delay.md"), "utf8");
ok(/Advance 109/.test(delayAssessDoc), "assessment phase-delay titled");
ok(/ERIK IVAN RIVERA/.test(delayAssessDoc), "assessment phase-delay attribution");
ok(/external_actions_enabled=false/.test(delayAssessDoc), "assessment phase-delay external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(delayAssessDoc), "assessment phase-delay live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(delayAssessDoc), "assessment phase-delay blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(delayAssessDoc), "assessment phase-delay never a dose");
ok(/Group delay is UNAVAILABLE/.test(delayAssessDoc), "assessment phase-delay group delay UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(delayAssessDoc), "assessment phase-delay no email addresses");
ok(/assessment-phase-delay\.md/.test(indexHtml), "console links assessment phase-delay");
ok(/assessment-phase-delay\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links assessment phase-delay");
ok(/assessment-phase-delay\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links assessment phase-delay");
near(waveAt("skin-dry", 2.45).phaseDelayPerMetreS / wMuscle.phaseDelayPerMetreS,
  0.8513, 0.001, "109 skin/muscle delay ratio no tie");
near(waveAt("skin-dry", 2.45).attenuationNpPerM / wMuscle.attenuationNpPerM,
  0.9857, 0.001, "109 skin/muscle alpha near tie");
near(waveAt("skin-dry", 2.45).phaseConstantRadPerM, 319.60, 0.05, "109 skin beta = n'k0");
ok(Math.abs(waveAt("fat-not-infiltrated", 2.45).phaseDelayPerWavelengthS - waveAt("blood", 2.45).phaseDelayPerWavelengthS) < 1e-18,
  "109 lambda/vp = T orders nothing");
ok(/25\.7634/.test(delayAssessDoc) && /20\.7616/.test(delayAssessDoc) && /0\.8513/.test(delayAssessDoc) &&
   /1\.0673/.test(delayAssessDoc) && /319\.60/.test(delayAssessDoc),
  "109 printed values present");


// Advance 110: troubleshooting phase-delay errors by signature.
const delayTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-phase-delay.md"), "utf8");
ok(/Advance 110/.test(delayTroubleDoc), "troubleshooting phase-delay titled");
ok(/ERIK IVAN RIVERA/.test(delayTroubleDoc), "troubleshooting phase-delay attribution");
ok(/external_actions_enabled=false/.test(delayTroubleDoc), "troubleshooting phase-delay external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(delayTroubleDoc), "troubleshooting phase-delay live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(delayTroubleDoc), "troubleshooting phase-delay blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(delayTroubleDoc), "troubleshooting phase-delay never a dose");
ok(/Group delay is UNAVAILABLE/.test(delayTroubleDoc), "troubleshooting phase-delay group delay UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(delayTroubleDoc), "troubleshooting phase-delay no email addresses");
ok(/troubleshooting-phase-delay\.md/.test(indexHtml), "console links troubleshooting phase-delay");
ok(/troubleshooting-phase-delay\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links troubleshooting phase-delay");
ok(/troubleshooting-phase-delay\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting.md"), "utf8")), "troubleshooting index links phase-delay case");
near(wMuscle.extinctionCoefficient / 299792458 * 1e9, 2.9120, 0.001, "110 kappa-as-n delay under free space");
near((1 / wMuscle.refractiveIndexReal) / 299792458 * 1e9, 0.4562, 0.001, "110 inverted-n delay");
near(wMuscle.freeSpaceWavenumberRadPerM / (2 * Math.PI), 8.1723, 0.001, "110 cycles filed as k0");
near(wMuscle.phaseDelayPerMetreS * 1e9 * 10, 243.895, 0.01, "110 delay ps per cm unit slip");
const delayMHz = calculate({ frequencyHz: 2.45e6, relativePermittivity: 52.7, conductivity: 1.74 });
near(delayMHz.phaseDelayPerMetreS * 1e9, 267.0472, 0.001, "110 GHz-as-MHz delay");
near(delayMHz.periodS * 1e9, 408.1633, 0.001, "110 GHz-as-MHz period");
near(delayMHz.freeSpaceWavenumberRadPerM, 0.0513, 0.001, "110 GHz-as-MHz k0");
ok(Math.abs(wSigma.phaseDelayPerMetreS * 1e9 - 24.2150) < 0.01 &&
   Math.abs(wSigma.attenuationNpPerM - 6.1529) < 0.001, "110 lossless/sigma pair separates on alpha");
ok(/24\.3895/.test(delayTroubleDoc) && /267\.0472/.test(delayTroubleDoc) &&
   /2\.9120/.test(delayTroubleDoc) && /8\.1723/.test(delayTroubleDoc),
  "110 printed signatures present");


// Advance 111: CoCalc Exercise AL grading phase-delay signatures.
const alDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-phase-delay-grading.md"), "utf8");
ok(/Advance 111/.test(alDoc) && /Exercise AL/.test(alDoc), "exercise AL titled");
ok(/ERIK IVAN RIVERA/.test(alDoc), "exercise AL attribution");
ok(/external_actions_enabled=false/.test(alDoc), "exercise AL external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(alDoc), "exercise AL live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(alDoc), "exercise AL blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(alDoc), "exercise AL never a dose");
ok(/Group delay/.test(alDoc) && /UNAVAILABLE/.test(alDoc), "exercise AL group delay UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(alDoc), "exercise AL no email addresses");
ok(/cocalc-exercise-phase-delay-grading\.md/.test(indexHtml), "console links exercise AL");
ok(/cocalc-exercise-phase-delay-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise AL");
ok(/cocalc-exercise-phase-delay-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise AL");
ok(/grade_phase_delay/.test(alDoc) && /24\.3895/.test(alDoc) && /24\.2150/.test(alDoc) &&
   /24\.2183/.test(alDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(alDoc),
  "exercise AL printed signatures present");
const alNotebook = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/PHASE_DELAY_SIGNATURES/.test(alNotebook) && /def grade_phase_delay/.test(alNotebook) &&
   /exercise AL phase-delay grading self-check PASS/.test(alNotebook),
  "notebook carries exercise AL grader + self-check");
// Recompute the graded signatures from the cited point, not the table.
near(wMuscle.phaseDelayPerMetreS * 1e9, 24.3895, 0.001, "111 CORRECT delay recomputed");
near(wMuscle.extinctionCoefficient / 299792458 * 1e9, 2.9119, 0.001, "111 KAPPA_AS_N delay recomputed");
near(wMuscle.phaseConstantRadPerM, 375.4466, 0.001, "111 BETA_AS_K0 recomputed");
near(wDouble.attenuationNpPerM, 87.8875, 0.001, "111 DOUBLE_COUNT alpha recomputed");
ok(Math.abs(wSigma.phaseDelayPerMetreS * 1e9 - 24.2150) < 0.01 &&
   Math.abs(wSigma.attenuationNpPerM - 6.1529) < 0.001, "111 near pair separates only on alpha");
near((24.3895 + 24.2150) / 2, 24.3023, 0.001, "111 averaged midpoint delay");
near(44.8257 / 2, 22.4129, 0.001, "111 averaged midpoint alpha");

// Advance 112: assessment Exercise AL UNKNOWN cases.
const alUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-phase-delay-unknown-cases.md"), "utf8");
ok(/Advance 112/.test(alUnknownDoc) && /Exercise AL UNKNOWN/.test(alUnknownDoc), "assessment AL unknown titled");
ok(/ERIK IVAN RIVERA/.test(alUnknownDoc), "assessment AL unknown attribution");
ok(/external_actions_enabled=false/.test(alUnknownDoc), "assessment AL unknown external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(alUnknownDoc), "assessment AL unknown live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(alUnknownDoc), "assessment AL unknown blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(alUnknownDoc), "assessment AL unknown never a dose");
ok(/Group delay is UNAVAILABLE/.test(alUnknownDoc), "assessment AL unknown group delay UNAVAILABLE");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(alUnknownDoc), "assessment AL unknown no email addresses");
ok(/assessment-phase-delay-unknown-cases\.md/.test(indexHtml), "console links assessment AL unknown");
ok(/assessment-phase-delay-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links assessment AL unknown");
ok(/assessment-phase-delay-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links assessment AL unknown");
near(24.3895 - 24.2150, 0.1745, 0.0001, "112 lossless delay gap");
near(24.2183 - 24.2150, 0.0033, 0.0001, "112 lossless/sigma delay gap");
near((24.3895 + 24.2150) / 2, 24.3023, 0.001, "112 averaged delay midpoint");
ok(/24\.3023/.test(alUnknownDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(alUnknownDoc) &&
   /LOSSLESS_DELAY/.test(alUnknownDoc) && /SIGMA_AS_EPS_PP/.test(alUnknownDoc),
  "112 printed cases present");


// Advance 113: charge-relaxation time tau = eps0*eps'/sigma_eff.
const relaxDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "charge-relaxation-time.md"), "utf8");
ok(/Advance 113/.test(relaxDoc), "charge-relaxation titled");
ok(/ERIK IVAN RIVERA/.test(relaxDoc), "charge-relaxation attribution");
ok(/external_actions_enabled=false/.test(relaxDoc), "charge-relaxation external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(relaxDoc), "charge-relaxation live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(relaxDoc), "charge-relaxation blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(relaxDoc), "charge-relaxation never a dose");
ok(/formal/i.test(relaxDoc) && /UNAVAILABLE/.test(relaxDoc), "charge-relaxation formal fr only");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(relaxDoc), "charge-relaxation no email addresses");
ok(/charge-relaxation-time\.md/.test(indexHtml), "console links charge-relaxation");
ok(/charge-relaxation-time\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links charge-relaxation");
near(wMuscle.chargeRelaxationTimeS * 1e12, 268.1699, 0.001, "113 muscle tau ps");
near(waveAt("fat-not-infiltrated", 2.45).chargeRelaxationTimeS * 1e12, 425.0010, 0.001, "113 fat tau highest");
near(waveAt("blood", 2.45).chargeRelaxationTimeS * 1e12, 202.8794, 0.001, "113 blood tau lowest");
near(waveAt("bone-cortical", 2.45).chargeRelaxationTimeS * 1e12, 258.8147, 0.001, "113 bone tau");
near(waveAt("skin-dry", 2.45).chargeRelaxationTimeS * 1e12, 230.4515, 0.001, "113 skin tau");
near(wMuscle.chargeRelaxationOmegaTau, wMuscle.qualityFactor, 1e-9, "113 omega tau = Q exactly");
near(wMuscle.formalRelaxationFrequencyHz / 1e9, 0.5935, 0.0001, "113 formal fr GHz");
near(wMuscle.periodS / wMuscle.chargeRelaxationTimeS, 1.5220, 0.0001, "113 T/tau = 2pi tan");
near(waveAt("fat-not-infiltrated", 2.45).chargeRelaxationTimeS /
     waveAt("blood", 2.45).chargeRelaxationTimeS, 2.0949, 0.0001, "113 fat/blood tau ratio");
near(wMuscle.chargeRelaxationTimeS / waveAt("bone-cortical", 2.45).chargeRelaxationTimeS,
  1.0361, 0.0001, "113 muscle/bone near pair");
ok(waveAt("fat-not-infiltrated", 2.45).chargeRelaxationTimeS >
   waveAt("fat-not-infiltrated", 2.45).periodS, "113 fat only tau > T");
near(waveAt("muscle", 0.9).chargeRelaxationTimeS * 1e12, 518.35, 0.01, "113 sweep tau 0.9 GHz");
near(waveAt("muscle", 5.8).chargeRelaxationTimeS * 1e12, 86.52, 0.01, "113 sweep tau 5.8 GHz");
ok(wMuscle.chargeRelaxationOmegaTau > waveAt("muscle", 3.0).chargeRelaxationOmegaTau &&
   wMuscle.chargeRelaxationOmegaTau > waveAt("muscle", 1.8).chargeRelaxationOmegaTau,
  "113 omega tau max at 2.45 GHz cited");
const relaxLossless = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, conductivity: 0 });
ok(relaxLossless.chargeRelaxationTimeS === Infinity &&
   relaxLossless.chargeRelaxationOmegaTau === Infinity &&
   relaxLossless.formalRelaxationFrequencyHz === 0, "113 lossless tau Infinity fr 0");
near(wDouble.chargeRelaxationTimeS * 1e12, 134.0850, 0.001, "113 double-count tau halves");
near(8.8541878128e-12 / 1.74 * 1e12, 5.0886, 0.0001, "113 eps-prime-dropped signature");
near(1 / wMuscle.omegaRadPerS * 1e12, 64.9612, 0.0001, "113 eps-pp signature = 1/omega");
ok(/268\.1699/.test(relaxDoc) && /425\.0010/.test(relaxDoc) && /2\.0949/.test(relaxDoc) &&
   /1967\.5030/.test(relaxDoc), "113 printed values present");

// Advance 114: CoCalc Exercise AM charge relaxation in Python.
const amDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-charge-relaxation.md"), "utf8");
ok(/Advance 114/.test(amDoc) && /Exercise AM/.test(amDoc), "exercise AM titled");
ok(/ERIK IVAN RIVERA/.test(amDoc), "exercise AM attribution");
ok(/external_actions_enabled=false/.test(amDoc), "exercise AM external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(amDoc), "exercise AM live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(amDoc), "exercise AM blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(amDoc), "exercise AM never a dose");
ok(/formal/i.test(amDoc) && /UNAVAILABLE/.test(amDoc), "exercise AM formal fr UNAVAILABLE crossover");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(amDoc), "exercise AM no email addresses");
ok(/cocalc-exercise-charge-relaxation\.md/.test(indexHtml), "console links exercise AM");
ok(/cocalc-exercise-charge-relaxation\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise AM");
ok(/cocalc-exercise-charge-relaxation\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise AM");
ok(/charge_relaxation_time_s/.test(amDoc) && /268\.1699/.test(amDoc) && /4\.1282/.test(amDoc) && /0\.5935/.test(amDoc),
  "exercise AM printed signatures present");
const amNotebook = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/charge_relaxation_time_s/.test(amNotebook) && /charge_relaxation_omega_tau/.test(amNotebook) &&
   /formal_relaxation_frequency_hz/.test(amNotebook) && /exercise AM charge-relaxation self-check PASS/.test(amNotebook),
  "notebook carries exercise AM fields + self-check");


// Advance 115: assessment charge-relaxation ordering.
const relaxAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-charge-relaxation.md"), "utf8");
ok(/Advance 115/.test(relaxAssessDoc), "assessment charge-relaxation titled");
ok(/ERIK IVAN RIVERA/.test(relaxAssessDoc), "assessment charge-relaxation attribution");
ok(/external_actions_enabled=false/.test(relaxAssessDoc), "assessment charge-relaxation external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(relaxAssessDoc), "assessment charge-relaxation live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(relaxAssessDoc), "assessment charge-relaxation blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(relaxAssessDoc), "assessment charge-relaxation never a dose");
ok(/formal/i.test(relaxAssessDoc) && /UNAVAILABLE/.test(relaxAssessDoc), "assessment charge-relaxation formal fr only");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(relaxAssessDoc), "assessment charge-relaxation no email addresses");
ok(/assessment-charge-relaxation\.md/.test(indexHtml), "console links assessment charge-relaxation");
ok(/assessment-charge-relaxation\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links assessment charge-relaxation");
ok(/assessment-charge-relaxation\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links assessment charge-relaxation");
near(waveAt("skin-dry", 2.45).chargeRelaxationTimeS / wMuscle.chargeRelaxationTimeS, 0.8593, 0.0001, "115 skin/muscle tau ratio");
near(waveAt("muscle", 0.9).chargeRelaxationTimeS / waveAt("muscle", 5.8).chargeRelaxationTimeS, 5.991, 0.001, "115 sweep tau ratio not 6.444");
near(waveAt("blood", 2.45).formalRelaxationFrequencyHz / 1e9, 0.7845, 0.0001, "115 blood formal fr highest");
near(waveAt("fat-not-infiltrated", 2.45).formalRelaxationFrequencyHz / 1e9, 0.3745, 0.0001, "115 fat formal fr lowest");
ok(/425\.0010/.test(relaxAssessDoc) && /0\.8593/.test(relaxAssessDoc) && /5\.991/.test(relaxAssessDoc) &&
   /1967\.5030/.test(relaxAssessDoc), "115 printed values present");

// Advance 116: troubleshooting charge-relaxation error signatures.
const relaxTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-charge-relaxation.md"), "utf8");
ok(/Advance 116/.test(relaxTroubleDoc), "troubleshooting charge-relaxation titled");
ok(/ERIK IVAN RIVERA/.test(relaxTroubleDoc), "troubleshooting charge-relaxation attribution");
ok(/external_actions_enabled=false/.test(relaxTroubleDoc), "troubleshooting charge-relaxation external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(relaxTroubleDoc), "troubleshooting charge-relaxation live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(relaxTroubleDoc), "troubleshooting charge-relaxation blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(relaxTroubleDoc), "troubleshooting charge-relaxation never a dose");
ok(/formal/i.test(relaxTroubleDoc) && /UNAVAILABLE/.test(relaxTroubleDoc), "troubleshooting charge-relaxation formal fr only");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(relaxTroubleDoc), "troubleshooting charge-relaxation no email addresses");
ok(/troubleshooting-charge-relaxation\.md/.test(indexHtml), "console links troubleshooting charge-relaxation");
ok(/troubleshooting-charge-relaxation\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links troubleshooting charge-relaxation");
near(8.8541878128e-12 * Math.hypot(52.7, wMuscle.relativePermittivityDoublePrime) / 1.74 * 1e12, 275.9259, 0.001, "116 |eps| near-miss signature");
near(8.8541878128e-12 * Math.sqrt(52.7) / 1.74 * 1e12, 36.9407, 0.0001, "116 sqrt eps-prime signature");
near(52.7 / 1.74, 30.2874, 0.0001, "116 eps0-dropped signature");
near(1 / wMuscle.chargeRelaxationTimeS / 1e9, 3.7289, 0.0001, "116 1/tau formal fr slip");
near(wMuscle.effectiveLossTangent, 0.2422, 0.0001, "116 inverted omega tau = tan delta");
near(wMuscle.chargeRelaxationOmegaTau / 1000, 0.0041, 0.0001, "116 GHz-as-MHz omega tau collapse, tau unmoved");
near(waveAt("muscle", 0.9).chargeRelaxationTimeS * 1e12, 518.3468, 0.001, "116 wrong-point 0.90 GHz tau");
near(waveAt("muscle", 3.0).chargeRelaxationTimeS * 1e12, 215.3967, 0.001, "116 wrong-point 3.00 GHz tau");
ok(/275\.9259/.test(relaxTroubleDoc) && /1967\.5030/.test(relaxTroubleDoc) && /0\.0041/.test(relaxTroubleDoc) &&
   /3\.7289/.test(relaxTroubleDoc), "116 printed signatures present");


// Advance 117: CoCalc Exercise AN grading charge-relaxation signatures.
const relaxGradeDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-charge-relaxation-grading.md"), "utf8");
ok(/Advance 117/.test(relaxGradeDoc), "exercise AN titled");
ok(/ERIK IVAN RIVERA/.test(relaxGradeDoc), "exercise AN attribution");
ok(/external_actions_enabled=false/.test(relaxGradeDoc), "exercise AN external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(relaxGradeDoc), "exercise AN live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(relaxGradeDoc), "exercise AN blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(relaxGradeDoc), "exercise AN never a dose");
ok(/formal/i.test(relaxGradeDoc) && /UNAVAILABLE/.test(relaxGradeDoc), "exercise AN formal fr only");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(relaxGradeDoc), "exercise AN no email addresses");
ok(/cocalc-exercise-charge-relaxation-grading\.md/.test(indexHtml), "console links exercise AN");
ok(/cocalc-exercise-charge-relaxation-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links exercise AN");
ok(/cocalc-exercise-charge-relaxation-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "cocalc list links exercise AN");
const anNotebook = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/grade_charge_relaxation/.test(anNotebook) && /CHARGE_RELAXATION_SIGNATURES/.test(anNotebook) &&
   /exercise AN charge-relaxation grading self-check PASS/.test(anNotebook),
  "notebook carries exercise AN grader + self-check");
near(8.8541878128e-12 / 1.74 * 1e12, 5.0886, 0.001, "117 eps-prime-dropped tau");
near(8.8541878128e-12 * wMuscle.relativePermittivityDoublePrime / 1.74 * 1e12, 64.9612, 0.001, "117 epspp-for-eps-prime tau = 1/omega");
near(wMuscle.chargeRelaxationTimeS * 1e12 * 2 * Math.PI, 1684.9614, 0.001, "117 two-pi-high tau");
near(wMuscle.chargeRelaxationTimeS * 1e12 / (2 * Math.PI), 42.6806, 0.001, "117 two-pi-low tau");
near(1 / wMuscle.chargeRelaxationTimeS / 1e9, 3.7290, 0.001, "117 fr missing 2pi = two-pi-low fr");
near(waveAt("bone-cortical", 2.45).chargeRelaxationTimeS * 1e12, 258.8147, 0.001, "117 wrong-tissue bone tau nearest");
near(waveAt("bone-cortical", 2.45).chargeRelaxationOmegaTau, 3.9841, 0.001, "117 wrong-tissue bone omega tau");
const anGhzMhz = calculate({ frequencyHz: 2.45e6, relativePermittivity: 52.7, lossTangent: 0, conductivity: 1.74 });
near(anGhzMhz.chargeRelaxationTimeS * 1e12, 268.1699, 0.001, "117 GHz-as-MHz tau unmoved");
near(anGhzMhz.chargeRelaxationOmegaTau, 0.0041, 0.0001, "117 GHz-as-MHz omega tau collapses");
near(anGhzMhz.formalRelaxationFrequencyHz / 1e9, 0.5935, 0.001, "117 GHz-as-MHz formal fr unmoved");
ok(/275\.9259/.test(relaxGradeDoc) && /1967\.5030/.test(relaxGradeDoc) && /0\.0041/.test(relaxGradeDoc) &&
   /201\.1275/.test(relaxGradeDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(relaxGradeDoc), "117 printed signatures present");


// Advance 118: assessment Exercise AN UNKNOWN cases.
const relaxUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-charge-relaxation-unknown-cases.md"), "utf8");
ok(/Advance 118/.test(relaxUnknownDoc), "assessment AN unknown titled");
ok(/ERIK IVAN RIVERA/.test(relaxUnknownDoc), "assessment AN unknown attribution");
ok(/external_actions_enabled=false/.test(relaxUnknownDoc), "assessment AN unknown external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(relaxUnknownDoc), "assessment AN unknown live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(relaxUnknownDoc), "assessment AN unknown blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(relaxUnknownDoc), "assessment AN unknown never a dose");
ok(/formal/i.test(relaxUnknownDoc) && /UNAVAILABLE/.test(relaxUnknownDoc), "assessment AN unknown formal fr only");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(relaxUnknownDoc), "assessment AN unknown no email addresses");
ok(/assessment-charge-relaxation-unknown-cases\.md/.test(indexHtml), "console links assessment AN unknown");
ok(/assessment-charge-relaxation-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links assessment AN unknown");
ok(/assessment-charge-relaxation-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "rubric links assessment AN unknown");
near(275.9259 - wMuscle.chargeRelaxationTimeS * 1e12, 7.7560, 0.001, "118 magnitude-eps tau gap");
near((wMuscle.chargeRelaxationTimeS * 1e12 + wMuscle.chargeRelaxationTimeS * 1e12 / 2) / 2, 201.1275, 0.001, "118 averaged tau midpoint");
near(wMuscle.chargeRelaxationTimeS * 1e12 - waveAt("bone-cortical", 2.45).chargeRelaxationTimeS * 1e12, 9.3552, 0.001, "118 bone tau gap");
ok(/275\.9259/.test(relaxUnknownDoc) && /201\.1275/.test(relaxUnknownDoc) && /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(relaxUnknownDoc) &&
   /MAGNITUDE_EPS/.test(relaxUnknownDoc), "118 printed cases present");


// Advance 119: conduction vs displacement current density per unit E-field.
const currentDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "conduction-displacement-current.md"), "utf8");
ok(/Advance 119/.test(currentDoc), "conduction-displacement titled");
ok(/ERIK IVAN RIVERA/.test(currentDoc), "conduction-displacement attribution");
ok(/external_actions_enabled=false/.test(currentDoc), "conduction-displacement external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(currentDoc), "conduction-displacement live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(currentDoc), "conduction-displacement blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(currentDoc), "conduction-displacement never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(currentDoc), "conduction-displacement no email addresses");
ok(/conduction-displacement-current\.md/.test(indexHtml), "console links conduction-displacement");
ok(/conduction-displacement-current\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "README links conduction-displacement");
near(wMuscle.conductionCurrentDensityPerUnitEField, 1.7400, 0.0001, "119 muscle Jc = sigma");
near(wMuscle.displacementCurrentDensityPerUnitEField, 7.1830, 0.0001, "119 muscle Jd");
near(wMuscle.totalCurrentDensityMagnitudePerUnitEField, 7.3907, 0.0001, "119 muscle |J| hypotenuse not sum 8.9230");
near(wMuscle.conductionToDisplacementRatio, wMuscle.effectiveLossTangent, 1e-12, "119 Jc/Jd = tan delta exactly");
near(wMuscle.displacementToConductionRatio, wMuscle.qualityFactor, 1e-9, "119 Jd/Jc = Q exactly");
near(wMuscle.totalCurrentPhaseDeg, 76.3830, 0.0001, "119 muscle phase(J/E)");
near(wMuscle.totalCurrentPhaseDeg + wMuscle.lossAngleDeg, 90, 1e-9, "119 phase + loss angle = 90");
near(waveAt("blood", 2.45).totalCurrentDensityMagnitudePerUnitEField, 8.3294, 0.0001, "119 blood |J| highest");
near(waveAt("fat-not-infiltrated", 2.45).totalCurrentDensityMagnitudePerUnitEField, 0.7280, 0.0001, "119 fat |J| lowest");
near(waveAt("fat-not-infiltrated", 2.45).totalCurrentPhaseDeg, 81.3096, 0.0001, "119 fat phase closest to 90");
near(waveAt("bone-cortical", 2.45).conductionToDisplacementRatio, 0.2510, 0.0001, "119 bone ratio passes muscle");
near(waveAt("muscle", 5.8).displacementCurrentDensityPerUnitEField, 15.6446, 0.0001, "119 muscle 5.8 Jd");
near(waveAt("muscle", 0.9).conductionToDisplacementRatio, 0.3412, 0.0001, "119 muscle 0.9 ratio highest in sweep");
const lossless119 = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, lossTangent: 0, conductivity: 0 });
ok(lossless119.conductionCurrentDensityPerUnitEField === 0 && lossless119.conductionToDisplacementRatio === 0 &&
   lossless119.displacementToConductionRatio === Infinity && Math.abs(lossless119.totalCurrentPhaseDeg - 90) < 1e-9,
   "119 lossless Jc 0, ratio 0/Infinity, phase 90");
ok(/7\.1830/.test(currentDoc) && /8\.9230/.test(currentDoc) && /76\.3830/.test(currentDoc) &&
   /11\.4415/.test(currentDoc), "119 printed values present");

// Advance 120: CoCalc Exercise AO conduction vs displacement in Python.
const currentAoDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-conduction-displacement-current.md"), "utf8");
ok(/Advance 120/.test(currentAoDoc) && /Exercise AO/.test(currentAoDoc), "120 titled");
ok(/ERIK IVAN RIVERA/.test(currentAoDoc), "120 attribution");
ok(/external_actions_enabled=false/.test(currentAoDoc), "120 external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(currentAoDoc), "120 live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(currentAoDoc), "120 blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(currentAoDoc), "120 never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(currentAoDoc), "120 no email addresses");
ok(/cocalc-exercise-conduction-displacement-current\.md/.test(indexHtml), "120 console links AO");
ok(/cocalc-exercise-conduction-displacement-current\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "120 README links AO");
ok(/Exercise AO \(Advance 120\)/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "120 cocalc list links AO");
ok(/conduction_current_density_per_unit_e_field/.test(currentAoDoc) &&
   /total_current_phase_deg/.test(currentAoDoc), "120 python field names printed");
ok(/1\.7400/.test(currentAoDoc) && /7\.3907/.test(currentAoDoc) && /76\.3830/.test(currentAoDoc) &&
   /8\.9230/.test(currentAoDoc) && /242\.2389/.test(currentAoDoc), "120 printed values present");
near(wMuscle.conductionCurrentDensityPerUnitEField + wMuscle.displacementCurrentDensityPerUnitEField,
     8.9230, 0.0001, "120 scalar sum signature, not |J|");
near(waveAt("blood", 2.45).totalCurrentDensityMagnitudePerUnitEField /
     waveAt("fat-not-infiltrated", 2.45).totalCurrentDensityMagnitudePerUnitEField,
     11.4415, 0.001, "120 blood/fat |J| ratio");


// Advance 121: assessment conduction-vs-displacement ordering.
const currentAssessDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-conduction-displacement-current.md"), "utf8");
ok(/Advance 121/.test(currentAssessDoc), "121 titled");
ok(/ERIK IVAN RIVERA/.test(currentAssessDoc), "121 attribution");
ok(/external_actions_enabled=false/.test(currentAssessDoc), "121 external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(currentAssessDoc), "121 live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(currentAssessDoc), "121 blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(currentAssessDoc), "121 never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(currentAssessDoc), "121 no email addresses");
ok(/assessment-conduction-displacement-current\.md/.test(indexHtml), "121 console links assessment");
ok(/assessment-conduction-displacement-current\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "121 README links assessment");
ok(/assessment-conduction-displacement-current\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "121 rubric links assessment");
near(waveAt("skin-dry", 2.45).totalCurrentDensityMagnitudePerUnitEField / wMuscle.totalCurrentDensityMagnitudePerUnitEField,
     0.7281, 0.0001, "121 skin/muscle |J| ratio, no alpha near-tie");
near(waveAt("bone-cortical", 2.45).conductionToDisplacementRatio / wMuscle.conductionToDisplacementRatio,
     1.0361, 0.0001, "121 bone/muscle ratio passes");
near(waveAt("bone-cortical", 2.45).totalCurrentDensityMagnitudePerUnitEField / wMuscle.totalCurrentDensityMagnitudePerUnitEField,
     0.2168, 0.0001, "121 bone/muscle |J| far below");
near(waveAt("blood", 2.45).totalCurrentDensityMagnitudePerUnitEField / waveAt("fat-not-infiltrated", 2.45).totalCurrentDensityMagnitudePerUnitEField,
     11.4411, 0.0001, "121 blood/fat |J| ratio");
near(waveAt("muscle", 5.8).totalCurrentDensityMagnitudePerUnitEField / waveAt("muscle", 0.9).totalCurrentDensityMagnitudePerUnitEField,
     5.6377, 0.0001, "121 sweep |J| ratio not 6.444");
near(wMuscle.displacementCurrentDensityPerUnitEField - wMuscle.conductionCurrentDensityPerUnitEField,
     5.4430, 0.0001, "121 difference signature");
ok(/8\.3294/.test(currentAssessDoc) && /81\.3096/.test(currentAssessDoc) && /5\.6377/.test(currentAssessDoc) &&
   /242\.2389/.test(currentAssessDoc), "121 printed values present");


// Advance 122: troubleshooting conduction-vs-displacement signatures.
const currentTroubleDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "troubleshooting-conduction-displacement-current.md"), "utf8");
ok(/Advance 122/.test(currentTroubleDoc), "122 titled");
ok(/ERIK IVAN RIVERA/.test(currentTroubleDoc), "122 attribution");
ok(/external_actions_enabled=false/.test(currentTroubleDoc), "122 external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(currentTroubleDoc), "122 live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(currentTroubleDoc), "122 blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(currentTroubleDoc), "122 never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(currentTroubleDoc), "122 no email addresses");
ok(/troubleshooting-conduction-displacement-current\.md/.test(indexHtml), "122 console links troubleshooting");
ok(/troubleshooting-conduction-displacement-current\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "122 README links troubleshooting");
const w122 = 2 * Math.PI * 2.45e9, eps0_122 = 8.8541878128e-12;
near(wMuscle.conductionCurrentDensityPerUnitEField + wMuscle.displacementCurrentDensityPerUnitEField, 8.9230, 0.0001, "122 scalar sum signature");
near((wMuscle.totalCurrentDensityMagnitudePerUnitEField + 8.9230) / 2, 8.1569, 0.0001, "122 averaged |J| is neither");
near(w122 * eps0_122, 0.1363, 0.0001, "122 eps-prime-dropped Jd");
near(w122 * eps0_122 * wMuscle.relativePermittivityDoublePrime, 1.7400, 0.0001, "122 epspp-for-eps-prime Jd = Jc");
near(wMuscle.conductionCurrentDensityPerUnitEField / wMuscle.totalCurrentDensityMagnitudePerUnitEField, 0.2354, 0.0001, "122 magnitude-eps ratio near-miss");
near(Math.atan2(wMuscle.totalCurrentDensityMagnitudePerUnitEField, wMuscle.conductionCurrentDensityPerUnitEField) * 180 / Math.PI, 76.7521, 0.0001, "122 magnitude-eps phase near-miss");
near(2.45e9 * eps0_122 * 52.7, 1.1432, 0.0001, "122 f-for-omega Jd");
near(wMuscle.conductionCurrentDensityPerUnitEField / (2.45e9 * eps0_122 * 52.7), 1.5220, 0.0001, "122 f-for-omega ratio crosses 1");
near(wMuscle.displacementCurrentDensityPerUnitEField * 2 * Math.PI, 45.1321, 0.0001, "122 two-pi-twice Jd");
near(w122 * eps0_122 * 1.74, 0.2372, 0.0001, "122 sigma-as-epspp Jc");
const double122 = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, lossTangent: wMuscle.effectiveLossTangent, conductivity: 1.74 });
near(double122.conductionCurrentDensityPerUnitEField, 3.4800, 0.0001, "122 double-count Jc doubles");
near(double122.totalCurrentDensityMagnitudePerUnitEField, 7.9816, 0.0001, "122 double-count |J|");
near(double122.totalCurrentPhaseDeg, 64.1508, 0.0001, "122 double-count phase");
const ghzMhz122 = calculate({ frequencyHz: 2.45e6, relativePermittivity: 52.7, lossTangent: 0, conductivity: 1.74 });
near(ghzMhz122.conductionCurrentDensityPerUnitEField, 1.7400, 0.0001, "122 GHz-as-MHz Jc unmoved");
near(ghzMhz122.displacementCurrentDensityPerUnitEField, 0.0072, 0.0001, "122 GHz-as-MHz Jd collapses");
near(ghzMhz122.conductionToDisplacementRatio, 242.2389, 0.001, "122 GHz-as-MHz ratio explodes");
near(ghzMhz122.totalCurrentPhaseDeg, 0.2365, 0.0001, "122 GHz-as-MHz phase collapses");
ok(/8\.9230/.test(currentTroubleDoc) && /7\.3907/.test(currentTroubleDoc) && /1\.1432/.test(currentTroubleDoc) &&
   /242\.2389/.test(currentTroubleDoc), "122 printed signatures present");


// Advance 123: CoCalc Exercise AP grading conduction-vs-displacement.
const currentApDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercise-conduction-displacement-grading.md"), "utf8");
ok(/Advance 123/.test(currentApDoc) && /Exercise AP/.test(currentApDoc), "123 titled");
ok(/ERIK IVAN RIVERA/.test(currentApDoc), "123 attribution");
ok(/external_actions_enabled=false/.test(currentApDoc), "123 external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(currentApDoc), "123 live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(currentApDoc), "123 blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(currentApDoc), "123 never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(currentApDoc), "123 no email addresses");
ok(/cocalc-exercise-conduction-displacement-grading\.md/.test(indexHtml), "123 console links AP");
ok(/cocalc-exercise-conduction-displacement-grading\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "123 README links AP");
ok(/Exercise AP \(Advance 123\)/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "cocalc-exercises.md"), "utf8")), "123 cocalc list links AP");
ok(/grade_conduction_displacement/.test(currentApDoc) &&
   /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(currentApDoc), "123 grader + UNKNOWN gate printed");
const nb123 = fs.readFileSync(path.join(__dirname, "..", "notebooks", "cocalc_exercises.py"), "utf8");
ok(/CONDUCTION_DISPLACEMENT_SIGNATURES/.test(nb123) &&
   /def grade_conduction_displacement/.test(nb123), "123 notebook grader present");
const w123 = 2 * Math.PI * 2.45e9, eps0_123 = 8.8541878128e-12;
near(Math.hypot(1.74, w123 * eps0_123 * Math.hypot(52.7, wMuscle.relativePermittivityDoublePrime)),
     7.5928, 0.0001, "123 magnitude-eps |J| signature");
near(w123 * eps0_123 * 52.7 / 1.74, 4.1282, 0.0001, "123 ratio-inverted Q signature");
near(Math.atan2(1.74, 7.1830) * 180 / Math.PI, 13.6170, 0.001, "123 phase-swapped loss angle");
near(waveAt("muscle", 3.0).conductionToDisplacementRatio, 0.2463, 0.0001, "123 wrong-point 3GHz ratio passes muscle");
near(waveAt("bone-cortical", 2.45).conductionToDisplacementRatio, 0.2510, 0.0001, "123 wrong-tissue bone ratio passes muscle");
near(Math.hypot(0.2372, 7.1830), 7.1869, 0.001, "123 sigma-as-epspp |J| beside Jd");
ok(/8\.9230/.test(currentApDoc) && /7\.5928/.test(currentApDoc) &&
   /242\.2389/.test(currentApDoc) && /8\.1569/.test(currentApDoc),
   "123 printed signatures present");

// Advance 124: assessment Exercise AP UNKNOWN cases.
const currentUnknownDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-conduction-displacement-unknown-cases.md"), "utf8");
ok(/Advance 124/.test(currentUnknownDoc) && /Exercise AP UNKNOWN/.test(currentUnknownDoc), "124 titled");
ok(/ERIK IVAN RIVERA/.test(currentUnknownDoc), "124 attribution");
ok(/external_actions_enabled=false/.test(currentUnknownDoc), "124 external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(currentUnknownDoc), "124 live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(currentUnknownDoc), "124 blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(currentUnknownDoc), "124 never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(currentUnknownDoc), "124 no email addresses");
ok(/assessment-conduction-displacement-unknown-cases\.md/.test(indexHtml), "124 console links AP unknown");
ok(/assessment-conduction-displacement-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "124 README links AP unknown");
ok(/assessment-conduction-displacement-unknown-cases\.md/.test(fs.readFileSync(path.join(__dirname, "..", "docs", "assessment-rubric.md"), "utf8")), "124 rubric links AP unknown");
near(wMuscle.totalCurrentDensityMagnitudePerUnitEField - wMuscle.displacementCurrentDensityPerUnitEField, 0.2077, 0.0001, "124 magnitude-eps Jd gap = |J|-Jd");
near((wMuscle.totalCurrentDensityMagnitudePerUnitEField + 8.9230) / 2, 8.1569, 0.0001, "124 averaged |J| midpoint");
near(waveAt("bone-cortical", 2.45).conductionToDisplacementRatio - wMuscle.conductionToDisplacementRatio, 0.0088, 0.0001, "124 bone ratio within widened window");
near(waveAt("muscle", 3.0).conductionToDisplacementRatio - wMuscle.conductionToDisplacementRatio, 0.0041, 0.0001, "124 3GHz ratio within widened window");
ok(Math.abs(0.2354 - wMuscle.conductionToDisplacementRatio) > 0.0005 &&
   Math.abs(76.7521 - wMuscle.totalCurrentPhaseDeg) > 0.05, "124 magnitude-eps separates on ratio/phase");
ok(/7\.3907/.test(currentUnknownDoc) && /8\.1569/.test(currentUnknownDoc) &&
   /UNKNOWN_LOG_BOTH_INPUT_SETS/.test(currentUnknownDoc) && /MAGNITUDE_EPS/.test(currentUnknownDoc),
   "124 printed cases present");


// Advance 125: complex Poynting / time-average power density per unit RMS E.
const poyntingDoc = fs.readFileSync(path.join(__dirname, "..", "docs", "complex-poynting-power-density.md"), "utf8");
ok(/Advance 125/.test(poyntingDoc), "125 titled");
ok(/ERIK IVAN RIVERA/.test(poyntingDoc), "125 attribution");
ok(/external_actions_enabled=false/.test(poyntingDoc), "125 external actions false");
ok(/Live RF measurement: UNAVAILABLE/.test(poyntingDoc), "125 live RF UNAVAILABLE");
ok(/Blood at 5\.8 GHz is `UNAVAILABLE`/.test(poyntingDoc), "125 blood 5.8 UNAVAILABLE");
ok(/never a dose/.test(poyntingDoc), "125 never a dose");
ok(!/[\w.+-]+@[\w-]+\.[\w.]+/.test(poyntingDoc), "125 no email addresses");
ok(/complex-poynting-power-density\.md/.test(indexHtml), "125 console links poynting");
ok(/complex-poynting-power-density\.md/.test(fs.readFileSync(path.join(__dirname, "..", "README.md"), "utf8")), "125 README links poynting");
near(wMuscle.complexPoyntingRealPerUnitRmsEFieldWPerM2 * 1000, 19.4085, 0.0001, "125 muscle Re(S) mW/m2");
near(wMuscle.complexPoyntingImagPerUnitRmsEFieldWPerM2 * 1000, 2.3172, 0.0001, "125 muscle Im(S) reactive");
near(wMuscle.complexPoyntingMagnitudePerUnitRmsEFieldWPerM2 * 1000, 19.5464, 0.0001, "125 muscle |S|");
near(wMuscle.complexPoyntingPhaseDeg, 6.8085, 0.0001, "125 muscle phase = eta phase");
near(wMuscle.complexPoyntingPhaseDeg, wMuscle.intrinsicImpedancePhaseDeg, 1e-12, "125 phase(S) = phase(eta) exactly");
near(wMuscle.reactiveToRealPoyntingRatio, 0.1194, 0.0001, "125 Im/Re = kappa/n'");
near(wMuscle.reactiveToRealPoyntingRatio,
     wMuscle.extinctionCoefficient / wMuscle.refractiveIndexReal, 1e-12, "125 Im/Re identity");
ok(Math.abs(wMuscle.reactiveToRealPoyntingRatio - wMuscle.effectiveLossTangent) > 0.1,
   "125 Im/Re is not tan delta");
near(wMuscle.timeAveragePowerDensityPerUnitRmsEFieldWPerM2,
     wMuscle.complexPoyntingRealPerUnitRmsEFieldWPerM2, 0, "125 <S> = Re(S)");
near(wMuscle.complexPoyntingRealPerUnitRmsEFieldWPerM2, wMuscle.intrinsicAdmittanceRealS, 0, "125 Re(S) = G");
near(wMuscle.complexPoyntingImagPerUnitRmsEFieldWPerM2, -wMuscle.intrinsicAdmittanceImagS, 0, "125 Im(S) = -B, conj(Y)");
near(2 * wMuscle.attenuationNpPerM * wMuscle.complexPoyntingRealPerUnitRmsEFieldWPerM2,
     1.7400, 0.0001, "125 2*alpha*Re(S) = sigma_eff");
near(waveAt("blood", 2.45).complexPoyntingRealPerUnitRmsEFieldWPerM2 * 1000, 20.5019, 0.0001, "125 blood Re(S) highest");
near(waveAt("fat-not-infiltrated", 2.45).complexPoyntingPhaseDeg, 4.3452, 0.0001, "125 fat phase lowest");
near(waveAt("blood", 2.45).complexPoyntingRealPerUnitRmsEFieldWPerM2 /
     waveAt("fat-not-infiltrated", 2.45).complexPoyntingRealPerUnitRmsEFieldWPerM2,
     3.3516, 0.0001, "125 blood/fat <S> = n' ratio not sigma ratio");
near(waveAt("skin-dry", 2.45).reactiveToRealPoyntingRatio, 0.1382, 0.0001, "125 skin Im/Re passes muscle");
near(waveAt("muscle", 0.9).complexPoyntingRealPerUnitRmsEFieldWPerM2 * 1000, 19.9677, 0.0001, "125 sweep Re(S) highest at 0.9");
near(waveAt("muscle", 5.8).complexPoyntingRealPerUnitRmsEFieldWPerM2 * 1000, 18.7085, 0.0001, "125 sweep Re(S) falls as sigma rises");
ok(waveAt("muscle", 2.45).complexPoyntingImagPerUnitRmsEFieldWPerM2 <
   waveAt("muscle", 1.8).complexPoyntingImagPerUnitRmsEFieldWPerM2 &&
   waveAt("muscle", 2.45).complexPoyntingImagPerUnitRmsEFieldWPerM2 <
   waveAt("muscle", 3.0).complexPoyntingImagPerUnitRmsEFieldWPerM2,
   "125 sweep Im(S) lowest at 2.45 cited");
const lossless125 = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, lossTangent: 0, conductivity: 0 });
near(lossless125.complexPoyntingRealPerUnitRmsEFieldWPerM2 * 1000, 19.2697, 0.0001, "125 lossless Re(S) = sqrt(eps')/eta0");
ok(lossless125.complexPoyntingImagPerUnitRmsEFieldWPerM2 === 0 &&
   lossless125.complexPoyntingPhaseDeg === 0 &&
   lossless125.reactiveToRealPoyntingRatio === 0, "125 lossless reactive exactly zero");
near(wMuscle.complexPoyntingRealPerUnitRmsEFieldWPerM2 * 500, 9.7043, 0.0001, "125 peak-phasor half signature");
near(1000 / wMuscle.intrinsicImpedanceRealOhm, 19.6852, 0.0001, "125 1/Re(eta) signature");
const double125 = calculate({ frequencyHz: 2.45e9, relativePermittivity: 52.7, lossTangent: wMuscle.effectiveLossTangent, conductivity: 1.74 });
near(double125.complexPoyntingImagPerUnitRmsEFieldWPerM2 * 1000, 4.5433, 0.0001, "125 double-count Im nearly doubles");
near(double125.complexPoyntingPhaseDeg, 12.9246, 0.0001, "125 double-count phase");
const ghzMhz125 = calculate({ frequencyHz: 2.45e6, relativePermittivity: 52.7, lossTangent: 0, conductivity: 1.74 });
near(ghzMhz125.complexPoyntingRealPerUnitRmsEFieldWPerM2 * 1000, 212.5094, 0.001, "125 GHz-as-MHz Re(S)");
near(ghzMhz125.complexPoyntingPhaseDeg, 44.8817, 0.0001, "125 GHz-as-MHz phase toward 45");
ok(/19\.4085/.test(poyntingDoc) && /212\.5094/.test(poyntingDoc) &&
   /3\.3516/.test(poyntingDoc) && /9\.7043/.test(poyntingDoc),
   "125 printed values present");

console.log(`PASS ${n}/${n} calculator + real-data tests`);

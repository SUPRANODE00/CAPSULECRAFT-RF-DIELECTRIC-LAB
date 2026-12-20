"use strict";
const assert = require("assert");
const { calculate, sinusoidal, C0 } = require("../assets/calculator.js");
let n = 0;
function ok(cond, msg) { assert.ok(cond, msg); n++; }
function near(a, b, tol, msg) { assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`); n++; }
function throws(fn, msg) { assert.throws(fn, RangeError, msg); n++; }

// 1 vacuum-like lossless: wavelength = c/f, alpha=0, skin depth infinite
let r = calculate({ frequencyHz: 1e9, relativePermittivity: 1, lossTangent: 0, conductivity: 0 });
near(r.wavelengthInMediumM, C0 / 1e9, 1e-9, "vacuum wavelength");
near(r.attenuationNpPerM, 0, 1e-12, "lossless alpha");
ok(r.skinDepthM === Infinity, "lossless skin depth infinite");
near(r.phaseVelocityMPerS, C0, 1, "vacuum phase velocity");
near(r.intrinsicImpedanceMagnitudeOhm, 376.73, 0.5, "free-space impedance ~377 ohm");
ok(r.mode === "SIMULATED" && r.external_actions_enabled === false, "honest labels");

// 2 dielectric only: eps'' = eps' * tanD
r = calculate({ frequencyHz: 2.45e9, relativePermittivity: 50, lossTangent: 0.2, conductivity: 0 });
near(r.epsDoublePrimeDielectric, 10, 1e-12, "eps'' dielectric");
near(r.effectiveLossTangent, 0.2, 1e-12, "effective tan delta dielectric-only");
ok(r.wavelengthInMediumM < r.wavelengthFreeSpaceM, "medium shortens wavelength");
ok(r.skinDepthM > 0 && isFinite(r.skinDepthM), "finite skin depth when lossy");

// 3 conductivity adds loss: eps''_cond = sigma/(omega eps0)
r = calculate({ frequencyHz: 1e9, relativePermittivity: 40, lossTangent: 0, conductivity: 1 });
near(r.epsDoublePrimeConductivity, 1 / (2 * Math.PI * 1e9 * 8.8541878128e-12), 1e-9, "eps'' conductivity");
ok(r.effectiveLossTangent > 0, "conductivity raises effective loss tangent");

// 4 SAR lab estimate: sigma E^2 / rho
r = calculate({ frequencyHz: 1e9, relativePermittivity: 40, conductivity: 2, densityKgM3: 1000, eFieldVPerM: 10 });
near(r.sarLabEstimateWPerKg, 0.2, 1e-12, "SAR lab estimate 2*100/1000");
ok(/SIMULATED/.test(r.sarLabel), "SAR labelled SIMULATED");

// 5 higher frequency -> shorter wavelength; higher eps' -> shorter wavelength
const a = calculate({ frequencyHz: 1e9, relativePermittivity: 10 });
const b = calculate({ frequencyHz: 2e9, relativePermittivity: 10 });
const c = calculate({ frequencyHz: 1e9, relativePermittivity: 40 });
ok(b.wavelengthInMediumM < a.wavelengthInMediumM, "frequency up, wavelength down");
ok(c.wavelengthInMediumM < a.wavelengthInMediumM, "permittivity up, wavelength down");

// 6 attenuation dB conversion
r = calculate({ frequencyHz: 1e9, relativePermittivity: 40, lossTangent: 0.3, conductivity: 1 });
near(r.attenuationDbPerM, r.attenuationNpPerM * 8.685889638, 1e-9, "Np to dB");

// 7 sinusoid: sin(0)=0, quarter period = amplitude
near(sinusoidal(0, 5, 1e9, 0), 0, 1e-12, "sinusoid at t=0");
near(sinusoidal(0.25e-9, 5, 1e9, 0), 5, 1e-9, "sinusoid quarter period");

// 8 validation
throws(() => calculate({ frequencyHz: 0, relativePermittivity: 1 }), "zero frequency rejected");
throws(() => calculate({ frequencyHz: 1e9, relativePermittivity: -1 }), "negative eps rejected");
throws(() => calculate({ frequencyHz: 1e9, relativePermittivity: 1, conductivity: -1 }), "negative sigma rejected");
throws(() => calculate({ frequencyHz: NaN, relativePermittivity: 1 }), "NaN rejected");
throws(() => sinusoidal(0, 1, 0), "sinusoid zero frequency rejected");

console.log(`PASS ${n}/${n} calculator tests`);

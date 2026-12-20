/* CAPSULECRAFT RF Dielectric Lab — calculator (SIMULATED, lab datasets only)
   by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"
   external_actions_enabled=false. No transmission, no exposure guidance. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.RFDielectric = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var EPS0 = 8.8541878128e-12;      // F/m
  var MU0 = 4 * Math.PI * 1e-7;     // H/m
  var C0 = 299792458;               // m/s

  function positive(name, v) {
    if (typeof v !== "number" || !isFinite(v) || v <= 0)
      throw new RangeError(name + " must be a finite number > 0");
    return v;
  }
  function nonNegative(name, v) {
    if (typeof v !== "number" || !isFinite(v) || v < 0)
      throw new RangeError(name + " must be a finite number >= 0");
    return v;
  }

  /**
   * Lossy-dielectric lab estimate. All inputs SI.
   * frequencyHz, relativePermittivity (eps'), lossTangent (dielectric only),
   * conductivity S/m, relativePermeability, densityKgM3, eFieldVPerM (simulated lab field)
   */
  function calculate(input) {
    input = input || {};
    var f = positive("frequencyHz", input.frequencyHz);
    var epsR = positive("relativePermittivity", input.relativePermittivity);
    var tanD = nonNegative("lossTangent", input.lossTangent == null ? 0 : input.lossTangent);
    var sigma = nonNegative("conductivity", input.conductivity == null ? 0 : input.conductivity);
    var muR = positive("relativePermeability", input.relativePermeability == null ? 1 : input.relativePermeability);
    var rho = positive("densityKgM3", input.densityKgM3 == null ? 1000 : input.densityKgM3);
    var eField = nonNegative("eFieldVPerM", input.eFieldVPerM == null ? 0 : input.eFieldVPerM);

    var omega = 2 * Math.PI * f;
    var epsPrime = epsR;                                   // relative
    var epsDoublePrimeDielectric = epsR * tanD;            // relative
    var epsDoublePrimeConductivity = sigma / (omega * EPS0); // relative
    var epsDoublePrime = epsDoublePrimeDielectric + epsDoublePrimeConductivity;
    var effectiveLossTangent = epsDoublePrime / epsPrime;

    var mu = MU0 * muR;
    var epsAbs = EPS0 * epsPrime;
    var ratio = effectiveLossTangent;
    var rootTerm = Math.sqrt(1 + ratio * ratio);
    var alpha = omega * Math.sqrt((mu * epsAbs / 2) * (rootTerm - 1)); // Np/m
    var beta = omega * Math.sqrt((mu * epsAbs / 2) * (rootTerm + 1));  // rad/m
    var skinDepthM = alpha > 0 ? 1 / alpha : Infinity;
    var wavelengthInMediumM = beta > 0 ? (2 * Math.PI) / beta : Infinity;
    var phaseVelocity = beta > 0 ? omega / beta : C0;
    var intrinsicImpedanceMagnitude = Math.sqrt(mu / epsAbs) /
      Math.pow(1 + ratio * ratio, 0.25); // ohm, magnitude approximation
    // SIMULATED lab SAR-style estimate only: sigma*|E|^2/rho. Not exposure guidance.
    var sarLabEstimateWPerKg = (sigma * eField * eField) / rho;

    return {
      mode: "SIMULATED",
      external_actions_enabled: false,
      frequencyHz: f,
      omegaRadPerS: omega,
      relativePermittivityPrime: epsPrime,
      relativePermittivityDoublePrime: epsDoublePrime,
      epsDoublePrimeDielectric: epsDoublePrimeDielectric,
      epsDoublePrimeConductivity: epsDoublePrimeConductivity,
      effectiveLossTangent: effectiveLossTangent,
      conductivitySPerM: sigma,
      attenuationNpPerM: alpha,
      attenuationDbPerM: alpha * 8.685889638,
      phaseConstantRadPerM: beta,
      skinDepthM: skinDepthM,
      wavelengthFreeSpaceM: C0 / f,
      wavelengthInMediumM: wavelengthInMediumM,
      phaseVelocityMPerS: phaseVelocity,
      intrinsicImpedanceMagnitudeOhm: intrinsicImpedanceMagnitude,
      sarLabEstimateWPerKg: sarLabEstimateWPerKg,
      sarLabel: "SIMULATED lab estimate only — not a safety, exposure, or compliance value"
    };
  }

  function sinusoidal(tSeconds, amplitude, frequencyHz, phaseRad) {
    positive("frequencyHz", frequencyHz);
    return amplitude * Math.sin(2 * Math.PI * frequencyHz * tSeconds + (phaseRad || 0));
  }

  return { calculate: calculate, sinusoidal: sinusoidal, EPS0: EPS0, MU0: MU0, C0: C0 };
});

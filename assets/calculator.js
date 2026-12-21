/* CAPSULECRAFT RF Dielectric Lab — calculator (real published inputs, real computation)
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
   * Homogeneous plane-wave lossy-dielectric computation from real published inputs (eps', effective sigma). Assumptions: homogeneous, isotropic, non-magnetic (mu_r=1 unless entered), single frequency point; no geometry, no near-field, no layering. All inputs SI.
   * frequencyHz, relativePermittivity (eps'), lossTangent (dielectric only),
   * conductivity S/m, relativePermeability, densityKgM3, eFieldVPerM (entered field value; not a measurement)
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
    // Computed SAR estimate from the entered E-field: sigma*|E|^2/rho. Not a measurement, not safety compliance.
    var sarLabEstimateWPerKg = (sigma * eField * eField) / rho;

    return {
      mode: "REAL_PUBLISHED_DATA_AND_COMPUTATION",
      assumptions: "homogeneous plane wave, lossy dielectric, single frequency point",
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
      sarLabel: "computed estimate from entered E-field — not a measurement, not safety compliance"
    };
  }

  function sinusoidal(tSeconds, amplitude, frequencyHz, phaseRad) {
    positive("frequencyHz", frequencyHz);
    return amplitude * Math.sin(2 * Math.PI * frequencyHz * tSeconds + (phaseRad || 0));
  }


  function complexEta(f, epsR, sigma, muR) {
    var omega = 2 * Math.PI * f;
    var epsPP = sigma / (omega * EPS0);
    // eta = sqrt(mu / (eps0*(eps' - j eps''))) ; magnitude/phase form
    var mag = Math.sqrt(MU0 * muR / EPS0) / Math.pow(epsR * epsR + epsPP * epsPP, 0.25);
    var phase = 0.5 * Math.atan2(epsPP, epsR); // eta phase, rad (>=0 for passive loss)
    return { re: mag * Math.cos(phase), im: mag * Math.sin(phase),
             magnitudeOhm: mag, phaseDeg: phase * 180 / Math.PI, epsDoublePrime: epsPP };
  }

  /**
   * Normal-incidence plane-wave reflection at a flat interface between two
   * cited tissues at ONE frequency. Gamma = (eta2-eta1)/(eta2+eta1) with
   * complex eta. Reflected power fraction |Gamma|^2; the lab power-split
   * convention for power crossing into medium 2 is 1-|Gamma|^2 (exact when
   * medium 1 is lossless; before attenuation inside 2). Advance 17 adds the
   * E-field transmission coefficient tau = 1+Gamma = 2*eta2/(eta1+eta2) and,
   * distinctly named, the transmitted/incident Poynting ratio
   * |tau|^2*Re(1/eta2)/Re(1/eta1), which differs slightly when both media
   * are lossy (incident/reflected waves are then not power-orthogonal).
   * |tau| is a field ratio, never a power fraction; it can exceed 1.
   * Advance 23 adds returnLossDb = -20*log10|Gamma| (positive; Infinity
   * when Gamma = 0) and mismatchLossDb = -10*log10(1-|Gamma|^2), both
   * from |Gamma| only, so direction-symmetric like VSWR and unlike tau.
   * Return loss is not mismatch loss: fat<->muscle 5.64 dB vs 1.39 dB.
   * Model only: flat infinite interface, no layering/geometry/near-field.
   * Not a measurement, not exposure guidance. external_actions_enabled=false.
   */
  function interfaceReflection(input) {
    input = input || {};
    var f = positive("frequencyHz", input.frequencyHz);
    function side(name, m) {
      m = m || {};
      return complexEta(f, positive(name + ".relativePermittivity", m.relativePermittivity),
        nonNegative(name + ".conductivity", m.conductivity == null ? 0 : m.conductivity),
        positive(name + ".relativePermeability", m.relativePermeability == null ? 1 : m.relativePermeability));
    }
    var e1 = side("medium1", input.medium1), e2 = side("medium2", input.medium2);
    var nr = e2.re - e1.re, ni = e2.im - e1.im, dr = e2.re + e1.re, di = e2.im + e1.im;
    var den = dr * dr + di * di;
    var gr = (nr * dr + ni * di) / den, gi = (ni * dr - nr * di) / den;
    var gMag = Math.sqrt(gr * gr + gi * gi);
    var tr = 1 + gr, ti = gi;
    var tMag = Math.sqrt(tr * tr + ti * ti);
    // Re(1/eta) = eta.re / |eta|^2
    var poyntingRatio = tMag * tMag *
      (e2.re / (e2.magnitudeOhm * e2.magnitudeOhm)) /
      (e1.re / (e1.magnitudeOhm * e1.magnitudeOhm));
    return { mode: "REAL_PUBLISHED_DATA_AND_COMPUTATION", external_actions_enabled: false,
      frequencyHz: f, eta1: e1, eta2: e2,
      gammaReal: gr, gammaImag: gi, gammaMagnitude: gMag,
      gammaPhaseDeg: Math.atan2(gi, gr) * 180 / Math.PI,
      tauReal: tr, tauImag: ti, tauMagnitude: tMag,
      tauPhaseDeg: Math.atan2(ti, tr) * 180 / Math.PI,
      reflectedPowerFraction: gMag * gMag,
      transmittedPowerFractionAtInterface: 1 - gMag * gMag,
      transmittedPoyntingRatio: poyntingRatio,
      returnLossDb: gMag > 0 ? -20 * Math.log10(gMag) : Infinity,
      mismatchLossDb: gMag < 1 ? -10 * Math.log10(1 - gMag * gMag) : Infinity,
      vswr: gMag < 1 ? (1 + gMag) / (1 - gMag) : Infinity };
  }

  return { calculate: calculate, interfaceReflection: interfaceReflection, sinusoidal: sinusoidal, EPS0: EPS0, MU0: MU0, C0: C0 };
});

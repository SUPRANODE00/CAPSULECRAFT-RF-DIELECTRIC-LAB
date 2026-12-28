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
      Math.pow(1 + ratio * ratio, 0.25); // ohm, |eta| exact for this model
    // Advance 71: eta = sqrt(mu/(eps0*(eps' - j*eps''))) under
    // e^(j omega t): phase = +0.5*atan2(eps'', eps') = -phase(eps)/2
    // (>= 0 for passive loss, exactly 0 only when eps'' = 0), so
    // eta = |eta|*(cos phase + j*sin phase). eta*N = eta0*sqrt(muR)
    // and eta = j*omega*mu/gamma. Arithmetic only -- not a measured
    // impedance, dose, or shielding specification.
    var intrinsicImpedancePhaseRad = 0.5 * Math.atan2(epsDoublePrime, epsPrime);
    // Computed SAR estimate from the entered E-field: sigma*|E|^2/rho. Not a measurement, not safety compliance.
    var sarLabEstimateWPerKg = (sigma * eField * eField) / rho;
    // Advance 77/125 shared admittance parts (see return fields).
    var admittanceRealS = (intrinsicImpedanceMagnitude * Math.cos(intrinsicImpedancePhaseRad)) /
      (intrinsicImpedanceMagnitude * intrinsicImpedanceMagnitude);
    var admittanceImagS = -(intrinsicImpedanceMagnitude * Math.sin(intrinsicImpedancePhaseRad)) /
      (intrinsicImpedanceMagnitude * intrinsicImpedanceMagnitude);

    return {
      mode: "REAL_PUBLISHED_DATA_AND_COMPUTATION",
      assumptions: "homogeneous plane wave, lossy dielectric, single frequency point",
      external_actions_enabled: false,
      frequencyHz: f,
      omegaRadPerS: omega,
      relativePermittivityPrime: epsPrime,
      relativePermittivityDoublePrime: epsDoublePrime,
      // Advance 65: complex permittivity eps = eps' - j*eps'' under
      // e^(j omega t): |eps| = hypot(eps', eps''), phase =
      // -atan2(eps'', eps') = -(loss angle), negative for passive
      // loss, exactly 0 only when eps'' = 0. N^2 = muR*eps,
      // eta phase = -phase/2, gamma phase = 90 + phase/2.
      // Dimensionless relative values -- arithmetic only.
      complexPermittivityMagnitude: Math.hypot(epsPrime, epsDoublePrime),
      complexPermittivityPhaseDeg: -Math.atan2(epsDoublePrime, epsPrime) * 180 / Math.PI,
      epsDoublePrimeDielectric: epsDoublePrimeDielectric,
      epsDoublePrimeConductivity: epsDoublePrimeConductivity,
      effectiveLossTangent: effectiveLossTangent,
      // Advance 47: loss angle atan(tan delta) in degrees (NOT skin
      // depth delta=1/alpha) and Q=1/tan delta (Infinity when lossless).
      // Eta phase is exactly half the loss angle. Arithmetic only.
      lossAngleDeg: Math.atan(effectiveLossTangent) * 180 / Math.PI,
      qualityFactor: effectiveLossTangent > 0 ? 1 / effectiveLossTangent : Infinity,
      // Advance 113: effective charge-relaxation time
      // tau = eps0*eps'/sigma_eff = eps'/(omega*eps''), so
      // omega*tau = eps'/eps'' = Q exactly, and the formal
      // relaxation frequency 1/(2*pi*tau) = f*tan(delta). Formal
      // only: eps'/sigma at that frequency are not cited, so no
      // actual tissue crossover is claimed. Lossless: tau and
      // omega*tau are Infinity, formal frequency 0. Arithmetic
      // on a cited point only -- not a measured decay, dose, or
      // safe depth.
      chargeRelaxationTimeS: epsDoublePrime > 0 ? epsPrime / (omega * epsDoublePrime) : Infinity,
      chargeRelaxationOmegaTau: epsDoublePrime > 0 ? epsPrime / epsDoublePrime : Infinity,
      formalRelaxationFrequencyHz: epsDoublePrime > 0 ? f * effectiveLossTangent : 0,
      // Advance 119: conduction vs displacement current density per
      // unit E-field (values at |E| = 1 V/m, A/m^2). Total phasor
      // J = sigma_eff*E + j*omega*eps0*eps'*E under e^(j omega t),
      // sigma_eff = omega*eps0*eps'' (published sigma at cited
      // points, extra tan delta = 0). Jc/Jd = eps''/eps' = tan
      // delta exactly, Jd/Jc = Q = omega*tau, phase(J/E) =
      // atan2(Jd, Jc) = 90 deg - loss angle (90 deg lossless).
      // |J| per unit E = omega*eps0*|eps|. Arithmetic on a cited
      // point only -- not a measured current, dose, or exposure.
      conductionCurrentDensityPerUnitEField: omega * EPS0 * epsDoublePrime,
      displacementCurrentDensityPerUnitEField: omega * EPS0 * epsPrime,
      totalCurrentDensityMagnitudePerUnitEField: omega * EPS0 * Math.hypot(epsPrime, epsDoublePrime),
      conductionToDisplacementRatio: effectiveLossTangent,
      displacementToConductionRatio: effectiveLossTangent > 0 ? 1 / effectiveLossTangent : Infinity,
      totalCurrentPhaseDeg: Math.atan2(epsPrime, epsDoublePrime) * 180 / Math.PI,
      // Advance 53: complex refractive index N = n' - j*kappa =
      // sqrt(muR*(eps' - j*eps'')), e^(j omega t). n' = beta/k0 (the
      // slowing factor at muR=1), kappa = alpha/k0, |N| = sqrt(muR*|eps|).
      // Identities n'^2-kappa^2 = muR*eps', 2*n'*kappa = muR*eps''.
      // Dimensionless arithmetic only -- not a measured optical index.
      refractiveIndexReal: Math.sqrt(muR * (Math.hypot(epsPrime, epsDoublePrime) + epsPrime) / 2),
      extinctionCoefficient: Math.sqrt(muR * (Math.hypot(epsPrime, epsDoublePrime) - epsPrime) / 2),
      refractiveIndexMagnitude: Math.sqrt(muR * Math.hypot(epsPrime, epsDoublePrime)),
      conductivitySPerM: sigma,
      attenuationNpPerM: alpha,
      attenuationDbPerM: alpha * 8.685889638,
      // Advance 41: same dB rate per cm/mm (field 20*log10 and power
      // 10*log10 give the identical dB/m because power ~ |E|^2), plus
      // model distances for 3.0103 dB (half power) and 10 dB loss.
      // Arithmetic on alpha only -- not a measured depth or dose.
      attenuationDbPerCm: alpha * 8.685889638 / 100,
      attenuationDbPerMm: alpha * 8.685889638 / 1000,
      halfPowerDistanceM: alpha > 0 ? Math.log(2) / (2 * alpha) : Infinity,
      tenDbDistanceM: alpha > 0 ? 10 / (alpha * 8.685889638) : Infinity,
      phaseConstantRadPerM: beta,
      // Advance 59: propagation constant gamma = alpha + j*beta for a
      // forward wave exp(-gamma*z) under e^(j omega t). |gamma| is
      // neither alpha nor beta; phase = atan2(beta, alpha), 90 deg
      // minus the eta phase. gamma = j*k0*N and gamma^2 =
      // -omega^2*mu*eps0*(eps' - j*eps''). Arithmetic only.
      propagationConstantReal: alpha,
      propagationConstantImag: beta,
      propagationConstantMagnitudePerM: Math.hypot(alpha, beta),
      propagationConstantPhaseDeg: Math.atan2(beta, alpha) * 180 / Math.PI,
      skinDepthM: skinDepthM,
      // Advance 95: attenuation over ONE wavelength in the medium,
      // alpha*lambda_m = 2*pi*alpha/beta = 2*pi*kappa/n' =
      // 2*pi*tan(lossAngle/2). Field remaining exp(-alpha*lambda_m),
      // power remaining its square; skin depth in wavelengths is
      // delta/lambda_m = beta/(2*pi*alpha) (Infinity when lossless).
      // Dimensionless model arithmetic only -- not a measured depth,
      // dose, or safe-depth. Ordering follows tan delta, not alpha.
      attenuationNpPerWavelength: alpha * wavelengthInMediumM,
      attenuationDbPerWavelength: alpha * wavelengthInMediumM * 8.685889638,
      fieldRemainingAfterOneWavelength: Math.exp(-alpha * wavelengthInMediumM),
      powerRemainingAfterOneWavelength: Math.exp(-2 * alpha * wavelengthInMediumM),
      skinDepthInWavelengths: alpha > 0 ? skinDepthM / wavelengthInMediumM : Infinity,
      wavelengthFreeSpaceM: C0 / f,
      wavelengthInMediumM: wavelengthInMediumM,
      // Advance 101: wavelength in the medium in detail. lambda =
      // 2*pi/beta; half/quarter are exact fractions (model lengths
      // only, not a layer/resonator/exposure specification);
      // compression lambda0/lambda = beta/k0 = n' (Advance 53);
      // cycles per metre 1/lambda = beta/(2*pi), NOT beta itself.
      halfWavelengthInMediumM: wavelengthInMediumM / 2,
      quarterWavelengthInMediumM: wavelengthInMediumM / 4,
      wavelengthCompressionRatio: (C0 / f) / wavelengthInMediumM,
      cyclesPerMetre: 1 / wavelengthInMediumM,
      phaseVelocityMPerS: phaseVelocity,
      // Advance 35: slowing factor c/vp (>1 at every cited tissue point)
      // and model phase advance per mm, beta*1mm in degrees. Arithmetic
      // on beta only -- not a measured phase, delay, or dose.
      slowingFactor: C0 / phaseVelocity,
      phaseAdvanceDegPerMm: beta * 0.001 * 180 / Math.PI,
      // Advance 107: free-space wavenumber k0 = omega/c, period
      // T = 1/f, and phase delay 1/vp = beta/omega = n'/c per metre
      // (per mm the ps digits equal the ns/m digits). One wavelength
      // takes exactly one period: lambda/vp = T at every point.
      // Phase delay only -- group delay needs d(beta)/d(omega) and
      // stays UNAVAILABLE from a single cited point; no signal or
      // arrival time, dose, or safe depth is claimed.
      freeSpaceWavenumberRadPerM: omega / C0,
      periodS: 1 / f,
      phaseDelayPerMetreS: 1 / phaseVelocity,
      phaseDelayPerMmS: 1 / phaseVelocity / 1000,
      phaseDelayPerWavelengthS: wavelengthInMediumM / phaseVelocity,
      phaseDelayFreeSpacePerMetreS: 1 / C0,
      intrinsicImpedanceMagnitudeOhm: intrinsicImpedanceMagnitude,
      intrinsicImpedanceRealOhm: intrinsicImpedanceMagnitude * Math.cos(intrinsicImpedancePhaseRad),
      intrinsicImpedanceImagOhm: intrinsicImpedanceMagnitude * Math.sin(intrinsicImpedancePhaseRad),
      intrinsicImpedancePhaseDeg: intrinsicImpedancePhaseRad * 180 / Math.PI,
      // Advance 77: intrinsic admittance Y = 1/eta = G + j*B (siemens).
      // Re(1/eta)=Re(eta)/|eta|^2, Im(1/eta)=-Im(eta)/|eta|^2, so
      // B <= 0 and phase(Y) = -phase(eta) under e^(j omega t);
      // |Y| = 1/|eta|, Y = N/(eta0*sqrt(muR)) = gamma/(j*omega*mu).
      // G is not sigma and B is not a dose/safe-depth. Arithmetic only.
      intrinsicAdmittanceRealS: admittanceRealS,
      intrinsicAdmittanceImagS: admittanceImagS,
      intrinsicAdmittanceMagnitudeS: 1 / intrinsicImpedanceMagnitude,
      intrinsicAdmittancePhaseDeg: -intrinsicImpedancePhaseRad * 180 / Math.PI,
      // Advance 125: complex Poynting vector per unit RMS E-field
      // (values at |E_rms| = 1 V/m, W/m^2). With RMS phasors
      // S_c = E_rms * conj(H_rms) = conj(Y) = G - j*B, so the
      // time-average power density is Re(S_c) = G = n'/eta0 at
      // muR=1, Im(S_c) = -B >= 0 is reactive (averages zero net
      // transport), |S_c| = |Y|, phase(S_c) = +phase(eta), and
      // Im/Re = kappa/n' = tan(lossAngle/2), NOT tan delta.
      // Peak-phasor convention would halve every part:
      // (1/2)E_peak*conj(H_peak). Identity check:
      // 2*alpha*Re(S_c) = sigma_eff per unit |E_rms|^2 (dissipated
      // W/m^3 at 1 V/m RMS; SAR still needs /rho and an entered
      // field). Arithmetic on a cited point only -- not a measured
      // power density, dose, or exposure instruction.
      complexPoyntingRealPerUnitRmsEFieldWPerM2: admittanceRealS,
      complexPoyntingImagPerUnitRmsEFieldWPerM2: -admittanceImagS,
      complexPoyntingMagnitudePerUnitRmsEFieldWPerM2: 1 / intrinsicImpedanceMagnitude,
      complexPoyntingPhaseDeg: intrinsicImpedancePhaseRad * 180 / Math.PI,
      reactiveToRealPoyntingRatio: admittanceRealS > 0 ? -admittanceImagS / admittanceRealS : Infinity,
      timeAveragePowerDensityPerUnitRmsEFieldWPerM2: admittanceRealS,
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
    // Advance 89: N = n' - j*kappa = sqrt(muR*(eps' - j*eps'')), so
    // eta = eta0*sqrt(muR)/N and phase(N) = -phase(eta).
    var nReal = Math.sqrt(muR * (Math.hypot(epsR, epsPP) + epsR) / 2);
    var kappa = Math.sqrt(muR * (Math.hypot(epsR, epsPP) - epsR) / 2);
    return { re: mag * Math.cos(phase), im: mag * Math.sin(phase),
             magnitudeOhm: mag, phaseDeg: phase * 180 / Math.PI, epsDoublePrime: epsPP,
             refractiveIndexReal: nReal, extinctionCoefficient: kappa,
             refractiveIndexMagnitude: Math.hypot(nReal, kappa),
             refractiveIndexPhaseDeg: -Math.atan2(kappa, nReal) * 180 / Math.PI };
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
   * Advance 29: phases use e^(j omega t), eps = eps' - j eps'', so eta
   * phase = 0.5*atan(eps''/eps') >= 0 and gammaPhaseDeg = atan2(Im, Re)
   * in (-180, 180]. Opposite convention conjugates every phase and
   * leaves magnitudes unchanged. Gamma = 0 (same medium) has NO phase:
   * gammaPhaseDeg is NaN there, never a fabricated 0.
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
    // Advance 83: Gamma from admittances, Gamma = (Y1-Y2)/(Y1+Y2)
    // with Y = 1/eta (numerator order flips vs eta form; copying
    // eta order into Y gives -Gamma). tau = 2*Y1/(Y1+Y2).
    // Identical to gammaReal/Imag to round-off; arithmetic only.
    function admittance(e) {
      var d = e.magnitudeOhm * e.magnitudeOhm;
      return { re: e.re / d, im: -e.im / d, magnitudeS: 1 / e.magnitudeOhm,
               phaseDeg: -e.phaseDeg };
    }
    var y1 = admittance(e1), y2 = admittance(e2);
    var ynr = y1.re - y2.re, yni = y1.im - y2.im;
    var ydr = y1.re + y2.re, ydi = y1.im + y2.im;
    var yden = ydr * ydr + ydi * ydi;
    var gyr = (ynr * ydr + yni * ydi) / yden, gyi = (yni * ydr - ynr * ydi) / yden;
    var tyr = (2 * (y1.re * ydr + y1.im * ydi)) / yden;
    var tyi = (2 * (y1.im * ydr - y1.re * ydi)) / yden;
    // Advance 89: Gamma from refractive indices,
    // Gamma = (N1-N2)/(N1+N2), tau = 2*N1/(N1+N2) -- valid only
    // when muR1 = muR2 (every cited tissue point has muR = 1),
    // because eta = eta0*sqrt(muR)/N. Numerator order matches the
    // Y form, opposite the eta form; copying eta order gives -Gamma.
    function refractiveIndex(e) {
      return { re: e.refractiveIndexReal, im: -e.extinctionCoefficient,
               magnitude: e.refractiveIndexMagnitude,
               phaseDeg: e.refractiveIndexPhaseDeg };
    }
    var n1 = refractiveIndex(e1), n2 = refractiveIndex(e2);
    var nnr = n1.re - n2.re, nni = n1.im - n2.im;
    var ndr = n1.re + n2.re, ndi = n1.im + n2.im;
    var nden = ndr * ndr + ndi * ndi;
    var gnr = (nnr * ndr + nni * ndi) / nden, gni = (nni * ndr - nnr * ndi) / nden;
    var tnr = (2 * (n1.re * ndr + n1.im * ndi)) / nden;
    var tni = (2 * (n1.im * ndr - n1.re * ndi)) / nden;
    var poyntingRatio = tMag * tMag *
      (e2.re / (e2.magnitudeOhm * e2.magnitudeOhm)) /
      (e1.re / (e1.magnitudeOhm * e1.magnitudeOhm));
    return { mode: "REAL_PUBLISHED_DATA_AND_COMPUTATION", external_actions_enabled: false,
      frequencyHz: f, eta1: e1, eta2: e2, y1: y1, y2: y2, n1: n1, n2: n2,
      gammaFromRefractiveIndexReal: gnr, gammaFromRefractiveIndexImag: gni,
      gammaFromRefractiveIndexMagnitude: Math.sqrt(gnr * gnr + gni * gni),
      tauFromRefractiveIndexReal: tnr, tauFromRefractiveIndexImag: tni,
      gammaFromAdmittanceReal: gyr, gammaFromAdmittanceImag: gyi,
      gammaFromAdmittanceMagnitude: Math.sqrt(gyr * gyr + gyi * gyi),
      tauFromAdmittanceReal: tyr, tauFromAdmittanceImag: tyi,
      gammaReal: gr, gammaImag: gi, gammaMagnitude: gMag,
      gammaPhaseDeg: gMag > 0 ? Math.atan2(gi, gr) * 180 / Math.PI : NaN,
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

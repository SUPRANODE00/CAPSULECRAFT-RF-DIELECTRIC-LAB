"use strict";
(function () {
  var MATERIALS = {
    "phantom-a": { f: 1e9, eps: 40, tan: 0.1, sigma: 0.5, rho: 1000 },
    "phantom-b": { f: 2.45e9, eps: 52, tan: 0.2, sigma: 1.5, rho: 1040 },
    "phantom-c": { f: 5e9, eps: 65, tan: 0.3, sigma: 3.0, rho: 1050 },
    "foam": { f: 1e9, eps: 1.2, tan: 0.001, sigma: 0, rho: 60 },
    "ceramic": { f: 1e9, eps: 9.5, tan: 0.002, sigma: 0, rho: 3900 }
  };
  function $(id) { return document.getElementById(id); }
  function fmt(v, unit) {
    if (!isFinite(v)) return "∞ " + unit + " (lossless in this model)";
    return (Math.abs(v) >= 1000 || (Math.abs(v) < 0.001 && v !== 0)
      ? v.toExponential(4) : v.toFixed(4)) + " " + unit;
  }
  function loadMaterial() {
    var m = MATERIALS[$("material").value]; if (!m) return;
    $("freq").value = m.f / 1e9; $("eps").value = m.eps; $("tan").value = m.tan;
    $("sigma").value = m.sigma; $("rho").value = m.rho;
  }
  function run() {
    var out = $("results");
    try {
      var r = window.RFDielectric.calculate({
        frequencyHz: parseFloat($("freq").value) * 1e9,
        relativePermittivity: parseFloat($("eps").value),
        lossTangent: parseFloat($("tan").value),
        conductivity: parseFloat($("sigma").value),
        densityKgM3: parseFloat($("rho").value),
        eFieldVPerM: parseFloat($("efield").value || "0")
      });
      var rows = [
        ["Mode", r.mode + " · external_actions_enabled=false"],
        ["ε″ (total, relative)", fmt(r.relativePermittivityDoublePrime, "")],
        ["ε″ dielectric part", fmt(r.epsDoublePrimeDielectric, "")],
        ["ε″ conductivity part σ/(ωε₀)", fmt(r.epsDoublePrimeConductivity, "")],
        ["Effective loss tangent", fmt(r.effectiveLossTangent, "")],
        ["Attenuation", fmt(r.attenuationNpPerM, "Np/m") + " · " + fmt(r.attenuationDbPerM, "dB/m")],
        ["Skin depth", fmt(r.skinDepthM * 1000, "mm")],
        ["Wavelength in medium", fmt(r.wavelengthInMediumM * 1000, "mm")],
        ["Wavelength free space", fmt(r.wavelengthFreeSpaceM * 1000, "mm")],
        ["Phase velocity", fmt(r.phaseVelocityMPerS, "m/s")],
        ["Intrinsic impedance |η|", fmt(r.intrinsicImpedanceMagnitudeOhm, "Ω")],
        ["SAR-style lab estimate", fmt(r.sarLabEstimateWPerKg, "W/kg") + " — " + r.sarLabel]
      ];
      out.innerHTML = "<table>" + rows.map(function (row) {
        return "<tr><th>" + row[0] + "</th><td class='out'>" + row[1] + "</td></tr>";
      }).join("") + "</table>";
    } catch (e) {
      out.innerHTML = "<p role='alert'>Input error: " + e.message + "</p>";
    }
  }
  document.addEventListener("DOMContentLoaded", function () {
    $("material").addEventListener("change", function () { loadMaterial(); run(); });
    $("calc").addEventListener("click", run);
    loadMaterial(); run();
  });
})();

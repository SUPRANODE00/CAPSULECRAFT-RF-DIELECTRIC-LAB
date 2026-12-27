"use strict";
/* CAPSULECRAFT RF Dielectric Lab — real data console
   by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"
   Real published tissue data (data/materials.json, cited), real computation,
   real endpoint checks. LIVE only on actual successful fetch. */
(function () {
  var DATA = null;
  function $(id) { return document.getElementById(id); }
  function fmt(v, unit) {
    if (!isFinite(v)) return "∞ " + unit + " (lossless inputs)";
    return (Math.abs(v) >= 1000 || (Math.abs(v) < 0.001 && v !== 0)
      ? v.toExponential(4) : v.toFixed(4)) + " " + unit;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function currentMaterial() {
    if (!DATA) return null;
    var id = $("material").value;
    for (var i = 0; i < DATA.materials.length; i++)
      if (DATA.materials[i].id === id) return DATA.materials[i];
    return null;
  }
  function fillPoints() {
    var m = currentMaterial(), sel = $("point");
    sel.innerHTML = "";
    if (!m) return;
    m.points.forEach(function (p, i) {
      var o = document.createElement("option");
      o.value = i;
      o.textContent = (p.frequencyHz / 1e9) + " GHz — ε′ " + p.relativePermittivity +
        ", σ " + p.conductivitySPerM + " S/m [" + p.source + "]";
      if (p.frequencyHz === 2450000000) o.selected = true;
      sel.appendChild(o);
    });
    (m.unavailable || []).forEach(function (u) {
      var o = document.createElement("option");
      o.disabled = true;
      o.textContent = (u.frequencyHz / 1e9) + " GHz — " + u.status;
      sel.appendChild(o);
    });
    loadPoint();
  }
  function loadPoint() {
    var m = currentMaterial(); if (!m) return;
    var p = m.points[parseInt($("point").value, 10) || 0]; if (!p) return;
    $("freq").value = p.frequencyHz / 1e9;
    $("eps").value = p.relativePermittivity;
    $("tan").value = 0; /* published sigma is effective conductivity; eps'' = sigma/(omega*eps0) */
    $("sigma").value = p.conductivitySPerM;
    $("rho").value = m.densityKgM3;
    var src = DATA.sources[p.source];
    $("source-note").textContent = "Source: " + (src ? src.citation : p.source) +
      " Temperature basis: " + DATA.temperatureBasis;
    run(); sweep(m);
  }
  function compute(f, eps, sigma, rho, efield) {
    return window.RFDielectric.calculate({
      frequencyHz: f, relativePermittivity: eps, lossTangent: 0,
      conductivity: sigma, densityKgM3: rho, eFieldVPerM: efield });
  }
  function run() {
    var out = $("results");
    try {
      var r = window.RFDielectric.calculate({
        frequencyHz: parseFloat($("freq").value) * 1e9,
        relativePermittivity: parseFloat($("eps").value),
        lossTangent: parseFloat($("tan").value || "0"),
        conductivity: parseFloat($("sigma").value),
        densityKgM3: parseFloat($("rho").value),
        eFieldVPerM: parseFloat($("efield").value || "0")
      });
      var rows = [
        ["Mode", r.mode + " · external_actions_enabled=false"],
        ["Assumptions", r.assumptions],
        ["ε″ = σ/(ωε₀) (relative)", fmt(r.relativePermittivityDoublePrime, "")],
        ["Effective loss tangent ε″/ε′", fmt(r.effectiveLossTangent, "")],
        ["Attenuation α", fmt(r.attenuationNpPerM, "Np/m") + " · " + fmt(r.attenuationDbPerM, "dB/m")],
        ["Skin depth 1/α", fmt(r.skinDepthM * 1000, "mm")],
        ["Wavelength in medium", fmt(r.wavelengthInMediumM * 1000, "mm")],
        ["Wavelength free space", fmt(r.wavelengthFreeSpaceM * 1000, "mm")],
        ["Phase velocity", fmt(r.phaseVelocityMPerS, "m/s")],
        ["Phase delay (model only, not group/signal delay)", fmt(r.phaseDelayPerMetreS * 1e9, "ns/m") +
          " · period " + fmt(r.periodS * 1e9, "ns") +
          " · k₀ " + fmt(r.freeSpaceWavenumberRadPerM, "rad/m")],
        ["Intrinsic impedance η", fmt(r.intrinsicImpedanceRealOhm, "Ω") + " + j" +
          fmt(r.intrinsicImpedanceImagOhm, "Ω") + " · |η| " +
          fmt(r.intrinsicImpedanceMagnitudeOhm, "Ω") + " · ∠η " +
          fmt(r.intrinsicImpedancePhaseDeg, "°")],
        ["Intrinsic admittance Y = 1/η", fmt(r.intrinsicAdmittanceRealS * 1000, "mS") + (r.intrinsicAdmittanceImagS < 0 ? " − j" : " + j") +
          fmt(Math.abs(r.intrinsicAdmittanceImagS * 1000), "mS") + " · |Y| " +
          fmt(r.intrinsicAdmittanceMagnitudeS * 1000, "mS") + " · ∠Y " +
          fmt(r.intrinsicAdmittancePhaseDeg, "°")],
        ["SAR computed estimate", fmt(r.sarLabEstimateWPerKg, "W/kg") + " — " + r.sarLabel]
      ];
      out.innerHTML = "<table>" + rows.map(function (row) {
        return "<tr><th>" + esc(row[0]) + "</th><td class='out'>" + esc(row[1]) + "</td></tr>";
      }).join("") + "</table>";
    } catch (e) {
      out.innerHTML = "<p role='alert'>Input error: " + esc(e.message) + "</p>";
    }
  }
  function sweep(m) {
    var el = $("sweep"); if (!el || !m) return;
    var rows = m.points.map(function (p) {
      var r = compute(p.frequencyHz, p.relativePermittivity, p.conductivitySPerM, m.densityKgM3, 0);
      return "<tr><td>" + (p.frequencyHz / 1e9) + " GHz</td><td>" + p.relativePermittivity +
        "</td><td>" + p.conductivitySPerM + "</td><td>" + fmt(r.attenuationNpPerM, "") +
        "</td><td>" + fmt(r.skinDepthM * 1000, "mm") + "</td><td>" +
        fmt(r.wavelengthInMediumM * 1000, "mm") + "</td><td>" + esc(p.source) + "</td></tr>";
    }).join("");
    el.innerHTML = "<p>Frequency sweep over the real published points for " + esc(m.label) +
      " — points only, no interpolation between frequencies.</p><table>" +
      "<tr><th>f</th><th>ε′</th><th>σ (S/m)</th><th>α (Np/m)</th><th>Skin depth</th><th>λ medium</th><th>Source</th></tr>" +
      rows + "</table>";
  }

  function checkEndpoint(name, url, describe) {
    var el = $("conn-" + name);
    el.textContent = "CHECKING… " + url;
    var started = new Date();
    return fetch(url, { cache: "no-store", headers: { "Accept": "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json().then(function (json) {
          el.innerHTML = "<strong>LIVE</strong> · " + esc(url) + "<br>Checked " +
            esc(started.toISOString()) + " · HTTP " + res.status + " · " + esc(describe(json));
        });
      })
      .catch(function (e) {
        el.innerHTML = "<strong>UNAVAILABLE</strong> · " + esc(url) + "<br>Checked " +
          esc(started.toISOString()) + " · " + esc(e.message);
      });
  }
  function checkConnections() {
    checkEndpoint("health", "health.json", function (j) {
      return "mode=" + j.mode + ", live_rf=" + j.live_rf +
        ", external_actions_enabled=" + j.external_actions_enabled;
    });
    checkEndpoint("github",
      "https://api.github.com/repos/SUPRANODE00/CAPSULECRAFT-RF-DIELECTRIC-LAB",
      function (j) {
        return j.full_name + ", visibility=" + j.visibility +
          ", default_branch=" + j.default_branch + ", pushed_at=" + j.pushed_at;
      });
  }

  function loadData() {
    fetch("data/materials.json", { cache: "no-store" })
      .then(function (res) { if (!res.ok) throw new Error("HTTP " + res.status); return res.json(); })
      .then(function (json) {
        DATA = json;
        var sel = $("material"); sel.innerHTML = "";
        DATA.materials.forEach(function (m) {
          var o = document.createElement("option");
          o.value = m.id; o.textContent = m.label;
          if (m.id === "muscle") o.selected = true;
          sel.appendChild(o);
        });
        $("data-status").textContent = "REAL data loaded " + new Date().toISOString() +
          " from data/materials.json (" + DATA.materials.length + " tissues, cited).";
        fillPoints();
      })
      .catch(function (e) {
        $("data-status").textContent = "UNAVAILABLE — could not load data/materials.json (" +
          e.message + "). No values are shown rather than invented ones.";
      });
  }

  document.addEventListener("DOMContentLoaded", function () {
    $("material").addEventListener("change", fillPoints);
    $("point").addEventListener("change", loadPoint);
    $("calc").addEventListener("click", run);
    $("recheck").addEventListener("click", checkConnections);
    loadData();
    checkConnections();
  });
})();

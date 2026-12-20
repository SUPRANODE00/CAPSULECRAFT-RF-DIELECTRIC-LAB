# Service lifecycle — discover → revoke (Erik's authorized services only)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — real data, real computation, real endpoint checks.

Scope: Erik's own services — the GitHub repository
`SUPRANODE00/CAPSULECRAFT-RF-DIELECTRIC-LAB`, its GitHub Pages site, and his
CoCalc project (cocalc.ai). Anything else is out of scope: unknown
service/device = stop and escalate. Do not probe, bind, intercept, or transmit.
Live RF hardware: **UNAVAILABLE** until Erik connects a real device he owns
(e.g. NanoVNA / dielectric probe) and records its calibration.

- [ ] **Discover** — confirm the service is Erik's own and in
      `data/service-registry.example.json`. Unknown = stop, escalate.
- [ ] **Register** — registry entry with public read endpoint only; no
      credentials in the registry, ever.
- [ ] **Authenticate** — Erik signs in himself (GitHub / CoCalc);
      least-privilege; secrets never in git.
- [ ] **Bind** — bind the authenticated identity to the service and the
      approved task; binding expires with the task.
- [ ] **Validate** — real check: console connection panel shows LIVE with a
      fresh timestamp for `health.json` and the GitHub API endpoint;
      CoCalc exercise result matches the console for the same real point.
      A failed fetch is UNAVAILABLE — report it as such, never as live.
- [ ] **Revoke** — end the binding, sign out / rotate any credential used,
      confirm access is gone, close the log entry.

# Service lifecycle — discover → revoke (authorized lab only)

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT" — SIMULATED training.

Scope: services and equipment you are **authorized** to use in your own lab.
Nothing here authorizes touching anyone else's system, intercepting traffic,
or transmitting. Live connection in this module: **UNAVAILABLE**.

- [ ] **Discover** — inventory only your authorized lab assets; record owner,
      purpose, calibration date. Unknown device = stop, escalate, do not probe.
- [ ] **Register** — add the asset to your registry (see
      `data/service-registry.example.json`); no credentials in the registry.
- [ ] **Authenticate** — use your lab identity provider; least-privilege role;
      secrets live only in the provider's vault, never in git.
- [ ] **Bind** — bind the authenticated identity to the registered asset and
      the approved task; binding expires with the task.
- [ ] **Validate** — identity matches registry, calibration current, firmware
      approved, outputs within the simulated model's expected range; log
      evidence in the Evidence Vault (lab notebook).
- [ ] **Revoke** — end the binding, rotate any lab credential used, confirm
      access is gone, close the log entry. Revocation is a tested step, not
      an afterthought.

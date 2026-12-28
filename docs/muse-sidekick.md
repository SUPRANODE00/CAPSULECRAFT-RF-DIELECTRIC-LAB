# MUSE-sidekick — GitHub Actions substitute module

by ERIK IVAN RIVERA AKA "S𖤐S" DBA "D3M13N 𖤐 CAPSULECRAFT"

Erik directed on 2026-12-28: use relevant GitHub Actions to enable a
substitute complex module of Muse, the MUSE-sidekick, so the RF cycle
keeps a guardian running between Muse cycles.

## What runs, and when

Workflow: `.github/workflows/muse-sidekick.yml`

- Hourly on GitHub Actions (minute 50 UTC, after the Muse advance cycle),
  on every push to `main`, and manually via workflow_dispatch.
- Permissions: `contents: read` only. It cannot push, publish, or send.
- Steps: checkout, Node + Python setup, JS tests
  (`node tests/test_calculator.js`), Python tests
  (`python3 -m unittest discover -s tests`), the sidekick module
  (`scripts/muse_sidekick.py`), a read-only fetch of the live Pages
  `health.json`, and a status artifact upload.

## What the sidekick checks

- 24 cited published points, every point sourced, values sane.
- Honesty gates: blood 5.8 GHz UNAVAILABLE (never interpolated),
  live RF UNAVAILABLE, `external_actions_enabled=false` in data and health.
- Reference recomputation: muscle 2.45 GHz ε′ 52.7, σ 1.74 S/m,
  tan δ ≈ 0.2422 from ε″ = σ/(ωε₀).
- Advance log and doc count present; secret-assignment scrub clean.
- Emits JSON + Markdown status; fails the run on any failed check.

## Honest boundary

The sidekick is a deterministic substitute guardian, not Muse. It does
not author new advances, invent data, or replace Erik's approval tap on
pushes. New advances still come from Erik-directed Muse cycles, queued
push-all as soon as available, verified live after his approval.

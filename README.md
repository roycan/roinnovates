# RoiInnovates

**Practical Digital Innovation for Education.**

RoiInnovates is the portfolio workspace of Roy Canseco — a record of personally
developed educational and institutional technology projects, being prepared as
a polished static website for an innovation award.

## The three featured projects

1. **K-UPP / SciHigh Lite LMS** — a learning management system for programming
   education: students complete Python and JavaScript coding activities with
   in-browser automated testing; teachers manage gradebooks and class analytics.
   *(Theme: better teaching and learning.)*
2. **CARS-SSR** — a school risk-screening and student-support system: students
   complete screening assessments online; advisers, counselors, and managers
   work from role-specific dashboards. *(Theme: better student support.)*
3. **ArubaCTRL** — a campus network operations console: switch inventory,
   topology visualization, health monitoring, and CLI documentation, with a
   safety model that keeps classroom use away from live devices.
   *(Theme: better school operations.)*

YMSAT and HumFest appear only as supporting contributions — they are not
portfolio-owned applications. Strategy details: `planning/portfolio-strategy.md`.

## Private evidence vs. publication-ready assets

- **`evidence/private/`** — PRIVATE. Original screenshots, capture logs, audit
  reports, the asset inventory, and the internal review gallery. Excluded from
  Git. Treat every original here as private even when a capture log describes
  it as low-risk. Never publish directly from this directory.
- **`assets/candidates/`** — staging area for selected images while they are
  reviewed and redacted. Also excluded from Git.
- **`assets/approved/`** — the only place publication-ready assets live.
  Trackable in Git. Nothing belongs here until the owner has explicitly
  approved it.

## Where things go

| Content | Location |
|---|---|
| Selected screenshots (before approval) | `assets/candidates/screenshots/<project>/` |
| Selected ComfyUI illustrations (before approval) | `assets/candidates/illustrations/<project>/` |
| Owner-approved, publication-ready images | `assets/approved/screenshots/` and `assets/approved/illustrations/` |
| Original screenshots + private inventory + review gallery | `evidence/private/` |
| Illustration prompts | `design/comfyui-prompts.md` |
| Design references | `design/references/` |
| The eventual website | `site/` (empty — not started) |
| Planning documents | `planning/` |

Selection workflow: `planning/image-selection.md`.

## What this repository is NOT

- **No application source code** for the three projects is stored or modified
  here. The applications live in their own repositories and are not touched by
  this workspace.
- No databases, no launches, no deployments.
- The website has not been built yet — `site/` stays empty until Milestone 2 is
  approved by the owner.

## Status

**Milestone 1 complete (2026-11-18):** workspace structure, screenshot and
audit consolidation with hash verification, private evidence protection,
asset inventory, offline review gallery, and planning documents.
**Next:** owner reviews the workspace and approves Milestone 2 (website build).

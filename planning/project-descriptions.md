# RoiInnovates — Project Descriptions (working draft)

Recorded: 2026-11-18 (Milestone 1).

**Status:** working descriptions drafted from local evidence only (Phase A audit
reports, Phase B capture logs, project reports). The mission asks for the
*latest owner-approved working descriptions*; no owner-approved description text
was available in local files or session history at Milestone 1, so each section
is marked **PENDING OWNER CONFIRMATION**. Nothing below invents metrics or
capabilities. Owner-reported claims and metrics: **none supplied yet — to be
added by the owner.**

Label key: **[V]** verified from capture logs / audit reports / project reports
in this workspace · **[D]** documented in source but not re-verified in this
task · **[OR]** owner-reported claim — none recorded yet.

---

## 1. K-UPP / SciHigh Lite LMS

**One-line working description [V]:**
A school learning management system for programming education — students work
through Python and JavaScript coding activities with in-browser automated
testing, while teachers manage gradebooks and class analytics.

**What it does (verified):**
- Student dashboard with courses, assignments, and Missing Work tracking **[V]**
  (capture `scihigh-lite-lms-01`, route `/dashboard`).
- Python coding activity with in-browser (Brython) "Run Tests" giving instant
  automated feedback — captured showing 5/5 tests passed, client-side only,
  no submission created **[V]** (capture 02, `/activity/495`).
- JavaScript coding activity with an "Evaluate Function" Web Worker test
  runner — captured showing 3/3 passed **[V]** (capture 03, `/activity/50`).
- Teacher gradebook with per-assignment grading **[V]** (capture 04,
  `/activity/58/grade`).
- Teacher analytics ("Class Pulse") with watchlist, class standings, and
  system-wide counts **[V]** (capture 06, `/analytics`).
- Architecture: Node/Express app (`scihigh-lite-lms` v2.4.0), Postgres, iron-session
  cookie auth, role-based access (teacher/student/admin), local Ollama
  AI-assisted teacher feedback, Blob-based file submissions **[V]** (Phase A
  screenshot-prep audit, `evidence/private/audits/kupp/`).

**Evidence of responsible operation [V]:**
- Capture session left .env, git HEAD, and all grades/submissions unchanged;
  only view-type activity events were written by our own accounts (capture log).
- Phase A audit was read-only: no launch, no DB connection, no source changes.

**Outcomes:** no adoption or impact metrics supplied yet **[OR — pending]**.

**Owner note:** teacher view captures (04, 06) contain REAL student names and
scores — public derivatives require redaction before any use.

---

## 2. CARS-SSR

**One-line working description [V]:**
A school risk-screening and student-support system — students complete
screening assessments online, and advisers, counselors, and managers work from
role-specific dashboards that turn those results into follow-up actions.

**What it does (verified):**
- Public, zero-registration student assessment intake (`/assessment/new`) **[V]**
  (capture 01, zero-write capture).
- Adviser batch assessment view with per-section student columns — risk detail
  deliberately hidden from advisers (role-based privacy working as designed) **[V]**
  (capture 02).
- Counselor dashboard: risk distribution, metric cards, full roster with risk
  levels **[V]** (capture 03, `/counselor/dashboard`).
- Individual student detail with multi-round assessment history across school
  years, domain scores, T-scores, follow-up status **[V]** (capture 04).
- Printable per-student screening report with classification and tier
  recommendation — explicitly a screening interpretation, not a medical
  diagnosis (page footer disclaimer) **[V]** (capture 05).
- Manager dashboard: aggregate-only view with school-year round trends and
  per-adviser completion — no student names **[V]** (capture 06).
- Architecture: Node/Express + Postgres, iron-session cookie auth, iron-session
  stateless sessions, demo environment ("San Isidro Integrated School" is
  fictitious; Demo Master synthetic dataset) **[V]** (capture log).

**Evidence of responsible operation [V]:**
- Capture session verified database isolation: 12/12 protected tables
  byte-identical before/after; the only writes were 4 view rows in the
  counselor access log, each attributable to a captured view.

**Engineering finding (documented, relevant context) [V]:**
- A 2026-04-22 high-concurrency audit (after 100+ simultaneous student
  submissions on a 5-connection free-tier pool) identified 6 critical issues
  (pool exhaustion, consent/submission race conditions, no client-side
  duplicate-submission prevention), each with a targeted fix recommendation —
  `evidence/private/audits/cars/high-concurrency-audit.md`. Whether all
  recommendations have since been implemented was NOT verified in this task.

**Outcomes:** adoption or screening-outcome metrics supplied yet **[OR — pending]**.
Demo-dataset counts must never be quoted as school statistics.

---

## 3. ArubaCTRL

**One-line working description [V]:**
A campus network operations console for school switch infrastructure —
inventory, topology visualization, health monitoring, and CLI documentation in
one role-based web app, built so classroom use never touches live devices.

**What it does (verified):**
- Operator dashboard: fleet overview, recent audit entries, configuration-backup
  status; capture banner truthfully reads "Safe mock active / No live SSH" **[V]**
  (capture 01, `/dashboard`).
- Switch inventory: all 19 managed switches with hostname, location, management
  IP, hardware model, OS family, health state **[V]** (capture 02, `/inventory`).
- Campus map: read-only merged LLDP topology rendered as a graph (62 nodes,
  71 edges) built from stored diagrams — no live SSH or network discovery **[V]**
  (capture 03, `/campus-map`).
- Health monitoring: TCP-probed target table with latency/failure status,
  truthful paused badge during capture **[V]** (capture 04).
- CLI manual viewer: 44 generic AOS-S / AOS-CX command entries with placeholder
  values **[V]** (capture 05, `/manual`).
- Architecture: Node app (`aruba-switch-console-classroom`) with SQLite storage,
  session roles (operator/admin/viewer), safety model that disables live SSH,
  terminal, and WAN probes by default in capture runs **[V]** (capture log).

**Documented institutional outcome [V]:**
- `network-report-2026-10-21` (prepared by Roy Canseco, classified Internal
  Use): 13 switches across multiple campus buildings audited, hardened, and
  standardized — unified BPDU-filtering STP strategy, removal of 7 pre-existing
  BPDU-protection timebombs, fleet-wide loop protection, unused-port hardening,
  consistent NTP/DNS/timezone. Stored at
  `evidence/private/audits/arubactrl/network-report-2026-10-21.md`.
- `dorm-switch-review-2026-09-19`: read-only configuration and health review of
  three dorm access switches (BRHM, GRHM, BRHM-2).

**Evidence of responsible operation [V]:**
- Capture session ran against a disposable SQLite working copy with live
  integrations disabled; original DB files verified unchanged by SHA-256 after
  capture.

**Outcomes:** adoption or uptime metrics not supplied yet **[OR — pending]**.

---

## Summary of gaps for the owner to fill

1. Owner-approved wording for each one-line description (current text is a
   draft from evidence).
2. Any owner-reported outcomes/claims you want stated (adoption, results,
   recognition) — they will be labeled as owner-reported, not verified.
3. Confirmation that the high-concurrency recommendations in the CARS-SSR audit
   have been implemented (or a decision to omit that context).

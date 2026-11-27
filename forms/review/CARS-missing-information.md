# CARS-SSR — Sinagtala STI Nomination: Missing-Information Report

Draft: `forms/drafts/CARS-Sinagtala-STI-Nomination.docx` (Category 2 — Sinagtala STI Award on Innovations)
Prepared: 2026-11-20 (Milestone 2). Status: DRAFT — not submitted, not signed, not distributed.
QC: content/blank-field/rubric/signature checks passed; LibreOffice render reviewed.

Note on source text: `planning/project-descriptions.md` still holds the
Milestone-1 working drafts (PENDING OWNER CONFIRMATION). The form was filled
from the owner-approved Title/Description/Unit text supplied in the Milestone 2
mission (the most recent wording). The planning file was not modified.

## 1. Fields successfully drafted

| Form field | Status |
|---|---|
| Title of Innovation | FILLED — "CARS-SSR: A Digital Student Screening and Guidance Support Management System" |
| Description of Innovation | FILLED — owner-approved description (paper/spreadsheet → structured digital workflow; prescribed-norms scoring; bilingual questionnaires; separate student/adviser assessments; secure dashboards, histories, printable reports) |
| Unit/s using the innovation | FILLED — Guidance and Counseling Unit, in coordination with Grade 9 and Grade 10 class advisers and participating batches |
| All other fields | Left blank (see §2) |

Official sections preserved exactly as in Annex D Category 2 (award description,
eligibility, criteria, evaluation table, rubric, nomination form, scoring sheet
with (a/25) formulas, signature block). Category 1 removed. No scores, ratings,
or evaluator text anywhere.

## 2. Unknown personal information (all left blank — none invented)

- Name/s of Nominee/s · Campus · Years of Teaching at PSHS
- With Updated Service Record? (unmarked) · Clearance (unmarked) ·
  With attached certification? (unmarked) ·
  Certification of Utilization and Internal Development (unmarked)
- Signature block / date

## 3. Eligibility checklist and evidence status

| Annex D Category 2 requirement | Status | Basis |
|---|---|---|
| Permanent status ≥2 years | Owner confirmation required | Employment facts not in workspace |
| Developed while under PSHS | Supported by available evidence (development) / Institutional certification required (affiliation) | Original codebase in owner's repository; capture log verifies original local development against Demo Master |
| Utilized by a PSHS Unit | Supported by available evidence | Owner states screening activity from February 2026; repository first commit 2026-01-17 corroborates development start; production DATABASE_URL exists in app config (capture log) |
| In use ≥6 months before nomination | Supported by available evidence | Feb 2026 → 2026-11-20 ≈ 9 months, subject to the required certification |
| Original internally developed system with documentation | Supported by available evidence | Source code, capture log, high-concurrency audit, screenshots |
| Certification of Utilization and Internal Development | Institutional certification required | Checkbox left unmarked |
| Updated service record / clearance | Owner confirmation required | Not in workspace |

No checkbox was marked merely because the repository or production records exist.

## 4. Required institutional certifications

1. Certification of Utilization and Internal Development (≥6 months use,
   identified unit, internally developed) — issuer: Guidance Counselor / unit head.
2. Updated Service Record (HR).
3. Clearance + attached certification.
4. Guidance and Counseling Unit endorsement confirming use in screening rounds.
5. No "agency approval of technology development" applies to Category 2.

## 5. Outstanding factual confirmations

- Exact date screening use commenced (owner states February 2026).
- Which batches/grade levels have actually used it (Grade 9/10 per the unit
  statement) and how many screening rounds.
- Bilingual questionnaire and prescribed-norms scoring: confirm the instrument
  norms source and that scoring follows the instrument's prescribed norms.
- Status of the 2026-04-22 high-concurrency audit recommendations (context only;
  not required by the form, but relevant if raters probe reliability).
- Privacy rule: demo-dataset counts (e.g., High Risk 12) must never be quoted as
  school statistics in any attachment or narrative.

## 6. Recommended supporting documents

Available inside RoiInnovates (private; selection/redaction first):
- 6 original screenshots (`evidence/private/screenshots-original/cars/`) — all
  synthetic Demo Master data; every image requires the mandated demo-environment
  caption; images 03/05 require the risk-figures disclaimer.
- `evidence/private/capture-logs/cars/capture-log.md` (isolation/integrity proof).
- `evidence/private/audits/cars/high-concurrency-audit.md` (engineering audit).
- `planning/project-descriptions.md`.
- Owner's git repository (`CARS-SSR`, first commit 2026-01-17).

Must be requested from school officials:
- Signed Certification of Utilization and Internal Development.
- Updated Service Record · Clearance certification.
- Guidance Unit endorsement confirming screening rounds and dates.
- Screening-round records evidencing use since February 2026.

## 7. Potential eligibility issues

- Six-month use: not a concern on the dates supplied (≈9 months), pending
  certification.
- Two-year permanent status: unverified — owner confirmation required before
  submission.
- Claims discipline: the approved description makes no diagnosis, treatment,
  mental-health-outcome, or intervention-success claims — keep it that way in
  any cover letter or presentation.
- If the committee reads "utilized by any Unit" strictly (i.e., production use
  by the Guidance Unit, not development/testing), the February 2026 start must
  be evidenced by the certification.

## 8. Rater composition recommendation

- Fifth rater (subject specialist): **subject to the committee's
  interpretation** — the mission suggests a guidance-services specialist where
  the committee treats guidance services as the relevant field; Annex D's
  literal wording offers "specialist in administrative and management
  operations" for operational innovations. Recommended position: request a
  guidance-services/welfare specialist; fall back to an administrative/management
  specialist if the committee applies the literal wording. This is the
  committee's call, not the drafter's.
- Remaining raters (2 end users, 2 technology specialists): owner/committee to
  designate. Candidate pools: end users = guidance counselors and class advisers
  who use the dashboards; technology specialists = personnel with web/database
  systems expertise. No assignment made in this draft.
- Scoring sheet entirely blank; no expected scores suggested.

# ArubaCTRL — Sinagtala STI Nomination: Missing-Information Report

Draft: `forms/drafts/ArubaCTRL-Sinagtala-STI-Nomination.docx` (Category 2 — Sinagtala STI Award on Innovations)
Prepared: 2026-11-20 (Milestone 2). Status: DRAFT — not submitted, not signed, not distributed.
QC: content/blank-field/rubric/signature checks passed; LibreOffice render reviewed.

Note on source text: `planning/project-descriptions.md` still holds the
Milestone-1 working drafts (PENDING OWNER CONFIRMATION). The form was filled
from the owner-approved Title/Description/Unit text supplied in the Milestone 2
mission, plus the owner-clarified project-history paragraph (clearly labeled in
the form as nominee-reported). The planning file was not modified.

## 1. Fields successfully drafted

| Form field | Status |
|---|---|
| Title of Innovation | FILLED — "ArubaCTRL: A Locally Developed Network Infrastructure Monitoring and Management System" |
| Description of Innovation | FILLED — owner-approved description (inventory, monitoring, configuration evidence, mapping, config comparison, controlled remote administration; root-cause discovery/correction; technical evidence for institutional roadmap) + second paragraph "Development history (as reported by the nominee)" covering the three-version history, iterative development, and the explicit statement that continuous use across the full development period is not claimed |
| Unit/s using the innovation | FILLED — Management Information Systems (MIS) Unit, particularly personnel responsible for campus network architecture, monitoring, and support |
| All other fields | Left blank (see §2) |

Official sections preserved exactly (award description, eligibility, criteria,
evaluation table, rubric, nomination form, scoring sheet with (a/25) formulas,
signature block). Category 1 removed. No scores, ratings, or evaluator text.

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
| Developed while under PSHS | Supported by available evidence (current version) / Owner confirmation required (earlier versions) | Current version: original codebase in owner's repository, Phase A/B audits. Earlier versions: owner-reported; no local repository or documentation found (see §5) |
| Utilized by a PSHS Unit | Supported by available evidence (current version, Sep 2026 onward) / Not established (earlier versions' use periods) | Current version: operational records begin September 2026 (repository first commit 2026-09-03; capture session against operational data). Earlier versions: owner reports intermittent use — periods not documented locally |
| In use ≥6 months before nomination | **Potential eligibility concern** (current version ≈ 2 months: Sep 2026 → 2026-11-20) · Owner confirmation required (cumulative history) | Do NOT mark the checkbox. The two-year cumulative history with intermittent earlier-version use MAY support the requirement subject to the award committee's interpretation; the certification must state actual usage history. Do NOT declare ineligible based only on the current version, and do NOT declare eligible based only on the earlier versions |
| Original internally developed system with documentation | Supported by available evidence (current version) | Source code, audits, network report, capture log |
| Certification of Utilization and Internal Development | Institutional certification required | Must cover actual usage history (see §4); checkbox left unmarked |
| Updated service record / clearance | Owner confirmation required | Not in workspace |

No checkbox was marked. The six-month question is flagged prominently for the
owner and the committee rather than resolved unilaterally.

## 4. Required institutional certifications

1. **Certification of Utilization and Internal Development — must establish the
   project's actual usage history**: for each incarnation (v1, v2, v3), the
   period(s) of operational use, the unit(s) that used it, and the intermittent
   nature of earlier use. Recommended certifier: MIS Unit head or the
   appropriate institutional authority. This single certification is what would
   let the committee apply the cumulative-history interpretation if it chooses.
2. Updated Service Record (HR).
3. Clearance + attached certification.
4. MIS Unit endorsement of ArubaCTRL v3 as the continuing operational platform.
5. No "agency approval of technology development" applies to Category 2.

## 5. Project history investigation (owner clarification incorporated)

Owner-reported history (kept distinguishable from repository evidence; the form
paragraph is explicitly labeled nominee-reported):
- Third incarnation of a locally developed network operations/monitoring
  application; project began approximately two years ago.
- Two earlier versions developed and used intermittently; operational
  shortcomings limited sustained adoption.
- Current third version incorporates lessons from those iterations; intended to
  become the continuing operational platform.

Repository-verified evidence (checked 2026-11-20, read-only):
- `aruba-switch-manager` git history: first commit 2026-09-03 ("init commit"),
  22 commits through 2026-11-02, no tags; feature branches only. This is the
  CURRENT version's history.
- Operational records inspected for the current version begin September 2026.
- Bounded search for the two earlier versions: no matching repository or
  documentation found — `git_projects` name scan (aruba/switch/network/noc/
  monitor), shallow home directory search (maxdepth 3), and the project's own
  `inceptions/`, `plans/`, `README.md` (all reference only the current codebase;
  "v1/v2" mentions are feature-internal versioning, not product incarnations).
  The earlier versions' code and use records are therefore NOT in this
  workspace.

Documented periods of actual institutional use:
- v3 (current): September 2026 → present (repository + operational records).
- v1/v2: NOT ESTABLISHED from local evidence — owner must supply dates and
  units from memory, old machines, or institutional records.

Assessment per the owner's instructions: ArubaCTRL is NOT classified as
ineligible solely because the current version's records begin September 2026,
and NOT declared eligible on the strength of the earlier versions either. The
cumulative two-year history may support the six-month requirement subject to
the award committee's interpretation, evidenced by the MIS certification in §4.

Narrative emphasis in the form: iterative development, learning from
operational shortcomings, evolution toward a more reliable and sustainable
institutional solution — with an explicit non-claim of continuous use.

## 6. Recommended supporting documents

Available inside RoiInnovates (private; selection/redaction first):
- 5 original screenshots (`evidence/private/screenshots-original/arubactrl/`) —
  internal network information; 02/03/04 need heavy redaction before any
  submission use; 01 and 05 are lowest sensitivity.
- `evidence/private/capture-logs/arubactrl/capture-log.md` and
  `db-baseline.sha256` (integrity evidence).
- `evidence/private/audits/arubactrl/network-report-2026-10-21.md`
  (13-switch hardening — supports the root-cause/roadmap claims) and
  `dorm-switch-review-2026-09-19.md`.
- `planning/project-descriptions.md`.
- Owner's git repository (`aruba-switch-manager`, from 2026-09-03).

Must be requested from school officials:
- MIS certification of actual usage history across all three versions (§4.1).
- Updated Service Record · Clearance certification.
- MIS Unit endorsement letter.
- Any institutional record of the earlier versions (purchase/expense records,
  old deployment notes) that could evidence v1/v2 use periods.

## 7. Potential eligibility issues

- **Primary concern: the six-month use requirement.** Current version ≈ 2
  months of documented operation as of 2026-11-20. Resolution path: MIS
  certification of cumulative usage history + committee interpretation. Owner
  must establish actual operational-use commencement dates for v1 and v2.
- Two-year permanent status: unverified — owner confirmation required.
- The ₱200,000 budget-request claim is deliberately NOT included in the
  nomination description and must not be reintroduced without asking the owner.
- Screenshot attachments: internal IPs, topology, and device names must be
  redacted before any submission package.

## 8. Rater composition recommendation

- Fifth rater (subject specialist): **Administrative/Management specialist** —
  the innovation is used for administrative and management operations (network
  operations), matching Annex D's literal wording.
- Remaining raters (2 end users, 2 technology specialists): owner/committee to
  designate. Candidate pools: end users = MIS/network personnel and operators
  who use the console daily; technology specialists = personnel with network/
  systems expertise. No assignment made in this draft.
- Scoring sheet entirely blank; no expected scores suggested.

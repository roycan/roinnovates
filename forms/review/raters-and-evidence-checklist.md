# Sinagtala STI Nominations — Consolidated Raters & Evidence Checklist

Prepared: 2026-11-20 (Milestone 2). Covers all three Category 2 drafts.
Status: DRAFTS for owner review. Nothing submitted, signed, sent, or scored.

## A. Draft documents

| Project | Draft | Review report |
|---|---|---|
| K-UPP / SciHigh Lite LMS | `forms/drafts/KUPP-Sinagtala-STI-Nomination.docx` | `forms/review/KUPP-missing-information.md` |
| CARS-SSR | `forms/drafts/CARS-Sinagtala-STI-Nomination.docx` | `forms/review/CARS-missing-information.md` |
| ArubaCTRL | `forms/drafts/ArubaCTRL-Sinagtala-STI-Nomination.docx` | `forms/review/ArubaCTRL-missing-information.md` |

Official source (unmodified copy): `forms/source/Annex D on Sinagtala STI Awards.docx`
(original also remains in the project root; SHA-256 identical at copy time).

## B. Filled vs. blank fields (all three drafts)

Filled (3 fields each): Title of Innovation · Description of Innovation ·
Unit/s using the innovation. ArubaCTRL's description additionally carries the
labeled nominee-reported development-history paragraph.

Blank everywhere (deliberately): Name/s of Nominee/s · Campus · Years of
Teaching at PSHS · Updated Service Record (Yes/No) · Certification of
Utilization and Internal Development (Yes/No) · Clearance (Cleared/Not cleared) ·
With attached certification? (Yes/No) · entire five-rater scoring sheet ·
Sum/Weighted/Total cells · Evaluated-by signature lines 1–5.

Preserved unchanged: all Category 2 official headings, award description,
eligibility text, criteria, evaluation-procedure table, Rubric 1 descriptors,
(a/25) scoring formulas, page layout, footer. Category 1 (Patents/UM/ID)
removed from the drafts per the Category-2-only instruction.

## C. Six-month usage requirement — comparison (as of 2026-11-20)

| Project | Owner-stated operational start | Elapsed | Status label |
|---|---|---|---|
| K-UPP | December 2025 (repo first commit 2025-12-01 corroborates) | ≈11 months | Supported by available evidence (pending certification) |
| CARS-SSR | February 2026 (repo first commit 2026-01-17) | ≈9 months | Supported by available evidence (pending certification) |
| ArubaCTRL (current v3) | September 2026 (repo first commit 2026-09-03) | ≈2 months | **Potential eligibility concern** — do not mark; establish actual use commencement for v1/v2; cumulative intermittent history subject to committee interpretation |

Universal requirements still needing owner/HR action for all three: permanent
status ≥2 years (Owner confirmation required), updated service record, clearance.

## D. Rater composition (Annex D: 2 end users + 2 digital/technology
specialists + 1 subject specialist; five raters total)

| Project | Fifth-rater recommendation | Rationale |
|---|---|---|
| K-UPP | Curriculum and Instruction specialist | Used in the teaching-learning process (Annex D literal wording) |
| CARS-SSR | Guidance-services specialist preferred; Administrative/Management specialist as literal-wording fallback | Subject to the committee's interpretation of "administrative and management operations" |
| ArubaCTRL | Administrative/Management specialist | Operational/management innovation (MIS Unit) |

End-user and technology-specialist assignments: NOT assigned here — reserved
for the owner and the PRAISE Committee. Scoring sheets are blank in all three
drafts; no scores, expected ratings, or evaluator comments were written.

## E. Evidence checklist — consolidated

Available now inside RoiInnovates (private; select/redact/approve before any
attachment; see `planning/image-selection.md`):
- [ ] Working-innovation photographs: 16 originals in
      `evidence/private/screenshots-original/` (5 K-UPP, 6 CARS, 5 ArubaCTRL);
      K-UPP 04/06 contain real student records; ArubaCTRL 02/03/04 contain
      internal network information — redaction required before submission use.
- [ ] Capture logs (operational verification) — all three projects.
- [ ] Audit/report documents in `evidence/private/audits/` (K-UPP Phase A;
      CARS high-concurrency audit; ArubaCTRL network report + dorm review).
- [ ] Technical descriptions in `planning/project-descriptions.md`.
- [ ] Source repositories as proof of internal development (owner's git
      histories: k-upp_lms from 2025-12-01; CARS-SSR from 2026-01-17;
      aruba-switch-manager from 2026-09-03).

Must be requested from school officials (none exist in this workspace):
- [ ] Certification of Utilization and Internal Development — one per project
      (K-UPP: CS/campus head; CARS: Guidance Counselor; ArubaCTRL: MIS Unit
      head, and it must state actual usage history per version).
- [ ] Updated Service Record (HR) — per nominee.
- [ ] Clearance from administrative/criminal/discipline charges + certification.
- [ ] Unit endorsement/confirmation of use (CS3 classes / Guidance Unit / MIS).
- [ ] K-UPP: records supporting the 3-day→~3-second turnaround and ~₱20,000
      annual server expense claims.
- [ ] CARS-SSR: screening-round records evidencing use since February 2026.
- [ ] ArubaCTRL: any institutional evidence of v1/v2 use periods.

Not required by Category 2 (do not chase): "Agency approval of technology
development" — that requirement belongs to Category 1.

## F. Pre-distribution checklist for the owner

1. Review the three drafts and the three missing-information reports.
2. Confirm/enter personal fields (name, campus, years of teaching, service
   record, clearances) — currently blank by design.
3. Confirm the six-month position for ArubaCTRL and decide whether to obtain
   the cumulative-usage certification before nominating (or defer to the
   committee's interpretation).
4. Obtain the institutional certifications in §E.
5. Confirm fifth-rater expertise per project (§D) and let the committee
   designate the other four raters.
6. Select and redact screenshot attachments through
   `planning/image-selection.md`; obtain approval before including anything.
7. Only then distribute to the five evaluators. Scores are the raters' work —
   no scoring sheet has been touched.

## G. QC summary (performed 2026-11-20)

- Each draft reopened programmatically: own title/description present; no
  foreign-project tokens; Category 1 strings absent; all required official
  sections, rubric rows/descriptors, formulas, and signature lines present;
  every eligibility field and every scoring cell verified blank; no invented
  personal details.
- All three rendered to PDF via LibreOffice and visually inspected (form pages,
  scoring pages): tables intact, filled fields correct, blank fields blank.
- Known tooling notes: the docx skill's `docx_validate.py` reports
  nondeterministic `unresolved-reference` errors on rId8/rId9 for the official
  SOURCE template itself (rels are byte-identical across source and drafts) —
  a pre-existing validator quirk, not a document defect; raw relationship
  checks show no missing references. The "PAGE" footer label renders clipped
  at the right margin under LibreOffice in the original template too —
  inherited layout behavior, not introduced by these edits.
- The nomination form table naturally spans two pages (three for ArubaCTRL's
  longer description); row breaks fall between rows or within the description
  cell, as Word tables normally do.

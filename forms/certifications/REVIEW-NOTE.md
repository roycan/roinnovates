# Utilization Certification Drafts — Review Note

**Purpose:** three `CERTIFICATION OF ACTUAL UTILIZATION` documents for the
Sinagtala STI Awards nomination, per the HR Development Office's guidance that
the certification is simply a statement that the innovations are used in a
particular office, signed by the proponent's unit head and the using office's
unit head, with no prescribed template.

**Status:** DRAFT — for owner review and signature collection. Not submitted,
not signed, not distributed.

**Files** (`forms/certifications/`):

- `SciHigh-Lite-LMS-Utilization-Certification.docx`
- `CARS-SSR-Utilization-Certification.docx`
- `ArubaCTRL-Utilization-Certification.docx`

---

## 1. Certifying and using offices

| Project | Proponent's unit (left signature block) | Office/unit using the innovation (right signature block) |
| --- | --- | --- |
| SciHigh Lite LMS | **Not specified — confirm.** The brief names only the using office | Computer Science and programming instruction units, particularly the CS3 classes and participating Philippine Science High School campuses |
| CARS-SSR | **Not specified — confirm.** | Guidance and Counseling Unit, in coordination with Grade 9 and Grade 10 class advisers |
| ArubaCTRL | Management Information Systems (MIS) Unit — *implied*, see §3 | Management Information Systems (MIS) Unit, particularly personnel responsible for campus network architecture, monitoring, and support |

Both signature blocks are present and identical in all three documents, exactly
as specified. Only the ArubaCTRL pair plausibly resolves to the same office.

---

## 2. Fields requiring completion

Nothing below is pre-filled. All are blank in all three documents:

| Field | Where |
| --- | --- |
| Proponent name | Opening certification statement — `developed by __________ (Proponent)` |
| Date the innovation entered actual use | `The innovation has been in actual use since __________` |
| Utilization status | Three unticked boxes: `[ ] Currently in use` · `[ ] No longer in use` · `[ ] Other, please state: __________` |
| Signature block — Name | both blocks |
| Signature block — Position | both blocks |
| Signature block — Signature | both blocks (large clear space above the line) |
| Signature block — Date | both blocks |

Each document carries a footer stating it is a draft and that dates, names and
positions are left blank for verification by the unit heads prior to signing.

---

## 3. ArubaCTRL — dual-signature question (owner decision needed)

The brief notes both ArubaCTRL roles may correspond to MIS. **Both roles are
preserved as specified** in the template; nothing in the document asserts they
are the same person or the same office.

**Question for the owner / HR:** may a single MIS Unit Head sign **both**
capacities, or does HR expect **two distinct signatories**?

- If one person may sign both, the document works as-is — they sign the left
  block and then the right block.
- If two distinct signatories are required, the left block needs the proponent's
  unit head and the right block the using office's unit head, even where both
  sit in MIS.

This matters because signing both capacities can read as self-certification.
Worth confirming with HR before circulating for signature.

---

## 4. Factual details requiring confirmation by the Unit Heads

These are the statements the signatories are attesting to. Confirm each before
signing:

1. **Date started** — intentionally blank. No adoption date or utilization
   period was invented, because none could be verified.
2. **Continuity of use** — the documents do **not** assert continuous use. They
   ask the unit head to indicate current status instead, so nobody is asked to
   attest to a period they cannot support.
3. **SciHigh Lite LMS — "participating Philippine Science High School
   campuses"** — confirm which campuses actually use it, and that the
   description (programming instruction, student practice, browser-based
   assessment, teacher workflows) matches real use in the CS3 classes.
4. **CARS-SSR — coordination with Grade 9 and Grade 10 class advisers** —
   confirm the Guidance and Counseling Unit's actual working arrangement with
   those advisers, and that screening, prescribed-norm scoring and record
   organization are accurately described.
5. **ArubaCTRL — description of use** — confirm inventory, connectivity
   monitoring, infrastructure evidence capture, network mapping, configuration
   comparison and troubleshooting all reflect actual practice.
6. **No statistics anywhere** — no adoption counts, performance figures, cost
   savings or time improvements appear in any of the three documents. Add none
   unless a unit head can substantiate them.

### Scope notes added (owner may remove)

Two documents carry a short italic scope note. Both were added because the brief
explicitly warned against mischaracterization; delete them if HR prefers plain
wording.

- **CARS-SSR:** *"this system supports screening administration and guidance
  workflows. It is not a diagnostic or treatment system, and it does not replace
  professional judgment."*
- **ArubaCTRL:** *"the system supports the functions described above and does
  not replace commercial network management platforms."*

Neither note appears in the SciHigh document.

---

## 5. Deliberate exclusions

- No invented names, positions, dates, statistics or performance claims.
- CARS-SSR is not characterized as a diagnostic or treatment system.
- ArubaCTRL is not described as replacing commercial network management
  platforms, and its monitoring is described as *support for* connectivity
  monitoring rather than as automated monitoring.
- No award styling, seals, borders or decorative elements — these are
  administrative certifications, not award certificates.

---

## 6. Validation performed

| Check | Result |
| --- | --- |
| Package health (`docx_validate.py`) | all three `ok: true`, no issues |
| Page count via LibreOffice render | all three **exactly 1 page, A4** |
| Visual render review | SciHigh 5/5, CARS 5/5, ArubaCTRL defect found and fixed |
| Signature-block alignment | both role headings now forced to two lines; Name/Position/Signature/Date align across columns |
| Signing space | ~34 pt clear above each signature rule |
| Required content present | all brief-specified innovation names, offices and use descriptions verified present |
| Prohibited phrasing | diagnostic/treatment note appears only in CARS scope note; commercial-platform note only in ArubaCTRL scope note |
| Statistics | none present in any document |
| Existing nomination forms | not modified |

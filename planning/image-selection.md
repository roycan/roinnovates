# RoiInnovates — Image Selection Checklist

Recorded: 2026-11-18 (Milestone 1). Owner action required — nothing in this
repository has been selected or approved automatically.

## The workflow

1. **Review originals.** Open `evidence/private/review-gallery.html` in a
   browser (offline, no network needed). It shows every original screenshot
   with its filename, description, and privacy classification. Per-image
   details and SHA-256 hashes are in `evidence/private/asset-inventory.md`.
2. **Copy chosen images to `assets/candidates/`.** Copy (never move) the
   selected PNGs into the matching project folder:
   - `assets/candidates/screenshots/kupp/`
   - `assets/candidates/screenshots/cars/`
   - `assets/candidates/screenshots/arubactrl/`
   Illustrations go to `assets/candidates/illustrations/<project>/`.
   This step may be delegated; it is a copy only, originals stay untouched.
3. **Review and redact sensitive content.** Produce public-safe derivatives of
   anything containing real student records (K-UPP 04/06 especially), internal
   network information (ArubaCTRL 02/03/04), or real course content (K-UPP 01).
   **DONE — redaction was separately authorized and completed.** Four K-UPP and
   four ArubaCTRL derivatives were produced with PhotoCraft regional blur and
   verified; see `assets/candidates/screenshots-redacted/REDACTION-REPORT.md`.
   Originals were kept unmodified throughout.
4. **Obtain owner approval.** Nothing is publishable until Roy explicitly
   approves each image (and its caption, where the capture log requires one).
5. **Place approved images in `assets/approved/`.** Only approved, publication-
   ready files go to `assets/approved/screenshots/` or
   `assets/approved/illustrations/`. This directory is Git-trackable; everything
   above it (`assets/candidates/`, `evidence/private/`) is ignored.
   **DONE — 13 screenshots promoted** into `assets/approved/screenshots/{kupp,cars,arubactrl}/`
   (4 K-UPP redacted, 4 ArubaCTRL redacted + 1 ArubaCTRL campus map, 4 CARS
   originals). Hashes and per-file detail: `planning/asset-inventory.md`.
   Offline gallery: `assets/approved/screenshots/review-gallery.html`.
   Illustrations remain unpromoted — none have been separately reviewed.

## Selection checklist (per image)

- [x] Reviewed in the gallery at full size.
- [x] Data class understood (synthetic vs real operational vs actual student
      records vs internal network information).
- [x] Required caption noted — capture logs mandate captions for CARS-SSR 03/05/06
      and the demo-environment banner line; carried into `planning/asset-inventory.md`
      for every promoted CARS image (05/06 were never candidates).
- [x] Redaction needed? If yes, derivative created and reviewed separately.
- [x] Owner approved (explicit) — including the campus-map override below.
- [x] Copied to `assets/approved/` (only after approval).

## Current inventory status

16 originals exist in `evidence/private/screenshots-original/`: 5 K-UPP, 6 CARS-SSR,
5 ArubaCTRL. Twelve entered `assets/candidates/`; **13 files are now APPROVED and
promoted** to `assets/approved/screenshots/`:

| Project | Promoted | Tier |
|---|---|---|
| kupp | 4 | redacted derivatives (footer names restored per owner) |
| arubactrl | 5 | 4 redacted derivatives + 1 owner-approved original campus map |
| cars | 4 | original candidates, unchanged (synthetic demo data) |
| **total** | **13** | |

Not promoted: K-UPP 06, CARS-SSR 05 and 06 (never entered the candidate set), and
all illustrations (not separately reviewed). Verified filenames and SHA-256 hashes:
`planning/asset-inventory.md`.

### ArubaCTRL campus map — owner-approved override

`arubactrl-03-campus-map-admin-1440x1000.png` was originally excluded for topology
sensitivity; **the owner has explicitly authorized it for the public portfolio**,
overriding that exclusion. It is promoted **unchanged as the original candidate** —
no redaction was performed, no derivative exists, and the topology was not invented,
redrawn or simplified. The actual application screenshot is the evidence.

Two constraints travel with this image:

1. It represents a **partial dorm network topology, not the entire campus network**
   — one edge switch, its uplinks and a floor LLDP-derived diagram.
2. **Case-study framing (central point, not yet implemented — no website work in
   this task):** ArubaCTRL converts command-line network discovery / LLDP output
   into useful network diagrams, giving network engineers practical visualization
   **without requiring a separate paid visualization package**. Do not overstate
   this as a complete replacement for commercial network management platforms.

## Hard rules

- Never alter or delete originals in `evidence/private/screenshots-original/`.
- Never upload originals to external services.
- Treat every original as PRIVATE even where a capture log describes it as
  low-risk or publication-safe — the log's assessment is input, the owner's
  approval is the decision.

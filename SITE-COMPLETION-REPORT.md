# RoiInnovates — Website Completion Report

**Date:** 2026-11-26
**Scope:** design + implementation of the static portfolio site in `site/`
**Status:** complete and validated; not committed, staged, pushed, or deployed

---

## 1. What was built

A five-page static website. Plain HTML and CSS with a single small vanilla
JavaScript file for the screenshot lightbox, no build step, no external
requests.

| Page | Path |
| --- | --- |
| Home | `site/index.html` |
| SciHigh Lite LMS | `site/projects/scihigh-lite-lms/index.html` |
| CARS-SSR | `site/projects/cars-ssr/index.html` |
| ArubaCTRL | `site/projects/arubactrl/index.html` |
| About | `site/about/index.html` |

Supporting files: `css/bulma.min.css` (v1.0.4, pinned locally),
`css/roinnovates.css` (the design system), 13 screenshots under
`assets/screenshots/{kupp,cars,arubactrl}/`, `.nojekyll`, and `README.md`.

**30 files, 3.08 MB total** (one lightbox script, seven brand
assets). Previews are in `site-previews/` (26 PNGs).

### Design provenance

Visual design came from OpenDesign, run `04089b95-c850-4e34-9f75-fc0dda8ce78e`
(project `roiinnovates-website-design-56df`), which **succeeded** and produced 14
artifacts: `design-system.md`, `brand-spec.md`, `responsive-accessibility.md`,
`styles/site.css`, `index.html`, `case-scihigh-lite.html`, five wireframes, and
`README.md`.

OpenDesign delivered Home and the SciHigh case study at full fidelity, and
CARS-SSR, ArubaCTRL and About at **wireframe level only**. I built those three to
full fidelity using the SciHigh prototype as the structural template, carrying
the wireframes' copy hierarchy and required captions forward verbatim.

Bulma and the custom stylesheet load in that order; the two were checked for
class-name collisions before use.

---

## 2. Defects found and fixed

### 2.1 OpenDesign's stylesheet was broken — the site rendered unstyled

The header comment of `styles/site.css` contains the literal text
`.is-*/.has-*`. The `*/` inside it **terminated the comment early**, so the
browser dropped every rule after that point — including the entire `:root` token
block. The first browser render came back monochrome with a mashed-together nav
and `Times New Roman` headings: `--bg` resolved to an empty string.

The defect is in OpenDesign's **original** file, not a copy artifact — its own
counts are unbalanced (`26` `/*` vs `27` `*/`). Their static verification passed
because static checks do not parse CSS.

**Fixed** in `site/css/roinnovates.css` by rewriting the token as
`.is-*, .has-*`. Verified after the fix: `--bg: #F7F5EF`, `--navy: #17405F`,
`--teal: #0D6B61`, Georgia headings, 191 rules parsed. Documented in
`site/README.md` so it is not reintroduced if the stylesheet is re-imported.

### 2.2 Portrait topology figure wasted 283px inside its own frame

`.figure--tall` capped the frame height but let it span the full 760px column,
so the 1168×1558 diagram letterboxed 283px of dead space on each side. The
image was never distorted (`object-fit: contain`, natural ratio preserved) —
it just sat in a frame far too wide for it.

**Fixed** by shrink-wrapping the frame to the image (`width: fit-content`) and
centering it. Letterbox inside the image box went **283px → 0px**, dead frame
space **141px → 9px** per side. The design system's height cap and
"never cropped" rule were left untouched.

### 2.3 Mobile Menu control failed WCAG non-text contrast

`--border-strong` (`#BDB5A2`) measures **1.87:1** on the page background.
That is fine for the decorative figure frames and rules it was designed for, but
the mobile Menu button is an interactive control whose outline is what
identifies it — WCAG 2.2 SC 1.4.11 wants 3:1 there.

**Fixed** with a dedicated `--border-control: #8A8271` (**3.49:1** on `--bg`,
3.81:1 on `--surface`) applied only to `.nav-toggle__label`. The editorial
hairlines keep their delicate weight; only controls were darkened.

### 2.4 Dead weight

`css/bulma.css` (764 KB, unminified) was downloaded alongside the pinned
`bulma.min.css` but never referenced by any page. Removed. Site went
3.76 MB → 2.99 MB (3.00 MB today, after the lightbox script was added).

### 2.5 Refinement: `:target` overlay → native `<dialog>` lightbox (owner-requested)

The screenshot enlarge interaction was originally a CSS-only `:target` overlay.
It worked, but it had no real modal semantics: no Escape handling of its own, no
focus trap, and no way to step between screenshots. Replaced with a native
`<dialog>` plus `js/lightbox.js`.

**Design of the change**

| Aspect | Approach |
| --- | --- |
| Markup | one `<dialog>` per page that has screenshots, static in the HTML, `aria-labelledby` → live caption |
| Trigger | `.figure__zoom` href changed from `#zoom-…` to the **actual `.png`**, so it is a direct-image link by default |
| Script | `js/lightbox.js`, dependency-free vanilla, loaded `defer` on 4 pages, none on About |
| Escape / backdrop / focus trap | native `showModal()` — not reimplemented |
| Focus return | explicit, to the Enlarge link of the screenshot on screen |
| Keyboard | ←/→ step images; Tab wraps between first and last control |
| Proportions | image is `object-fit: contain`, `max-height: 74vh`, never cropped |
| Libraries | none |

**No other JavaScript was added.** The mobile menu, smooth scrolling, print
styles and in-page navigation all remain pure HTML/CSS.

**Two bugs found while testing**

1. **Wrong relative script path.** The `<script src="js/lightbox.js">` was
   inserted identically on every page, which only resolves from the site root.
   On the two-level-deep case-study pages it 404'd, so the click fell through to
   the raw PNG instead of opening the dialog. Now computed per page
   (`js/…`, `../../js/…`); verified every path resolves on disk.
2. **Focus escapes to `<body>` for one Tab stop.** With the dialog open, Tab
   from the Close button landed on `<body>` before cycling back — focus was
   contained in practice but the focus ring vanished for that stop. Fixed with an
   explicit Tab wrap in the keydown handler; 7 consecutive Tabs in either
   direction now stay on a control.

**Degradation:** if the script is ever removed, the Enlarge links already point
at the image files, so they keep working as direct-image links with no other
change.

---

## 3. Validation results

### 3.1 Responsive sweep — 5 pages × 3 widths = 15 combinations, all pass

| Width | Result |
| --- | --- |
| Desktop 1440×900 | 5/5 pass |
| Tablet 768×1024 | 5/5 pass |
| Mobile 390×844 | 5/5 pass |

Per combination: no horizontal overflow, no element overflowing the viewport,
zero broken images, exactly one `<h1>`, no skipped heading levels, every image
carries `width`/`height` and `alt`.

An initial sweep flagged 15 failures — all of them my checker reading the
`.skip-link`, which is parked at `left: -9999px` by design. Re-checked with that
excluded: **0 real failures.**

### 3.2 Images

- 13 approved screenshots used, **13 byte-identical** to
  `assets/approved/screenshots/` (SHA-256 compared)
- every `width`/`height` attribute matches the file's natural size — **no
  distortion anywhere**
- 0 approved images unused
- below-the-fold images use `loading="lazy"`
- the earlier "2 broken images" flags were lazy images not yet loaded at
  check time; re-tested after forcing load: **none broken**

### 3.3 Interactions

| Interaction | Mechanism | Result |
| --- | --- | --- |
| Mobile menu | CSS checkbox + label (no JS) | hidden → visible on tap; 5 links; control 100×44px |
| Screenshot enlarge | native `<dialog>` + `js/lightbox.js` | see below |
| Skip link | CSS `:focus` | real Tab press → focused, `left: 32px`, visible |
| Print styles | `@media print` | chrome hidden |

#### Screenshot lightbox — JavaScript enabled

| Check | Result |
| --- | --- |
| Opens as a modal | `dialog.open` true, `matches(':modal')` true |
| Correct image | filename matches the clicked figure; `1425×1001` natural, `948×666` rendered, **not distorted** |
| Accessible name | `aria-labelledby` → live caption text |
| Image alt text | populated from the source figure's `alt` |
| Escape closes | yes; focus returned to the originating Enlarge link |
| Close button | closes; focus returned |
| Backdrop click | closes |
| Tab forward | `next → close → prev → next …` — never leaves the dialog |
| Tab backward (Shift+Tab) | `close → prev → next → close …` — never leaves the dialog |
| Arrow keys | ← / → step between screenshots, caption updates (`aria-live="polite"`) |
| Wrap-around | prev from the first image wraps to the last |
| Single-image page | prev/next hidden (home page has one figure) |
| Control sizes | all three controls ≥ 44×44px, each with an `aria-label` |

**Focus-trap defect found and fixed during testing.** The first build let Tab
from the Close button land on `<body>` for one stop before cycling — focus was
technically trapped but the visible focus ring disappeared. `js/lightbox.js` now
wraps Tab explicitly between the first and last control, in both directions.
Verified: 7 consecutive Tabs in either direction stay inside the dialog.

#### Screenshot lightbox — JavaScript disabled

Verified with `Emulation.setScriptExecutionDisabled` (scripts genuinely off,
not merely unhooked):

- all Enlarge links are plain `<a href="...png">` — **4/4 on the CARS page**
- clicking one **navigates to the raw screenshot** (`location.pathname` ends
  `.png`); the dialog never opens
- the site remains fully usable: headings render, 5 nav links work, figures and
  captions are present

A programmatic `element.focus()` on the skip link reported it still at
`-9999px`, which looked like a bug; a **real keyboard Tab** puts it at `left: 32`,
so it works as intended for keyboard users. Recorded as a measurement artifact,
not a defect.

### 3.4 Contrast (WCAG 2.2 AA)

16 of 17 token pairs pass: body text 13.99:1, muted 6.29:1, navy 9.95:1, teal
5.85:1, gold 5.07:1, white-on-teal button 6.38:1, footer 14.50:1, both chips
above 4.5:1, focus indicators above 3:1. The one failure was `--border-strong`
at 1.87:1, resolved as in §2.3.

### 3.5 Content accuracy and privacy

**Clean.** No private paths, candidate directories, redaction artifacts,
planning files, internal usernames, or network identifiers anywhere in `site/`.
No external URLs — everything is local.

Narrative constraints all present:

- CARS-SSR is screening, **not diagnostic** — stated in body copy, the scope
  note, and the report-footer disclaimer
- CARS-SSR screenshots labelled synthetic demo / fictitious school
- ArubaCTRL diagram labelled **partial dorm topology, not the whole campus**
- ArubaCTRL **does not replace** a commercial network management platform
- ArubaCTRL framing covers LLDP/discovery, the absence of a paid visualization
  package, and safe-mock operation
- **No invented metrics**: unsupplied figures explicitly stay "not supplied"
- Every case study and the home page carries both `System-verified` and
  `Owner-reported` chips; they are never merged into one list

### 3.6 Static integrity

- **1** `.js` file (`js/lightbox.js`, loaded with `defer` on the 4 pages that
  have screenshots), **0** scripts on About — the rest of the site needs no
  JavaScript, and with scripts disabled the site is fully readable and navigable
- all internal links, assets and `#anchors` resolve on all 5 pages
- every Enlarge link resolves to a real `.png` that exists on disk
- `css/roinnovates.css` balanced: 222/222 braces, 37/37 comments
- no URL-rewrite assumptions; every route is a directory-level `index.html`
  with relative links, so it works from a root domain or a project subpath

---

## 4. Screenshots

`site-previews/` — 26 PNGs:

- `{home,scihigh,cars,aruba,about}-{desktop-1440,tablet-768,mobile-390}.png` — 15
- `aruba-topology-1440.png` — tall figure after the frame fix
- `aruba-figurepair-1440.png` — the two-up health/CLI figures
- `aruba-evidence-1440.png` — verified vs owner-reported panels
- `scihigh-figures-1440.png`, `cars-figures-1440.png` — figure + caption treatment
- `home-evidence-1440.png` — evidence section
- `home-mobile-menu-open.png` — mobile nav open
- `lightbox-open-1440.png` — native `<dialog>` lightbox, desktop
- `lightbox-mobile-390.png` — native `<dialog>` lightbox, mobile
- `og-preview-1200x630.png` — the social-sharing preview
- `favicon-contact-sheet.png` — favicon at 16/32/48/180, native and magnified

These are viewport captures, not full-page stitches.

---

## 5. Favicon and social-sharing preview

### 5.1 Assets produced

| File | Size | Purpose |
| --- | --- | --- |
| `site/assets/favicon/favicon.svg` | 906 B | primary favicon, `type="image/svg+xml"` |
| `site/assets/favicon/favicon-32x32.png` | 32×32 | PNG fallback (`sizes="32x32"`) |
| `site/assets/favicon/favicon-16x16.png` | 16×16 | PNG fallback (`sizes="16x16"`) |
| `site/assets/favicon/favicon-48x48.png` | 48×48 | optional higher-DPI PNG fallback (not linked) |
| `site/assets/favicon/apple-touch-icon.svg` | 914 B | vector source for the touch icon |
| `site/assets/favicon/apple-touch-icon.png` | 180×180 | iOS touch icon (`sizes="180x180"`) |
| `site/assets/og/roiinnovates-og.png` | 1200×630 | Open Graph / Twitter card image |
| `site/favicon.ico` | 1,729 B | root `/favicon.ico` for clients that request it without parsing `<link rel="icon">` |

SHA-256 (first 16): `7fe3bb73b3984c3b` apple-touch png · `7c8b13ccbbb891c9`
apple-touch svg · `4093aaa5cb665ed1` favicon-16 · `3b50721d604b033b` favicon-32 ·
`8d9dee5f6a3c02aa` favicon-48 · `3e6d1ccd85337ed4` favicon.svg ·
`7b230714181bb72e` og image.

All files are local. **No icon CDN, external service, build step or runtime
dependency** was introduced.

### 5.2 Design

Produced by OpenDesign run `7cf5a070-0ba7-4ccb-b02e-6deb2eb2de33` in the
existing project `roiinnovates-website-design-56df`, so it inherited
`design-system.md` and `brand-spec.md`.

**Mark:** an open-book / two-pages-on-a-shared-spine monogram — navy body,
teal spine, gold rule beneath (the wordmark's gold bar carried into the mark).
It reads as a stylised **"R"** at larger sizes and as a solid distinct
silhouette at 16 px. Verified visually: the counter and the diagonal leg stay
separate at 16×16, so it does not collapse into a blob; the teal and gold
survive as single-pixel accents without muddying the shape. All four sizes are
proportionally identical, optically centred, with no clipping and a solid
warm-paper ground.

**OG image:** typographic only — eyebrow, wordmark over a gold hairline, the
tagline as the dominant element with `for Education.` in teal, a support line,
and `Build for people. / Engineer for the long run.` in the foot beside a teal
tick. Reviewed at full size: **5/5**, all three required lines present and
correctly worded, nothing clipped, clear hierarchy, no layout defects, and it
reads as a considered editorial brand graphic rather than a generic AI/tech
collage.

### 5.3 Defect found: invented domain in the generated OG composition

OpenDesign's `og-image.html` shipped with `<p class="og__url">roinnovates.com</p>`
— **a public domain that does not exist and was not authorised.** The brief
explicitly forbids inventing a domain or repository URL.

Removed (element plus its now-dead `.og__url` CSS rule) before rendering, and
verified absent from the rendered PNG and from all five pages. The right-hand
foot slot was left empty rather than filled with a substitute.

### 5.4 Metadata added to all five pages

`og:title`, `og:description`, `og:type`, `og:site_name`, `og:locale`, `og:url`,
`og:image`, `og:image:width` (1200), `og:image:height` (630), `og:image:type`,
`og:image:alt`, `twitter:card` (`summary_large_image`) with title /
description / image / image:alt, `rel="canonical"`, favicon SVG + 32 + 16 PNG
links, `apple-touch-icon` (`sizes="180x180"`), `theme-color`, `color-scheme`.

Consistency verified across all five pages:

- `og:title` unique per page (5 distinct titles)
- `og:image` and `twitter:image` identical everywhere, and equal to each other
- `og:description` equals each page's own `<meta name="description">`
- `og:image:width/height` = 1200/630 on every page
- `twitter:card` = `summary_large_image` on every page
- `rel="canonical"` equals `og:url` on every page
- every icon reference resolves, with correct formats and extensions

### 5.5 Placeholder URL (owner action required at deploy time)

The workspace is **not a git repository**, has **no remote**, and no domain or
repository name appears anywhere in the project's own documentation — so the
public origin is genuinely **not established**, and none was invented.

Canonical, `og:url`, `og:image` and `twitter:image` must be absolute (the OG
spec requires it; crawlers do not resolve relative image URLs), so all four use
the reserved placeholder host **`https://example.invalid/`** (RFC 2606 — the
`.invalid` TLD can never resolve, so a missed replacement fails loudly instead
of silently pointing somewhere real). Six placeholder URLs per page, all
verified to be the only absolute origin in the site.

Exact replacement procedure is in `site/README.md` →
"Deployment-time URL replacement (required)".

### 5.6 Validation results

| Check | Result |
| --- | --- |
| Favicon files present | 7/7 |
| SVG valid, `viewBox`, tags balanced | pass |
| SVG self-contained: no external hrefs, no network `url()`, no `<script>`, no raster `<image>`, no font-dependent `<text>` | pass |
| PNG dimensions 16 / 32 / 180 | exact |
| Social preview exactly 1200×630 | exact |
| Ground colour on every icon | `(247,245,239)` = `#F7F5EF`, matching the other icons |
| Metadata keys present, all five pages | pass (no missing keys) |
| Every local asset reference resolves | pass, all five pages |
| No externally loaded resources | pass — **zero** non-localhost requests observed |
| No package/lockfile/build config; only `js/lightbox.js` | pass |
| Favicon legibility at 16 / 32 / 48 | pass — distinct silhouette, no defects |
| OG legibility, clipping, composition | pass — 5/5 |
| JavaScript-disabled behaviour | pass — nav, headings, figures, icons and OG metadata all present; Enlarge navigates to the raw `.png` |
| Responsive sweep after `<head>` change (5 pages × 3 widths) | **15/15 pass** |

Automated: `validate_brand_assets.py` → **all static checks passed (exit 0)**.

### 5.7 Two rendering bugs found and fixed

1. **OG canvas offset.** `<figure>` carries a UA default margin of `1em 40px`,
   so the `.og` canvas sat at `(40,16)` instead of `(0,0)` and the first capture
   was cropped. Fixed with `margin: 0` on `.og`; re-verified rect exactly
   `(0,0,1200,630)`, no overflow, all content ≥60 px from every edge.
2. **Apple touch icon lost its ground.** The size-stripping regex
   `\s(width|height)="64"` found no match on that file's `<svg>` tag (it
   declares `width="180"`), so with `count=2` it consumed the **background
   `<rect>`'s** `width="64" height="64"` instead — collapsing the ground to 0×0
   and leaving a white square. Fixed by not stripping attributes at all (CSS
   `svg{width;height}` already overrides presentation attributes); background
   restored to `#F7F5EF` covering the full 180×180, 79.4% paper coverage,
   matching the other icons.


## 6. Limitations and open items

1. **No Chrome DevTools MCP in this session.** It was not connected, so
   validation ran through `browser_exec` driving a real browser over CDP
   (`Emulation.setDeviceMetricsOverride` for widths, `Input.dispatchKeyEvent` for
   the keyboard test). Coverage is equivalent; the tool name differs from the
   brief.
2. **Three pages were built from wireframes**, not from an OpenDesign
   full-fidelity prototype. Structure and copy hierarchy are the designer's; the
   markup realisation is mine, patterned on the SciHigh prototype.
3. **The enlarge interaction is the site's only JavaScript.** The previous CSS
   `:target` overlay had no focus trap at all (a limitation OpenDesign had
   flagged themselves); the native `<dialog>` replacement fixes that, and
   `js/lightbox.js` adds an explicit Tab wrap because the platform still lets
   focus touch `<body>` for one stop. If a future maintainer prefers to drop the
   script entirely, the Enlarge links degrade to direct-image links with no other
   change needed — see §3.3.
4. **Owner-reported figures remain unsupplied.** Cost and turnaround stay
   qualitative by design — no number appears until the owner approves it.
5. **The public origin is still unknown**, so canonical/`og:url`/`og:image`
   use the documented `https://example.invalid/` placeholder — see §5.5. This is
   the one thing that must be resolved before deployment. Favicon and social
   preview assets themselves are complete (§5).
6. **Home evidence panels stack vertically** at desktop width rather than
   sitting side by side. This is the design system's `evidence-grid` layout as
   delivered, not a rendering fault — flagged in case a two-up arrangement was
   intended.
7. **OpenDesign's source stylesheet still carries the comment defect** (§2.1).
   I corrected it in my copy only; their project file is untouched. If
   `styles/site.css` is ever re-imported, re-check the comment balance.
8. **`site/` has never been committed.** Git and deployment remain entirely
   with the owner.

---

## 7. Authorization compliance

- Built only inside the RoiInnovates workspace
- did not modify the three application repositories, original screenshots,
  private evidence, or approved source assets
- all 13 approved screenshots copied byte-identically, none altered
- no Git init, stage, commit, push, deploy, or publish
- no application code, database, or planning-document changes

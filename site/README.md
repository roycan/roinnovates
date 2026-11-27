# RoiInnovates — static website

`site/` is the complete, independently publishable website. It is plain HTML and
CSS: there is **no build step, no bundler, and no npm.** One small vanilla
JavaScript file powers the screenshot lightbox; everything else is HTML and CSS.
Serve the directory as static files and it works.

## Layout

```
site/
  index.html                              Home
  about/index.html                        About
  projects/scihigh-lite-lms/index.html    Case study 1
  projects/cars-ssr/index.html            Case study 2
  projects/arubactrl/index.html           Case study 3
  css/bulma.min.css                       Bulma v1.0.4, pinned locally
  css/roinnovates.css                     Visual identity (design system)
  js/lightbox.js                          Screenshot lightbox (progressive enhancement)
  assets/favicon/                         Favicon SVG + PNG fallbacks + touch icon
  assets/og/roiinnovates-og.png           Social-sharing preview, 1200 × 630
  assets/screenshots/{kupp,cars,arubactrl}/
  .nojekyll                               For raw static publishing
```

Every route is a directory-level `index.html`, and every asset and page link is
**relative**. The site therefore works from a subpath (a GitHub Pages
project site) as well as from a domain root — no URL rewriting, no server
config.

## Technology

- **HTML5** — semantic landmarks, real `<figure>`/`<figcaption>`, `<dl>` for
  record panels, one `<h1>` per page, heading order verified in validation.
- **CSS3** — Grid, Flexbox, custom properties, media queries, `aspect-ratio`.
- **JavaScript** — one file, `js/lightbox.js`, ~130 lines of dependency-free
  vanilla JS. It exists only because the screenshot enlarge interaction is
  genuinely better as a modal: Escape, focus trapping and focus return come from
  the native `<dialog>`, so the script is mostly just wiring.

Interactions that do not need JavaScript are done natively:

| Interaction | Mechanism |
| --- | --- |
| Mobile navigation | `<input type="checkbox">` + `<label>` toggling `display` |
| Smooth in-page jumps | `scroll-behavior: smooth` |
| Print styles | `@media print` |
| Screenshot enlarge | native `<dialog>` + `js/lightbox.js` (see below) |

### JavaScript policy

Zero JavaScript is the default. This one script was added because the previous
CSS-only `:target` overlay could not offer real modal semantics. It is small,
independent, has no dependencies, and is progressively enhanced:

- **With JavaScript off**, `.figure__zoom` is an ordinary `<a href="...png">`
  link. Clicking it opens the raw screenshot. Nothing on the site — content,
  navigation, figures, captions — requires JavaScript to read or use.
- **With JavaScript on**, the click is intercepted and the screenshot opens in a
  native `<dialog>`: Escape closes it, backdrop click closes it, focus is trapped
  inside while open and returned to the originating Enlarge link on close, and
  arrow keys step between screenshots.

No other script tags exist anywhere in the site.

### CSS

`bulma.min.css` loads first, `roinnovates.css` second and overrides it. Bulma
v1.0.4 is stored locally — no CDN, no runtime fetch. The two stylesheets were
checked for class-name collisions: Bulma namespaces everything under `--bulma-*`
and `.is-*`/`.has-*`, and `roinnovates.css` uses BEM modifiers instead.

The visual design (tokens, components, breakpoints at 480/768/1024/1440,
motion rules) was produced by an OpenDesign run against `design-system.md` and
`brand-spec.md`, and is carried over unaltered in `roinnovates.css`.

> **Known defect in the source design file:** the header comment of OpenDesign's
> `styles/site.css` contains the literal text `.is-*/.has-*`. The `*/` inside it
> terminated the comment early, which made the browser drop everything after that
> point — including `:root` — so the page rendered unstyled. `roinnovates.css`
> has this corrected (`.is-*, .has-*`). If that stylesheet is ever re-imported
> from OpenDesign, check for this again: `grep -c '/\*\|\*/'` should return
> equal counts.

## Evidence rules

Screenshots are **authentic evidence**, not decoration: each sits in a framed
figure with a description, a note stating what was redacted or approved, and an
Enlarge link.

Claims are labelled and never mixed:

- `chip--verified` — system-verified, from capture logs and documentation.
- `chip--reported` — owner-reported, not independently audited.

Unsupplied figures stay unsupplied rather than being estimated. CARS-SSR is
presented as screening and guidance support, **not** diagnosis; ArubaCTRL's
diagram is a **partial dorm topology**, not the whole campus, and does not
replace a commercial network management platform.

All 13 images come from `assets/approved/screenshots/`, byte-identical to their
approved sources. Nothing else from the repository is published here: private
evidence, candidate derivatives and internal planning material are kept outside
this directory and are never linked from these pages.

## Brand assets and social sharing

All local — no icon CDN, no external service, no build step.

### Favicon

| File | Referenced as |
| --- | --- |
| `assets/favicon/favicon.svg` | `rel="icon" type="image/svg+xml"` (primary) |
| `assets/favicon/favicon-32x32.png` | `rel="icon" sizes="32x32"` |
| `assets/favicon/favicon-16x16.png` | `rel="icon" sizes="16x16"` |
| `assets/favicon/favicon-48x48.png` | optional higher-DPI fallback, not linked |
| `favicon.ico` | not linked — satisfies the conventional `/favicon.ico` request |
| `assets/favicon/apple-touch-icon.png` | `rel="apple-touch-icon" sizes="180x180"` |
| `assets/favicon/apple-touch-icon.svg` | vector source for the touch icon |

`favicon.ico` exists because some clients request `/favicon.ico` directly
without parsing `<link rel="icon">`; without it that request 404s. It is a
PNG-in-ICO container (supported since Windows Vista) whose three frames are
**byte-identical** to the approved 16/32/48 PNGs — not a resample of them.

The mark is an open-book / two-pages-on-a-shared-spine monogram — navy body,
teal spine, gold rule. It reads as a stylised "R" at larger sizes and stays a
distinct silhouette at 16×16 (verified: the counter and leg separate, so it does
not become a blob). Produced by an OpenDesign run against this project's
`design-system.md`.

Both SVGs are self-contained: `viewBox`, no external references, no network
`url()`, no `<script>`, no raster embeds, and **no `<text>`** — the mark is pure
geometry, so it never depends on an installed font.

### Social preview

`assets/og/roiinnovates-og.png` — exactly **1200 × 630**, referenced by
`og:image` (+ `og:image:width/height/type/alt`) and `twitter:image` on every
page. Typographic only: eyebrow, wordmark over a gold hairline, the tagline with
`for Education.` in teal, a support line, and *Build for people. Engineer for
the long run.* in the foot. All content sits ≥ 60 px from every edge.

> **A domain was removed from the generated composition.** The OpenDesign output
> shipped with `roinnovates.com` in the foot — an unauthorised, invented domain.
> It was stripped before rendering and verified absent from the PNG and from all
> five pages. Do not reintroduce it.

### Metadata

Every page carries `og:title`, `og:description`, `og:type`, `og:site_name`,
`og:locale`, `og:url`, `og:image` (+ width/height/type/alt), `twitter:card`
(`summary_large_image`) with title/description/image/image:alt,
`rel="canonical"`, the favicon links above, `theme-color` and `color-scheme`.

Consistency is checked, not assumed: `og:title` is unique per page, `og:image`
and `twitter:image` are identical everywhere and equal to each other,
`og:description` matches each page's own `<meta name="description">`, and
`rel="canonical"` equals `og:url`.

## Validation

Checked at 1440×900, 768×1024 and 390×844 across all five pages:

- no horizontal overflow at any width
- every image loads, has explicit `width`/`height` matching its natural size
  (no distortion), meaningful `alt`, and `loading="lazy"` below the fold
- one `<h1>` per page, no skipped heading levels
- all internal links, assets and `#anchors` resolve
- WCAG 2.2 AA contrast verified for every token pair in use
- no private paths or unredacted identifiers in any published file
- favicon SVG self-contained and every icon PNG at its declared size; social
  preview exactly 1200×630; all metadata present and consistent across pages;
  zero non-localhost requests observed

## Publishing

Point any static host at `site/`. No compilation, no dependencies to install.
`.nojekyll` is present so raw files are served as-is.

The owner controls Git and deployment; this directory has never been committed
or pushed by an agent.

### Deployment-time URL replacement (required)

This workspace is **not a git repository and has no remote**, and no domain or
repository name appears anywhere in `README.md`, `planning/design-brief.md`
("deployment target are NOT decided here") or `site/README.md`. The public
origin is therefore **not established**, and no domain was invented.

Canonical, `og:url`, `og:image` and `twitter:image` must be absolute URLs —
social crawlers do not resolve relative image URLs — so all four currently use
the reserved placeholder host **`https://example.invalid/`** (RFC 2606; the
`.invalid` TLD is guaranteed never to resolve, so a missed replacement fails
loudly instead of silently pointing somewhere real).

Before deployment, replace **every** occurrence of `https://example.invalid/`
across all five pages with the real origin:

```bash
# from the repository root — run a dry run first
grep -rn "example.invalid" site/ --include=*.html

# then, once the real origin is known (example: the GitHub Pages project site)
#   project site : https://<owner>.github.io/<repo>/
#   custom domain: https://your-domain.example/
find site -name '*.html' -exec sed -i 's#https://example\.invalid#https://REAL-ORIGIN#g' {} +

grep -rn "example.invalid" site/ --include=*.html   # must print nothing
```

Two things to confirm when the origin is known:

1. **Whether the site lives at a subpath.** The site already works at a subpath
   because every asset and page link is relative — no code change needed either
   way. Only the absolute metadata URLs above depend on the answer.
2. **The `og:image` path.** It is written as
   `<origin>/assets/og/<image>.png`, i.e. relative to the site root, not to the
   current page. If the site is published under a subpath, that path must
   include the subpath (the `sed` above only swaps the origin, so check this
   one line by hand).

Nothing else in `site/` needs to change for deployment.

# Agent instructions

Canonical persistent instructions for this repository. Compatible with Cursor and other coding agents. Do not copy this file into `.cursor/rules/`; this document is the source of truth.

**Repository type:** public website (publication destination)  
**Role file:** `REPO_ROLE` contains `publication-destination`

This is the public GitHub Pages site for **Matter & Wonder** (`https://gurudevdutt.github.io/`). Treat it as a publication destination, not a development workspace. It is Gurudev Dutt’s personal scientific website: physicist, researcher, educator, and scientific software developer. Author identity: **Gurudev Dutt — Physics, Research & Computation**. The site complements, and does not replace, University of Pittsburgh pages. Individual pieces are developed and reviewed in separate private repositories.

## Identity

- **Name:** Matter & Wonder
- **Tagline:** The wonder of complexity. The power of simplicity. The joy of discovery.
- **Epigraph:** “atoms with consciousness … matter with curiosity.” — Richard P. Feynman, *The Value of Science* (1955). Link the attribution to the original *Engineering and Science* scan. The name is inspired by that sentiment.
- **Emblem:** golden-angle spiral of blue (`#3984cb`) and amber (`#c69c4e`) particles, θₙ = nπ(3−√5), rₙ ∝ √n. Canonical source: `assets/images/emblem-source.svg` (also `emblem.svg`). Dark companion: `emblem-dark.svg` (same points, raised faint opacities). Favicon: simplified subsample on a navy tile. Do not replace this with a conventional atom-orbit logo. Do not flatten the title into a raster; keep the emblem and HTML wordmark separate.
- **Palette:** emblem blue and amber, warm paper / navy neutrals. Light and dark.
- **Wordmark:** “Matter & Wonder” set in site typography, with an amber ampersand.

“Explorations” remains a **content category** for interactive scientific articles (`explorations/<slug>/`, catalog `kind: exploration`). It is not the site brand.

## Purpose

Matter & Wonder communicates physics, the methodology of physical reasoning, and why that work is worth doing:

- Curiosity: the richness and beauty of the natural world.
- Reasoning: simplified models, mathematical arguments, experiments, and computation.
- Discovery: unexpected relationships, emergent phenomena, and connections between apparently unrelated systems.

A recurring public theme is the relationship between simplicity and complexity: how a few principles can give rise to richness, how much a simplified model can explain, why different systems sometimes share universal behavior, and which details can be discarded.

How an exploration proceeds:

- Begin with interesting questions.
- Construct the simplest useful physical model.
- Obtain estimates, physical bounds, and scaling laws.
- Make predictions and explore their consequences.
- Challenge assumptions.
- Gradually introduce complexity.
- Understand the limits of our conclusions.

Start simple. Extract insight. Challenge assumptions. Refine the model.

The public site should feel like an invitation from a physicist. It is not exclusively a tutorial or course collection. Over time it may hold interactive explorations, explanations of the author’s research (including quantum sensing and quantum optics), teaching demonstrations, scientific software, commentary, and short videos — **only** as finished, explicitly approved pieces. The site should grow as a byproduct of research, teaching, computation, and curiosity.

Do not create empty sections, placeholder projects, or a publication calendar. Do not announce unfinished courses or articles. Do not import the laboratory website or unpublished research, internal notes, experimental data, or collaborator materials without explicit authorization. Do not add infrastructure for hypothetical future requirements.

Keep planned-article source lists and lecture notes out of public pages; they belong in private development repositories or the author’s private notes.

## Public publication vs private development

| | Private article repository | This repository |
| --- | --- | --- |
| Role | Write, simulate, test, review | Host approved public copies |
| Audience | Author and invited reviewers | The public |
| Typical contents | Manuscript, article HTML, tests, internal docs | Homepage, shared design, published articles, catalog |

Do not develop new scientific articles here. Do not import unfinished content. Do not reach into a private repository unless the author gives an **exact path** and asks for an approved import.

The first article, “Can We Cool a Data Center in Space?” (*How far can elementary physics take us?*), must not appear on public pages until the author explicitly approves publication of the approved package. When it arrives, feature it prominently via `featured: true` in `explorations/catalog.json`. Do not independently rewrite its scientific content or modify its interactive models.

Do not display empty cards, “coming soon” placeholders, or the names of unpublished projects on public pages.

## Homepage and article presentation

- `index.html` — public homepage: compact identity, Explorations in the main nav, featured published work first, then epigraph/philosophy, author, verified links.
- `about/index.html` — slightly longer about page, including the site-wide note on AI-assisted development.
- `assets/css/site.css`, `assets/css/article.css` — shared design (navy, amber, paper).
- `assets/js/site.js` — theme toggle and catalog rendering; featured published items span the grid and may include a preview image from the article.
- `assets/js/article.js` — optional Read / Explore / Go deeper toggle.
- `assets/js/analytics.js` — GoatCounter visit counts on public pages. Keep this script on the homepage, About, and every published article.
- `assets/images/emblem.svg` (source spiral), `emblem-dark.svg`, `favicon.svg`, `og.png` — branding. Preview: `docs/brand-preview.html`. Social card source: `docs/og.html` (1200×630 PNG). Article cards: `explorations/<slug>/og-preview.png` from `docs/og-<slug>.html`. Video still source: `docs/video-still.html`.
- `explorations/catalog.json` — metadata for **published** pieces only. Optional `kind`, `featured`, `preview`, `subtitle`, `summary`, and `topics`.
- `explorations/<slug>/` — approved copies (when they exist). Do not create empty `research/`, `teaching/`, or `software/` trees in advance.
- `docs/article-shell.html` — reusable layout, not a published article.
- `docs/publication.md` — import procedure.
- `scripts/import_article.py` — dry-run import from an author-supplied path.
- `scripts/record_analytics.py` — fetch GoatCounter statistics into `work/analytics/`. The API token comes from 1Password item `goatcounter_api_token`.
- `work/` — local working files, including analytics snapshots. Gitignored. Never commit, publish, or copy these files onto public pages.

Python for `scripts/` uses `.venv` at the repository root. Create it with `python3 -m venv .venv` if it is missing; run `scripts/import_article.py` and `scripts/record_analytics.py` with `.venv/bin/python`. Do not commit `.venv`. The public site has no Python runtime.

Keep the stack static: HTML, CSS, a small amount of JavaScript, SVG. No build step and no JavaScript framework unless the author asks.

The homepage article grid stays **hidden** while `catalog.json` has no published entries.

Article pages may include title, subtitle, author, date, lede, figures, interactive SVG/JS, optional reading modes, references, PDF, and video. Not every article needs every feature. Simulations and scientific logic stay inside the article directory. Shared files provide chrome only.

Comfortable reading width, responsive layout, accessible contrast, and self-contained mathematics (MathML or local assets; avoid adding a CDN typesetter unless asked).

## Scientific accuracy and attribution

- Scientific accuracy takes precedence over speed.
- Verify references against original sources before they appear here.
- Numerical results must be reproducible from stated assumptions and constants.
- Distinguish established physics from speculation, proposals, and engineering estimates.
- Test interactive simulations against analytical results before release.
- Use only verified public profile and contact links. Do not invent affiliations, phone numbers, or lab URLs.
- Attribute the author as Gurudev Dutt. Note that views are personal and do not represent the University of Pittsburgh.
- Do not add AI acknowledgment statements beneath article titles or bylines. The About page carries the general statement of methodology. Article-specific acknowledgments belong in an article only when the author includes them for that piece.
- Be transparent about AI-assisted tools without making AI the defining identity of the website. Do not add prominent AI badges, logos, or repetitive acknowledgments.
- Evaluate scientific content on the correctness of its reasoning, calculations, assumptions, and conclusions.
- Independently verify AI-generated calculations, scientific claims, references, illustrations, and numerical simulations before publication.
- Never invent references, experimental results, or supporting evidence.
- Retain records of AI-assisted development and scientific review in the private development repositories. Do not copy those records onto public pages.
- Provide additional disclosure when required by academic, institutional, or publication policies.
- The human author retains final editorial authority and responsibility.

## Publication approval workflow

See `docs/publication.md`. Use this repository’s `scripts/import_article.py` (dry-run by default) **or** the private repository’s `scripts/publish.py`. Both require an exact source path supplied by the author. Do not search for the package.

Preferred first-article URL: `/explorations/orbital-data-centers/`. Do not create that directory or list the title in `catalog.json` until the approved package is imported.

Before any release:

1. The author names the article, gives the exact path, and explicitly approves publication.
2. Copy only the allowlisted artifacts into `explorations/<slug>/`. Do not rewrite scientific content or simulations.
3. Check relative paths, assets, links, private-content leakage, desktop and mobile layout, JavaScript, reading modes, math, metadata, and console errors. Run voiceprint on the imported pages (see **Voice and hidden-character check** below).
4. Update `explorations/catalog.json` for that article only (`featured: true` for the first exploration).
5. Preview the whole site locally. Preserve already published articles.
6. Stop for author review. Commit and push only when asked.

## Voice and hidden-character check

Before any release, and after any change to page text, run the author's voiceprint tool on the pages that changed. It lives in the sibling checkout `../voiceprint`. Full instructions: `../voiceprint/docs/WEBSITE_AGENT.md`.

```sh
../voiceprint/.venv/bin/voiceprint check <page or folder> --doc-type web --require-profile --json
```

- Point it at the pages themselves: `index.html`, `about/`, or `explorations/<slug>/`. `AGENTS.md`, `README.md`, `CHANGELOG.md` and `CREDITS.md` are skipped.
- **Exit 1: hidden characters** (zero-width or unusual spaces, homoglyphs). Fix every one before release.
- **Exit 2:** voiceprint could not run properly, for example no profile. Stop and tell the author. Do not rerun without `--require-profile`.
- **Style notes** compare the text with the author's own writing. They are advisory. Report them to the author. Do not rewrite an imported article to satisfy them: its text belongs to the private repository and changes there.
- voiceprint runs locally, calls no model, and never changes files.

## Filesystem privacy

Work only inside this repository.

Do not recursively search the author’s home directory, cloud-storage folders, media libraries, browser profiles, email, credentials, or unrelated documents.

If an external file is needed, ask for its exact path. Do not request Full Disk Access. Do not attempt to bypass operating-system privacy controls.

Do not copy private conversation records, research drafts, agent logs, or internal development notes into this repository. Files committed here may be visible even if they are not linked from the website.

This repository must remain physically separate from private development trees. `.gitignore` and this file are not sufficient disclosure controls.

## GitHub Pages

User site `gurudevdutt.github.io`, served from the `main` branch root. Keep `.nojekyll` so GitHub serves static HTML, CSS, and JavaScript. Do not enable a second Pages source or add unpublished project paths. Preserve existing URLs.

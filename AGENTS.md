# Agent instructions

Canonical persistent instructions for this repository. Compatible with Cursor and other coding agents. Do not copy this file into `.cursor/rules/`; this document is the source of truth.

**Repository type:** public website (publication destination)  
**Role file:** `REPO_ROLE` contains `publication-destination`

This is the public GitHub Pages site for **Physics Explorations** (`https://gurudevdutt.github.io/`). Treat it as a publication destination, not a development workspace. Individual articles are developed and reviewed in separate private repositories.

## Purpose

Physics Explorations communicates both physics and the methodology of physical reasoning:

- Begin with interesting questions.
- Construct the simplest useful physical model.
- Obtain estimates, physical bounds, and scaling laws.
- Make predictions and explore their consequences.
- Challenge assumptions.
- Gradually introduce complexity.
- Understand the limits of our conclusions.

Start simple. Extract insight. Challenge assumptions. Refine the model.

The public site should invite exploration. It should not reproduce internal editorial guidelines, agent logs, or private review notes.

## Public publication vs private development

| | Private article repository | This repository |
| --- | --- | --- |
| Role | Write, simulate, test, review | Host approved public copies |
| Audience | Author and invited reviewers | The public |
| Typical contents | Manuscript, article HTML, tests, internal docs | Homepage, shared design, published articles, catalog |

Do not develop new scientific articles here. Do not import unfinished content. Do not reach into a private repository unless the author gives an **exact path** and asks for an approved import.

The first article, “Can We Cool a Data Center in Space?”, and other unpublished projects must not appear on this site until the author explicitly approves them. Do not display empty cards, “coming soon” placeholders, or the names of unpublished projects on public pages.

## Homepage and article presentation

- `index.html` — public homepage: title, subtitle, short philosophy, author, verified links.
- `about/index.html` — slightly longer about page.
- `assets/css/site.css`, `assets/css/article.css` — shared design.
- `assets/js/site.js` — theme toggle and catalog rendering.
- `assets/js/article.js` — optional Read / Explore / Go deeper toggle.
- `explorations/catalog.json` — metadata for **published** articles only.
- `explorations/<slug>/` — approved article copies (when they exist).
- `docs/article-shell.html` — reusable layout, not a published article.
- `docs/publication.md` — import procedure.

Keep the stack static: HTML, CSS, a small amount of JavaScript, SVG. No build step and no JavaScript framework unless the author asks.

The homepage article grid stays **hidden** while `catalog.json` has no published entries. Do not add a public empty collection page.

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

## Publication approval workflow

Incoming article files should arrive through the private repository’s allowlisted publication script (`scripts/publish.py` or equivalent), which dry-runs by default. See `docs/publication.md`.

Before any release:

1. The author names the article and explicitly approves publication.
2. Copy only the allowlisted artifacts into `explorations/<slug>/`.
3. Check relative paths, assets, links, private-content leakage, desktop and mobile layout, and JavaScript.
4. Update `explorations/catalog.json` for that article only.
5. Preserve already published articles.

Commit, push, deploy, or rewrite Git history only when the author explicitly asks. Never do those as a side effect of local design work.

## Filesystem privacy

Work only inside this repository.

Do not recursively search the author’s home directory, cloud-storage folders, media libraries, browser profiles, email, credentials, or unrelated documents.

If an external file is needed, ask for its exact path. Do not request Full Disk Access. Do not attempt to bypass operating-system privacy controls.

Do not copy private conversation records, research drafts, agent logs, or internal development notes into this repository. Files committed here may be visible even if they are not linked from the website.

This repository must remain physically separate from private development trees. `.gitignore` and this file are not sufficient disclosure controls.

## GitHub Pages

User site `gurudevdutt.github.io`, served from the `main` branch root. Keep `.nojekyll` so GitHub serves static HTML, CSS, and JavaScript. Do not enable a second Pages source or add unpublished project paths.

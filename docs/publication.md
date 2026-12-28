# Publishing an approved article

This public repository is the **Matter & Wonder** publication destination. Individual pieces are written and reviewed in separate **private** repositories.

This document is the procedure. **It does not authorize a release.** Do not import, rewrite, commit, push, or deploy anything unless the author has named the article, given an **exact path** to the approved package, and asked for publication.

Do not search the author’s home directory, cloud storage, or other repositories to find a package. If the path is missing, ask.

Do not independently rewrite an article, recreate its simulations, or change its scientific conclusions. Shared site CSS and JavaScript are chrome only. Article simulations stay inside the article directory.

Do not add “developed with AI” lines under article titles or bylines. Authorship is Gurudev Dutt. Methodology is described on the About page. Keep article-specific acknowledgments only when they arrive with the approved package.

## First exploration (when approved)

Preferred public URL:

```
/explorations/orbital-data-centers/
```

Title: *Can We Cool a Data Center in Space?*  
Subtitle: *How far can elementary physics take us?*

Until the author delivers an approved package and asks to import it:

- Do not copy files.
- Do not name the article on public pages (`index.html`, About, catalog).
- Do not create empty cards or “coming soon” placeholders.

When it is imported, set `"kind": "exploration"` and `"featured": true` in `explorations/catalog.json` (prefer merging a package `catalog-entry.json` if present), use `preview.svg` from the article’s scientific graphics, and leave interactive models untouched.

Expected package layout (do not copy agent notes into `explorations/<slug>/`):

```
index.html
preview.svg
visual/          CSS, JS, scientific SVGs, authorized photographs
catalog-entry.json
README.md, MANIFEST.md, publish-manifest.yaml   agent-only
```

If the package or private-root `publish-manifest.yaml` has `approved: false`, do not `--apply`.

## Roles

| Location | Role |
| --- | --- |
| Private development repository | Manuscript, simulations, tests, internal review |
| This repository | Homepage, shared design, published copies, catalog |

The private repository should keep a `publish-manifest.yaml` (or equivalent) listing **exactly** which files may be copied. Agents working here do not search for that repository.

## Allowlist

Copy only files named in the manifest (or in an author-supplied allowlist). Typical allowed artifacts:

- `index.html`
- Article-local CSS, JS, and SVG
- Reviewed figures, photographs, and a homepage preview derived from those graphics
- Optional PDF companion
- Optional video file **or** a URL to a video hosted elsewhere
- A small `assets/` tree belonging to that article

Never copy:

- Conversation transcripts, agent logs, or chat exports
- Internal review notes (`docs/scientific-review.md`, checklists, provenance)
- Tests, fixtures, unpublished calculations
- `.env`, credentials, `file://` links, home-directory paths
- README material that describes unfinished work
- “Coming soon” pages or cards for other projects

If the manifest and the author’s request disagree, stop and ask.

## Import (after explicit approval and an exact path)

Use `scripts/import_article.py`. It dry-runs by default and refuses to run without `--source`. It reads, in order, `--allowlist`, then `publish-allowlist.txt`, `publish-manifest.txt`, `publish-allowlist.json`, or `publish-manifest.yaml` (`files:` list) inside the package.

```
python3 scripts/import_article.py \
  --source /exact/path/to/approved/package \
  --slug orbital-data-centers
```

Inspect the planned file list. Then, only if the author has authorized publication:

```
python3 scripts/import_article.py \
  --source /exact/path/to/approved/package \
  --slug orbital-data-centers \
  --apply --i-authorize-publication
```

Hand copy is acceptable if it follows the same allowlist.

Then:

1. Preserve the article’s internal asset layout. Fix only relative paths that would break under `explorations/<slug>/`.
2. Wrap or link shared Matter & Wonder chrome (wordmark, theme, visit counts) **without** restyling the article’s scientific figures or overriding its scripts. Published article pages load `../../assets/js/analytics.js`.
3. Add one object to `explorations/catalog.json`. Set `"published": true` only for this piece. Featured first exploration: `"featured": true`.
4. Preview locally: `python3 -m http.server` from the repository root (use a free port). Check homepage → article → Home.
5. Do not commit or push until the author reviews that preview and asks.

## Checks before asking the author to commit

- Files land only under `explorations/<slug>/` plus the catalog entry.
- Relative URLs for CSS, JS, images, and data resolve from `explorations/<slug>/index.html`.
- Shared chrome, if used, points at `../../assets/` (or the correct depth).
- The article page loads `../../assets/js/analytics.js`.
- No `file://` links, no `/Users/` paths, no links into private repos.
- No broken in-page links; sample outbound citations.
- No leftover TODO, transcript, scientific-review, or agent-log language in public HTML.
- JavaScript demonstrations run without private APIs. Reading modes (Read / Explore / Go deeper) still work.
- Math renders (MathML or the article’s self-contained form). Do not add a CDN typesetter unless asked.
- Desktop (~1200px) and mobile (~390px): no horizontal overflow; controls usable; keyboard can reach modes and interactive widgets.
- Light and dark appearance remain legible.
- Page `<title>`, description, and social cards. Each published article needs a dedicated **1200×630 PNG** (`og-preview.png`) and absolute Open Graph / Twitter URLs. Do not point `og:image` at an SVG; many platforms ignore it.
- Browser console is free of load errors for article assets.
- Existing published articles still load.

Social metadata on every public page (absolute URLs only):

```
og:type, og:site_name, og:title, og:description, og:url
og:image, og:image:type, og:image:width, og:image:height, og:image:alt
twitter:card = summary_large_image
twitter:title, twitter:description, twitter:image
```

Article image URL form: `https://gurudevdutt.github.io/explorations/<slug>/og-preview.png`. Homepage and About use `https://gurudevdutt.github.io/assets/images/og.png`. Source layouts live in `docs/og.html` and `docs/og-orbital-data-centers.html`.

## Catalog fields

```json
{
  "title": "Can We Cool a Data Center in Space?",
  "slug": "orbital-data-centers",
  "kind": "exploration",
  "featured": true,
  "subtitle": "How far can elementary physics take us?",
  "summary": "One or two sentences for the homepage card.",
  "topics": "optional short topic list",
  "audience": "optional audience hint",
  "date": "YYYY-MM-DD",
  "url": "explorations/orbital-data-centers/",
  "pdf": null,
  "video": null,
  "preview": "explorations/orbital-data-centers/preview.svg",
  "published": true
}
```

The homepage shows a card only when `published` is true and both `title` and `url` are present. A `preview` image is optional; when present it is used on the featured card. Do not list unpublished titles, even in comments.

## After publication

Preserve older articles. A new import is additive. If a slug must change, keep a redirect or a copy at the old URL until the author says otherwise.

The site may later hold research notes, teaching, software, and video. Do not create empty sections for those in advance.

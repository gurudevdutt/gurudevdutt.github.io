# Publishing an approved article

This public repository is the **Matter & Wonder** publication destination: Gurudev Dutt’s personal scientific website. Individual pieces are written and reviewed in separate **private** repositories. Copy something here only after the author has explicitly approved that specific piece for public release. Do not import the laboratory website, unpublished research, internal notes, experimental data, or collaborator materials.

The first planned featured exploration is “Can We Cool a Data Center in Space?” Do not import it, name it on public pages, or rewrite its science until the author delivers an approved package and asks for publication. When that happens, copy allowlisted files into `explorations/<slug>/`, set `"kind": "exploration"` and `"featured": true` in the catalog, and leave interactive models untouched.

This document is the procedure. It does not authorize a release. Do not import, commit, push, or deploy anything unless the author has named the article and asked for publication.

Do not import the orbital data-center article, the phase-transitions project, or the quantum-foundations project until they are explicitly approved.

## Roles

| Location | Role |
| --- | --- |
| Private development repository | Manuscript, simulations, tests, internal review |
| This repository (`gurudevdutt.github.io`) | Homepage, shared CSS/JS, published article copies, public catalog |

The private repository should keep a `publish-manifest.yaml` (or equivalent) that lists **exactly** which files may be copied. This site does not pull from disk outside its own tree. The private publication script pushes **into** this tree; agents working here do not search for the private repo.

Preferred public path for new articles:

```
explorations/<slug>/
```

Older private manifests may still mention `physics/<slug>/`. Align the destination path in the **private** repository before the first approved import. Do not invent a second public URL for the same article.

## Allowlist

Copy only files named in the private manifest. Typical allowed artifacts:

- `index.html` (the public article)
- Article-local CSS, JS, and SVG used by that page
- Reviewed figures and preview illustrations
- An optional PDF companion
- An optional short video file **or** a URL to a video hosted elsewhere
- A small `assets/` subdirectory belonging to that article

Never copy:

- Conversation transcripts, agent logs, or chat exports
- Internal review notes (`docs/scientific-review.md`, checklists, provenance)
- Tests, fixtures, unpublished calculations
- `.env`, credentials, local paths, home-directory files
- README material that describes unfinished work
- “Coming soon” pages or cards for other projects

If the manifest and the author’s request disagree, stop and ask.

## Import steps (after explicit approval)

1. Confirm the article title, slug, and the exact private repository path with the author. Do not search the home directory, cloud storage, or other projects to find it.
2. Dry-run the private `scripts/publish.py` (or copy by hand from the allowlist). Inspect the planned file list.
3. Copy into `explorations/<slug>/`. Create that directory if needed. Do not overwrite unrelated published articles.
4. Rewrite any private-repo-only paths so they resolve under the public article directory.
5. Add or update one object in `explorations/catalog.json`. Set `"published": true` only for this approved article. Do not list unpublished titles, even in comments.
6. Leave the homepage article section hidden until the catalog contains at least one published entry (`assets/js/site.js` already does this).
7. Commit only when the author asks. Push only when the author asks. Never deploy GitHub Pages as a side effect of local work.

## Checks before asking the author to commit

- Relative URLs for CSS, JS, images, and data files resolve from `explorations/<slug>/index.html`.
- Shared chrome uses `../../assets/` (or the correct depth) for site CSS and the wordmark.
- No `file://` links, no absolute paths under `/Users/`, and no links into private repos.
- No broken in-page links; sample a few outbound citations.
- No leftover “TODO”, transcript, or internal-review language in public HTML.
- JavaScript demonstrations run without contacting private APIs.
- Desktop (~1200px) and mobile (~390px) layouts: readable type, no horizontal overflow, usable controls.
- Light and dark appearance remain legible, including figures that use `currentColor` or CSS variables.
- Math is in MathML or another self-contained form; do not add a CDN-hosted typesetter unless the author asks.
- Existing published articles still load.

The reusable layout lives in `docs/article-shell.html`. Article-specific simulations stay in the article. Do not reimplement another article’s scientific logic in the shared `assets/` files.

## Catalog fields

```json
{
  "title": "Public title",
  "slug": "short-slug",
  "kind": "exploration",
  "featured": false,
  "subtitle": "optional one-line claim",
  "summary": "One or two sentences for the homepage card.",
  "topics": "optional short topic list",
  "audience": "optional audience hint",
  "date": "YYYY-MM-DD",
  "url": "explorations/short-slug/",
  "pdf": null,
  "video": null,
  "preview": null,
  "published": true
}
```

`kind` is optional. Use it when a piece is not an exploration (for example `research`, `teaching`, `software`, `commentary`, `video`). The homepage is a single grid of published cards; do not add empty category sections. Omit optional keys, or set them to `null`, when the artifact does not exist. The homepage renders a card only when `published` is true and both `title` and `url` are present.

## After publication

Preserve older articles. A new import is additive. If a slug must change, keep a redirect or a copy at the old URL until the author says otherwise.

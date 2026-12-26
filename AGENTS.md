# Agent instructions

Canonical persistent instructions for this repository. Compatible with Cursor and other coding agents. Do not copy this file into `.cursor/rules/`; this document is the source of truth.

**Repository type:** public website (publication destination)  
**Role file:** `REPO_ROLE` contains `publication-destination`

This is the public GitHub Pages site for Gurudev Dutt (`https://gurudevdutt.github.io/`). Treat it as a publication destination, not a development workspace. Unpublished research belongs in a separate private repository.

## Standing policies

- Scientific accuracy takes precedence over speed.
- Verify references against original sources before they appear here.
- Numerical results on this site must be reproducible from stated assumptions and constants.
- Distinguish established physics from speculation, proposals, and engineering estimates.
- Test interactive simulations against analytical results before release.
- Keep unfinished research and educational materials out of this repository.
- Never publish without explicit author approval.
- Never push, deploy, or rewrite Git history automatically or without explicit authorization.

## What may appear here

Only artifacts the author has explicitly approved for public release. Typical content is static HTML, CSS, JavaScript, SVG, images, and reviewed PDFs under versioned paths such as `physics/<slug>/`.

## What must not appear here

- Unpublished drafts or working notes
- Conversation transcripts
- Internal review documents, publication checklists, or test output
- Preliminary scientific findings that have not been approved for release
- Exploratory calculations, provenance archives, or development scripts
- Listings, links, or previews of unfinished projects

Do not create article drafts, run research calculations, or store conversation records in this repository. If that work is needed, use a private development repository and the publication script there.

## Publication

Incoming files must arrive through the private repository’s `scripts/publish.py`, which dry-runs by default and copies only an explicit allowlist after human authorization.

Before any release, verify the exact file list. After files land here, commit and push only when the author explicitly asks.

This repository must remain physically separate from private development trees. `.gitignore` and this file are not sufficient disclosure controls.

## GitHub Pages

User site `gurudevdutt.github.io`, served from the `main` branch root. Keep `.nojekyll` so GitHub serves static HTML, CSS, and JavaScript. Do not enable a second Pages source or add unpublished project paths.

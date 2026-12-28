# Matter & Wonder

Public site: <https://gurudevdutt.github.io/>

The wonder of complexity.  
The power of simplicity.  
The joy of discovery.

**Matter & Wonder** is Gurudev Dutt’s personal scientific website: physics, research, and computation. It explores the relationship between simplicity and complexity in nature. It complements University of Pittsburgh pages; it does not replace them.

Interactive explorations and other finished work are written in separate private repositories and copied here only after explicit approval. Unfinished work is not listed.

## Layout

```
index.html                 Homepage
about/                     About the site and the author
explorations/catalog.json  Published-piece index (empty until a release)
explorations/<slug>/       Approved interactive explorations (when they exist)
assets/css|js|images       Shared design; golden-angle emblem (source + dark + favicon); social preview; visit counts
docs/article-shell.html    Reusable article layout (not a published article)
docs/publication.md        How to import an approved piece
scripts/import_article.py  Dry-run import from an author-supplied path
AGENTS.md                  Instructions for coding agents
```

There is no build step. GitHub Pages serves the files as written. Keep `.nojekyll`.

## Author

**Gurudev Dutt**  
Physics, Research & Computation  
Associate Professor of Physics and Astronomy  
University of Pittsburgh

- Faculty page: <https://www.physicsandastronomy.pitt.edu/people/gurudev-dutt>
- GitHub: <https://github.com/gurudevdutt>
- Email: <gdutt@pitt.edu>

The views expressed on this website are personal and do not represent official positions of the University of Pittsburgh.

How the site is developed, including the use of computational and AI-assisted tools, is described on the [About](https://gurudevdutt.github.io/about/) page.

## For agents and collaborators

Read `AGENTS.md` before changing the site. Do not push, deploy, or import an article unless the author has asked. The publication procedure is in `docs/publication.md`.

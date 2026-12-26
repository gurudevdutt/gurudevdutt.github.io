# Physics Explorations

Public site: <https://gurudevdutt.github.io/>

Discovering how the world works, one model at a time.

Physics Explorations is a collection of visually rich, scientifically careful interactive physics articles. Each exploration starts from a question, writes the simplest useful model, and only then adds complexity.

This GitHub Pages repository is the **public home** of the collection. Individual articles are written in separate private repositories and copied here only after explicit approval.

## Layout

```
index.html                 Homepage
about/                     About the collection and the author
explorations/catalog.json  Published-article index (empty until a release)
explorations/<slug>/       Approved articles (when they exist)
assets/css|js|images       Shared design and a small amount of JavaScript
docs/article-shell.html    Reusable article layout (not a published article)
docs/publication.md        How to import an approved article
AGENTS.md                  Instructions for coding agents
```

There is no build step. GitHub Pages serves the files as written. Keep `.nojekyll`.

## Author

**Gurudev Dutt**  
Associate Professor of Physics and Astronomy  
University of Pittsburgh

- Faculty page: <https://www.physicsandastronomy.pitt.edu/people/gurudev-dutt>
- GitHub: <https://github.com/gurudevdutt>
- Email: <gdutt@pitt.edu>

The views expressed on this website are personal and do not represent official positions of the University of Pittsburgh.

## For agents and collaborators

Read `AGENTS.md` before changing the site. Do not push, deploy, or import an article unless the author has asked. The publication procedure is in `docs/publication.md`.

# Jinyang Huang

Personal academic website: <https://hjytsuki.github.io/>.

An English homepage with a fixed profile sidebar and a warm ivory and terracotta palette, covering code agents, environment scaling, and post-training, with eight publicly available research works, experience, education, and a downloadable Chinese CV. Author roles, publication status, and numerical results follow the supplied resume. Additional short descriptions and figures are grounded in the respective papers.

## Preview locally

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>. The site uses static HTML, CSS, and a small JavaScript file for publication filters and the figure viewer. No build step or dependencies are required. With JavaScript disabled, all works remain visible and figure links open the larger image directly.

## Files

- `index.html`: biography, research, experience, and education.
- `stylesheet.css`: responsive layout, Inter body text, Sigmar One headings, and print styles.
- `site.js`: accessible research filters and figure viewer.
- `pdf/resume-zh.pdf`: the downloadable Chinese CV.
- `assets/fonts/`: locally served fonts and their SIL Open Font License files.
- `assets/papers/`: eight official paper figures, larger images, thumbnails, and source records.
- `assets/papers/SOURCES.md`: figure URLs and provenance; `sources.json` also records crop coordinates and source checksums.
- `sitemap.xml`, `robots.txt`, `.nojekyll`: GitHub Pages and indexing configuration.

When updating the CV, replace `pdf/resume-zh.pdf` and check the corresponding page text. For new figures, record the paper or official repository URL in the figure source records.

Layout reference: [Long Ling’s academic homepage](https://long-ling.com/) ([repository](https://github.com/LucyLing24/longling)). The static implementation and terracotta styling are authored for this homepage. The profile photo comes from Jinyang Huang’s Google Scholar page; provenance is recorded in `assets/profile-source.json`.

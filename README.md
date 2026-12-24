# Yash Vyas's website

**Live website:** https://yashvyas7.github.io/

A minimal, white personal website with a dedicated CROWS research blog. The default homepage is **About me**; **Research** is a separate page. The site uses plain HTML and CSS, with no dependencies or build step.

## Edit the site

| File | Contents |
| --- | --- |
| `index.html` | About me, headshot, and LinkedIn link |
| `research.html` | Research interests and links to research projects |
| `research/Crows/` | CROWS blog, resource tabs, citations, and downloadable source PDFs |
| `styles.css` | Shared typography, layout, and mobile styles |
| `headshot.jpeg` | Headshot, copied unchanged from the supplied photo |
| `favicon.svg` | Browser tab icon |

Edit either HTML file in GitHub using the pencil button, then commit to `main`. GitHub Pages automatically publishes changes. Keep both navigation menus in sync when changing their labels or destinations.

To preview locally, open `index.html` in a browser or run:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Then visit http://127.0.0.1:8765 and refresh after edits. Stop the server with Ctrl+C.

To publish from an authenticated local Git checkout:

```sh
git add index.html research.html styles.css headshot.jpeg favicon.svg README.md research/Crows
git commit -m "Update my website"
git push origin main
```

Alternatively, use GitHub's **Add file → Upload files**. GitHub Pages is configured to deploy from the `main` branch, `/ (root)` folder. The empty `.nojekyll` file keeps this a plain static website. Check the repository's **Actions** tab for deployment status.

## CROWS blog

Published at https://yashvyas7.github.io/research/Crows/. The capital `C` in `Crows` is intentional. The directory is self-contained static HTML, CSS, JavaScript, and assets; all resources use relative paths. Edit the article and citations in `research/Crows/index.html`, styles in `research/Crows/styles.css`, and tab and copy behavior in `research/Crows/app.js`. Keep the downloadable `assets/crows.bib` aligned with the displayed citations.

# Yash Vyas's website

**Live website:** https://yashvyas7.github.io/

A minimal, white personal website with a dedicated CROWS research blog. The default homepage is **About me**; **Research** is a separate page at `/research/`. The site uses plain HTML and CSS, with no dependencies or build step.

## Edit the site

| File | Contents |
| --- | --- |
| `index.html` | About me, headshot, and LinkedIn link |
| `research/index.html` | Research interests and full paper titles linking to project blogs |
| `research.html` | Compatibility copy of the Research page |
| `research/crows/index.html` | CROWS blog at the lowercase public URL |
| `research/Crows/` | Shared blog assets and the original uppercase URL |
| `styles.css` | Personal-page typography, layout, and mobile styles |
| `header.css` | Shared header and About me / Research navigation on every page |
| `headshot.jpeg` | Headshot, copied unchanged from the supplied photo |
| `favicon.svg` | Browser tab icon |

Edit the relevant HTML file in GitHub using the pencil button, then commit to `main`. GitHub Pages automatically publishes changes.

Every HTML page must include `/header.css` and the same `global-header` with the name **Yash Vyas**, **About me** linking to `/`, and **Research** linking to `/research/`. Keep these links above project-specific tabs and outside tab panels so they remain available from every view. Use `aria-current="page"` on the current top-level page and `aria-current="location"` on Research within project pages. Preserve this header when adding new pages, and keep compatibility copies aligned.

To preview locally, open `index.html` in a browser or run:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Then visit http://127.0.0.1:8765 and refresh after edits. Stop the server with Ctrl+C.

To publish from an authenticated local Git checkout:

```sh
git add index.html research.html styles.css headshot.jpeg favicon.svg README.md research
git commit -m "Update my website"
git push origin main
```

Alternatively, use GitHub's **Add file → Upload files**. GitHub Pages is configured to deploy from the `main` branch, `/ (root)` folder. The empty `.nojekyll` file keeps this a plain static website. Check the repository's **Actions** tab for deployment status.

## CROWS blog

Published at https://yashvyas7.github.io/research/crows/ and listed by full paper title at https://yashvyas7.github.io/research/. The original `/research/Crows/` URL remains available. The lowercase page shares CSS, JavaScript, images, PDFs, and citations from the original `research/Crows/` directory. Keep both HTML versions aligned when editing the article, and keep `research/Crows/assets/crows.bib` aligned with displayed citations. The Research page is `research/index.html`; `research.html` remains a compatibility copy.

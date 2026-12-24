# yashvyas7.github.io

My thoughts and reflections! A simple personal website you can make your own.

**Website:** https://yashvyas7.github.io/

**Repository:** https://github.com/yashvyas7/yashvyas7.github.io

This site uses plain HTML and CSS. No package installation, build command, or JavaScript is needed.

## Make it yours

| File | What to change |
| --- | --- |
| `index.html` | Your name, introduction, projects, notes, links, page title, and description |
| `styles.css` | Colors (the variables at the top), fonts, spacing, and layout |
| `favicon.svg` | The small icon in the browser tab |
| `.nojekyll` | Keep this empty file so GitHub serves the static files directly |

The introduction and project area are starter content. The expandable note is explicitly labeled **Sample note**; replace it with your own writing or remove it before treating it as a real post.

### Edit on GitHub

1. Open `index.html` in this repository and click the pencil button.
2. Replace the starter text with your own. Comments in the HTML show good places to begin.
3. Click **Commit changes**, committing to `main`.
4. GitHub Pages publishes the update automatically. Check the **Actions** tab for progress.

### Edit locally

Open this folder in your editor. You can double-click `index.html` to preview it, or run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit http://127.0.0.1:8000 and refresh after saving edits. Stop the server with Ctrl+C.

When ready to publish from an authenticated Git checkout:

```sh
git add index.html styles.css favicon.svg
git commit -m "Update my website"
git push origin main
```

If Git authentication is not configured, use GitHub's web editor or **Add file → Upload files** instead.

## Add a project

Replace the `project-placeholder` article in `index.html` with your project content. For example:

```html
<article class="project-placeholder">
  <div>
    <span class="label">Personal project</span>
    <h3>My project name</h3>
    <p>A short description of what I built and why.</p>
    <a class="text-link" href="https://github.com/yashvyas7">View project</a>
  </div>
</article>
```

Replace the link with the actual project address. Duplicate the article to add more projects.

## Add a note or page

Duplicate the `<details class="note">` block for another expandable note. Update its label, title, and body.

For a separate page, copy `index.html` to a file such as `about.html`, replace the content, and link to it with `href="./about.html"`. On separate pages, change homepage section links such as `#projects` to `./index.html#projects`.

## GitHub Pages settings

The existing repository is configured under **Settings → Pages** to use:

- Source: **Deploy from a branch**
- Branch: **main**
- Folder: **/ (root)**
- HTTPS: enforced for `yashvyas7.github.io`

Updates can take a few minutes to appear. Check **Actions → pages build and deployment** if a change does not publish. No custom workflow or build tooling is needed.

GitHub Pages serves static files; contact forms, accounts, and server-side code need a separate service. Keep passwords and API keys out of this public repository.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

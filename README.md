# Keyboard Shortcuts Hub

A free, searchable directory of keyboard shortcuts for VS Code, Windows, macOS, Excel, Chrome and Photoshop. Static HTML/CSS/JS — no backend, no build step.

**Live:** <https://hass-nation.github.io/keyboard-shortcuts-hub/>

## Structure

- `index.html` — homepage with cross-app search and full combined tables
- `apps/*.html` — one dedicated cheat-sheet page per app (own SEO title/description)
- `style.css`, `script.js` — shared styling and the search-filter behaviour
- `privacy.html`, `404.html` — supporting pages
- `robots.txt`, `sitemap.xml` — crawl and indexing files
- `.github/workflows/deploy.yml` — GitHub Pages deploy on push to `main`

## Local preview

Open `index.html` in a browser, or serve the folder with any static file server.

## Deployment

Every push to `main` publishes the site to GitHub Pages through the workflow above.

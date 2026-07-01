# Keyboard Shortcuts Hub

A free, searchable directory of keyboard shortcuts for VS Code, Windows, macOS, Excel, Chrome, and Photoshop. Static HTML/CSS/JS, no backend, no build step.

- Live URL: https://hass-nation.github.io/keyboard-shortcuts-hub/ (verify after first deploy — see factory `deployment_checklist.md`)
- Type: searchable directory / niche reference site
- Chosen via `factory/validation_framework.md` Cycle 1 (highest score: 47/60)

## Structure

- `index.html` — homepage with cross-app search and full combined tables
- `apps/*.html` — one dedicated cheat-sheet page per app (own SEO title/description)
- `style.css`, `script.js` — shared styling and the search-filter behavior
- `privacy.html`, `404.html` — required supporting pages
- `robots.txt`, `sitemap.xml` — SEO/crawl files
- `.github/workflows/deploy.yml` — GitHub Pages deploy on push to `main`

## Local preview

Just open `index.html` in a browser, or serve the folder with any static file server.

## Next improvements

See the factory-level `TODO.md` / `ROADMAP.md` for the queued next steps for this site.

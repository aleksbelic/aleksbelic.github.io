# aleksbelic.github.io

Personal website, live at [abelic.com](https://abelic.com).

Plain static HTML, CSS & JS — no build step. GitHub Pages serves the files as they are
(the empty `.nojekyll` file tells it to skip Jekyll).

## DEV

Serve the folder with any static server and open `localhost`, e.g.:

```bash
npx serve .
# or
python -m http.server 8000
```

or use the *Live Server* extension in VS Code.

Opening `index.html` straight from disk (`file://`) won't work properly, since asset paths are absolute (`/assets/...`).

## Files

- `index.html` – the whole site
- `404.html` – custom "page not found" page (nav, head & footer are duplicated from `index.html`, keep them in sync)
- `assets/` – CSS, JS, fonts, images
- `CNAME` – custom domain

# AGENTS.md

## Cursor Cloud specific instructions

This repository is the special GitHub **profile README** repo (`amiryousefi/amiryousefi`).
Its `README.md` renders on the owner's GitHub profile page.

- There is **no application, no dependency manifests, no services, no tests, and no build step**. The only tracked content is `README.md`.
- There is nothing to install; the update script is intentionally a no-op.
- "Running" this repo means previewing how `README.md` renders. To preview locally without
  modifying tracked files, render the markdown to HTML in a temp dir and serve it, e.g.:
  - Render `README.md` to HTML (any markdown renderer, e.g. `marked`).
  - `python3 -m http.server` from the temp dir, then open it in a browser.
- If real application code is added later, update this section with how to install deps,
  lint, test, build, and run the relevant services.

# {{cookiecutter.project_name}}

{{cookiecutter.project_description}}

A D3 visualization project built with [Vite](https://vitejs.dev/) and
[Svelte](https://svelte.dev/). D3 is imported from `node_modules` and bundled
— no CDN, no hand-vendored `<script>` tags.

## Getting started

```
npm install
npm run dev
```

Then open the URL it prints (typically http://localhost:5173/).

Build for production into `dist/` and preview it with:

```
npm run build
npm run preview
```

## Where things live

- `index.html` — loads the app as an ES module.
- `src/main.js` — entry point; imports Bootstrap and mounts the Svelte app.
- `src/App.svelte` — page layout.
- `src/lib/Chart.svelte` — the D3 visualization (start here).
- `src/app.css` — your styles.
- `public/data/` — static assets served at the site root (e.g.
  `public/data/myfile.txt` is fetched as `data/myfile.txt`).

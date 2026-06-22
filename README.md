# cookiecutter-d3 — Vite + Svelte variant

A template to get started working on a D3 powered visualization project,
built with a modern toolchain: [Vite](https://vitejs.dev/) +
[Svelte](https://svelte.dev/) 5, with [D3](https://d3js.org/) v7 and
[Bootstrap](https://getbootstrap.com/) 5.3 imported from `node_modules` and
bundled (no CDN, no hand-vendored `<script>` tags).

> Prefer the build-free, vendored version (plain script tags, no npm)? That's
> the default `master` branch:
> ```
> cookiecutter https://github.com/andyreagan/cookiecutter-d3
> ```

### Conventions

There are many ways to structure JS projects. Here's what this variant sticks to:

1. The visualization code lives in a Svelte component, `src/lib/Chart.svelte`.
2. Dependencies are real npm packages, imported as ES modules and bundled by Vite.
3. `npm run dev` for a hot-reloading dev server; `npm run build` for a static
   production bundle in `dist/`.

### Getting started

#### Create the project

To create a new project from this branch, navigate to the directory you want
the project in and run:

```
cookiecutter https://github.com/andyreagan/cookiecutter-d3 --checkout vite-svelte
```

Note: if you don't have `cookiecutter` installed, get it via pip:
`pip install cookiecutter` (or `pipx install cookiecutter`).

#### Install and run

```
cd <your-project-name>
npm install
npm run dev
```

Then open the URL it prints (typically [http://localhost:5173/](http://localhost:5173/)),
and hack away! Start in `src/lib/Chart.svelte`.

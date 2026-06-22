# cookiecutter-d3

A template to get started working on a D3 powered visualization project.
This is based around doing all of the work locally (i.e., no CDN calls).

The bundled libraries are current: [D3](https://d3js.org/) v7, [jQuery](https://jquery.com/) 3.7.1, and [Bootstrap](https://getbootstrap.com/) 5.3 — all vendored locally with no build step.

> Want a modern, build-tooled version instead? There's a [Vite](https://vitejs.dev/) + [Svelte](https://svelte.dev/) variant on the `vite-svelte` branch. Generate it with:
> ```
> cookiecutter https://github.com/andyreagan/cookiecutter-d3 --checkout vite-svelte
> ```

### Conventions:

There are many ways to structure JS projects. Here's what this project tries to stick to:

1. The visualization code itself will be stored in `app.js`.
2. All of the included JS files are local, and linked without version numbers (RequireJS style).
3. The structure and JS library includes are as simple as possible (using script tags instead of RequireJS, not relying on any build tools).

### Getting started

#### Create the empty project

To create a new project with this template, navigate to the directory that you want the project in and run:
```
cookiecutter https://github.com/andyreagan/cookiecutter-d3
```

Note: if you don't have `cookiecutter` installed, get it via pip: `pip install cookiecutter` (subnote: you may need sudo to use `pip`, depending on your local python setup).

#### Launch a webserver

Start by launching the webserver with `python3 -m http.server`, and point your browser to [http://localhost:8000/](http://localhost:8000/).
Take note of which port your python server launched on, it might not be 8000 (replace in the URL as needed).

Or if you have `node` installed, their `http-server` is more stable under many requests in my experience (but generally, not necessary).

A few steps (using [Homebrew](https://brew.sh/)) to get a server that way:
```
brew install npm
npm install -g http-server
```

#### 

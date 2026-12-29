# Matej Olexa’s portfolio

React, Vite and Tailwind CSS power the portfolio and writing archive. GitHub Pages serves the generated `docs/` directory.

## Local development

Use Node.js 18 or newer and npm.

```sh
npm install
npm run dev
```

The alternative launcher `./scripts/run-local.sh` installs missing dependencies and serves the site at `http://127.0.0.1:5173`. Set `HOST` and `PORT` to change the address.

## Site structure

| URL | Entry point | Content |
| --- | --- | --- |
| `/` | `src/main.jsx` | `src/App.jsx` holds experience, selected work and events. Project links use the article catalog for reading times and URLs. |
| `/index-projects.html` | `src/projects-main.jsx` | `src/Projects.jsx` filters the archive defined in `projects-config.json`. See [PROJECTS.md](PROJECTS.md). |
| `/writeups.html` | `src/writeups-main.jsx` | `src/Writeups.jsx` routes between the landing page and the Markdown reader. |
| `/index-blogs.html` | `src/writeups-main.jsx` | Legacy entry for the same archive, with the canonical URL set to `/writeups.html`. |

The React pages share `src/SiteChrome.jsx` and `src/index.css`. Only the writing entry imports the reader and React Markdown.

## Writing

Edit `ARTICLES` and `REPOS` in `src/writeups-data.js` to control which articles and challenges are published. The archive derives its counts from those lists. Use `articleLink(id)` in a homepage project’s links to include the related article and its reading time.

- Standalone articles live in `blogs/*.html`. They use `blogs/styles.css`, Quarto libraries in `blogs/site_libs/` and local figures in `blogs/finger-vein-recognition/`. The staging script copies the stylesheet and libraries to the site root. Add any new figure directories to that script.
- Writeups live in `blogs/_includes/<id>.md`. The reader fetches one file at a time and uses `src/codeHighlight.js` for fenced code. The collection list is at `/writeups.html#ctf-collections`. A reader link looks like `/writeups.html?repo=picoctf&writeup=picoctf-caas`.
- The optional `npm run fetch-writeups` command uses Python 3 to refresh Markdown from repositories in `writeups-config.json`. It also creates legacy Quarto files in `blogs/writeups/`, which the build ignores. Review downloaded files before listing them in the catalog. For relative screenshot paths, map the writeup ID to its repository directory in `src/writeup-mappings.js`.

## Test and build

```sh
npm test
npm run build
npm run preview
```

Both development and production run `npm run copy-writeups` first. It stages the catalog’s files, article assets, `cv_olexa.pdf` and an empty `.nojekyll` in `public/` alongside the tracked favicon. Rerun it after editing static sources during development.

Vite clears `docs/` on each build and emits all four HTML entries and their hashed assets. Make permanent edits in the source files. Review the regenerated `docs/` tree with the source changes before publishing.

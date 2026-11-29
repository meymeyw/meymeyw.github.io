# Personal works

A small, static React + Vite portfolio. Project cards live in `src/data/projects.js`; each project's longer writeup is a Markdown file in `src/content/projects/`.

## Add a project

1. Add an entry to `src/data/projects.js`. Its JSDoc describes each field and its value type. `imageFit` is `cover` (fill and crop) or `contain` (show the full image); `imageBackground` sets a color behind contained art, and `imageBackdrop: 'blur'` fills the spare area with a blurred copy. `art` picks the CSS fallback artwork when no image is supplied.
2. Add the matching Markdown writeup under `src/content/projects/`. The grid keeps covers at 16:9 and summaries at two lines. The `preview` field adds an optional direct link next to the card.
3. Put local images, Godot HTML exports, and PDFs under `public/media/<project-id>/`; in Markdown, use workspace-root paths starting with `/public/media/`. VS Code resolves these to local files for its preview, and the site rewrites them to `/media/` URLs at render time. Use a titled iframe with `game-frame` for a Godot export or `pdf-frame` for a PDF, plus a direct link as a fallback. Example: `<iframe src="/public/media/my-game/index.html" title="Play My Game" class="game-frame"></iframe>`.

The project metadata and cover assets are based on the `new-start` branch. Music Memory Mayhem includes its existing project notes; add more process details to the Overworked and Maestri 2025 writeups as desired. Update the contact links and site copy in `src/App.jsx` before publishing.

## Local development

```sh
npm ci
npm run dev
```

## Checks

```sh
npm run lint
npm run test -- --run
npm run build
```

GitHub Actions runs lint, tests, and the production build on pushes to `main`, then deploys the build artifact to GitHub Pages. The workflow expects GitHub Pages to use **GitHub Actions** as its build and deployment source.

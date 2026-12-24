# Yomine documentation

User documentation for [Yomine](https://github.com/mcgrizzz/Yomine), built with Astro and Starlight.

The site follows four documentation modes:

- **Getting Started** — a guided first success.
- **How-to Guides** — procedures for a specific goal or problem.
- **Explanation** — mental models and design reasoning.
- **Reference** — exhaustive controls, defaults, formats, and states.

## Local development

```sh
npm install
npm run dev
```

Create the production site with `npm run build`.

User-facing pages live in `src/content/docs/`. Source-linked maintenance rules live in `DOCS_SYNC.md`; writing and media standards live in `CONTRIBUTING.md`.

Application build instructions belong in the main Yomine repository rather than this user guide.

## Validation and release refresh

Run `npm run check:docs` to build the site and check local links, anchors, and media references. The pull-request workflow runs the same command.

Installer links and the 0.8 documentation notice are resolved at build time. Run **Deploy to GitHub Pages** after an app release for an immediate refresh; the daily scheduled deployment also refreshes them. Follow the release checklist in `DOCS_SYNC.md` before publishing documentation for new app behavior.

Use Windows tooling for frontend commands in the shared Windows checkout. For Linux checks, use a separate checkout with its own dependencies and build output.

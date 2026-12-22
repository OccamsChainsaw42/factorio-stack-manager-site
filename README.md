# Factorio Stack Manager site

The website for [Factorio Stack Manager](https://github.com/BrennanWoodbury/factorio-stack-manager) (FSM),
at <https://factorio-stack-manager.com>. It's the main home for FSM's user docs: features, install steps,
guides and reference. Built with [Starlight](https://starlight.astro.build).

Found a mistake, or something missing?
[Open an issue](https://github.com/BrennanWoodbury/factorio-stack-manager/issues/new/choose) in FSM's repo.

## What's where

- `src/pages/index.astro`: the home page.
- `src/content/docs/`: the docs, one folder per tab: `features`, `get-started`, `guides` and `reference`.
- `src/components/`: changes to Starlight's own parts, such as the top bar's tabs and the Feedback popup.
- `src/styles/site.css`: the colors, which follow FSM's own.
- `astro.config.mjs`: the menu and site settings.
- `screenshots/`: how the pictures of FSM are taken. Start with [`screenshots/AGENTS.md`](screenshots/AGENTS.md).

## Work on it

You need the Node version in `package.json`, or a newer one.

```bash
npm ci
npm run dev      # http://localhost:4321
npm test
npm run build    # also fails on broken links
```

Read [`AGENTS.md`](AGENTS.md) before writing. It covers the style, what goes on which page, and how to keep
old links working.

## Publish

Changes go through a pull request, which runs the tests and the build. Merging it into `main` publishes the
site to GitHub Pages.

## Visitor counts

The site counts visits with [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/), which uses
no cookies.

# Factorio Stack Manager site

The website for [Factorio Stack Manager](https://github.com/BrennanWoodbury/factorio-stack-manager),
at <https://factorio-stack-manager.com>. Built with [Starlight](https://starlight.astro.build).

- `src/content/docs/`: the home page, install pages and guides.
- `src/content/docs/reference/`: pulled from FSM's `main` branch by `scripts/pull-docs.mjs` on every
  build and not kept here. Change those pages in the FSM repo.

```bash
npm install
npm run dev      # http://localhost:4321
npm test
npm run build    # also fails on broken links
```

A push to `main` publishes the site, and it's rebuilt daily to pick up FSM's doc changes.

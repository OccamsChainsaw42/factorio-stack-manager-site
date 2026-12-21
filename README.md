# Factorio Stack Manager site

The website for [Factorio Stack Manager](https://github.com/BrennanWoodbury/factorio-stack-manager),
at <https://factorio-stack-manager.com>. Built with [Starlight](https://starlight.astro.build).

- `src/pages/index.astro`: the home page.
- `src/content/docs/`: the install pages, guides and reference. This is the main home for FSM's user docs.

```bash
npm install
npm run dev      # http://localhost:4321
npm test
npm run build    # also fails on broken links
```

A push to `main` publishes the site.

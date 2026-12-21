---
name: preflight
description: Run the site's CI checks locally (tests, build and link check) and report pass or fail. Use before opening or updating a PR, or when asked whether the site is ready.
---

1. Run the command under "Running checks" in [AGENTS.md](../../../AGENTS.md#running-checks). Run every
   check even if one fails, and read the exit codes, not only the output.
2. Run `git status` and make sure nothing under `src/content/docs/reference/`, `dist/` or
   `node_modules/` is staged.
3. If a page's layout or `src/styles/site.css` changed, check the page in a browser at 375 px and
   1280 px wide, in both themes: no sideways scrolling and no console errors.
4. Report each check as passed, failed or not run, with the actual error for a failure.

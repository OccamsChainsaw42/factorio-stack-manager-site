---
name: check-guides
description: Compare the site's hand-written pages with the latest FSM release and list steps, labels or defaults that no longer match. Use after an FSM release, or when asked whether the guides are up to date.
---

`.fsm-version` holds the FSM release the guides were last checked against.

1. Run `npm run check-labels` (in Docker, as in [AGENTS.md](../../../AGENTS.md#running-checks)). It
   looks up every bold name on the hand-written pages in the latest FSM release and lists the ones it
   can't find. Something that isn't FSM's (a Factorio, Cloudflare or Unraid name) goes in `OUTSIDE` in
   `scripts/check-labels.mjs`, never a real FSM name that changed.
2. Read what changed in FSM between that version and the latest release: the release notes, and the
   diff of `README.md`, `.env.example`, `docker-compose.yml`, `templates/` and
   `frontend/src/i18n/en.json`.
3. Read each hand-written page against those changes. Look for steps in a new order, changed defaults
   and ports, removed features, and new features a guide should mention.
4. Report what's out of date, page by page: what it says, what FSM does now, and the suggested wording.
   Say which screenshots need retaking. Don't edit until the user agrees.
5. After the fixes, set `.fsm-version` to the release you checked.

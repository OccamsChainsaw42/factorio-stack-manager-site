# Agent notes

Guidance for AI coding agents working on the Factorio Stack Manager (FSM) website. The app is a
separate repo: [factorio-stack-manager](https://github.com/BrennanWoodbury/factorio-stack-manager).

## Writing

- **Plain words.** Short sentences, everyday terms, and what the reader does next. No sales talk.
- **FSM's vocabulary.** A server plays its *world*; its history is *timelines* of *branches*; *saves*
  stay, *autosaves* age out unless *pinned*. One word per idea, the same one the app uses.
- **Names exactly as in the app.** Buttons, tabs and settings are bold and spelled as FSM shows them:
  **FSM Settings → DNS / Cloudflare**.
- **True for the released version.** Check each step against FSM's latest release, not its
  development branches. If something wasn't checked, say so when you hand the work over.
- **This site is the main home for FSM's user docs.** Guides, settings, upgrade notes, troubleshooting
  and the API are written and organized here. FSM's repo links to them instead of keeping its own copy.
  Only docs for people working on the code stay there.
- **One copy of each fact.** Link to the page that has it instead of repeating it.

## Structure

Each kind of page answers one question. Put new text where its question is, and link from the others.

| Tab | Question | What goes there |
| --- | --- | --- |
| Home | What is FSM? | A short overview for someone new. |
| Features | What can it do? | One page per category, one section per feature. |
| Get started | How do I set it up? | Installing, the first server, letting players connect. |
| Guides | How do I do this job? | Steps, in order, for one job. |
| Reference | What exactly is this setting, tag or route? | Tables and details to look up. |

The Features categories, and what belongs in each:

| Page | Sections |
| --- | --- |
| Server Dashboard | many servers, grouping by template, status and players, the Players tab, start, stop and restart |
| World map | the World page: planets, moving around, updating, achievements, limits |
| Creating servers | Quick start, Bring a save, Custom, testing first, unfinished drafts |
| Maps and world generation | map previews, modded planets, sliders, World Gen Presets, map exchange strings |
| Server Templates | built-in and your own, drafts, testing, publishing, history, import and export |
| Mods | Mod Portal, custom mods, mod settings, a template from a save, Bookmarked Mods, built-in mods, mod updates, automated updates |
| Updates and restarts | Factorio versions, the mod check, auto-restart switches, the countdown, Factorio images |
| Saves and timelines | autosaves, pinning, Save now, restore and undo, branches, import and export |
| Console, logs and history | commands, container logs, who did what on a server |
| Server settings | global, template and server levels, whitelist, admins and bans, password, JSON |
| Networking | Cloudflare DNS, public IP, LAN discovery, port ranges |
| Managing FSM | API keys, notifications, FSM's logs, Factorio.com account, language and dates, schedules, images, database copies |

- **A Features page** opens with a sentence or two on what the category is. Each section says what the
  feature does, then lists its smaller and advanced details and its limits, with a screenshot where it
  helps. It links to the guide for the steps instead of repeating them.
- **No marketing words on Features pages.** Name a feature as the app does and say what it does.
- **Everything FSM can do is on a Features page.** A new feature gets a section in the category it fits.
  Add a category only when none fits, and add it to this table.
- **When FSM changes,** go through each tab in the first table and update every page the change touches,
  screenshots included. Publish it when the FSM release with the change is out.

## Addresses

- **Never break a published link.** Once a page or heading is live, its address must keep working for good.
  Installed copies of FSM link to them and can't be changed, and so do bookmarks, posts and search results.
- **Moving, renaming, merging or removing a page:** map its old address to the closest new place, under
  `redirects` in `astro.config.mjs`: `redirects: { '/features/old-name/': '/features/new-name/' }`. That
  drops the `#heading` part and opens the top of the new page.
- **If the old page had headings,** keep them working: instead of a `redirects` entry, put a page at the old
  address (`src/pages/features/old-name.astro`) with only the lines below, and give the new page each old id.

  ```html
  <meta charset="utf-8" /><title>Moved</title><link rel="canonical" href="/features/new-name/" />
  <script is:inline>location.replace('/features/new-name/' + location.hash)</script>
  <noscript><meta http-equiv="refresh" content="0;url=/features/new-name/" /></noscript>
  ```
- **Renaming or moving a heading:** keep the old address by putting `<span id="old-heading"></span>` on its
  own line above the new heading. If the section went to another page, leave the old id on the old page,
  beside a link to where it went.
- **Never take a redirect, a forwarding page or an old id away.** If the place it points to moves, point it at the new place.
- **Before pushing a change to a page or heading,** open its old address in the built site and check that it
  lands in the right place. The build checks links inside the site, not links from FSM or elsewhere. FSM's
  are listed in its `frontend/src/website.ts`.

## Look

- **Colors come from `src/styles/site.css`,** which follows FSM's steel and copper palette. No hex
  colors anywhere else. Keep text at 4.5:1 contrast or better, in both themes.
- **Every page works at phone width,** with no sideways scrolling of the page itself.
- **Use Starlight's own components** (cards, asides, tabs) before writing one.
- **Take pictures of FSM on a 1920×1080 screen,** so nothing wraps, then crop to the part that matters.
- **Take and update pictures with [`screenshots/AGENTS.md`](screenshots/AGENTS.md).** It lists how each one was
  made, so an updated one looks the same. A new picture gets an entry there.
- **Pictures show made-up data only.** Use `example.com` names and invented players. Never a real
  domain, public IP, token, password or email.
- **No cookies, and one third-party script:** Cloudflare Web Analytics, set in `astro.config.mjs`, which counts
  visits. Don't add any other analytics or third-party requests. Fonts and other scripts are served from the site.

## Working together

- **Discuss, then build.** Answer questions before changing anything. When there's a real choice, give
  the options with a recommendation, and build after a clear go-ahead.
- **Commit only when asked,** with two exceptions: "make that a rule" (below) and "add to todo: …". For
  the second, add that item to `TODO.md` and commit it by itself straight away, without pushing.
- **Changes to working docs get their own commit.** A change to this file, a skill or another doc about
  how we work is committed by itself, one commit per change, never mixed in with the site.
- **"Review todo" means show `TODO.md`,** with no analysis.
- **"Make that a rule" means write it in this file.** When the user asks for something to be a rule, add it
  here in the section it fits, in plain words, and say where it went. Agreeing to it in chat isn't enough.
  Commit it straight away, without asking and without pushing.
- **Before launch, commits go straight to `main`. After launch, every change goes through a PR,** so
  the build and link check run before anything is live.
- **Get sign-off before opening a PR.** Show the exact title and body, ask "Should I open this PR as
  shown?", and end your turn. If either changes, show it again.
- **No AI attribution.** Commits and PRs read as the contributor's own: no `Co-Authored-By` for an
  assistant and no "Generated by" line.

## Running checks

Use Docker if the machine has no Node:

```bash
docker run --rm -u $(id -u):$(id -g) -e HOME=/tmp -e ASTRO_TELEMETRY_DISABLED=1 \
  -v "$PWD":/site -w /site node:26 sh -c 'npm ci && npm test && npm run build'
```

The build fails on a broken internal link or a heading that's gone.

## Workflows

Under `.claude/skills/`:

- `preflight`: the checks CI runs, before a PR.
- `generate-pr`: drafts a PR from the real diff and waits for sign-off.
- `check-guides`: compares the guides with a new FSM release.

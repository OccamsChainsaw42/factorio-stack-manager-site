# Taking and updating screenshots

For a future session: how each picture of FSM on the site was made, and how to make it again so it looks the
same but shows the current FSM.

## Update a picture

You need Docker. Nothing else has to be installed.

```bash
cd screenshots/tools
./shots.sh start 2.4.0        # a throwaway FSM of that release, filled with example servers: about 10 minutes
./shots.sh take saves restore # only these pictures, into out/: seconds each
./shots.sh stop               # deletes its servers, container and data
```

1. Look at the new picture in `out/` next to the old one in `src/assets/`.
2. If it's good, copy it over the old one: `cp out/saves.png ../../src/assets/`. Same name, same place.
3. Check that the page's text and the picture's alt text still match what it shows.
4. Build the site and look at the page on desktop and phone.

`./shots.sh take` with no names takes them all, which is the quick way to see what a new release changed.
Wait for `SEEDED` before taking `saves`, `autosave-details`, `restore`, `server-history` or `dashboard`: they
need the example world to have some history. The others work a minute after the start.

Use the released version the site describes, never a development build. Never point the tools at a real FSM:
they create and delete servers and templates.

### The link preview

`public/link-preview.png` is the picture Discord and others show under a link to the site. It uses
`src/assets/dashboard.png`, so draw it again when that changes: `./shots.sh link-preview`, after `npm ci`. It needs
no FSM. Its words and layout are in `tools/link-preview.html`. Discord shows it about 400 pixels wide, so keep the
words few and large.

## When FSM's screens changed

Each picture has an entry in [`tools/pictures.mjs`](tools/pictures.mjs), named after its file. It says which
page to open, what to click, and which part to keep. If a picture fails, `out/failed-<name>.png` shows the
screen at that moment. Usually a button or heading was renamed: fix its text in the entry.

| Helper | What it does |
| --- | --- |
| `go('/servers')` | opens a page and closes its notices |
| `slim(1100)` | makes FSM's page narrower, so its text is readable on the site |
| `crop(name, a, b)` | keeps everything from the top of `a` to the bottom of `b`; without `b`, only `a` |
| `rows(name, from, to)` | keeps part of a long settings panel, at its full width |
| `answer(url, fn)` | changes what FSM answers, for example data it doesn't have |

## Add a picture

Copy the entry most like it, name it after the new file, and put it under its Features page. Then add it to
the table below.

## The look

- A 1920×1080 screen in the dark theme, at double resolution. Nothing may wrap that wouldn't on that screen.
- `slim` to 1000–1250 for a panel, 900 for one line, and 1500–1750 for a page of cards. Pick a width where the
  picture's text is close to the size of the site's own.
- Crop to the part the text talks about, with about 6 pixels around a panel. No browser window, no arrows or
  drawing on top, no cursor, no toasts.
- Show something that looks used: a few servers, notes with a reason, mods in the list. Not empty screens.
- The same example world everywhere:

| Server | What it is |
| --- | --- |
| Friday Friends | the main one: 3 players (mira, oskar_b, trainwreck), a password, a whitelist, a restored world with two branches |
| Solo | stopped |
| Blueprint World | running, nobody online |
| Family World | Base Game, 2 players (dad, june), a whitelist |
| Modded Run | on the **Big Mod Pack** template, which has mod updates waiting |

## What's real and what's example data

The servers, worlds, saves, tests, logs and maps are real ones made by the throwaway FSM. `stage.mjs` puts
example data on top: players, hours played, up time, sizes, times of saves, addresses, LAN discovery, and Big
Mod Pack's mods and updates. In `pictures.mjs`, `answer` does the same for DNS, API keys, the bookmark check
and Notification History. Example text must be something FSM can really say.

`world` needs a save someone has really played, because Factorio only reveals land for people who play. Put a
copy of one at `tools/explored.zip`, which Git ignores: a save holds its players' names. It must be from the same
Factorio version or an older one, without mods. The picture on the site is a test world from the local dev FSM.

`mod-settings` and `mod-settings-button` need a template with downloaded mods, so a Factorio.com account too. They
open one called Mod Settings Example, with AAI Loaders among its mods, and show it as Big Mod Pack. The pictures on
the site are from the local dev FSM.

The Mod Portal search needs no account. Pictures of modded planets do: they were drawn by the local dev FSM,
with permission to use its Factorio.com account.

## Private details

`lib.mjs` swaps every address for `203.0.113.10` (public) or `192.168.1.50` (home), and `safe()` refuses to
take a picture if a real address or your username is on the page. Call `safe(p)` before any `p.screenshot`
you write yourself; `crop` and `rows` already do. Look at each picture anyway before publishing it.

## The pictures

| Picture | What it shows | Used on |
| --- | --- | --- |
| `dashboard` | Every server, grouped by template | features/server-dashboard, and FSM's `README.md`, which loads `src/assets/dashboard.png` from this repo: don't move or rename it |
| `players` | Friday Friends' Players tab. The players are example data in `stage.mjs` | features/server-dashboard |
| `add-player` | The Add Player dialog | features/server-dashboard |
| `server-card` | Friday Friends' card | features/server-dashboard, get-started/connect |
| `world` | Solo's World page, playing a copy of `tools/explored.zip` | features/world |
| `new-server` | The three ways to start | features/creating-servers, get-started/first-server |
| `test-passed` | A Quick start server that passed its test | features/creating-servers, get-started/first-server |
| `bring-a-save-world` | What FSM read from an uploaded save. The count of 9 mods is example data | features/mods, guides/existing-world |
| `custom-world` | Map previews in the Custom steps | features/maps, get-started/first-server |
| `map-sliders` | Nauvis's first ore sliders | features/maps |
| `world-gen-presets` | Big Mod Pack's preset tab | features/maps |
| `templates` | The built-in templates | features/server-templates, guides/mods |
| `draft-tested` | A template draft after a passed test, with its log | features/server-templates |
| `mod-queued` | Krastorio 2 queued with the mods it needs | features/mods, guides/mods |
| `mod-updates-flag` | The notice about 3 mod updates | features/mods, guides/mods |
| `custom-mods` | An uploaded mod, `house-rules_1.0.0.zip` from `tools/` | features/mods |
| `mod-settings-button` | The top of a template's Mods tab, with the Mod Settings button | features/mods |
| `mod-settings` | AAI Loaders' startup settings, one of them changed but not saved | features/mods |
| `bookmarked-mods` | The Bookmarked Mods panel | features/mods |
| `built-in-mods` | Switches for Space Age and the rest, on a new template | features/mods |
| `factorio-version` | A new template's version setting | features/updates-and-restarts, guides/updates |
| `config-restarts` | The three switches in Global Config | features/updates-and-restarts |
| `restart-countdown` | Family World's card during a countdown | features/updates-and-restarts, guides/updates |
| `saves` | The Saves tab with two branches | features/saves, guides/saves |
| `autosave-details` | One autosave's dialog | guides/saves |
| `restore` | The question before a restore | features/saves, guides/saves |
| `add-timeline` | The three ways to add a world | features/saves |
| `console` | Four commands and the live log | features/console-and-history, guides/console |
| `server-history` | Friday Friends' History tab | features/console-and-history |
| `ban-list` | The ban list in Global Config, with example bans | features/server-settings |
| `config-players` | The Players part of Family World's Config tab | features/server-settings |
| `dns-domain` | The DNS records preview for example.com | features/networking, get-started/connect |
| `api-keys` | Two example keys | features/managing-fsm |
| `notification-history` | Five example notifications | features/managing-fsm |
| `fsm-logs` | FSM's log settings and live log | features/managing-fsm |
| `schedules` | The Schedules part of Advanced | features/managing-fsm |
| `public/link-preview.png` | The logo, name, a tagline and the top of `dashboard` | every page's link preview, set in `astro.config.mjs` |
| `home/console` | a part cut from `console` | the home page, which also uses `dashboard`, `mod-queued` and `saves` |
| `home/<planet>` | map previews: Space Age's come from `custom-world`, the others from `modded-planets/` | the home page |

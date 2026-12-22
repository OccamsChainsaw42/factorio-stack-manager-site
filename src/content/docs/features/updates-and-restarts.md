---
title: Updates and restarts
description: Choose the Factorio version, and when servers restart to get changes.
---

A template sets its servers' Factorio version. When something changes, a server gets it the next time it
starts, and FSM can restart it for you.

Steps: [Updates and restarts](/guides/updates/).

## Factorio versions

![The Factorio version setting, with Automatic updates on and Stable chosen](../../../assets/factorio-version.png)

With **Automatic updates** on, a template follows one of these:

- **Stable:** recommended for most servers.
- **Experimental:** the newest features first, with more bugs.

With it off, the template stays on the version you choose until you change it.

## Mod check before an update

Before a template moves to a new Factorio version, FSM checks that its mods load in it.

- If they don't, the update waits, and the template says which mods are the problem.
- FSM looks for new Factorio versions every 30 minutes.

Mods can [update by themselves](/features/mods/#automated-updates) too, after the same check.

## Going back to an older version

Factorio can't open a world saved in a newer version. If a template goes back a version:

- FSM starts each server from its newest save that still opens.
- It keeps the newer world as a save, and shows a warning on the server.

## Automatic restarts

Three switches decide what restarts a server. All are on by default.

![The three restart switches](../../../assets/config-restarts.png)

- **Auto-restart on settings change**
- **Auto-restart for new template versions**
- **Auto-restart for game updates**

Set them for every server, for a template or for one server. A server with a switch off shows
**Restart pending** until you restart it.

## Countdown in chat

An empty server restarts right away. If anyone is playing, they get a countdown in chat first.

![A server's card during a countdown, with Restart now, Delay 15 min and Cancel](../../../assets/restart-countdown.png)

- The countdown is 5 minutes, and a delay adds 15. Change both under **FSM Settings → Advanced**.
- You can restart now, delay it or cancel it from the server's card.

## Factorio images

Each Factorio version is a Docker image of about 400 MB. FSM downloads the ones your servers need.

- FSM removes images no server or draft uses. **Clean up old images** does it right away.
- **Factorio image repository** lets you use another image that's built the same way as
  `factoriotools/factorio`, for example if a version you need is missing there.

Both are under **FSM Settings → Advanced**.

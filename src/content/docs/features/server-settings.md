---
title: Server settings
description: Set Factorio's settings for every server, for a template or for one server.
---

The **Config** tab holds a server's settings. The same page sets them for a template, and for every server.

![A server's Config tab, with players and visibility settings](../../../assets/config-players.png)

## Three levels

| Level | Where | Applies to |
| --- | --- | --- |
| Global | **Global Config** | every server |
| Template | a template's **Config** tab | servers on that template |
| Server | a server's **Config** tab | that server |

- A server uses its own value first, then its template's, then the global one.
- Settings in grey come from a level above. After you change one, a button beside it goes back to that value.
- Changes apply the next time the server starts. FSM can
  [restart it for you](/features/updates-and-restarts/#automatic-restarts).

## Players

- **Max players,** where 0 means no limit.
- **Game password** that players type to join.
- **Require factorio.com verification:** players must be signed in to a Factorio.com account.
- **AFK autokick:** removes players who haven't done anything for a number of minutes.

## Whitelist and admins

- **Player whitelist:** only these players can join. If it's empty, anyone can.
- **Server admins:** these players can use admin commands in the game.

A list on a template or server adds to the lists above it.

## Visibility

- **Public** lists the server in Factorio's public game list. It needs your
  [Factorio.com account](/features/managing-fsm/#factoriocom-account).
- **LAN** shows it under [Browse LAN games](/features/networking/#lan-discovery).

## Gameplay and autosaves

- **Auto-pause when empty** pauses the game when the last player leaves.
- **Only admins can pause**
- **Allow Lua commands:** who can run Lua in the game's console.
- **Autosave interval** and **Autosave slots:** how often Factorio saves, and how many it keeps itself.
- **Non-blocking saving:** the game keeps running while it autosaves. Factorio calls this experimental.

## Edit as JSON

**Edit game settings as JSON** covers everything else in Factorio's `server-settings.json`.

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
- Bans apply at once, and so do changes to a server's own whitelist and admins.

## Players

- **Max players,** where 0 means no limit.
- **Game password** that players type to join.
- **Require factorio.com verification:** players must be signed in to a Factorio.com account.
- **AFK autokick:** removes players who haven't done anything for a number of minutes.

<span id="whitelist-and-admins"></span>

## Whitelist, admins and bans

- **Player whitelist:** only these players can join. If it's empty, anyone can.
- **Server admins:** these players can use admin commands in the game.
- **Ban list:** these players can't join, and anyone who is online is disconnected. Each ban needs a reason.

A list on a template or server adds to the lists above it. You can also change a server's own lists on its
[Players tab](/features/server-dashboard/#players-tab).

![The ban list in Global Config: two players, each with a reason](../../../assets/ban-list.png)

### Leave out the lists above

On a server's **Config** tab, each of the three lists has an **Inherit** switch. It's on unless you turn it off.

- **On:** the names from Global Config and the server's template count too.
- **Off:** only the names listed on that server count. The page shows which names it leaves out.
- If you turn it off for the whitelist and list nobody on the server, anyone can join.
- Turning it off for bans lifts the ones from Global Config and the template on that server, and keeps its own.

### More about bans

- A template's bans apply when you publish it.
- Lifting a ban in Global Config or a template keeps any ban made on the server itself.
- Bans made in the game are kept, as the server's own. Using `/unban` in the game on a ban from Global Config or a
  template doesn't last: FSM adds it again within about 10 minutes.
- A banned player stays on the whitelist and the admin list, for when you lift the ban.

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

---
title: World map
description: Look at a map of each planet your players have explored, from your browser.
---

A server's **World** page shows the map of its world, as far as players have revealed it. You don't need to
join the game, and the server needs no mod.

![Solo's World page: the revealed part of Nauvis, with the map's buttons on the right](../../../assets/world.png)

## Open it

Click the globe on a [server's card](/features/server-dashboard/#server-cards) or at the top of the server's
own page. A stopped server has a map too: its world as last saved.

The button at the top left goes back to where you came from. If you came from the dashboard, the one beside it
opens the server's page.

## Planets

There's a button for every planet players have explored, including any added by mods. Space platforms aren't
shown.

## Move around

- Drag to move. Use the wheel, or pinch on a touch screen, to zoom.
- The buttons on the map are **Zoom in**, **Zoom out**, **Go to spawn**, **Show everything revealed** and
  **Full screen**.
- The position under the mouse shows in the corner, as Factorio's x and y.
- What nobody has revealed stays dark. You can zoom out until everything revealed fits.

## Keep it up to date

- While the page is open, the map is drawn again after each autosave. The page says what time it shows.
- **Refresh** shows the world as it is now. A running server saves a copy first, which can pause a big world
  for a moment.

## Achievements

FSM reads the map from a copy of the save, in a short-lived container. It never runs a command on your server
that turns off achievements.

## Limits

- The server needs Factorio 2.0 or newer.
- The machine needs enough free memory to open a copy of the world.
- FSM draws one map at a time, whichever server it's for, and stops trying after 5 minutes.
- If a map can't be drawn, the page says why and keeps the last one.
- It hasn't been tested with modded planets, big overhaul mods, very large worlds or slow machines.

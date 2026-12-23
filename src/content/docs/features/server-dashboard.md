---
title: Server Dashboard
description: See and control every Factorio server from one page.
---

The **Servers** page lists every server FSM runs on the machine, and what each one is doing.

![The dashboard, with servers grouped by the template they use](../../../assets/dashboard.png)

## Many servers

Run one server or several on the same machine. Each has its own world, saves, settings, players and port.

- Each server runs in its own Docker container, so one that crashes doesn't stop the others.
- Servers can run different Factorio versions and mods at the same time.
- Servers keep running while FSM restarts or updates.

## Groups by template

Servers that share a [Server Template](/features/server-templates/) are grouped together. From a group you
can make a new server on that template, open the template, or restart all its servers.

- With several servers running, **Stop all** stops them together. It says who is online first.
- Servers waiting for a restart can be restarted together with **Restart all pending**.

## Server cards

![A server's card, with its address, port, timeline and players, and the globe that opens its map](../../../assets/server-card.png)

Each card shows:

- Its status: running, stopped, or crash looping, which means it keeps stopping and starting again.
- Its address and port, with a button to copy the address for your friends.
- Players online, while it's running. Click the number to open the [Players tab](#players-tab).
- Up time, and how long the world has been played.
- The disk space its world, saves and autosaves use.
- The timeline it's playing, from the [Saves tab](/features/saves/).
- Who can join: whether it's public, needs a password or has a whitelist. An open door icon means it isn't
  whitelisted: anyone with the address, and the password if there is one, can join.

The globe opens the [World map](/features/world/): what players have revealed of each planet.

## Players tab

A server's **Players** tab lists everyone who has joined its world, and its admins, whitelisted and banned
players. Icons show what each one is. Those online come first, then admins, then whitelisted players, with
anyone banned at the bottom.

![The Players tab: three players online, then an admin, whitelisted players, and two who are banned](../../../assets/players.png)

Click a player to see more or do something:

- **Kick** disconnects someone who is online. They can join again.
- **Ban** keeps them out until you choose **Unban**.
- **Make Admin** lets them use admin commands in the game.
- **Whitelist** adds them to the players who can join. The first name on an empty whitelist turns it on, so
  only listed players can join from then on.

FSM asks before each one, and a kick or ban needs a reason. **Add Player** makes someone an admin,
whitelists or bans them by name, even if they haven't joined yet.

![Add Player: a name, and a choice of Admin, Whitelist or Ban](../../../assets/add-player.png)

- These apply to that server only. To cover every server, use
  [Global Config](/features/server-settings/#whitelist-admins-and-bans). Names from there or from a template show
  here too, but can't be removed here. A server can
  [leave them out](/features/server-settings/#leave-out-the-lists-above).
- On a running server, changes apply at once. On a stopped one, they apply when it next starts. Kick needs the
  server running.
- **Last online** is approximate. FSM looks every 10 minutes, and while the tab is open.
- Who has joined is part of the save. Going back to an earlier save drops anyone who joined after it.

## Start, stop and restart

- **Start** and **Stop** are on every card. Stopping saves the world first.
- **Restart** restarts now. **Restart in 5 minutes** warns players in chat first.
- After a crash, a server starts from its newest autosave if that's newer than its world.
- When the machine or FSM restarts, servers that were running start again.

## The top bar

The top bar shows whether Docker is working, your public IP, and how many servers are running, stopped or
crash looping. It also says when a new FSM version is out, and so does a notice on the dashboard until you
choose **Got it**.

If FSM is running a short-lived container for a test, a map preview or a world map, a flag shows it, and you can stop it
there.

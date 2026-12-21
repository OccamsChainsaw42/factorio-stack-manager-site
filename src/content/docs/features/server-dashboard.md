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

![A server's card, with its address, port, timeline and players](../../../assets/server-card.png)

Each card shows:

- Its status: running, stopped, or crash looping, which means it keeps stopping and starting again.
- Its address and port, with a button to copy the address for your friends.
- Players online, with their names on the server's own page.
- Up time, and how long the world has been played.
- The disk space its world, saves and autosaves use.
- The timeline it's playing, from the [Saves tab](/features/saves/).
- Who can join: whether it's public, needs a password or has a whitelist. An open door icon means it isn't
  whitelisted: anyone with the address, and the password if there is one, can join.

## Start, stop and restart

- **Start** and **Stop** are on every card. Stopping saves the world first.
- **Restart** restarts now. **Restart in 5 minutes** warns players in chat first.
- After a crash, a server starts from its newest autosave if that's newer than its world.
- When the machine or FSM restarts, servers that were running start again.

## The top bar

The top bar shows whether Docker is working, your public IP, and how many servers are running, stopped or
crash looping. It also says when a new FSM version is out.

If FSM is running a short-lived container for a test or a map preview, a flag shows it, and you can stop it
there.

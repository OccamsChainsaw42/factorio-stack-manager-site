---
title: Updates and restarts
description: How Factorio updates reach your servers, and what players see when one restarts.
sidebar:
  label: Updates and restarts
---

## Will it kick my players off?

Not without a warning. An empty server restarts right away. If anyone is playing, they get a five-minute
countdown in chat first.

![A server's card during a countdown, with Restart now, Delay 15 min and Cancel](../../../assets/restart-countdown.png)

While the countdown runs, you can choose **Delay 15 min**, **Cancel** or **Restart now** on the server's
card. If you cancel, the server shows **Restart pending** until you restart it.

## What restarts a server

There are three switches under **Config → Restarts**, all on by default:

- **Auto-restart on settings change**
- **Auto-restart for new template versions**
- **Auto-restart for game updates**

Turn them off for every server in **Global Config**, or for one in its **Config** tab. A server with a
switch off shows **Restart pending** and waits for you.

## Factorio updates

A server's Factorio version comes from its template, which can do one of two things:

- **Automatic updates** on: it follows **Stable** or **Experimental**, and updates to new releases by
  itself. FSM first checks that the template's mods work with the new version. If they don't, the
  update waits and the template says which mods are the problem.
- **Automatic updates** off: it stays on the version you choose.

![The Factorio version setting, with Automatic updates on and Stable chosen](../../../assets/factorio-version.png)

:::note
Players need the same Factorio version as the server. If a friend can't join after an update, theirs
probably hasn't updated yet.
:::

Factorio can't open a world saved in a newer version. If you move a template back a version, FSM starts
each server from its newest save that still opens, and keeps the newer world.

## Mod updates

Mod updates wait for you to publish them. To have FSM test and publish them by itself, turn on
[Allow automated updates](/features/mods/#automated-updates) for the template.

## Updating FSM

Your servers keep running while FSM updates. The steps are on the [Docker Compose](/get-started/docker-compose/#update)
page. On Unraid, update it like any other container.

## Change the timing

**FSM Settings → Advanced** has the countdown's length, how much a delay adds, and how often FSM checks
for updates.

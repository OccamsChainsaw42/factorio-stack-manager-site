---
title: Creating servers
description: The three ways to make a Factorio server, and the test before it's created.
---

**New server** starts with a choice of three ways to begin.

![New server asks how to start: Quick start, Bring a save or Custom](../../../assets/new-server.png)

## Quick start

Makes a new world from your default template and its default map settings. You only give it a name.

- The default template is Space Age on Stable. Choose another under **FSM Settings → Defaults**.

Steps: [Your first server](/get-started/first-server/).

## Bring a save

Makes a server from a Factorio save, such as one from another host.

- FSM reads the save's Factorio version, mods and their startup settings, and makes a new Server Template with
  them. See
  [Make a template from a save](/features/mods/#make-a-template-from-a-save).
- The save becomes the server's world.

Steps: [Bring an existing world](/guides/existing-world/).

## Custom

Goes through each choice: the template, the world, the details and the settings.

- The world can be new, or made from a [map exchange string](/features/maps/#map-exchange-strings).
- For a new world, you see [map previews](/features/maps/#map-previews) before you create it.
- You can set the subdomain, players, password and other settings before the first start.

## Test before creating

FSM can start the server for a moment to check that it works, before the server exists.

![A passed test, which says Your server works](../../../assets/test-passed.png)

- The test finds mods that crash, missing mods, and map settings Factorio refuses.
- You see Factorio's log while it runs.
- The world made in the test becomes the server's world.
- With a save, the test uses a copy, so the save doesn't change.
- If you change something after the test, FSM asks you to test again.
- A test server uses no ports, and nobody can join it.
- **Create without testing** skips it.

## Unfinished servers

A server you haven't finished is saved as you go. It waits on the dashboard until you choose **Resume** or
**Discard**.

- Its ports are already reserved.
- It never expires.
- If it came from a save, discarding it also deletes the template made from that save, unless a server uses
  it.

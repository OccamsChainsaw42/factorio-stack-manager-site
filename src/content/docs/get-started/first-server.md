---
title: Your first server
description: Make a Factorio server with Factorio Stack Manager and join it.
sidebar:
  label: Your first server
---

1. On the **Servers** page, choose **New server**.

2. Choose **Quick start**. It uses the Space Age template and its default map settings.

   ![New server asks how to start: Quick start, Bring a save or Custom](../../../assets/new-server.png)

3. Give the server a name.

4. Choose **Test server**. FSM starts it for a moment to check that it works. On a new
   install, this may wait for FSM to finish downloading Factorio, which is about 400 MB.

5. When the test passes, choose **Create server**. It starts by itself.

   ![A passed test, which says Your server works](../../../assets/test-passed.png)

6. Copy the address from the server's card. If you're on the same network as the server, use that
   machine's LAN IP and the server's port instead, such as `192.168.1.50:34197`.

7. In Factorio, choose **Multiplayer → Connect to address** and paste it.

:::note[Do your friends own Space Age?]
Everyone who joins needs the same expansion and mods as the server. If someone doesn't own Space Age,
choose **Base Game (Stable)** as the template.
:::

## Set who can join

Open the server and go to its **Config** tab.

- **Game password:** players type it to join.
- **Player whitelist:** only the players on it can join. If it's empty, anyone can.
- **Server admins:** they can use admin commands in the game.

Without a password or a whitelist, anyone who has the address can join. To kick or ban someone, use the
server's [Players tab](/features/server-dashboard/#players-tab).

## Choose your own world

Choose **Custom** instead of **Quick start** to set up the world yourself. You pick a template, then see
a map of each planet before you make anything. Change the seed, the ore or the enemies, and the maps are
drawn again.

![The World step, with map previews of Nauvis, Vulcanus, Gleba, Fulgora and Aquilo](../../../assets/custom-world.png)

With a modded template, FSM loads its mods first, so the maps show what they change and any planets they
add. FSM marks this as **Experimental**.

Have a map you like already? **Map string** takes a map exchange string from Factorio.

Next, [let players connect from outside your network](/get-started/connect/).

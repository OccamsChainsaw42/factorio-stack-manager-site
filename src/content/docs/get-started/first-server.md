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

4. Choose **Test server**. FSM starts it for a moment to check that it works. The first time, it also
   downloads Factorio, which is about 400 MB.

5. When the test passes, choose **Create server**. It starts by itself.

6. Copy the address from the server's card. On a machine in your own network, use the
   LAN IP of the machine running FSM with the same port.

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

Without a password or a whitelist, anyone who has the address can join.

## More control

**Custom** in **New server** goes step by step: the template, the world, then details and settings.
It shows you a map of the world before you make it.

Next, [let players connect from outside your network](/get-started/connect/).

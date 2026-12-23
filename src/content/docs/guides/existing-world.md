---
title: Bring an existing world
description: Move a Factorio save and its mods from another host to Factorio Stack Manager.
sidebar:
  label: Bring an existing world
---

You need the world's save, which is a `.zip` file. Stop the old server first, so the save has the
latest progress.

If the save uses mods, add your account under **FSM Settings → Factorio.com account**. FSM needs it to
download mods.

## Upload it

1. On the **Servers** page, choose **New server**, then **Bring a save**.
2. Upload the save and choose **Next**. FSM shows its Factorio version and how many mods it uses.
   ![What FSM found in the save: its Factorio version and 9 mods](../../../assets/bring-a-save-world.png)

3. Name the new Server Template that will hold those mods, then choose **Make the template and get its
   mods**. FSM lists any it can't find. The template also gets the mods' startup settings from the save.
4. Choose **Next** and name your server.
5. Choose **Test server**. FSM runs a copy of the save for a moment to check that it starts and its
   mods load.
6. Choose **Create server**.

Your friends need the new address. If you're moving from another machine, also
[forward your game ports](/get-started/connect/#forward-your-game-ports) to this one.

## If a mod can't be found

Private mods, and ones removed from the Mod Portal, can't be downloaded.

:::caution
Factorio doesn't stop when a save's mods are missing. It opens the world without them, and everything
they added is gone. FSM warns you first and keeps a copy of the world.
:::

If you have the mod's file, open the new template, choose **Edit in a draft**, and add it under
**Mods → Custom Mods** with **Upload mods**. Choose **Test mods**, then
**Publish** to send it to your server, and start the server.

## Moving a server between two FSMs

**Export timeline** on the **Saves** tab downloads a timeline as one file, with its branches, saves and
autosaves. On the other FSM, open a server's **Saves** tab and choose **Add timeline → Import a
timeline**.

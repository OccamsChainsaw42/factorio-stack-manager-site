---
title: Mods
description: Add mods from the Mod Portal, upload your own, and test updates before servers get them.
---

Mods are set on a [Server Template](/features/server-templates/), and every server on it gets the same ones.
FSM needs your [Factorio.com account](/features/managing-fsm/#factoriocom-account) to download them.

Steps: [Mods and templates](/guides/mods/).

## Mod Portal

Search the Mod Portal from inside FSM and add mods to a template.

![Add Mods: search results on the left, and Krastorio 2 queued with the mods it needs on the right](../../../assets/mod-queued.png)

- FSM adds the mods each one needs, and lists the optional ones for you to choose.
- It warns you about mods that don't work together.
- Mods with no release for the template's Factorio version are hidden. You can show them.
- If you remove a mod that others need, FSM asks whether to remove those too.
- Failed downloads are tried again. **Download history** shows what happened to each.

## Custom mods

Upload your own mod as a `.zip`, for mods that aren't on the Mod Portal.

![Custom Mods, with one uploaded mod and buttons to download or replace its file](../../../assets/custom-mods.png)

- Players need the same file to join. **Download** gives you a copy to send them.
- **Replace file** uploads a new version.
- If an uploaded mod has the same name as one on the Mod Portal, remove your upload to use the other.
- Mods run code on your server, so only upload files you trust.

## Make a template from a save

Already have a modded world? Choose **New server → Bring a save** and upload it. FSM reads the list of mods
from the save, makes a new template with them, and downloads the ones it can find.

![What FSM found in the save: its Factorio version and 9 mods](../../../assets/bring-a-save-world.png)

The save becomes the new server's world.

:::note
FSM can't download custom or unpublished mods. Add those to the template yourself, under
[Custom mods](#custom-mods).
:::

To add a save's mods to a template you already have, use **Add mods from save file** on its **Mods** tab.

Steps: [Bring an existing world](/guides/existing-world/).

## Bookmarked Mods

A built-in template with the mods you bookmarked on the Mod Portal, and the mods they need.

![The Bookmarked Mods template, with the time of its last check](../../../assets/bookmarked-mods.png)

- When your bookmarks change, the template says which mods to add and remove. **Make an update draft** puts the
  changes in a draft for you to test and publish.
- FSM checks once an hour. **Check bookmarks now** checks right away.
- To choose the mods yourself, clone the template.

## Built-in mods

Space Age, Quality, Elevated Rails and Recycler come with Factorio. Turn them on or off for a template.

![Built-in Mods, with a switch for each](../../../assets/built-in-mods.png)

- Turning one on also turns on what it needs. Turning one off asks about the ones that need it.
- Players need to own Space Age to join a server that uses it.

## Mod updates

FSM checks for new versions of your mods every 30 minutes. Servers don't get them until you publish.

![A template's notice: 3 mod updates available, with a button to make an update draft](../../../assets/mod-updates-flag.png)

- **Make an update draft** puts the new versions in a draft, where you [test](/features/server-templates/#testing)
  and publish them.
- If a draft is already open, **Add to the draft** adds the updates it doesn't have yet.
- **Check for mod updates** checks right away, and lets you choose which ones to take.
- **Ignore mod updates** turns this off for a template. On Bookmarked Mods, it also stops the bookmark
  checks.

## Automated updates

**Allow automated updates** lets FSM publish a template's mod updates by itself. It's off by default. Turn it on
in a draft, on the **General** tab, and publish.

- FSM puts the new versions in a draft, checks that Factorio loads them in a temporary container, and publishes
  them if it does.
- On Bookmarked Mods, it also adds mods you newly bookmark, with the mods they need. It never removes a mod by
  itself.
- If the mods don't load, nothing is published, and the template shows why. FSM tries again when there's
  something newer.
- It leaves a template alone while a draft of it is open.
- Mods that are turned off aren't updated by themselves.

:::caution
The check shows that the mods load, not that they suit your world.
:::

This is only about mods. New Factorio versions follow the template's
[Factorio version](/features/updates-and-restarts/#factorio-versions) setting.

---
title: Mods and templates
description: Add mods with Server Templates, test them, and keep them updated.
sidebar:
  label: Mods and templates
---

A **Server Template** holds the mods, Factorio version and settings that servers share. Change the
template once, and every server that uses it gets the change.

![The Server Templates page, with the built-in templates](../../../assets/templates.png)

FSM comes with templates for the base game and Space Age, on Stable and Experimental. You can't change
their mods, but you can clone them.

## Before you start

Add your username and token under **FSM Settings → Factorio.com account**. FSM needs them to download
mods. Your token is on your [Factorio.com profile](https://factorio.com/profile).

## Add mods

1. Open **Server Templates**, then choose **New template**, or **Clone** on a built-in one.
2. On the **Mods** tab, open **Add Mods** and search the Mod Portal. FSM offers the other mods each one
   needs.
3. Choose **Create draft**, or **Save draft** if it already is one. The mods download.
4. Choose **Test mods**. FSM starts a temporary server and shows what went wrong, if anything did.
5. Write a short note about what changed and choose **Publish**.

New servers can use the template now. To move a server you already have, open its **General** tab and
choose the template there.

:::tip
Already have a world with the mods you want? **Add mods from save file** reads the list from it.
:::

## Change a template

Choose **Edit in a draft**. Servers keep using the published version while you work on the draft, and
get the new one the next time they start after you publish.

Space Age, Quality, Elevated Rails and Recycler are switches under **Built-in Mods**.

## Mod updates

FSM checks for newer releases of your mods and marks the template when it finds some. It never changes
mods by itself. Choose **Make an update draft**, test it, then publish.

Players need the same mods as the server. When they join, Factorio offers to download the ones from
the Mod Portal.

## Mods that aren't on the Mod Portal

Upload the `.zip` under **Custom Mods**. Players need the same file, so send it to them. Only upload
mods you trust, because they run code on your server.

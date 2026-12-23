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
   ![Add Mods: search results on the left, and Krastorio 2 queued with the mods it needs on the right](../../../assets/mod-queued.png)

3. Choose **Create draft**, or **Save draft** if it already is one. The mods download.
4. Choose **Test mods**. FSM starts a temporary server and shows what went wrong, if anything did.
5. Write a short note about what changed and choose **Publish**. This is what sends the change to your
   servers. It doesn't share anything online.

New servers can use the template now. To move a server you already have, open its **General** tab and
choose the template there.

:::tip
Already have a world with the mods you want? **Add mods from save file** reads the list from it.
:::

## Change a template

Choose **Edit in a draft**. A draft is a separate copy, so your servers don't change while you work on
it. When you choose **Publish**, they get the new version the next time they start. By default, FSM
[restarts them for you](/guides/updates/).

Space Age, Quality, Elevated Rails and Recycler are switches under **Built-in Mods**.

## Change a mod's settings

1. Open the template and choose **Edit in a draft**.
2. On the **Mods** tab, choose **Mod Settings**.
3. Change what you want, then choose **Save changes**.
4. Go back to the template, then choose **Test mods** and **Publish**.

See [Mod settings](/features/mods/#mod-settings) for what's there and what isn't.

## Mod updates

Mod updates are tried out before they reach your servers:

![A template's notice: 3 mod updates available, with a button to make an update draft](../../../assets/mod-updates-flag.png)

1. FSM checks for new versions of your mods and marks the template when it finds some.
2. Choose **Make an update draft**. The new versions go into a draft, not onto your servers.
3. Choose **Test mods** to try them on a temporary server.
4. Choose **Publish** to send them to your servers.

Until that last step, your servers keep the versions they have.

To have FSM do this for you, turn on [Allow automated updates](/features/mods/#automated-updates).

Players need the same mods as the server. When they join, Factorio offers to download the ones from
the Mod Portal.

## Mods that aren't on the Mod Portal

Upload the `.zip` under **Custom Mods**. Players need the same file, so send it to them. Only upload
mods you trust, because they run code on your server.

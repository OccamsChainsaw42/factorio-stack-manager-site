---
title: Server Templates
description: Share mods, a Factorio version and settings between servers.
---

A Server Template holds the mods, Factorio version, map presets and settings that its servers share. Change
the template once, and every server that uses it gets the change.

![The Server Templates page, with the built-in templates](../../../assets/templates.png)

The number on the **Server Templates** button counts templates with a draft or updates waiting for you.

Steps: [Mods and templates](/guides/mods/).

## Built-in templates

- **Base Game** and **Space Age,** each on Stable and on Experimental.
- **Bookmarked Mods,** which uses the mods you bookmarked on the Mod Portal. See
  [Mods](/features/mods/#bookmarked-mods).

You can change a built-in template's settings and map presets, but not its name, mods or version. **Reset**
puts it back as it came.

## Your own templates

Make one with **New template**, from a save, or by choosing **Clone** on another template.

- A server uses one template. You can move it to another on its **General** tab, and FSM shows what would
  change first.
- A template can't be deleted while servers use it.

## Drafts

You change a template in a draft, which is a separate copy. Servers keep the published version while you
work on it.

- FSM lists what the draft changes and which servers it affects.
- You can close the page and finish later.
- **Discard** deletes the draft. The published version stays as it is.

## Testing

FSM starts a temporary server with the draft's mods, to find crashes and missing mods.

![A draft that passed its test and is ready to publish](../../../assets/draft-tested.png)

- A test is needed for a new template, and when the mods, [their settings](/features/mods/#mod-settings) or the
  Factorio version change.
- Changes to only the **Config** tab or map presets don't need one.
- You can read the test server's log while it runs. It stops by itself after 10 minutes.
- If Factorio starts but its log has errors, you can still publish.

## Publishing

**Publish** sends the draft to your servers. It doesn't share anything online.

- Each version has a note that says what changed.
- Servers load it the next time they start. By default, FSM
  [restarts them for you](/features/updates-and-restarts/#automatic-restarts).

## Version history

The **History** tab lists each published version, its note, updates FSM made, and who did each.

## Import and export

**Export** saves a template as a file. **Import** adds it to another FSM.

- The file has the list of mods and their settings, not the mods themselves. FSM downloads them again.
- It leaves out the whitelist, admins, bans and the game password.
- [Custom mods](/features/mods/#custom-mods) have to be uploaded again.

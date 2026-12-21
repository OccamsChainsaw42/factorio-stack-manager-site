---
title: Saves and timelines
description: Go back to an earlier save, and keep the ones that matter.
sidebar:
  label: Saves and timelines
---

A server plays one *world*. FSM keeps a copy of every autosave Factorio makes, so you can go back.
It's all on the server's **Saves** tab.

![The Saves tab, with the current world and a timeline of two branches](../../../assets/saves.png)

- A *timeline* is one world's history. An upload or a new world starts its own.
- A *branch* starts each time you go back to an earlier point.
- **Saves** stay until you delete them.
- **Autosaves** are replaced over time. FSM keeps the newest 48 in each timeline.

## Go back

1. Click the autosave or save you want, then choose **Restore…**.

   ![An autosave's details, with Download, Pin and Restore](../../../assets/autosave-details.png)

2. Say why. It becomes the new branch's note.

   ![The restore question, which says what will happen](../../../assets/restore.png)

3. Choose **Restore**. The server stops, then starts on that point. Anyone playing is disconnected.

The world you left is kept as **Left off here**. Changed your mind? **Undo restore** puts it back, as
long as nothing has been played since.

## Keep something for good

- **Save now** saves the world as it is, for example before a risky change.
- **Pin** an autosave so it's never replaced.
- **Download** gives you a copy to keep somewhere else.

:::caution[These aren't off-site backups]
Saves are on the same machine as the server. Download the worlds you'd hate to lose, or back up FSM's
[data folder](/get-started/docker-compose/#the-data-folder).
:::

## Start a new world

Choose **Add timeline → New world**. The server switches to a fresh map, and the old world stays in its
own timeline for when you want it back.

## Free up space

**Keep only this branch** deletes everything in the timeline that didn't lead to the world you're
playing. FSM lists exactly what goes and how much space it frees before you confirm.

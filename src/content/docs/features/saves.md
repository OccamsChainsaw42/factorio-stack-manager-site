---
title: Saves and timelines
description: Keep a server's history, go back to any point in it, and move worlds between servers.
---

FSM keeps a history of each server's world, on its **Saves** tab.

![The Saves tab, with the current world and a timeline of two branches](../../../assets/saves.png)

Steps: [Saves and timelines](/guides/saves/).

## Autosaves

FSM keeps a copy of every autosave Factorio makes.

- The newest 48 in each timeline are kept, and older ones are deleted. Change the number under
  **FSM Settings → Advanced**. The lowest is 5.
- **Pin** an autosave to keep it for good.
- The autosave a branch starts from is kept as long as the branch is.
- How often Factorio autosaves is set in [Server settings](/features/server-settings/).

## Save now

**Save now** saves the world as it is, without stopping the server. These saves stay until you delete them.

- Give a save a name and a note.
- **Download** any save or autosave as a `.zip` that Factorio can open.

## Restore

Go back to any save or autosave.

![The restore question, which says what will happen](../../../assets/restore.png)

- The server stops, then starts on that point. Players are disconnected.
- The world you leave is kept, so you don't lose it.
- **Undo restore** puts it back, until something new has been played.
- Playing never changes a save, because the server plays a copy.
- FSM won't restore a save from a newer Factorio version than the server's.
- If the save uses mods the server doesn't have, FSM lists them first.

## Timelines and branches

- A *timeline* is one world's history. Each new world or upload starts its own.
- A *branch* starts each time you restore. What you played before stays in the old branch.
- Both can be named, and have notes.
- One server can keep several worlds and switch between them.

## Add a world

![Add a timeline: upload a save, make a new world or import a timeline](../../../assets/add-timeline.png)

- **Upload a save:** keep it for later, or play it now.
- **New world:** a fresh map from the server's map settings.
- **Import a timeline:** one exported from this or another FSM.

You can also copy a save into the server's `saves` folder. It shows up on the **Saves** tab.

## Export a timeline

**Export timeline** downloads a timeline as one file, with its branches, saves, autosaves, names, notes and
pins. Import it on another server or another FSM.

## Free up space

- **Keep only this branch** deletes everything in the timeline that didn't lead to the world you're playing.
- You can also delete one save, branch or timeline.

FSM lists what will be deleted and how much space it frees before you confirm.

:::caution
Saves are on the same machine as the server. Download the ones you'd hate to lose, or back up FSM's
[data folder](/get-started/docker-compose/#the-data-folder).
:::

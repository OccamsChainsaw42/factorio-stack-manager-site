---
title: Console, logs and history
description: Run commands, read a server's log, and see what happened to it.
---

Each server has a **Console** tab and a **History** tab.

## Console

Run Factorio commands from your browser, and see the answers.

![The Console tab: commands and their answers above the server's live log](../../../assets/console.png)

- Text without a `/` goes to the in-game chat.
- Press the up arrow to bring back earlier commands.
- The server must be running.
- To kick or ban someone without a command, use the [Players tab](/features/server-dashboard/#players-tab).

Useful commands are in the [Console and logs](/guides/console/) guide.

## Container logs

What Factorio prints, as it happens.

- **View full log** opens all of it, and **Download** saves it as a file.
- The log is still there after the server stops, so you can see why it crashed.

## History

What happened to a server, and who did it.

![A server's history: saves, a restore, a settings change and a start, each with who did it](../../../assets/server-history.png)

- It covers starts, stops, updates, settings, mods, template changes, saves, restores, and players who were
  kicked, banned, whitelisted or made admins.
- The last column says who did it: you (**Admin**), an [API key](/features/managing-fsm/#api-keys) by name,
  or FSM.
- You can show one kind of entry at a time.
- The newest 500 entries are kept for each server.

FSM's own log and notifications are under [Managing FSM](/features/managing-fsm/).

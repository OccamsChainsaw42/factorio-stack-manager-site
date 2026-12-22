---
title: Console and logs
description: Run Factorio commands, chat with players and read a server's log from your browser.
sidebar:
  label: Console and logs
---

Open a server and go to its **Console** tab. The console needs the server to be running.

![The Console tab: commands and their answers above the server's live log](../../../assets/console.png)

## Run commands

Type a command and choose **Send**. A few useful ones:

| Command | What it does |
| --- | --- |
| `/players online` | Lists who's playing |
| `/kick <player> <reason>` | Removes a player, who can join again |
| `/ban <player> <reason>` | Removes a player until you unban them |
| `/promote <player>` | Makes a player an admin |
| `/help` | Lists every command |

To kick, ban or make someone an admin without typing commands, use the server's
[Players tab](/features/server-dashboard/#players-tab).

Text without a `/` goes to the in-game chat. Press the up arrow to bring back earlier commands.

:::caution
`/c` runs Lua code, and turns off achievements in that world for good.
:::

## Read the log

**Container logs** shows what Factorio prints, as it happens. **View full log** opens all of it, and
**Download** saves it as a file. The log is still there after the server stops, which helps when it
crashed.

FSM has its own log under **FSM Settings → Logs**.

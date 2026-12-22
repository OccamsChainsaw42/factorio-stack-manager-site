---
title: Managing FSM
description: API keys, notifications, logs, accounts and schedules for Factorio Stack Manager itself.
---

These are under **FSM Settings**, the gear in the top bar.

## API keys

Let scripts and agents use FSM.

![API keys, with one read-only key and one that can also write](../../../assets/api-keys.png)

- **Read only** can list servers, check their status and read logs.
- **Read and write** can also start, stop and restart servers, and change a few settings.
- No key can run console commands or delete anything.
- A key is shown once. **Revoke** stops it right away.
- A server's **History** tab shows what each key did.

How to use one: [HTTP API](/reference/api/).

## Notifications

The bell shows what FSM did and what went wrong. **Notification History** keeps the newest 500, even after
you clear the bell.

![Notification History, newest first](../../../assets/notification-history.png)

## FSM's own log

![FSM's log settings above its live log](../../../assets/fsm-logs.png)

- Follow it live, open all of it or download it.
- Older logs are kept as ZIP files. You choose how many, and how large they get.
- **Debug logging** records more detail. It can turn itself off after a time you set.

## Factorio.com account

One account for every server. FSM uses it to download mods and to list servers in Factorio's public game
list.

- FSM needs your username and token, not your password.
- **Test** checks that Factorio.com accepts them.

## Language and dates

Choose how dates and times are shown, for everyone who uses this FSM. English is the only language so far.

## Schedules

FSM checks for updates, bookmarks and your public IP by itself. Each check has its own schedule under
**Advanced**: a preset, a time of day, or a cron schedule.

![Schedules under Advanced, with when each check runs next](../../../assets/schedules.png)

## Limits

**Advanced** also has the limits that matter on a small machine, such as how many map previews are drawn and
how many mods are downloaded at once.

## Clean-up

FSM removes Factorio images and empty Docker volumes that nothing uses. **Clean up old images** shows how
much space it would free, and does it right away.

## Updating FSM

- Servers keep running while FSM updates.
- FSM copies its database before an upgrade changes it, and keeps the newest five copies.
- FSM tells you when a new version is out, with a notice on the dashboard. It doesn't install it.

Steps: [Upgrading and rolling back](/reference/upgrading/).

## More than one FSM

A second FSM can run on the same machine, for example to try a test build. Each handles only its own
servers. See [Running more than one FSM](/reference/multiple-fsms/).

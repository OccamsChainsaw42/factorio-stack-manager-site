---
title: Upgrading and rolling back
description: Upgrade Factorio Stack Manager, and go back to an older version if you need to.
---

## Upgrade

Coming from 2.3.4 or older? Read [Upgrading to 2.4](/reference/upgrading-to-2-4/) first.

- **With Docker Compose,** follow [Update](/get-started/docker-compose/#update).
- **On Unraid,** update the container like any other.

Your Factorio servers keep running while FSM restarts, unless you set `STOP_SERVERS_ON_SHUTDOWN` to
`true`.

Read the [release notes](https://github.com/BrennanWoodbury/factorio-stack-manager/releases) before a
new major version, such as 3.0. It may need you to do something.

### FSM copies its database first

When a new version changes the database, FSM saves a copy in the `db-backups` folder of its
[data folder](/get-started/docker-compose/#the-data-folder) before it changes anything. It keeps the
newest five. If it can't save the copy, it doesn't upgrade the database.

These copies hold FSM's own records, such as your server list, templates and settings. They don't hold
your worlds.

## Roll back

1. Choose the version you want from the
   [releases](https://github.com/BrennanWoodbury/factorio-stack-manager/releases).
2. [Change your tag](/reference/image-tags/#change-your-tag) to that version, such as `2.4.0`.

Most of the time, that's all. An older version can usually read a newer database.

:::note[Going back to 2.3.4 or older]
Those versions need FSM on a bridge network. With Docker Compose, use the `docker-compose.yml` from that
version, which has the tag on its `image:` line. On Unraid, set Network Type to **Bridge**.
:::

:::note[Going back to 2.4.1 or older]
Those versions don't manage bans. Bans from Global Config or a template stay in each server's own ban list. To
lift one, use `/unban` in that server's console.
:::

## If FSM won't start after rolling back

Some upgrades change the database in a way older versions can't read. FSM then refuses to start, and its
container log says:

```
This database is at schema v18 and requires a build that understands at least v17;
this one only understands up to v14.
```

The release notes say when a version does this. To go back, use the database copy from before the
upgrade:

1. Stop FSM.
2. In the `db-backups` folder, find the newest copy the older version can read. Its name has the number,
   such as `manager-v14-….db`. In the example above, that's `v14` or lower.
3. Keep a copy of `manager.db` somewhere else, then replace it with the one you found.
4. Delete `manager.db-wal` and `manager.db-shm` if they're there.
5. Start the older version.

FSM forgets anything you changed in it since that copy was made: servers, templates and settings. Saves
and mods are files on disk, so they stay.

## What stays the same between major versions

You can rely on these until the next major version:

- The names and meanings of [environment variables](/reference/environment-variables/).
- The settings in the Unraid template.
- Where files are in the data folder.
- The default game and RCON port ranges.

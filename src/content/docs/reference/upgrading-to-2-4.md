---
title: Upgrading to 2.4
description: What changes when you upgrade Factorio Stack Manager from 2.3.4 or older, and what to do first.
---

This is for installs on 2.3.4 or older. Your servers, saves and settings carry over, and
[you can go back](/reference/upgrading/#roll-back).

## Before you upgrade

- **Export your custom World Gen Presets.** Presets shared by every template are deleted. Export the ones
  you want, then import them into a template's draft after the upgrade.
- **Decide if servers may restart by themselves.** The three restart switches are now on, unless you had
  saved your own choice. An empty server restarts right away, and players get a countdown first.
  [Updates and restarts](/guides/updates/#what-restarts-a-server) says how to turn them off.
- **Using Docker Compose?** Read the next section before you take the new `docker-compose.yml`.

## Docker Compose now uses host networking

This happens when you take the new `docker-compose.yml`, such as with `git pull`, and run
`docker compose up -d`. If you only update the image, nothing here changes.

- **The web UI moves from port 8080 to 34190.** If `WEB_PORT` is set in your `.env`, it stays on that port.
- **A reverse proxy can't use `factorio-stack-manager:8080` any more.** Point it at the machine's IP and
  the web UI's port.
- **A firewall may block the web UI.** Allow the port yourself, such as `sudo ufw allow 34190/tcp`.
- **A port you limited to one address is open on all of them.** To limit it again, set
  `LISTEN_HOST: 127.0.0.1` under `environment:` in `docker-compose.yml`.

Your game ports stay the same, and running games keep going. In return, servers can show up in
[Browse LAN games](/get-started/connect/#show-up-in-browse-lan-games).

To keep the old address, put `WEB_PORT=8080` in `.env` before you upgrade.

### Stay on a bridge

Keep your old `docker-compose.yml`, or put this in `docker-compose.override.yml` beside the new one. It
needs Docker Compose 2.24.4 or newer.

```yaml
services:
  manager:
    network_mode: !reset null
    ports: !override
      - "8080:8080"
    environment:
      PORT: 8080
```

On Docker Desktop (Windows and macOS), staying on a bridge is simpler. Host networking has to be turned
on in its settings there, and servers may still not show up in Browse LAN games.

## Unraid keeps its network

An install on **Bridge** stays on Bridge. To show servers in Browse LAN games, edit the container, set
Network Type to **Host** and choose **Apply**. The web UI moves to port 34190, or to the port you set in
**Web UI Port (Host network)**. If you don't see that field, add a Variable with the key `PORT`.

## What works differently

### Updates come from templates

- Each server gets its Factorio version from its Server Template. Update schedules on single servers are
  gone. To keep a server on one version, give its template that version.
- If FSM was stopped partway through updating a server, that server stays stopped with a warning. Check it
  has the world you expect, then start it.

### Saves are timelines

- Each server's history so far becomes one timeline.
- FSM keeps the newest 48 autosaves of each timeline. If a server kept more than that, the oldest are
  deleted. To keep more, raise **Autosaves kept for each world** under **FSM Settings → Advanced** soon
  after you upgrade.
- Scheduled backups are gone, because autosaves already keep your world over time. Backups you have move
  to the **Saves** tab, and nothing deletes them.
- If you had used **Load next**, that choice is cleared, and the server keeps the last world it played. To
  switch worlds, use **Restore**.

### Settings that changed

- **Non-blocking saving** is on unless you turned it off, as it was in 2.3.4.
- The default World Gen Preset is now set on each template, with **Make default**.
- `FACTORIO_IMAGE` is read once, then **Factorio image repository** under **FSM Settings → Advanced**
  takes over.
- Checks that ran every so many minutes now follow a schedule on the clock, under
  **FSM Settings → Advanced**.
- `RESUME_SERVERS_ON_STARTUP` in `.env` now works with the new `docker-compose.yml`. Before, FSM ignored
  it.
- On arm64, such as a Raspberry Pi, world previews wait until you choose **Refresh**, because drawing them
  is slow there.

### What FSM sends out

- FSM now asks `https://api.ipify.org` for your public IP even if you don't use Cloudflare DNS. You can
  change that service under **FSM Settings → Advanced**.
- [Usage statistics](/reference/usage-statistics/) have a switch, and include a few more counts.

## If you go back to 2.3.4

FSM needs to be on a bridge again: see [Roll back](/reference/upgrading/#roll-back). Worlds and saves you
made in 2.4 show up as ordinary saves. Scheduled backups come back with each server's old settings.

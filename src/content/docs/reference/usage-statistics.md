---
title: Usage statistics
description: What Factorio Stack Manager sends about your install, and how to turn it off.
---

FSM sends a small anonymous message when it starts and once a night. It shows FSM's developers roughly how
many installs there are and how they're set up, so they know what to fix first.

It never includes the names of your servers, your domain, players, saves or mods.

## Turn it off

Turn off **Send anonymous usage statistics** under **FSM Settings → Advanced**.

To lock it off, set `TELEMETRY_ENABLED` to `false`: in `.env` with Docker Compose, or as a Variable on
Unraid. If you set it before the first start, FSM never sends anything.

## What it sends

| Field | What it is |
| --- | --- |
| `instance_id` | A random ID made for this install. It isn't based on your IP, hardware or host name |
| App version and OS | FSM's version, and the system and kernel version it runs on |
| `arch` | The processor type, such as `x64` or `arm64` |
| `host` | `unraid`, or `other` |
| `network` | How FSM's container is networked: `host`, `bridge` or `unknown` |
| `server_count` | How many servers you have |
| `servers_running` | How many of them are running |
| `server_drafts` | How many new servers you started making but didn't finish |
| `templates_custom` | How many Server Templates you made |
| `dns_enabled` | Whether Cloudflare DNS is on |
| Time, session and event name | When it was sent, a random ID for that message, and the word `heartbeat` |

## Where it goes

It goes to a server run by FSM's maintainer, using the open source
[Aptabase](https://github.com/aptabase/aptabase). Like any website, that server sees the address the
message comes from. It keeps only a scrambled form of it, which changes every day.

You can read the [code that sends it](https://github.com/BrennanWoodbury/factorio-stack-manager/blob/main/backend/src/jobs/telemetry.ts)
and [how the server is set up](https://github.com/BrennanWoodbury/telemetry-collector-aptabase).

## Other services FSM contacts

- `api.ipify.org`, to find your public IP. Change it under **FSM Settings → Advanced**.
- GitHub, to check for a new FSM version. Set `UPDATE_CHECK_ENABLED` to `false` to stop it.
- Docker Hub, for Factorio itself, and Factorio's Mod Portal, for mods.
- Cloudflare, if you turn on its DNS.

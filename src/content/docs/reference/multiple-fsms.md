---
title: Running more than one FSM
description: Run a second Factorio Stack Manager on the same machine.
---

One FSM runs many Factorio servers, so most people need only one. A second is useful to try a
[test build](/reference/image-tags/#test-builds) beside your release, or to keep two people's servers
apart. Each FSM handles only its own servers. Both need to be 2.4 or newer.

## What must differ

| What | First FSM | Second FSM (example) |
| --- | --- | --- |
| Container name | `factorio-stack-manager` | `factorio-stack-manager-2` |
| Web UI port | `34190` | `34191` |
| Data folder | `/opt/factorio-tools-manager` | `/opt/factorio-stack-manager-2` |
| Game ports (UDP) | `34197-34297` | `34300-34399` |
| RCON ports | `27015-27115` | `27200-27299` |
| Server domain, if both use Cloudflare DNS | `games.example.com` | `test.example.com` |

If you changed the first FSM's ports or folder, pick values that don't overlap with those.

:::caution
Start with an empty data folder, not a copy of the first one. With a copy, the two FSMs would stop and
replace each other's servers. To bring a world over, download its save or use **Export timeline**.
:::

## With Docker Compose

1. Get the files again, in a folder with a different name. With the same folder name, Compose would
   replace the first FSM.

   ```bash
   git clone https://github.com/BrennanWoodbury/factorio-stack-manager.git factorio-stack-manager-2
   cd factorio-stack-manager-2
   cp .env.example .env
   ```

2. Set these in the new `.env`. Each line is already there. Remove the `#` from the ones that start with
   one.

   ```bash
   ADMIN_PASSWORD=your-password
   FSM_CONTAINER_NAME=factorio-stack-manager-2
   WEB_PORT=34191
   FSM_DATA_DIR=/opt/factorio-stack-manager-2
   GAME_PORT_RANGE=34300-34399
   RCON_PORT_RANGE=27200-27299
   ```

3. Start it from that folder, then open `http://<host>:34191`:

   ```bash
   docker compose pull
   docker compose up -d
   ```

4. [Forward the second range of game ports](/get-started/connect/#forward-your-game-ports) on your router.

Update, stop or remove each FSM from its own folder.

## On Unraid

Add a second container from the same template. Change its name, **Appdata**, **Web UI Port (Host network)**,
**Game Port Range** and **RCON Port Range**. On Bridge, change **WebUI Port** instead of the Host one. Leave
**Data Dir** as it is. Then forward the second range of game ports.

## Good to know

- **Signing in to one may sign you out of the other.** Browsers share sign-ins between ports at the same
  address. Open one by IP and the other by host name, or give both the same `JWT_SECRET` so one sign-in works
  for both.
- **A server's port can move.** FSM can't see the ports of the other FSM's stopped servers. If the ranges
  overlap and a port is taken, the server gets a new one and players need the new address.
- **Give each its own server domain.** They can share a Cloudflare zone and token, but with the same server
  domain they would overwrite each other's DNS records.

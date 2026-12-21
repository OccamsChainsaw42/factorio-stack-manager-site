---
title: Environment variables
description: Every setting Factorio Stack Manager reads when it starts.
---

`ADMIN_PASSWORD` is the only one you must set. FSM reads these when it starts, so restart it after a change.

## How to set one

**With Docker Compose,** put it in `.env`, then run `docker compose up -d`. A few aren't passed on from
`.env`. Those are marked "compose file" below: add them under `environment:` in `docker-compose.yml`, as
`NAME: value`.

**On Unraid,** edit the container. Common ones have their own field. For any other, add a Variable with the
name as its key.

## Sign-in and web UI

| Variable | Default | What it does | Set in |
| --- | --- | --- | --- |
| `ADMIN_PASSWORD` | none | The web UI's password | `.env` |
| `JWT_SECRET` | made from the password | Signs sign-in cookies. A long random value of your own is safer (`openssl rand -hex 32`). Changing it signs everyone out | `.env` |
| `WEB_PORT` | `34190` | The web UI's port with Docker Compose | `.env` |
| `PORT` | `34190` on host networking, `8080` on a bridge | The web UI's port without Compose, such as on Unraid | Unraid |
| `LISTEN_HOST` | every address | The address the web UI listens on. `127.0.0.1` keeps it to this machine | compose file |
| `FORCE_SECURE_COOKIE` | `false` | `true` sends the sign-in cookie over HTTPS only. Set it if FSM is behind a TLS proxy | compose file |

## Game ports

| Variable | Default | What it does | Set in |
| --- | --- | --- | --- |
| `GAME_PORT_RANGE` | `34197-34297` | The UDP ports you [forwarded](/get-started/connect/#forward-your-game-ports) | `.env` |
| `RCON_PORT_RANGE` | `27015-27115` | Ports for the console, open only on the machine itself. Don't forward them | `.env` |

## Factorio servers

| Variable | Default | What it does | Set in |
| --- | --- | --- | --- |
| `STOP_SERVERS_ON_SHUTDOWN` | `false` | `true` stops your servers when FSM stops | `.env` |
| `SHUTDOWN_STOP_TIMEOUT_SECONDS` | `30` | How long each server gets to save when FSM stops it that way | compose file |
| `RESUME_SERVERS_ON_STARTUP` | `true` | Starts servers that should be running but aren't when FSM starts | `.env` |
| `PUID` and `PGID` | `845` | The user and group that own the server files | `.env` |
| `FACTORIO_IMAGE` | `factoriotools/factorio:stable` | Where Factorio comes from, on the first start only. After that, use **Factorio image repository** under **FSM Settings → Advanced** | `.env` |

## FSM itself

| Variable | Default | What it does | Set in |
| --- | --- | --- | --- |
| `FSM_TAG` | `latest` | The [FSM version](/reference/image-tags/) Compose runs | `.env` |
| `FSM_DATA_DIR` | `/opt/factorio-tools-manager` | The [data folder](/get-started/docker-compose/#the-data-folder) with Compose | `.env` |
| `FSM_CONTAINER_NAME` | `factorio-stack-manager` | The container's name with Compose. Change it for [a second FSM](/reference/multiple-fsms/) | `.env` |
| `LOG_LEVEL` | `info` | How much FSM writes to its container log: `error`, `warn`, `info` or `debug` | `.env` |
| `TELEMETRY_ENABLED` | `true` | `false` locks [usage statistics](/reference/usage-statistics/) off | `.env` |
| `UPDATE_CHECK_ENABLED` | `true` | `false` stops FSM asking GitHub for a newer version | compose file |

## Rarely needed

FSM works these out by itself, or Compose sets them. Change one only if you know you need to.

| Variable | Default | What it does | Set in |
| --- | --- | --- | --- |
| `DATA_DIR` | set for you | The data folder as FSM's container sees it | leave it |
| `DB_PATH` | `manager.db` in the data folder | FSM's database file | compose file |
| `HOST_SERVERS_DIR` | found by FSM | The path of the `servers` folder on the machine itself | compose file |
| `FTM_DATA_DIR` | none | The old name of `FSM_DATA_DIR`, which still works | `.env` |
| `FACTORIO_NETWORK` | `factorio-net` | The Docker network the servers use | compose file |
| `RCON_MODE` | `network` | How FSM reaches a server's console. `loopback` is for running FSM from source | compose file |
| `DOCKER_SOCKET` | `/var/run/docker.sock` | The Docker socket inside FSM's container | compose file |
| `SKIP_DB_BACKUP` | `false` | `true` upgrades the database without [copying it first](/reference/upgrading/#fsm-copies-its-database-first), so you may not be able to go back | compose file |
| `UPDATE_CHECK_REPO` | `BrennanWoodbury/factorio-stack-manager` | The GitHub repository checked for new versions | compose file |
| `APTABASE_HOST` and `APTABASE_APP_KEY` | FSM's own | Where usage statistics go | compose file |

Cloudflare DNS isn't set here. It's under **FSM Settings → DNS / Cloudflare**.

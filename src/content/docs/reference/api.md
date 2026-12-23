---
title: HTTP API
description: Use Factorio Stack Manager from scripts and agents with an API key.
---

Scripts and agents can check on your servers, read logs, and start, stop or restart servers, with an API
key.

## Make a key

1. Open **FSM Settings → API keys** and make a key. Give it a name and choose its access.
2. Copy the key. FSM shows it only once.

A key works for every server in this FSM. If you revoke it, it stops working right away.

## Use it

Send the key in the `Authorization` header. This lists your servers:

```sh
export FSM_URL=http://192.168.1.50:34190
export FSM_API_KEY=your-key

curl --fail-with-body -H "Authorization: Bearer $FSM_API_KEY" "$FSM_URL/api/servers"
```

Use a server's `id` from that list to restart it. This needs a key with write access:

```sh
curl --fail-with-body -X POST -H "Authorization: Bearer $FSM_API_KEY" \
  "$FSM_URL/api/servers/$SERVER_ID/restart"
```

:::caution
Over plain `http`, the key can be read by others on the network. Keep FSM on your own network, or put it
behind a TLS proxy.
:::

## What a key can use

Any key can read:

| Method | Path | What you get |
| --- | --- | --- |
| GET | `/api/servers` | every server |
| GET | `/api/servers/:id` | one server's details |
| GET | `/api/servers/:id/status` | its state and players now |
| GET | `/api/servers/:id/logs?tail=` | the last lines of its log: 200, or up to 2000 with `tail` |
| GET, HEAD | `/api/servers/:id/logs/active` | its whole log as plain text |
| GET | `/api/servers/:id/logs/download` | the same, as a file |
| GET | `/api/servers/:id/logs/stream` | its log, live (server-sent events) |
| GET | `/api/system/manager-logs` | FSM's log settings and older log files |
| GET, HEAD | `/api/system/manager-logs/active` | FSM's whole log as plain text |
| GET | `/api/system/manager-logs/download/:name` | one of FSM's log files |
| GET | `/api/system/manager-logs/stream` | FSM's log, live (server-sent events) |

A key with write access can also use:

| Method | Path | What it does |
| --- | --- | --- |
| POST | `/api/servers/:id/start` | starts a server |
| POST | `/api/servers/:id/stop` | stops it |
| POST | `/api/servers/:id/restart` | restarts it |
| PATCH | `/api/servers/:id` | changes its `name`, `description`, `maxPlayers` or `autoRestart` |
| PUT | `/api/system/manager-logs/debug` | turns FSM's debug logging on or off |

Everything else needs you to sign in to the web UI, such as console commands, and deleting servers or saves.
A server's **History** tab shows which key made a change.

This turns on debug logging for ten minutes:

```sh
curl --fail-with-body -X PUT -H "Authorization: Bearer $FSM_API_KEY" \
  -H 'Content-Type: application/json' -d '{"mode":"timed","duration":10,"unit":"minutes"}' \
  "$FSM_URL/api/system/manager-logs/debug"
```

## Errors

An error comes back as JSON:

```json
{ "error": { "code": "NOT_FOUND", "message": "…" } }
```

Go by the code in a script. The message is for people, and follows FSM's language. Some errors add `details`: when a
template's mod settings can't be read because mods are missing, `details.missingMods` lists their names.

| Status | Code | When |
| --- | --- | --- |
| 400 | `VALIDATION` | something in the request isn't valid |
| 401 | `UNAUTHENTICATED` | the key is wrong or revoked |
| 403 | `FORBIDDEN` | the key isn't allowed to do that |
| 404 | `NOT_FOUND` | there's no such server or route |
| 409 | `CONFLICT`, or a more exact code | the request clashes with how things are now, such as a name that's taken |
| 409 | `PORT_POOL_EXHAUSTED` | no game or RCON port is free in your ranges |
| 409 | `DUPLICATE_SUBDOMAIN` | another server uses that subdomain |
| 410 | `GONE` | the route was retired. The message says what to use |
| 502 | `DOCKER_ERROR` | Docker can't be reached, or refused |
| 502 | `CLOUDFLARE_ERROR` | Cloudflare refused a DNS change |
| 502 | `RCON_ERROR` | the server's console didn't answer |

[All API routes](/reference/api-routes/) lists what the web UI itself uses.

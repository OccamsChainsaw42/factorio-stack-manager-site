---
title: Install with Docker Compose
description: Install Factorio Stack Manager on a Linux machine with Docker Compose.
sidebar:
  label: Docker Compose
---

You need a Linux machine with Docker, the Compose plugin and Git.

## Before you start

Check that you have all three:

```bash
docker --version
docker compose version
git --version
```

- **No Docker:** follow [Docker's install guide](https://docs.docker.com/engine/install/) for your system. It
  includes Compose.
- **Docker, but no Compose:** if Docker came from Ubuntu's own packages, run `sudo apt install docker-compose-v2`.
  Otherwise, see [Docker's Compose guide](https://docs.docker.com/compose/install/linux/).
- **No Git:** on Ubuntu or Debian, run `sudo apt install git`.
- **"Permission denied" from Docker:** put `sudo` before the `docker` commands, or
  [let your user run Docker](https://docs.docker.com/engine/install/linux-postinstall/).

## Install

1. Get the files:

   ```bash
   git clone https://github.com/BrennanWoodbury/factorio-stack-manager.git
   cd factorio-stack-manager
   cp .env.example .env
   ```

2. Open `.env` and set `ADMIN_PASSWORD`. It's the only setting you must fill in.

3. Start it:

   ```bash
   docker compose pull
   docker compose up -d
   ```

4. Open `http://<host>:34190` and sign in with that password.

Next, [make your first server](/get-started/first-server/).

## The data folder

FSM keeps its database and every server's saves, mods and settings in `/opt/factorio-tools-manager`.
To use another folder, set `FSM_DATA_DIR` in `.env` before the first start. On Unraid, it's the container's
**Appdata** path.

## Update

```bash
docker compose pull
docker compose up -d
```

Your Factorio servers keep running while FSM restarts. In Portainer, redeploy the stack with
**Re-pull image** on. [Upgrading](/reference/upgrading/) covers rolling back, and [Image tags](/reference/image-tags/)
how to choose a version.

:::caution[Upgrading an older install?]
The web UI moved from port 8080 to 34190 unless `WEB_PORT` is set. Read
[Docker Compose now uses host networking](/reference/upgrading-to-2-4/#docker-compose-now-uses-host-networking)
first, above all if you use a reverse proxy.
:::

## Keep it safe

One password protects the web UI, and FSM has the Docker socket, which is as good as root on the
machine. Keep the web UI on your own network. If you put it behind a TLS reverse proxy, set
`FORCE_SECURE_COOKIE` to `true` under `environment:` in `docker-compose.yml`.

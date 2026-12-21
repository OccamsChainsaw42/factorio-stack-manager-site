---
title: Install on Unraid
description: Install Factorio Stack Manager on Unraid.
sidebar:
  label: Unraid
---

## Install

1. In Unraid, open **Apps** and search for **Factorio Stack Manager**, then choose **Install**.
2. Set **Admin Password**. Everything else has a working default.
3. If you'll forward game ports other than `34197-34297`, change **Game Port Range** to match.
4. Choose **Apply**, then open `http://<your Unraid IP>:34190` and sign in with that password.

If another app already uses port 34190, set **Web UI Port (Host network)** to a free one.

Next, [make your first server](/get-started/first-server/).

## Host or Bridge

New installs use Network Type **Host**, which lets servers show up in
[Browse LAN games](/get-started/connect/#show-up-in-browse-lan-games). An existing install on **Bridge**
keeps working, without LAN discovery.

## Your servers in the Docker tab

Each Factorio server appears in Unraid's Docker tab as its own container, without a template. Manage
them from FSM. They keep running while FSM updates, and if you remove FSM.

## Get help

Use the [Unraid support form](https://github.com/BrennanWoodbury/factorio-stack-manager/issues/new?template=unraid-support.yml)
on GitHub.

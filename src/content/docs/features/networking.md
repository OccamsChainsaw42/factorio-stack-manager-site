---
title: Networking
description: How players reach your servers, by name, by address or on your own network.
---

Steps: [Letting players connect](/get-started/connect/).

## One range of ports

You forward one range of UDP ports on your router, once. FSM gives each new server a port from that range.

- The default is `34197-34297`, which is room for 101 servers.
- FSM skips ports that something else is using.
- Players connect straight to the server. There's no proxy in between.

## Server names

With a domain on Cloudflare, each server gets a name, such as `friends.example.com`. Players don't type a
port.

![The DNS settings for example.com, with a preview of the records](../../../assets/dns-domain.png)

- FSM creates each server's DNS record, and removes it when you delete the server.
- **Test configuration** checks your settings without changing your DNS.
- **Sync DNS now** repairs the records, and lists what it fixed.
- **Publish this server in DNS** turns the name off for one server.
- Records are DNS only. FSM never turns on Cloudflare's proxy, which can't carry Factorio's traffic.
- It works with Factorio 1.1.67 and newer.

## Public IP

If your home IP changes, FSM updates your DNS.

- It checks every 5 minutes. Change that, or the service it asks, under **FSM Settings → Advanced**.
- Your public IP is in the top bar, and in the address of servers without a name.

## LAN discovery

Servers can show up in Factorio's **Browse LAN games** on your own network. Tick **LAN** under
**Config → Visibility**.

- FSM must be on the host's network. That's the default for Docker Compose and for new Unraid installs.
- It starts working the next time the server starts.
- FSM announces servers on your real network connections, not on Docker's, virtual machines' or VPN ones.
- It only sends, on UDP port 34196. Factorio on the same machine can still use **Browse LAN games**.

## Console port

The console uses a separate port that's open only on the machine itself. Players and the internet can't
reach it, and you don't forward it.

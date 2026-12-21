---
title: Troubleshooting
description: Fixes for common problems with Factorio Stack Manager.
---

## Friends can't join

Check these in order:

1. The server is running, and its address is the one shown on its card.
2. Your router forwards the [game ports](/get-started/connect/#forward-your-game-ports) as **UDP** to the
   right machine.
3. Your friend has the same Factorio version as the server, the same mods, and Space Age if the server uses
   it.
4. If you set a **Player whitelist**, your friend is on it.

Factorio older than 1.1.67 can't use a server's name. Players on it need the IP address and port.

## A name works for friends but not for you

`friends.example.com` works from outside, but times out on your own network. Joining by the machine's LAN
IP and port still works.

The name points at your router's public address, and many home routers won't send your own traffic back in
that way. This is called NAT loopback, or hairpinning. Try these, best first:

1. **Turn on NAT loopback in your router.** It may be called NAT reflection. Not every
   router has it.

2. **Add one entry to your own DNS server.** That could be Pi-hole, AdGuard Home or your router. Point the
   host record shown in **FSM Settings → DNS / Cloudflare**, such as `factorio-stack-manager.example.com`,
   at the machine's LAN IP. All your servers use that one record, so
   one entry fixes them all. Don't change it in Cloudflare.

3. **Edit the hosts file.** Do this on each computer that needs it. FSM has a script for
   [Linux and macOS](https://github.com/BrennanWoodbury/factorio-stack-manager/blob/main/scripts/add-host-entry.sh)
   and one for
   [Windows](https://github.com/BrennanWoodbury/factorio-stack-manager/blob/main/scripts/add-host-entry.ps1).
   Download it, read it, then run it with the host record and the LAN IP:

   ```bash
   sudo bash add-host-entry.sh factorio-stack-manager.example.com 192.168.1.50
   ```

   ```powershell
   # In PowerShell, run as administrator
   .\add-host-entry.ps1 -HostRecord factorio-stack-manager.example.com -LanIp 192.168.1.50
   ```

   Run it again if the LAN IP changes.

## The web UI is gone after an update

It may have moved from port 8080 to 34190. See
[Docker Compose now uses host networking](/reference/upgrading-to-2-4/#docker-compose-now-uses-host-networking).

## The console says ENOTFOUND

The server plays fine, but its console and player list don't work. FSM isn't on the servers' Docker
network. Restart FSM, which joins that network when it starts.

## FSM won't start

Read its container log. On Unraid, choose **Logs** on the container. Otherwise, run:

```bash
docker logs --tail 50 factorio-stack-manager
```

If the container is gone, look in `logs/startup-failure.log` in FSM's
[data folder](/get-started/docker-compose/#the-data-folder). FSM keeps the reason for a failed start there until it
next starts properly.

If it says the database needs a newer build, see
[If FSM won't start after rolling back](/reference/upgrading/#if-fsm-wont-start-after-rolling-back).

## Still stuck?

[Open an issue on GitHub](https://github.com/BrennanWoodbury/factorio-stack-manager/issues/new/choose).
Include your FSM version and what the log says, without passwords or tokens.

---
title: Letting players connect
description: Forward your game ports, give servers names with Cloudflare DNS, and show them in Browse LAN games.
---

## Forward your game ports

Players outside your network reach your servers through one range of ports on your router. You set it
up once, and FSM gives each new server a port from that range.

In your router's port forwarding, add:

| Setting | Value |
| --- | --- |
| Protocol | **UDP** |
| External ports | `34197-34297`, or your own `GAME_PORT_RANGE` |
| Internal IP | the LAN IP of the machine running FSM |
| Internal ports | the same range as the external ports |

Don't forward the RCON range (`27015-27115`).

Players can now join with **Connect to address** in Factorio, using the **Address** each server shows
in FSM. On your own network, they may need the machine's LAN IP instead.

## Give servers names

With a domain on Cloudflare, players type a name such as `friends.example.com` and need no port. This
is optional.

![A server's card, with friends.example.com to copy and send to players](../../../assets/server-card.png)

1. In Cloudflare, go to **My Profile → API Tokens → Create Token → Custom token**. Give it the
   permission `Zone` → `DNS` → `Edit`, and limit **Zone Resources** to your domain.
2. Copy the **Zone ID** from your domain's overview page. It isn't the Account ID.
3. In FSM, open **FSM Settings → DNS / Cloudflare** and enter your server domain, Zone ID and token.
4. Choose **Test configuration**. This doesn't change your DNS.
5. When it passes, turn on **Manage DNS with Cloudflare** and choose **Save changes**.

FSM now keeps a record for each server and updates your home IP when it changes.

![The DNS settings for example.com, with a preview of the records](../../../assets/dns-domain.png)

### How a name finds a port

Factorio looks up an SRV record for the name you type. The record holds a host name and a port:

```
_factorio._udp.friends.example.com   SRV   0 0 34197   factorio-stack-manager.example.com
```

Every server has its own SRV record, and they all point at one shared host record that holds your
public IP. The game connects straight to your machine, so there's no proxy in between.

## Show up in Browse LAN games

Tick **LAN** under a server's **Config → Visibility**, then restart the server. Others on your network
then see it under **Browse LAN games**.

FSM must be on the host's network for this. That's the default for new Unraid installs and for Docker
Compose.

## If a name works for friends but not for you

Many home routers can't send your own traffic back in through your public address. Troubleshooting has
[three fixes](/reference/troubleshooting/#cant-connect-by-domain-name-from-the-same-network-as-the-host).

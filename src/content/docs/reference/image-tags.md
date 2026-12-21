---
title: Image tags
description: What latest, edge, dev, scratch and the version numbers mean, and which to use.
---

A tag picks which version of FSM you run. Use `latest` unless you have a reason not to.

## Releases

| Tag | Moves when | Use it if |
| --- | --- | --- |
| `latest` | a version is released | you want each release as it comes out |
| `2` | a 2.x version is released | you want new features, but not the next major version |
| `2.4` | a 2.4.x version is released | you only want fixes |
| `2.4.0` | never | you want to stay on one exact version |

## Test builds

| Tag | Moves when | What's in it |
| --- | --- | --- |
| `edge` | a change is merged into FSM's `main` branch | work that's in the newest release, or ready for the next one |
| `dev` | a change to the `development` branch passes its checks | changes being tested together before they go to `main` |
| `scratch` | a change to the `scratch-pad` branch passes its checks | the newest work, which changes most and breaks most |
| `main-<commit>` | never | the `edge` build of one commit |

:::caution
Don't use test builds for servers you care about. They haven't been tested for release, and going back to
a release can mean [restoring an older database](/reference/upgrading/#if-fsm-wont-start-after-rolling-back).
To try one safely, run it as [a second FSM](/reference/multiple-fsms/).
:::

## Change your tag

**FSM Settings** shows the version and tag you're running.

**With Docker Compose,** set `FSM_TAG` in `.env`, then run:

```bash
docker compose up -d --pull always
```

**On Unraid,** edit the container, change the end of **Repository**, such as
`brennanwoodbury/factorio-stack-manager:2.4`, and choose **Apply**.

Going to an older version? Read [Roll back](/reference/upgrading/#roll-back) first.

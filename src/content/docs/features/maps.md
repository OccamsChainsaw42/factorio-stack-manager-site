---
title: Maps and world generation
description: Preview maps, change what they're made of, and reuse map settings.
---

These settings decide what a new world looks like. They only apply when a world is made, so you set them
while making a server or on a template. To look at a world that's already being played, see
[World map](/features/world/).

## Map previews

FSM draws the map of each planet before you make the world.

![The World step, with map previews of Nauvis, Vulcanus, Gleba, Fulgora and Aquilo](../../../assets/custom-world.png)

- Change a setting or the seed, and the maps are drawn again.
- Click a map to enlarge it.
- **Preview size** sets how much of the map you see. Larger maps take longer.
- Leave the seed blank for a random one, or copy the seed of a map you like.
- On a slow machine, turn off **Refresh world previews automatically** under
  **FSM Settings → Advanced**. Maps are then drawn when you choose **Refresh**. This is already off on
  arm64, such as a Raspberry Pi.

## Modded planets

With a modded template, FSM loads its mods in Factorio first. The maps then show what the mods change, and
any planets they add.

- Sliders for things the mods add, such as new ores, appear too.
- FSM marks this as **Experimental**. Some sets of mods won't draw.
- The mods must finish downloading first.

## Map settings

![Sliders for ore, terrain and enemies](../../../assets/map-sliders.png)

- **Resources & terrain:** how often each resource appears, how big the patches are and how rich.
- How much water and how many cliffs there are.
- How many enemy bases there are, how fast enemies evolve and expand, and how far away they start.
- How fast pollution spreads and how much it takes to cause an attack.
- **Peaceful mode:** enemies don't attack unless provoked.

You can set every resource at once, or reset one section or everything.

## World Gen Presets

A preset is a saved set of map settings. Each template has its own presets, next to Factorio's.

![A template's World Gen Presets, with Factorio's own listed first](../../../assets/world-gen-presets.png)

- Factorio's presets, such as **Death world**, **Rail world** and **Ribbon world**, are built in. Clone one
  to change it.
- **Make default** chooses the preset new servers start with.
- A preset can keep a seed, so every server made from it gets the same map.
- If the template's mods change after you set a seed, FSM warns you that the map may be different.
- Presets can be exported to a file and imported into another template.

## Map exchange strings

A map exchange string is Factorio's way to share map settings.

- Paste one, and FSM turns it into settings you can preview and change.
- FSM can also read one from a save, to make a new world with the same settings and seed. The save itself
  isn't used or kept.

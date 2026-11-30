---
name: update-figma-map
description: Refresh docs/figma-map.md from the CBS Figma file so screen names resolve to current node ids. Use when a screen is missing from the map, a node id no longer works, the designer added screens or a new section, or the user asks to rescan or update the Figma map.
---

# Update the Figma map

Figma calls are limited, so scan as little as possible.

## Steps

1. Call `get_metadata` with `fileKey` `lSBnfQZN7HaE8JI0YAiUXp` and no `nodeId` to list the pages. Only `finalDesign` (`177:1673`) is used.
2. If only one module changed, call `get_metadata` on that section node (`2815:7440` Customers, `3034:11963` Organization structure). If a new section may exist, call it on `177:1673`; the result is very large and is saved to a file, so parse it with a script instead of reading it.
3. From the result, take the direct children of each section: `id`, `name`, `width`, `height`. For frames with generated names (`Frame 1321315898`, `Component 148`), read their first text nodes to label them (menu, dialog, card).
4. Diff against `docs/figma-map.md`: new frames, removed frames, renamed frames, changed ids.
5. Update the map, keeping its structure (one table per group, variants marked as such) and the capture date at the top. Keep any note that records which variant is approved.
6. Run `npx prettier --write docs/figma-map.md`.

## Report

List what was added, removed and renamed, and which already-implemented screens are affected by a removed or changed id.

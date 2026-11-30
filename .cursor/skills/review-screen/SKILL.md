---
name: review-screen
description: Compare an implemented CBS Web screen against its current Figma frame and the Drive analysis, and report the differences without changing code. Use when the user asks to review, audit, check or compare a screen with the design, or asks what changed in Figma.
---

# Review a screen against the design

Arguments: the screen name. This skill reports; it does not edit code unless the user asks for the fixes afterwards.

## Steps

1. Find the frame in `docs/figma-map.md` and the screen's code (route in `AppRoutes` → `page.tsx` → feature component).
2. Fetch the frame fresh with `get_design_context` (`fileKey` `lSBnfQZN7HaE8JI0YAiUXp`). If the call is rate-limited or denied, stop and say so.
3. Open the running screen in the browser under `/ar/` at 1920 wide and take a screenshot. If the screen cannot be reached (dev server down, behind login), fall back to reading the code and say the review is code-only.
4. Compare, area by area: layout and order, spacing, sizes, colors, typography, radius and borders, icons, text, states, RTL order. Then check `/en/`.
5. If the screen has a form or actions, read the module's analysis and validation sheet from Drive and check the fields, required flags, lengths, read-only fields, statuses and allowed actions against the code.
6. Check the code against the project rules: tokens instead of hex values, logical direction classes, no hardcoded text, shared components reused.

## Report

A table, most visible difference first:

| Area | In Figma / analysis | In the code | Where (`file:line`) | Severity |
| ---- | ------------------- | ----------- | ------------------- | -------- |

Severity: **high** (wrong or missing field, action or rule; broken layout), **medium** (visible spacing, size, color or text difference), **low** (minor polish).

Then state what was not checked and why, and ask whether to apply the fixes.

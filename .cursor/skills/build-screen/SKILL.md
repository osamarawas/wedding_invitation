---
name: build-screen
description: Build or change a screen, dialog or component of CBS Web from its Figma frame and the Drive system analysis. Use whenever the user asks to implement, create, add, update or sync any UI in this project, even when they give only the screen name and no Figma link.
---

# Build a screen

Arguments: the screen name (Arabic or English), optionally the scope (one tab, one dialog, one step).

Follow the stages in order. Do not skip one; say so if a stage cannot be completed.

Before starting, check two things:

- The request spans more than one screen → use `plan-feature` instead and build one screen per task.
- The request is a direct tweak (exact change and value, one existing component, nothing new added; conditions in `.cursor/rules/ui.mdc`) → apply it directly, skip stages 2 to 5, and say the design was not consulted.

## 1. Scope

- Work out the module (Customers / Organization structure) and the kind of work: new screen, change to an existing screen, shared component, fix.
- Find the frame in `docs/figma-map.md`. If two frames share the name and nothing marks one as approved, ask which one before going further.
- If the frame is not in the map, run `get_metadata` on the **section** node (`2815:7440` or `3034:11963`), never on the page, find it, and add it to the map.

## 2. Analysis (skip only for purely visual changes)

- List the module's Drive folder with `parentId = '<folderId>'` (ids in `docs/ANALYSIS.md`).
- Read the analysis document, then the validation sheet, then Data & Matrix or lookup files that the screen needs.
- Write a short spec in the conversation: entity and operation; fields with type, required, length, constraint and option source; fields that are read-only in edit mode; dependencies between fields; statuses and the actions each allows; conditions that block the operation; anything the analysis marks as deferred.

## 3. Design

- Load the figma-design-to-code guidance, then call `get_design_context` on the single frame with `fileKey` `lSBnfQZN7HaE8JI0YAiUXp`. Fetch dialogs and menus as their own frames only if the task covers them.
- Look at the screenshot. Treat the returned code as a description of the design, not as code to paste.
- If the call is rate-limited or denied, stop and tell the user. Do not continue from memory.

## 4. Reconcile

Compare the spec with the frame. List every field or action that is in one and not in the other. This does not stop the work: a field or action that is only in Figma is not implemented, one that is only in the analysis is implemented in the style of the nearest existing pattern, and both are listed in the report. Stop and ask only for the cases under "Stop and ask" in `.cursor/rules/project.mdc` (a whole screen or dialog with no frame, analysis files that contradict each other). Where the analysis and the design disagree on content (required, allowed values), the analysis wins and the difference is reported.

## 5. Plan the pieces

Break the frame down into existing components using `docs/CATALOG.md` and the mapping in `docs/FIGMA.md` section 4.3. Name what is reused, what gets a new variant, and what is new.

## 6. Implement

In the order from `README.md` section 6, following the layer rules in `.cursor/rules/00`–`13`:

1. Route in `AppRoutes` (permission `id` only if the backend provided it).
2. `API_ENDPOINTS` and `QUERY_KEYS`.
3. Enums and types → service → queries / mutations.
4. Translations in `ar` and `en`, registered in both `index.ts` files.
5. Helpers (guards, field locks) for the rules in the spec, with their tests.
6. Form config + Zod schema factory, built from the spec.
7. Feature hooks: provider, controller, abilities and actions, filters, lookups.
8. Components in `src/features/<name>/components/`, the feature barrel (`index.ts`), then the thin `page.tsx`.
9. Navbar entry if this is a new screen.

Use tokens from `src/globals.css`, logical properties for direction, and no hardcoded text.

## 7. Match against the design

- Start the app (`pnpm dev --port 8050`) and open the screen under `/ar/`.
- Compare with the Figma screenshot using the checklist in `docs/FIGMA.md` section 6. Fix what differs.
- Open the same screen under `/en/` and confirm the layout mirrors without breaking.
- If the screen is behind login and no session is available, say that the visual check could not be done. Do not claim it matches.

## 8. Verify

Run `pnpm lint`, `pnpm type-check` and `pnpm build`. Fix what they report.

Then sync the catalog: if anything under `src/shared/`, `src/core/` or `core/` was added, renamed, changed or removed, update its row in `docs/CATALOG.md` (see `.cursor/rules/catalog-sync.mdc`), and add a new shared component to the Showcase page.

## 9. Report

- What was built, with the files.
- What was not built and why (missing API contract, missing permission id, deferred in the analysis).
- Every mismatch found between the design and the analysis, and how it was resolved.
- Any assumption that needs confirming.
- Which `docs/CATALOG.md` rows were added, changed or removed, or that no shared item changed.
- Whether the browser comparison was done, and what still differs.

Do not commit unless asked.

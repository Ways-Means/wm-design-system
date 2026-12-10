# Proposal

## Why

The Figma file has the tokens (variables, effect styles, seven documentation pages) but no components. Designing a screen in Figma today means drawing controls by hand, which drifts from what `@ways-means/ui` actually renders, and nothing tells a designer which variants exist. With the components settled in the package, they can be drawn once from the code and kept matching it, and apps can design screens in Figma from the real parts.

## What Changes

- **Figma text styles:** each type size (`size.text.xs` … `3xl`) in the weights the components use (Inter Regular, Medium and Semibold; JetBrains Mono Regular and Medium), with the size bound to its variable.
- **Figma Icons page:** the ten lucide icons the components use (arrow down/up, check, chevron down/right, chevrons up-down, dot, grip vertical, search, x), as components.
- **Figma component pages**, one per family: Buttons & toggles, Form controls, Content, Feedback, Overlays, Menus, Table & cells, Layout. All 36 component files are drawn as component sets with auto layout:
  - Every prop in `variants.json` becomes a variant property with the same name and values (Button's `variant`: default, primary, destructive, ghost, link; `size`: md, sm, xs, icon, icon-sm).
  - A `state` property (default, hover, focus, disabled) is added where the code has those states.
  - Every fill, stroke, radius, gap and text is bound to a variable or a text style.
  - Light and Dark come from the Means collection's modes.
  - Compound components (Dialog, the menus, Command, Table, Panel, Page, Card …) are their parts plus a composed example.
- **Published as a library:** the file is published, with `space/*` published too (scoped to gap), so apps can design their screens in their own Figma files from the components. The file holds no app's screens.
- **`@ways-means/ui/variants.json`:** the ui build writes, for each exported component, its visual props (the cva props and its own typed unions and booleans, such as the menu items' `variant` or `bordered`), with their values and defaults, read from the sources with the type checker. A test fails if any `cva()` prop isn't in it.
- **Kept in step on each release:** the release steps compare every Figma component set's properties with `variants.json` through the Figma MCP, and differences are fixed before the Changelog line is written.

## Capabilities

### New Capabilities

### Modified Capabilities
- `figma`: text styles, the Icons page, component pages, the published library, and the release comparison with `variants.json`.
- `components`: the variant manifest (`variants.json`) the ui build publishes.

## Impact

- **Consumers:**
  - **Figma:** most of the change; new pages, styles and components, with no change to variables.
  - **Apps:** nothing changes in code. They can design screens in their own Figma files from the published library, and can read `variants.json`.
  - **Storybook:** unchanged; it is the reference each Figma component is checked against.
  - **statusboard, ways-means.co:** unaffected.
- **Visible values:** none change. No token is added, renamed or removed.
- **Versions:**
  - `@ways-means/ui`: 0.19.0 → 0.20.0 (minor, for the new published file).
  - `@ways-means/tokens`: unchanged.
- **Code:** `packages/ui/build-variants.mjs` (new), `packages/ui/package.json` (build, exports, version), `packages/ui/test/variants.test.ts` (new), and README → Releasing.
- **Not in this change:** Code Connect, which waits until the file is in a Ways & Means organisation team.

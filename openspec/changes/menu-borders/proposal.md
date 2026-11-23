# Proposal

## Why

Menus and popovers sit on `color.popover` with `shadow.popover` and no edge. In The Means' dark appearance the popover surface and the card or table behind it are close in value, and the shadow barely shows on a dark ground, so an open menu can run into what it covers. The menus The Means drew by hand had a hairline edge. It was noticed while moving The Means' budget line and row menus onto ContextMenu and DropdownMenu (the-means#29, #30).

Whether a menu needs an edge depends on what it opens over, so the edge is a choice for the app, not a fixed part of the look.

## What Changes

- **A new `bordered` prop:** a boolean on DropdownMenuContent, ContextMenuContent, MenubarContent, their SubContents, PopoverContent and Combobox.
  - When true, the surface gets a 1px edge in `color.border`, the role for hairline rules and outlines.
  - It defaults to false, so nothing looks different until an app asks for it.
- **Nothing else changes:** background, shadow, radius, padding and item spacing stay as they are, with or without the edge.
- **Not given the prop:** Dialog, AlertDialog and Tooltip. A dialog sits over the `color.overlay` backdrop, which already separates it, and a tooltip is a small label.
- **Versions:**
  - `@ways-means/ui` goes 0.3.1 → 0.4.0. A new prop is a minor bump under the release rules in `README.md`. It isn't breaking: existing uses look the same.
  - There are no token changes, so `@ways-means/tokens` stays at 0.7.0.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `components`: the "Components in this version" requirement gains the menus' and Popover's optional `bordered` edge.

## Impact

- **Consumers:**
  - **The Means:** nothing changes on its own. It sets `bordered` where a menu opens over its tables: `RowMenu` (row and line menus) and the formula cell's menu, and the Fields panel if wanted. That happens in its own PR, when it pins 0.4.0.
  - **Storybook:** each of these components gets a Bordered story.
  - **Statusboard and ways-means.co:** they don't use `@ways-means/ui` yet.
  - **Figma:** it has no component pages yet (phase F), so there's nothing to re-push.
- **Visible values:** none by default. With `bordered`, a 1px `color.border` edge appears. No token value changes.
- **Code:**
  - `packages/ui/src/lib/menu.ts` (the shared surface)
  - the Content and SubContent components in `dropdown-menu.tsx`, `context-menu.tsx` and `menubar.tsx`
  - `popover.tsx` and `combobox.tsx`
  - their stories, `packages/ui/package.json` and `package-lock.json`

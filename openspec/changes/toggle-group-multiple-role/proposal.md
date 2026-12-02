# Proposal

## Why

Radix gives a `type="multiple"` ToggleGroup `role="toolbar"` (a `single` one gets `radiogroup`), and our ToggleGroup passes that through. So a two-item B/I group is announced as a toolbar, while the same group inside a `Toolbar` is a `group`, because ToolbarToggleGroup already forces that. It showed up in The Means' letterhead tools (the-means#45), where B/I is a toolbar and the alignment group beside it is a radio group. Issue: wm-design-system#22.

A `toolbar` role tells a screen reader user to expect a row of tools with more to come, which a group of two or three toggles isn't. The docs already describe the group's items as "read as pressed" and say nothing about a toolbar.

## What Changes

- **A `multiple` ToggleGroup is `role="group"`.** Its items still report `aria-pressed`, and it stays one Tab stop with the arrow keys inside. A `single` group stays a `radiogroup`.
- An app can still pass its own `role`.
- **Versions:** `@ways-means/ui` 0.6.0 → 0.6.1. It changes what assistive technology hears, not the props or the look, so it's a patch under the release rules in `README.md`. No token changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `components`: "Accessible by default" says a `multiple` ToggleGroup is a `group`, with a scenario.

## Impact

- `packages/ui/src/components/toggle-group.tsx`, its story test, and the ToggleGroup MDX page.
- The Means: pinning 0.6.1 changes the letterhead B/I group's role (the-means#46 does the pin).

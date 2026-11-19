# Design

## Context

See proposal.md. Every theme takes the layers from The Means' files, so one
value changes in `themes/means/light.json` and `dark.json`.

## Goals / Non-Goals

**Goals:** overlays nested in a dialog are above it, with one value changed.

**Non-Goals:** renumbering the other layers; changing components.

## Decisions

**Raise `z.popover` to 55 rather than lowering `z.modal`.** The Means' old
windows sit at z-index 50 and its old field editor at 60. With popover at 55,
package menus open above old windows as well as new dialogs, and dialogs keep
their value. Alternative: all overlays on one layer, the later portal on top
(shadcn's way). Rejected: it changes the components spec's layers and relies
on mount order.

**Check it where it broke.** The Dialog "A menu inside" story asserts the
menu item is what `elementFromPoint` finds at its own position. The token
test already requires the order; it is updated to the new one.

## Risks / Trade-offs

- [A toast and an open menu overlap] → Toast stays highest (60), as before.

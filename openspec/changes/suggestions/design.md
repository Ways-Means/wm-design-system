# Design

## Context

Cell's suggestions, measured in means light: a list 2px under the input, `min-width: max(input, 280px)`, `max-width: 460px`, `max-height: 320px`, 5px padding, `surface` on a `rule` border, 10px radius, `0 8px 28px rgba(0,0,0,.22)`. Rows are a two-column grid (64px value, then the label), 5px × 9px, 6px radius, with the detail under the label at 11px, 70% opacity. The highlighted or hovered row is `accent-fill` with `on-accent`. Cell decides what to offer (`suggest(text)`), when (`suggestAtOnce` on a click), and what picking does (`onPick`). It also handles its own spreadsheet keys: arrows between cells when not editing, Enter to open, confirm and move down, Escape to put back, and ⌘⇧C.

`LineCombo` ranks a petty cash envelope's budget lines by number, then description, then section, shows at most 40, and picks one by id.

## Decisions

**A hook and a list, not a field.** Cell's input has behaviour no shared field could carry. `useSuggestions` gives the ARIA wiring, a key handler the app calls first, and the list's props. The app keeps its input, its filtering and what picking means. A whole `Autocomplete` field could come later if a second app wants one. `LineCombo` is the package's Input plus the hook.

**The list is a Popover anchored to the field.** Radix Popover with `PopoverAnchor` on the input, non-modal, with its open and close focus moves turned off. That gives the portal, `z.popover` above dialogs, collision flipping and following on scroll, the same as every other overlay. The list's own role is `listbox`, and each choice is an `option` with an id the input points at through `aria-activedescendant`.

**Focus never leaves the field.** Choices are picked with the pointer down prevented, so the field doesn't blur and a Cell doesn't take the click for leaving. That's the exception added to the overlay rule. Escape is the list's first: with the list open, it closes the list (the topmost overlay, as the rule says), and the field's own Escape comes on the next press.

**The look follows Command.** A highlighted choice is `accent` with `accent-foreground`, as in Combobox and the menus, rather than The Means' solid fill. One look for "the choice you'd get" across the package. Rows keep Cell's grid: value in `font.mono` at `size.text.sm`, label, and detail in `size.text.xs` `muted-foreground` under the label. A `named` row is one column with the value at weight 600.

**Highlight on hover too.** Moving the pointer over a choice highlights it, so the pointer and the keyboard share one highlight, as Command does.

## Risks / Trade-offs

- **Escape takes two presses to put back a cell while its list is open.** → It matches the rule that Escape closes only the topmost layer, and the list closing is visible feedback. The list is often open while typing, so it'll be noticed, and it's called out in The Means' PR.
- **The highlight is softer** than The Means' solid fill. → It's the package's one look, and it shows on both themes. Screenshots in the PR.

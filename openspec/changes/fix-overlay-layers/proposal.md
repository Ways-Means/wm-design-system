# Proposal

## Why

A menu, popover, tooltip or combobox opened inside a Dialog draws behind
it: `z.popover` (40) is below `z.modal` (50), so the dialog's backdrop and
window cover the menu. It can still be used from the keyboard, which is why
the overlay stories passed, but it is dimmed and can't be clicked. Found
while moving The Means' FieldEditor onto Popover (the-means#9): it would
open behind any dialog, including the template windows once they are
dialogs.

The order in the tokens spec is wrong for nesting. Anything that floats out
of a dialog must sit above it; the reverse never happens, because opening a
dialog from a menu closes the menu.

## What Changes

- `z.popover` goes from 40 to 55: above `z.modal` (50), below `z.toast`
  (60). The layers become `sticky < dock < modal < popover < toast`.
- The Dialog story with a menu inside also checks that the menu is the
  topmost thing at its own position, so a regression fails the story tests.
- Figma's `z/popover` variable is pushed.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `tokens/roles`: the order of the layers.
- `components`: overlay behaviour says an overlay opened inside a modal
  draws above it.

## Impact

- **Consumers:**
  - **The Means:** menus and popovers move above its hand-built windows
    (z-index 50) too, which is right. Its 25 old variables are unchanged.
    It picks this up with tokens 0.7.0.
  - **`@ways-means/ui`:** no code change; components already use
    `z.popover` and `z.modal`. No new version.
  - **Storybook:** the shape page shows the new order.
  - **Figma:** `z/popover` is 55 in every theme.
  - **statusboard, ways-means.co:** none use the layers yet.
- **Visible values:** `z.popover` 40 → 55 in every theme.
- **Version:** `@ways-means/tokens` 0.6.0 → 0.7.0 (minor: a changed value).

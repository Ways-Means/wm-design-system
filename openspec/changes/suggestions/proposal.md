# Proposal

## Why

The Means offers choices under a field as you type in it, in two hand-built ways:

- **Cell's suggestions** (`Cell.tsx`, used by Costs, Cover, Orders, Overages, Vendors and PoCell): a `ul role="listbox"` portalled to the body at `position: fixed`, styled by `.cell-offers`.
  - It isn't connected to its input: the input has no `role="combobox"`, `aria-expanded` or `aria-activedescendant`, so a screen reader doesn't hear the choices.
  - It's placed once from the input's rectangle. It doesn't flip at the bottom of the window or follow a scroll.
  - At z-index 50, it draws under a Dialog. That's why the order window and the two PageTemplates windows are still hand-built: #3 says they wait on this.
- **`LineCombo`** (Petty cash and an envelope's page): a second copy of the same idea, with its own list and its own keyboard code.

The package's Combobox doesn't fit either. It's a trigger that opens a separate search field, while here you type in the field itself, and a Cell has to keep its spreadsheet keys.

## What Changes

- **`useSuggestions({ items, open, onPick })`:** for an input the app owns.
  - It returns the input's ARIA props: `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded`, `aria-controls` and `aria-activedescendant`.
  - It returns `onKeyDown(e)`, which handles ArrowDown and ArrowUp (through the list, wrapping), Enter on a highlighted choice, and Escape, and says whether it did. The app calls it first and keeps its own keys for everything else.
  - It returns the props for a `SuggestionList`.
  - Nothing is highlighted until an arrow key is pressed, so Enter keeps what was typed unless a choice was made, as in Cell today.
- **`SuggestionList`:** the list, anchored under the input.
  - It's on a Popover: portalled, on `z.popover`, so it draws above a Dialog, and it flips above the field when there's no room below.
  - Focus stays in the field. It has `popover` colours, a `border`, the popover shadow and the panel radius, and it's at least as wide as the field (and 280px), at most 460px wide and 320px tall, scrolling.
  - Each choice shows `value` (the mono face, a line number say), `label` and an optional `detail` (small, muted). A `named` choice puts its value in the reading face on a line of its own, as Cell does.
  - The highlighted choice is `accent` with `accent-foreground`, as Command and the menus are.
  - Pointing at a choice and clicking picks it without taking focus from the field.
- **Overlay behaviour:** the rule that focus moves into an opened overlay gets an exception for a suggestion list, whose field keeps focus.
- **Storybook:** a Suggestions page with a field that offers budget lines, and one inside a Dialog, with play tests and its docs.

## Capabilities

### Modified Capabilities

- `components`: a new Suggestions requirement, and the overlay focus rule's exception.

## Impact

- **Consumers:**
  - **The Means**, in its own PR:
    - Cell's suggestions move to `useSuggestions` and `SuggestionList`
    - `LineCombo` becomes the package's Input with them
    - `.cell-offers`, `.line-combo` and `.payroll-order .cell-offers` go
  - Then, separately: Cell's own look (#3's restyle), and the order and PageTemplates windows as Dialogs.
  - **Storybook:** a new page.
  - **Figma, statusboard and ways-means.co:** none.
- **Visible values:** none for existing uses of the package. In The Means:
  - the highlighted choice becomes the `accent` wash with `accent-foreground`, instead of a solid accent fill with white text
  - the list takes the tokens' border, radius and shadow
  - it flips above the field near the bottom of the window
  - Escape with the list open closes the list first, and a second Escape puts back what the cell had. Today one Escape does both.

  Screen readers hear the choices and which one is highlighted.
- **Version:** `@ways-means/ui` 0.15.0 → 0.16.0, a minor bump for new exports. `@ways-means/tokens` is unchanged.

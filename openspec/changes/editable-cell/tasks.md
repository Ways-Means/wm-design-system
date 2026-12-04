# Tasks

## 1. Component

- [ ] 1.1 `EditableCell` (from The Means' `Cell.tsx` after #87): props `value`, `onCommit`, `label`, `className`, `numeric`, `bare`, `placeholder`, `title`, `size`, `type` (`text` | `date`), `list`, `autoFocus`, `formula`, `exact`, `suggest`, `suggestAtOnce`, `onArrow`. The look (`look()`), the state attributes, the keyboard, clipboard, ContextMenu and SuggestionList as they are. Export it, its props type and `navigate`.
- [ ] 1.2 `navigate(from, key)`: `[data-nav]` within the nearest `[data-nav-scope]`, or else the table; row-wise left and right, nearest-in-the-next-row up and down; returns whether it used the key.
- [ ] 1.3 Type tests. Verify the type check and the rules tests.

## 2. Storybook

- [ ] 2.1 An EditableCell page with a small sheet of cells (text, figures, a formula, a date, one with suggestions) and play tests in means light and dark, with a11y:
  - landing selects, and typing replaces
  - Enter opens, and an open cell's arrows move the caret, not the cell
  - Enter keeps and moves down, Shift+Enter up
  - Escape puts back
  - blur keeps
  - arrows move between chosen cells
  - a formula shows its value and opens as the formula
  - copy on a chosen formula cell gives the formula
  - pasting onto a chosen cell commits
  - `data-editing` is present only while open
  - `onArrow` replaces the default

  Add its docs.

## 3. Release

- [ ] 3.1 Bump `packages/ui` to 0.17.0 and the README's install line. Verify `openspec validate editable-cell --strict`, `npm test`, the Storybook build and the story tests. Open a pull request. After the merge, confirm 0.17.0 is published.

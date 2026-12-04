# Tasks

## 1. Hooks and components

- [x] 1.1 `useColumnWidths({ storageKey, usual })` → `{ tableProps, colgroup, handle }`, ported from The Means' `useColumns` (proportions, the table's least width, 28px least column, 8px step, Enter and double-click restore, kept on commit, a stored value of the wrong length ignored). Export it and its types.
- [x] 1.2 `useRowDrag(onMove)` → `{ rowProps, handle }`, ported from `useRowDrag`. The handle is a button with a grip icon, named "Move <label>", and ArrowUp/ArrowDown move the row and focus its handle at the new place. `data-wm-dragging` on `<html>` while dragging, with the cursor and no-selection rule in `styles.css`.
- [x] 1.3 `useSelectionSum(container, { figures, also })` and `SelectionSum` (`sum`, `format`), ported from `SelectionSum.tsx`. A chosen cell has `data-sum` and the `accent` wash. TableCell `numeric` sets `data-numeric`.
- [x] 1.4 Type tests and unit tests for the figure parsing. Verify the type check and the rules tests.

## 2. Storybook

- [x] 2.1 A TableTools page (the rules test wants a page per component file), with a story for each and a play test, in means light and dark with a11y:
  - **Column widths:** dragging and the arrow keys move an edge, the next column gives the difference, nothing goes under 28px, Enter restores, and the widths survive a remount
  - **Rows that move:** dragging one row onto another calls `onMove`, ArrowDown on a handle moves the row and focus follows
  - **Sum of chosen figures:** ⌘-click two figures to show the sum and count, Shift-click a run, Escape clears, and a percentage isn't counted

  Add its docs page.

## 3. Release

- [ ] 3.1 Bump `packages/ui` to 0.15.0 and the README's install line. Verify `openspec validate table-tools --strict`, `npm test`, the Storybook build and the story tests. Open a pull request. After the merge, confirm 0.15.0 is published.

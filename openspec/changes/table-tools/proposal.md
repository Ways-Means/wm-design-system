# Proposal

## Why

Besides Table's parts, The Means' tables share three pieces of behaviour that are written in the app:

- **`useColumns`** (`Columns.tsx`): columns that share out the table's width in set proportions, with a handle at each heading's right edge to make a column wider or narrower. The widths are kept in the browser. Used by Fringes, Globals, Rates and an overage's items.
- **`useRowDrag`** (`RowTools.tsx`): rows dragged into another order by a ⠿ handle, with a line where they'll land. Used by Fringes, Globals and an overage's items. The handle can't be reached from the keyboard.
- **`useSelectionSum` and `SumBox`** (`SelectionSum.tsx`): figures chosen with ⌘-click or Shift-click, or a range of cells, are added up in a small box in the lower left, as a spreadsheet does. Used by the budget and Recorded costs.

They're general table behaviour, not budget logic, and they're styled by legacy CSS. In `@ways-means/ui` they'd use the tokens, be documented and tested in Storybook, and be there for any other app's tables.

## What Changes

- **`useColumnWidths({ storageKey, usual })`:** returns the table's `ref` and `style`, a `colgroup`, and `handle(i, name)`, a ResizeHandle for column `i`'s TableHead `aside`. Behaviour as `useColumns` today:
  - columns share the table's width in proportion
  - a handle moves the edge between a column and the next, never leaving either narrower than 28px
  - Enter or a double-click on a handle puts back the usual widths
  - widths are kept under `storageKey` in local storage when a drag or key ends
- **`useRowDrag(onMove)`:** returns `rowProps(i)` for each TableRow and `handle(i, label)`. A drag calls `onMove(from, to)` when the row is let go over another.
  - The handle becomes a button with a grip icon in `muted-foreground`.
  - New: it's keyboard-operable. ArrowUp and ArrowDown on the focused handle move the row by one, and focus follows it.
  - While dragging, the row fades and a 2px `ring` line shows where it will land.
- **`useSelectionSum(container, options)` and `SelectionSum`:** as today. `figures` (a selector, by default a TableCell with `numeric`) says which cells can be chosen, and `also` (a selector) adds elements the app marks as chosen, such as The Means' range of Cells.
  - A chosen figure has the `accent` wash. Today it's only centred.
  - `SelectionSum` is the box in the lower left: `card` with a `border` and the overlay shadow, "SUM" small and muted, then the total and the count. It's a polite status. `format` turns cents into the shown figure (default: two decimals, grouped).
- **TableCell `numeric` sets `data-numeric`**, so the sum and apps can find figure cells without a class.
- **Storybook:** a Table story for each, with play tests, and a Table docs section.

## Capabilities

### Modified Capabilities

- `components`: a new requirement for the table tools; TableCell's `data-numeric`.

## Impact

- **Consumers:**
  - **The Means**, in its own PR: Fringes, Globals, Rates, an overage's items, the budget and Recorded costs move to the three. It passes its current storage keys, so widths people set are kept, and `figures: "td.num"` with `also: "input[data-range]"`. `Columns.tsx`'s `useColumns`, `RowTools.tsx`'s `useRowDrag`, `SelectionSum.tsx`, and the legacy `.row-handle`, `.dragging`, `.drop-*`, `body.dragging-row` and `.sum-box` rules go.
  - **Storybook:** three stories and a docs section.
  - **Figma, statusboard and ways-means.co:** none.
- **Visible values:** none for existing uses of the package. In The Means:
  - the ⠿ glyph becomes a grip icon and a Tab stop per row
  - the drop line goes from `accent` blue to `ring`
  - a chosen figure gets the `accent` wash instead of being centred
  - the sum box takes the tokens' card, border, radius and shadow

  Its PR will show these with before and after screenshots.
- **Version:** `@ways-means/ui` 0.14.0 → 0.15.0, a minor bump for new exports. `@ways-means/tokens` is unchanged.

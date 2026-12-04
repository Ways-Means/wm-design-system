## ADDED Requirements

### Requirement: Table tools
The package SHALL export three hooks for tables built with Table's parts, each returning parts the app places itself, and a `SelectionSum` component:
- **`useColumnWidths({ storageKey, usual })`:** returns `tableProps` (a `ref` and a fixed-layout `style`), a `colgroup`, and `handle(i, name)`, a `vertical` ResizeHandle named "Width of <name>" for column `i`'s TableHead `aside`, at the head's right edge. Columns SHALL share the table's width in proportion to their widths. The table SHALL be no narrower than the larger of 64px per column and half its usual total. A handle moves the edge between its column and the next: one grows and the other shrinks, and neither goes below 28px. Arrow keys move it 8px (Shift × 4). Enter or a double-click on a handle SHALL restore `usual`. Widths SHALL be kept in local storage under `storageKey` when a drag or key ends, and read back when the hook mounts. A stored value of the wrong length, or one that can't be read, SHALL be ignored. No handle is returned for the last column.
- **`useRowDrag(onMove)`:** returns `rowProps(i)` for each TableRow and `handle(i, label)` for row `i`, a button with a grip icon in `muted-foreground`, named "Move <label>". When a row is dragged by its handle and let go over another row, `onMove(from, to)` SHALL be called. While it's dragged, its cells SHALL be at 45% opacity, and the row it would land on SHALL show a 2px `ring` line on the side it lands on. While dragging, the whole page SHALL show the grabbing cursor and select no text. ArrowUp and ArrowDown on a focused handle SHALL call `onMove(i, i - 1)` or `onMove(i, i + 1)`, except past the first or last row, and focus SHALL move to the handle at the row's new place.
- **`useSelectionSum(container, { figures, also })`:** returns `{ cents, count }` when two or more figures are chosen inside `container`, otherwise `null`. Figures are the cells matching `figures`, by default `td[data-numeric]`; TableCell `numeric` SHALL set `data-numeric`. ⌘-click (Ctrl-click) on a figure SHALL choose it or let it go. Shift-click SHALL choose the run down the column from the last figure chosen. A click without either, or Escape, SHALL let all go. Elements matching `also` SHALL count as chosen, so an app can add its own selection. A figure's value is read from its text, or its input's value: grouping commas and `$` are ignored, and a leading minus or parentheses mean a negative. Text and percentages are not figures. A chosen cell SHALL carry `data-sum` and show the `accent` wash.
- **`SelectionSum`:** takes `sum` (from `useSelectionSum`) and `format(cents)` (default: two decimals with en-US grouping). It renders nothing when `sum` is `null`. Otherwise it renders a `role="status"`, `aria-live="polite"` box fixed 16px from the lower left on `card`, with a `border` and the overlay shadow, reading "SUM", the formatted total and "<count> figures".

#### Scenario: Column widths
- **WHEN** a table has `useColumnWidths({ storageKey: "k", usual: [100, 200, 100] })` and the first handle is moved 40px wider with the arrow keys
- **THEN** the first column grows and the second shrinks by the same amount, the third is unchanged, and local storage `k` holds the new widths after the last key

#### Scenario: Widths kept
- **WHEN** the same table is mounted again
- **THEN** its columns have the widths from local storage `k`; after Enter on a handle they are back to `usual`

#### Scenario: A row moved from the keyboard
- **WHEN** the handle of row 2 of 4 is focused and ArrowDown is pressed
- **THEN** `onMove(2, 3)` is called once, and focus is on the handle of the row now at index 3

#### Scenario: A row dragged
- **WHEN** row 0's handle is dragged and let go over row 2
- **THEN** `onMove(0, 2)` is called once; during the drag row 0's cells are at 45% opacity and row 2 has a `ring` line on its bottom edge

#### Scenario: Adding up figures
- **WHEN** ⌘-click chooses two figure cells showing "1,200.00" and "(300.00)" in a table inside `container`
- **THEN** `SelectionSum` shows "900.00" and "2 figures", each chosen cell has `data-sum` and the `accent` wash, and Escape clears them and hides the box

#### Scenario: Not a figure
- **WHEN** ⌘-click is on a numeric cell showing "22%" and one showing "1,000.00"
- **THEN** only one figure is chosen, so the sum is `null` and nothing is shown

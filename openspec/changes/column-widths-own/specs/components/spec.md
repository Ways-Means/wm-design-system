# Spec Delta

## MODIFIED Requirements

### Requirement: Table tools
The package SHALL export three hooks for tables built with Table's parts, each returning parts the app places itself, and a `SelectionSum` component:
- **`useColumnWidths({ storageKey, usual, names, fill })`:** returns `tableProps` (a `ref` and a fixed-layout `style`), a `colgroup`, and `edge(i)`, a `vertical` ResizeHandle for column `i`'s TableHead `aside`, centred on the edge at the head's left so it can be grabbed from either side of the line. `edge(0)` is `null`. A TableHead with an `aside` SHALL keep its overflow visible, whatever the app's own CSS says, so the edge isn't clipped; its label truncates instead. Each column other than the fill column SHALL have its own width in pixels, from `usual` or what was kept. The fill column (`fill`, by default the first of the widest in `usual`) SHALL take the rest of the table's width. The table SHALL be as wide as its container and no narrower than the other columns plus the larger of 64px and half the fill column's usual width; narrower than that, it overflows so its container can scroll sideways. Each non-fill column SHALL have exactly one edge that sizes it: an edge left of the fill column sizes the column on its left, and an edge right of the fill column sizes the column on its right, which grows as the edge moves left. Moving an edge SHALL change only the column it sizes, by the distance the pointer moves, and the fill column takes up the difference. An edge SHALL be named "Width of <name>" from `names` for the column it sizes. A column SHALL go no narrower than 28px and no wider than 1200px, except that a column already outside those limits starts from its own width, so pressing on its edge doesn't change it. Arrow keys move an edge 8px (Shift × 4). Enter or a double-click on an edge SHALL restore `usual`. Widths SHALL be kept in local storage under `storageKey` when a drag or key ends, and read back when the hook mounts. A stored value of the wrong length, or one that can't be read, SHALL be ignored.
- **`useRowDrag(onMove)`:** returns `rowProps(i)` for each TableRow and `handle(i, label)` for row `i`, a button with a grip icon in `muted-foreground`, named "Move <label>". When a row is dragged by its handle and let go over another row, `onMove(from, to)` SHALL be called. While it's dragged, its cells SHALL be at 45% opacity, and the row it would land on SHALL show a 2px `ring` line on the side it lands on. While dragging, the whole page SHALL show the grabbing cursor and select no text. ArrowUp and ArrowDown on a focused handle SHALL call `onMove(i, i - 1)` or `onMove(i, i + 1)`, except past the first or last row, and focus SHALL move to the handle at the row's new place.
- **`useSelectionSum(container, { figures, also })`:** returns `{ cents, count }` when two or more figures are chosen inside `container`, otherwise `null`. Figures are the cells matching `figures`, by default `td[data-numeric]`; TableCell `numeric` SHALL set `data-numeric`. ⌘-click (Ctrl-click) on a figure SHALL choose it or let it go. Shift-click SHALL choose the run down the column from the last figure chosen. A click without either, or Escape, SHALL let all go. Elements matching `also` SHALL count as chosen, so an app can add its own selection. A figure's value is read from its text, or its input's value: grouping commas and `$` are ignored, and a leading minus or parentheses mean a negative. Text and percentages are not figures. A chosen cell SHALL carry `data-sum` and show the `accent` wash.
- **`SelectionSum`:** takes `sum` (from `useSelectionSum`) and `format(cents)` (default: two decimals with en-US grouping). It renders nothing when `sum` is `null`. Otherwise it renders a `role="status"`, `aria-live="polite"` box fixed 16px from the lower left on `card`, with a `border` and the overlay shadow, reading "SUM", the formatted total and "<count> figures".

#### Scenario: Column widths
- **WHEN** a 600px-wide table has `useColumnWidths({ storageKey: "k", usual: [80, 220, 100, 120], names })` (Name, the widest, fills) and Code's edge is moved 40px wider with the arrow keys
- **THEN** Code is 120px, Percent and Flat amount are unchanged, Name is 40px narrower, and local storage `k` holds the new widths after the last key

#### Scenario: Narrower with the pointer
- **WHEN** in that table the edge between Percent and Flat amount is dragged 30px to the left
- **THEN** Flat amount is 30px wider, Code and Percent are unchanged, and Name is 30px narrower

#### Scenario: Wider than the window
- **WHEN** Code is made 400px wider in that table
- **THEN** no other non-fill column changes, Name stays at least 110px, and the table becomes wider than 600px

#### Scenario: Either side of the line
- **WHEN** the pointer is pressed 4px to the right of the line between Code and Name, and moved
- **THEN** Code's width follows it

#### Scenario: Already outside the limits
- **WHEN** a kept width is 20px and its edge is pressed and let go without moving
- **THEN** the column is still 20px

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

# Design

## Context

The three are written for The Means' tables but don't depend on the budget:

- `useColumns` knows only proportions, the table's width on screen and a storage key.
- `useRowDrag` knows only row indexes.
- `useSelectionSum` reads figures from the page: `td.num` cells, parsed from their text, plus any `input[data-range]` that Cell's range selection marks.

Their styling is legacy CSS:

- `.row-handle` (a muted ⠿, `grab` cursor)
- `tr.dragging td` (45% opacity) and `tr.drop-before`/`drop-after td` (a 2px inset `accent` line)
- `body.dragging-row` (`grabbing` cursor everywhere, no text selection)
- `.sum-box` (fixed 16px from the lower left, surface, rule border, 10px radius, a large soft shadow)

## Decisions

**Hooks that return parts, not wrapper components.** Each table lays out its own Table, rows and cells, as it does now. The hooks hand back what goes where: a `colgroup` and table props, a handle for each TableHead's `aside`, props for each row, a handle for each row's first cell. A `<ColumnsTable>` or `<SortableRows>` wrapper would have to own markup the apps need to keep.

**`useColumnWidths` is named for what it keeps.** `useColumns` reads as more than it is. The app passes the whole `storageKey`. The package adds no prefix, so The Means keeps its current keys (`the-means.columns.fringes-2` …) and nobody loses widths they've set.

**The handle is the ResizeHandle placed for a sticky heading.** `absolute inset-y-0 right-0`, its line on the edge, above the next heading. Its `aria-label` is "Width of <name>". No handle is returned for the last column: its right edge is the table's.

**A row handle is a button, and works from the keyboard.** Today it's a `span role="button"` with `tabIndex={-1}`, so a row can't be moved without a mouse. It becomes a `button` named "Move <label>". ArrowUp and ArrowDown on it call `onMove(i, i ± 1)`, and focus moves to the handle at the row's new place. It's one Tab stop per row, which lengthens Tab order in Fringes and Globals. The alternative, one stop for the column with arrows between rows, is a roving grid this table doesn't otherwise have.

**Drop and drag looks come with `rowProps`.** `rowProps(i)` gives `data-index` and a `className`: 45% opacity on the dragged row's cells, and a 2px inset `ring` line on the top or bottom of the row it will land before or after. `ring` is the colour of ResizeHandle's line, so both kinds of drag look the same. While dragging, `<html>` takes `data-wm-dragging`, and `styles.css` shows the `grabbing` cursor everywhere and stops text being selected, as `data-wm-resizing` does for resizing.

**The sum keeps its rules but not The Means' classes.** Figures are `td[data-numeric]` by default. TableCell `numeric` sets the attribute; it's also the hook's only reason to touch Table. `figures` and `also` are selectors, so The Means can pass `td.num` and `input[data-range]` until its cells are all on TableCell. Text is parsed as today: grouping commas, `$`, a leading minus or parentheses for a negative. Percentages and words are not figures. A chosen cell has `data-sum` and the `accent` wash. Today it's only centred, which nobody would read as chosen.

**`format` stays the app's.** The package's rule is that money formatting is the app's. `SelectionSum` takes a `format(cents)`, with a plain default (two decimals, en-US grouping) so it works without one.

## Risks / Trade-offs

- **A Tab stop per row in Fringes, Globals and an overage's items.** → It's what makes rows movable from the keyboard. If it's too many, a later change could make the handles one roving stop.
- **The sum reads the page**, as it does today, rather than the app's data. → It works for any table, figures typed or worked out. A table whose cells don't show their figures as text has to mark them through `also`.

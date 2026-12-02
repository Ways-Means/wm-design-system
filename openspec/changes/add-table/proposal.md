# Proposal

## Why

Phase G of the-means#3 starts with Table primitives. The Means has 34 tables in 19 files, styled by global rules on bare `table`, `th` and `td` plus three families of classes:

- **`.sheet`**: the budget's top sheet. Heading rows (small capitals), total rows (bold, strong rules), charge rows (indented label), opened sections with a detail row under them.
- **`.lines`**: a section's lines. No. and Description stay in view as the figures scroll sideways (sticky columns at 0 and 72px), with input columns on an accent wash.
- **`.ledger`**: every list (vendors, contacts, orders, payroll, fringes, globals, rates, imports), plus the history, petty-cash and overage tables. Rows that open or are chosen get an accent wash, and rows that can be picked get a hover wash.

What they share, all from global rules today:
- 26px rows with a rule under each, cells that don't wrap, and 8px side padding.
- A header that sticks to the top, 11px `muted-foreground` on `muted`, with a stronger rule under it.
- Figures right-aligned in the mono face at 12px, with tabular numbers.
- The column of the scenario being edited, washed in `accent`.

`Cell` (the budget's editable cell), the eight selects that edit table cells, and the two windows that hold Cells (phase G) all sit in these tables, so the tables come first.

## What Changes

- **Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell and TableCaption**, from shadcn's Table, rewritten onto the roles:
  - **Table:** a `table` with collapsed borders, full width, and tabular figures. No scrolling wrapper, so the header can stick to the page. `TableScroll` is an opt-in wrapper for a table that scrolls sideways on its own.
  - **TableHead (`th`):** sticks to the top of the scrolling area, 11px (`size.text.xs`), `muted-foreground` on `muted`, medium weight, with a `border-strong` rule under it.
  - **TableCell (`td`):** 26px tall, `px-2`, a `border` rule under it, no wrapping, left-aligned.
  - **`numeric`** on TableHead and TableCell: right-aligned. A cell is mono at 12px (`size.text.sm`); a head keeps the sans face.
  - **`focus`** on TableHead and TableCell: the column being edited, on `accent`, with the head in `accent-foreground`.
  - **`sticky`** on TableHead and TableCell: `true` for the first column, or a number of pixels from the left. It stays in view as the table scrolls sideways, on `card`, above the other cells.
  - **TableRow** takes `variant`:
    - `default`
    - `heading`: 11px semibold small capitals, `muted-foreground`, no fill
    - `total`: semibold, with `border-strong` rules above and below
    - `detail`: a row holding an opened row's contents, with height, padding and wrapping left to what it holds

    It also takes `selected` (on `accent`, for a row that's open or chosen) and `interactive` (a hover wash and pointer, for a row that opens).
- **Storybook:** a Table page showing a ledger (vendors), a top sheet (heading, charge and total rows, a focus column, an opened section) and a section's lines (sticky No. and Description, scrolling sideways), with play tests.

## Capabilities

### Modified Capabilities

- `components`: Table joins the components in this version, and "Accessible by default" says what a table owes its readers.

## Impact

- **Consumers:**
  - **The Means**, in its own PRs, one family at a time: the ledgers first (lists, history, petty cash, overages), then the top sheet and lines with `Cell`. Each PR removes the global `table`/`th`/`td` rules it no longer needs, and the family's classes.
  - **Storybook:** a new page.
  - **Figma, statusboard and ways-means.co:** none yet.
- **Visible values:** none intended. The roles match today's variables (`--head` is `muted`, `--rule` is `border`, `--rule-strong` is `border-strong`, `--accent-wash` is `accent`).
- **Not in this change:**
  - sorting (merging `useSort`/`SortTh` and `useSortHeadings`), and packaging `useColumns`, `useRowDrag` and `useSelectionSum` with `SumBox`: phase G's second step
  - a NativeSelect look for editing a cell (the eight in-table selects, the category pills): with `Cell`, phase G's third step
- **Version:** `@ways-means/ui` 0.8.0 → 0.9.0, a minor bump for new components. `@ways-means/tokens` is unchanged.

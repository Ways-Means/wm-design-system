# Design

## Context

The Means' `Cell` after #87 is about 300 lines:
- **An input:** it carries `data-nav`, `data-cell`, `data-editing`, `data-formula` and `data-untouched`, and its look comes from `look()`, token classes only.
- **State:** a draft (what's typed, or null), whether it's open, and whether its suggestions are hidden.
- **The keyboard:**
  - while chosen: arrows (through `nav.ts`), Enter to open, ⌘⇧C on a formula cell
  - while open: suggestions' keys first, then Enter or Escape
- **Clipboard:** copy (the formula of a chosen formula cell) and paste (replaces a chosen cell).
- **A ContextMenu** on formula cells.
- **A SuggestionList.**

Around it, The Means has:
- `attempt()`, for refusals
- `cellRange.ts`, for blocks of cells, which calls each input's `__commit`
- `nav.ts`, which scopes moves to `.workspace` and steps from a section's line out to the section's row

## Decisions

**Named `EditableCell`, not `Cell`.** Next to `TableCell` (the `td`), a `Cell` would be taken for the same thing. An EditableCell usually sits inside a TableCell. It's the field, not the cell of the table.

**The field, not the budget.** EditableCell knows text, a formula's text and its value, and what to offer. It doesn't evaluate formulas, refuse changes or keep undo history. `onCommit(text)` is all it reports, and the app decides what a commit means. That's why The Means keeps `attempt()`, `cellRange` and its formulas.

**Moving between cells is the package's, with a way out.** `navigate(from, key)` ships as the default: the `[data-nav]` elements in the cell's nearest `[data-nav-scope]`, or else its table, along the row for left and right, and to the nearest in the next row for up and down. The Means' moves aren't a table's (they span the top sheet and a section's lines, and step out to a section's row), so `onArrow(from, key)` replaces the default and returns whether it moved.

**States are attributes, and they're the contract.** `data-editing` is what The Means #86 needed. Code outside the component reads attributes, never classes. Styling an open or formula cell from outside (as `bare` cells do) uses the same attributes.

**The look is Cell's, measured.** No new design: `look()` moves as it is, and `bare` keeps its meaning (none of the table look; the page draws it). Placeholder and figure styles come too.

**A thin wrapper in The Means.** Cell's 65 call sites keep `<Cell …>`. Cell becomes `EditableCell` plus `onArrow={navigate}` plus a ref that records `onCommit` for `cellRange`, so the swap is one file and the measuring repeats #82's to #87's probes.

## Risks / Trade-offs

- **A keyboard model is easy to get subtly wrong**, and The Means' users live in it. → Each behaviour is a scenario with a play test, and The Means' PR checks the keys with real key presses (Playwright's keyboard, not synthetic events, which missed #48).
- **The package grows by a component only The Means uses.** → As with the table tools, it's general spreadsheet behaviour any budget-like app would want, and the spec and tests are the point.

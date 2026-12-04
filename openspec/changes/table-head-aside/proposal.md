# Proposal

## Why

TableHead's `sort` (0.13.0) puts a head's children inside the sort button. The Means' Fringes and Globals can't use it: each of their headings also holds a column-resize handle (a `ResizeHandle`, absolutely placed against the head's right edge). Inside the button, the handle would be a focusable separator nested in a button, which assistive technology can't reach properly, and dragging it would end in a click that sorts the column.

So those two tables still sort with `useSortHeadings`: the whole `th` is clickable, with no button, and the headings can't be sorted from the keyboard. They're the last sortable headings not on TableHead.

## What Changes

- **TableHead `aside`:** content rendered in the head after its children. With `sort`, it goes beside the button, not inside it. Without `sort`, it goes after the children.
  - A head with `aside` is named by its label alone, through `aria-labelledby`. Today a handle inside a heading adds its own name to the column's ("Code Width of Code").
- **Storybook:** the "Sortable columns" story gets resize handles on its heads, and its play test checks that the handle isn't inside the button and that dragging it doesn't sort. The MDX section mentions `aside`.

## Capabilities

### Modified Capabilities

- `components`: TableHead's `aside`.

## Impact

- **Consumers:**
  - **The Means**, in its own PR: Fringes and Globals move to `sort`, `onSort` and `aside`. `useSortHeadings` keeps only `forget` and the order state, and the legacy `th.sortable` and `.ledger.rows` sort rules go.
  - **Storybook:** the Sortable columns story changes.
  - **Figma, statusboard and ways-means.co:** none.
- **Visible values:** none for existing Table uses. In The Means, Fringes and Globals take the sortable heading look: a button and a Tab stop for each sortable column, `foreground` when hovered or sorted, and a 12px arrow instead of the 10px `accent` ▲/▼. Their PR will show this with before and after screenshots.
- **Version:** `@ways-means/ui` 0.13.0 → 0.14.0, a minor bump for a new prop. `@ways-means/tokens` is unchanged.

# Proposal

## Why

People using The Means' Fringes, Globals, Rates and overage items expect to make a column wider or narrower. Today `useColumnWidths` shares a fixed table width between columns. Narrowing a column makes the next one grow by the same amount: in an overage, dragging Item 85px narrower took Qty from 81px to 166px. Widening a column stops once its neighbour reaches 28px. Some handles jump on first touch, because a column can already be outside the limits a drag allows. The grab area also lies only to the left of the line. The budget's own columns, where only the dragged column changes and Description takes up the rest, behave the way people expect, and these tables should match.

## What Changes

- **BREAKING:** `useColumnWidths` gives each column its own width in pixels. A drag changes only the column it sizes. One column, the `fill` column (by default the widest in `usual`), takes the rest of the table's width. When the other columns need more than the window, the table scrolls sideways instead of squeezing them.
- **BREAKING:** `handle(i, name)` is replaced by `edge(i)`, the handle for the edge on head `i`'s left. Each handle is centred on its edge and can be grabbed from either side of the line. The hook takes `names` so each handle is named for the column it sizes. Edges left of the fill column size the column on their left. Edges right of it size the column on their right, which grows as the edge moves left, like the budget's Note edge.
- A column already narrower than 28px, or wider than the limit, starts its drag where it is instead of jumping.
- Widths kept under `storageKey` are still read, so widths people set are kept.

## Capabilities

### New Capabilities

### Modified Capabilities
- `components`: the Table tools requirement's `useColumnWidths` (independent widths, a fill column, `edge(i)` centred on the edge, `names`, `fill`, no jump).

## Impact

- **Consumers:** The Means' Fringes, Globals, Rates and overage items move from `handle(i, name)` to `names` plus `edge(i)` (one PR there after release). The budget's own columns don't use the hook and are unchanged. No token or visible colour changes. Storybook: the Table tools page and story. Figma: none.
- **Versions:** `@ways-means/ui` 0.17.0 → 0.18.0 (minor, marked breaking: the hook's API and behaviour). `@ways-means/tokens` unchanged. The public-release change's planned ui version moves up one.
- **Code:** `packages/ui/src/components/table-tools.tsx`, `packages/ui/test/types.tsx`, `apps/storybook/src/components/TableTools.{stories.tsx,mdx}`.

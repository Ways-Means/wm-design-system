# Design

## Context

`useColumnWidths` (0.15.0) ports The Means' `useColumns`: shares of a fixed width, with the pointer converted to shares through the table's measured width. The budget's own columns (in The Means, not the hook) use pixel widths with Description left without a width, and that is the behaviour people expect. TableHeads are `sticky` with `z-index`, so each is a stacking context, and a later head paints over anything an earlier head's handle puts across the edge. That is why the handle sits wholly inside its head today.

## Goals / Non-Goals

**Goals:** a drag changes one column by exactly the pointer's movement, in both directions; the handle can be grabbed either side of the line; no jump on first touch; kept widths still load.

**Non-Goals:** changing ResizeHandle, TableHead's stickiness, or the budget's columns in The Means.

## Decisions

**Pixel widths and a fill column without a width.** With `table-layout: fixed` and `width: 100%`, a `<col>` with no width takes what the others leave. That is the budget's arrangement, needing no measuring and no scale. The table's `min-width` (the other columns plus the fill column's least) makes it overflow rather than squeeze; apps already wrap these tables in a sideways scroller. *Alternative:* keep shares and spread the change over every other column, which still rescales columns the person didn't touch.

**`edge(i)` in the right-hand head, reaching back over the line.** A handle in head `i`, positioned `-left-1.5` and 12px wide, sits over head `i-1`'s last 6px. Head `i` paints later, so the overhang is on top and can be grabbed. This is how The Means' Note edge already works. *Alternatives:* lowering z-index head by head (fragile with sticky columns), or moving stickiness from the heads to the header row (a larger change to Table).

**Which column an edge sizes.** Left of the fill column, an edge sizes the column on its left, so dragging right widens it. Right of the fill column, it sizes the column on its right with `reverse`, so dragging left widens it. In both cases the line follows the pointer, because the fill column absorbs the change. Each non-fill column gets exactly one edge. `names` gives the accessible name of the column sized.

**Limits that include the current width.** `min = Math.min(28, w)`, `max = Math.max(1200, w)`, so ResizeHandle's clamp never moves a column on press.

**Kept widths.** The same key and array shape. Values kept as shares were in `usual`'s units, so they read as pixels near the usual sizes. The fill column's kept value is ignored.

## Risks / Trade-offs

- [A table in a narrow dock is now wider than the dock] → It scrolls sideways, as the budget does. Its least width is lower than before for most tables, because only the fill column has a floor beyond 28px.
- [Breaking API for The Means] → One PR there, after 0.18.0 is published, changing four call sites to `names` plus `edge(i)`.

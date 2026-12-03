# Design

## Context

From The Means' `legacy.css`:

| Part | Today | NativeSelect |
|---|---|---|
| `select.in-table` | 100% wide, 25px, `padding: 0 4px`, no border, transparent, inherits font and colour | `variant="cell"`: `w-full h-full min-h-control-sm border-0 bg-transparent px-1`, inherits font size and colour |
| `select.in-table:focus` | `box-shadow: inset 0 0 0 2px --accent` | `focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring` |
| `select.cat` | pill (`border-radius: 999px`), 500 | `category`: `rounded-full font-medium`, text set in `pl-2.5` from the rounded end |
| `select.in-table.cat-*` | the category's `bg` and `fg` | `category`: Badge's classes for that category |
| `.overage-items select` | as a cell, 28px, 12px, at most 110 to 150px | `variant="cell"`; Overages sets its widths and 12px |

## Decisions

**`cell` takes the cell's size.** Width and height are the cell's, so the select's hit area is the whole cell, as today. The wrapper is `w-full h-full` too, since NativeSelect is a wrapper around the `select`.

**The ring is inset.** Cells sit edge to edge. An outer ring would be clipped by its neighbours or cover them, so it's inset, as today's `box-shadow` is.

**`category` reuses Badge's map.** The class map moves to `lib/category.ts`, and Badge and NativeSelect both import it. The test that keeps Badge's categories equal to the tokens' covers both.

**Font size and colour are inherited** in `cell`, as today, so a table at 12px gets 12px selects without an override. `category` sets its own colours.

## Risks / Trade-offs

- **The pill's chevron is in the category's `fg`.** At 12px it may read heavier than the browser's arrow. → The Storybook story and The Means' screenshots show it in light and dark, and axe checks contrast.

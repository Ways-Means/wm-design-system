# Proposal

## Why

Moving The Means' tables onto Table (the-means#63 to #65) leaves seven raw selects that edit a table cell. They look like nothing else in the system. QA of #65 found one: the cost type in a purchase order's costs, a pill with the browser's arrow.

- **Cell selects** (Fringes, Rates, three in Overages): `select.in-table`, transparent and borderless, filling the cell, with an inset `accent` ring on focus.
- **Category pills** (a cost's type in Costs and in a purchase order): the same, drawn as a rounded pill in the cost category's colours (`select.cat`, `.cat-*`). These are the colours Badge's `category` uses.

NativeSelect has a `default` look (bordered) and a `track` look (on a toolbar track), but nothing for a cell.

## What Changes

- **NativeSelect `variant="cell"`:** fills its table cell (full width, the row's height), with no border, no fill and 4px side padding. The chevron is the small one, in `muted-foreground`. Focus shows a 2px `ring` inset, so it doesn't spill into the neighbouring cells.
- **NativeSelect `category`:** a cost category, as Badge takes. The select is drawn as a pill (`radius` full) in that category's `bg` and `fg`, with the chevron in the `fg`. It works with any variant, but it's meant for `cell`.
- **Shared categories:** Badge and NativeSelect read one list of category classes, so a type in a table and a type as a Badge can't drift.
- **Storybook:** NativeSelect stories "In a table cell" and "A category", with play tests.

## Capabilities

### Modified Capabilities

- `components`: NativeSelect's `cell` variant and `category`.

## Impact

- **Consumers:**
  - **The Means**, in its own PR: the seven cell selects move onto NativeSelect, and `select.in-table`, `select.cat`, the `.cat-*` select rules and the `.overage-items` select rules go. That leaves one raw select, the budget grid's fringe picker, which moves with `Cell`.
  - **Storybook:** two new stories.
  - **Figma, statusboard and ways-means.co:** none.
- **Visible values:** none for existing uses. In The Means the pills keep their colours, take the component's chevron instead of the browser's arrow, and show the system focus ring.
- **Version:** `@ways-means/ui` 0.10.0 → 0.11.0, a minor bump for a new variant and prop. `@ways-means/tokens` is unchanged.

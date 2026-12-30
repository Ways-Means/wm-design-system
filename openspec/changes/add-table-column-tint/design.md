# Design

## Context

Badge takes `tint` by setting `--wm-tint` on its root through `style` and reading it with the `tint` utilities (`add-runtime-tint`). The rules test allows a component's `style` to set `--wm-tint` and nothing else. TableHead and TableCell already merge `style` (for `sticky`) and build their classes with `cn`.

## Decisions

- **Per cell, not per column.** HTML tables have no column element a fill can reliably reach: `col` backgrounds sit under cells that paint their own. Each cell takes the prop; the app passes the same colour down a column.
- **Strengths.**
  - A cell at 8%: enough to group a column, weak enough that figures in `foreground` keep their contrast in both appearances.
  - A head at 16%, Badge's strength, plus a 3px top edge, so the colour is unmistakable where the column is named.
- **The head's tint is a layer, not its fill.** `bg-linear-to-b from-tint/16 to-tint/16` over its `bg-muted` keeps it opaque, which a sticky head needs. Its label goes to `foreground`, because the story tests' contrast check fails `muted-foreground` at 11px on a tint. On `focus` the layer goes to 28% and the head adds `border-b-2 border-b-primary`; it is not put on `accent`, so the column being edited keeps its colour (decided after the first build: a column's colour should hold while it is edited).
- **Order in `cn`.**
  - The tint classes come before `focus` and `sticky`, so tailwind-merge lets those fills win.
  - A row's `[&>td]` fills, and `data-sum`'s, are more specific selectors and win without help.
  - The head's top edge is a border, not a fill, so it survives `focus`.
- **`style`:** `--wm-tint` is merged with the `sticky` offset and any `style` the app passes, the app's last.

## Risks / Trade-offs

- **Hover on interactive rows:** a tinted cell in an `interactive` row shows the row's hover fill over the tint. That's intended: the hover says which row is being pointed at.

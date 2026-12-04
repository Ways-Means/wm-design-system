# Design

## Context

The sortable headings The Means has today, measured in means light:

| Table | Target | Rest | Hover | Sorted | Arrow | Keyboard |
|---|---|---|---|---|---|---|
| Recorded costs | a button the size of its label | `muted-foreground` | `accent`, with a grey fill from the global button rule | `accent` | 8px, after the label, or before it in a figure column | yes, with a 2px `accent` outline |
| Fringes, Globals | the whole `th`, with no button | `muted-foreground` | `foreground` | `muted-foreground` | 10px `accent`, after | no |
| History, Past jobs | a button filling the `th` | `muted-foreground` | `foreground`, with a grey fill | `foreground` | 9px, after | yes |

## Decisions

**Props on TableHead, sorting in the app.** `sort` and `onSort` only describe and announce the order. The rows are the app's: some tables sort what's shown, others reorder the budget itself (Fringes and Globals), and some forget the order once a row is dragged.

**A button that fills the head.** The whole heading is the target, as in History, and the button is a Tab stop, which Fringes and Globals lack today. The head's padding moves onto the button, so a sortable head is the same size as a plain one.

**`foreground`, not `accent`.** `accent` already marks the column being edited (`focus`). A sorted column is shown by its arrow and by the label in `foreground`, as in History, Fringes and Globals. Costs' accent hover goes.

**No hover fill.** A grey fill on hover comes from a global button rule, not from Table, and over the `muted` header band it reads as a pressed control. The colour change is enough.

**The arrow is an icon, its space always kept.** Lucide's `ArrowUp` and `ArrowDown` at 12px, `aria-hidden`, replace the ▲ and ▼ glyphs, which render at different sizes in different fonts. The arrow's slot is kept when the column isn't sorted, so sorting doesn't shift the label. In a `numeric` head it comes before the label, so the label's right edge stays over the figures, as in Costs today.

**`none` means sortable.** A head with `sort="none"` has a button and `aria-sort="none"`. A head without `sort` is plain, as before.

## Risks / Trade-offs

- **Costs loses its accent hover, and History its grey fill.** → Shown in The Means' PR. Either could come back with a class if it's missed.
- **Fringes and Globals gain tab stops**, one per sortable column. That's the point, but it lengthens Tab order in those panels a little.

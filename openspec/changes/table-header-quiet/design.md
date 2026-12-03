# Design

## Context

The headings The Means sets by hand today, measured in means light:

| Family | Background | Size, weight | Colour | Padding |
|---|---|---|---|---|
| Table's default | `muted` | 11px, 500 | `muted-foreground` | 0 8px, 28px tall |
| History, Past jobs (`SortTh`, `PastJobs`) | `card` | 12px, 500 | `muted-foreground` | Table's |
| Petty cash (`[&_th]:` on Table) | `card` | 12px, 600 | `muted-foreground` | 6px 8px |
| Clashes (`table.clashes th`, not yet Table) | none (the dialog's `popover`) | 12px, 600 | `muted-foreground` | 6px 8px |

`card` and `popover` are the same colour in The Means' light and dark, so `card` serves the dialog too.

## Decisions

**The variant is on TableHeader, not TableHead.** A table's headings are all one look, so it's set once. TableHeader passes it down by context, and each TableHead reads it. Classes on `thead` that reach its `th`s would work too, but tailwind-merge can't settle those against a TableHead's own classes, such as `focus`'s background.

**Semibold.** History's headings are 500 today, Petty cash's and Clashes' 600. One weight is the point of a variant, and at 12px, 600 reads as a heading next to 13px body text. History's headings go from 500 to 600 when The Means moves to the variant. That PR will show it.

**Padding stays Table's.** Petty cash's and Clashes' taller headings and padded rows belong to those tables, so they stay app classes.

**Sticky stays.** A quiet heading still sticks, so it needs an opaque background: `card` rather than none.

## Risks / Trade-offs

- **History's headings get heavier** (500 → 600). → Shown in The Means' PR with before and after screenshots. If it reads too heavy there, History can keep 500 with one class, and the variant stays as is.

# Design

## Context

In The Means, `useColumns().grip(i, name)` returns a `ResizeHandle` placed with `absolute inset-y-0 right-0` inside the heading, which is sticky and so is its containing block. Each heading of Fringes and Globals holds one, after its label. `useSortHeadings` puts `onClick` on the `th` and ignores clicks that start on a handle.

## Decisions

**A prop, not a guess at the children.** TableHead could look for a ResizeHandle among its children and lift it out, but that ties Table to one component and hides what happens. `aside` says it: what's in `aside` is part of the head, not of its label.

**After the button, in the head.** The head is already positioned (sticky), so an absolutely placed handle in `aside` lands where it does today. Nothing in Table needs to know it's a handle.

**`aside` works without `sort` too.** It's rendered after the children, so a table can pass its handles the same way whether a column sorts or not.

**The name.** `aside` is content beside the label rather than in it. `end` was considered, but it reads as a position, and the handle places itself.

**The head is named by its label.** A column header's name comes from its content, so a handle labelled "Width of Code" made the header "Code Width of Code", read with every cell in the column. With `aside`, the head takes `aria-labelledby` pointing at its label: the sort button, or a span around the children when it doesn't sort. An app's own `aria-labelledby` still wins.

## Risks / Trade-offs

- **Anything in `aside` that isn't absolutely placed sits after the button in the head's flow**, below or beside it depending on the head's layout. The docs say what it's for: something the head holds that isn't its label.

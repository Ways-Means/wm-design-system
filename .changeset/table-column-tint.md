---
"@ways-means/ui": minor
---

TableHead and TableCell take `tint`, a colour known only at runtime, to colour a table's column: give it to the column's head and each of its cells. Cells take a soft fill; the head lays the colour over its own fill, with a top edge and its label in `foreground`. The column being edited (`focus`) keeps its colour, stronger, with a `primary` edge along its head's bottom; `sticky` and a row's own fill keep theirs. Without `tint`, nothing changes.

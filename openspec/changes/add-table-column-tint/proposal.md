# Proposal

## Why

`--wm-tint` and Badge's `tint` let an app show a colour a person chose, such as a label's or a group's. Tables have no equivalent. When the columns of a table of figures each stand for something with its own chosen colour, an app can colour the column's name with a Badge, but not the column itself. Colouring the cells would mean setting `--wm-tint` and a fill on each cell through `className` and `style`, which the system's rules don't allow an app to do.

## What Changes

- **TableHead and TableCell take `tint`**, a CSS colour known only at runtime, the same way Badge does.
  - They set `--wm-tint` on the cell and `data-tint`.
  - A **cell** draws a soft fill of the colour (`bg-tint/8`).
  - A **head** lays the colour at 16% over its own fill and adds a 3px edge along its top (`border-t-3 border-t-tint`), so the column's colour reads at the head even where its cells are busy.
    - The head stays opaque, so rows scrolling under a sticky head don't show through.
    - Its label turns `foreground`: `muted-foreground` at 11px doesn't keep enough contrast on a tint.
  - A cell's text is unchanged.
- **A column is tinted by giving `tint` to its head and to each of its cells.** The app knows which cells form a column; the table doesn't track columns.
- **Other states win over the fill:**
  - `focus` (the column being edited) keeps its colour, stronger: cells at 16% instead of 8%, the head at 28% with its top edge, and a 2px `primary` edge along the head's bottom to mark it as the one being edited. An untinted `focus` column stays on `accent`.
  - `sticky` keeps `card`.
  - A `selected`, `heading` or `interactive` row's fill and a figure chosen for a selection sum keep theirs.
- **Without `tint`,** TableHead and TableCell render exactly as before.
- **Storybook's Tint story** gets a table of figures with three tinted columns, one of them `focus`, in Light and Dark.
- **Figma:** the Table examples show a tinted column, and the bindings check lists the sample fill as an allowed raw value.

## Capabilities

### New Capabilities

### Modified Capabilities
- `components`: TableHead's and TableCell's `tint`.
- `storybook`: the Tint story shows a tinted table.

## Impact

- **Consumers:**
  - **Apps on the packages:** they gain `tint` on TableHead and TableCell. Nothing they use today changes.
  - **Figma:** one more example beside Table, and an entry in the bindings check.
  - **Storybook:** the Tint story grows.
- **Visible values:** none change. Nothing is tinted until an app passes `tint`.
- **Versions:**
  - `@ways-means/ui`: next minor, by changeset (new props).
  - `@ways-means/tokens`: unchanged; the `tint` colour already exists.

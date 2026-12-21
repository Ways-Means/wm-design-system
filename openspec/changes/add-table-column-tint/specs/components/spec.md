## ADDED Requirements

### Requirement: Table columns in a runtime colour
TableHead and TableCell SHALL take `tint`, a CSS colour known only at runtime, setting `--wm-tint` to it and `data-tint`. A TableCell SHALL draw `bg-tint/8`, its text unchanged. A TableHead SHALL lay the colour at 16% over its own fill (so a sticky head stays opaque), with a 3px top edge in the colour and its label in `foreground`. Without `tint` they SHALL render as before.

#### Scenario: A tinted column
- **WHEN** a TableHead and the TableCells below it each have `tint="#2a9d8f"`
- **THEN** each has `--wm-tint: #2a9d8f` and `data-tint`, the cells are filled with the colour at 8%, and the head shows the colour at 16% over `muted`, a 3px top edge in the colour and its label in `foreground`

#### Scenario: Unchanged without it
- **WHEN** a TableCell with `numeric` renders before and after this change
- **THEN** its classes and computed styles are the same

### Requirement: Other cell states win over a tint
On a tinted TableHead or TableCell, `focus`, `sticky`, a row's `selected`, `heading` and `interactive` fills, and a cell chosen for a selection sum SHALL keep their own fill. A tinted `focus` head SHALL keep its top edge.

#### Scenario: The column being edited
- **WHEN** a TableHead has both `tint` and `focus`
- **THEN** its fill is `accent` and its top edge is the tint colour

#### Scenario: A sticky cell
- **WHEN** a TableCell has both `tint` and `sticky`
- **THEN** its fill is `card`

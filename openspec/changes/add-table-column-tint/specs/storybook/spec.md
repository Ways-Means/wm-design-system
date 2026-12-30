## MODIFIED Requirements

### Requirement: Runtime colour
Storybook SHALL have a Tint story that shows:
- Badge's `tint` in at least four colours, in Light and Dark;
- the `tint` utilities composed into a solid swatch, a soft fill with an edge and its hover, and a dashed outline;
- a table of figures with three columns tinted through TableHead's and TableCell's `tint`, one of them `focus`;
- the guidance on where a tint may carry text.

The Token mapping page SHALL list `--color-tint` and the `--wm-tint` input, read from `tokens.json`.

#### Scenario: Tint in Dark
- **WHEN** the Tint story is shown with the appearance set to Dark
- **THEN** each tinted Badge shows its colour at 16% behind `foreground` text on the dark card

#### Scenario: A tinted table
- **WHEN** the Tint story's table is shown in Light and in Dark
- **THEN** each tinted column's cells show a soft fill of its colour, its head a stronger fill and a top edge, and the `focus` column shows its colour more strongly, its head with an accent edge along the bottom

## MODIFIED Requirements

### Requirement: Shadows and fonts
Shadows SHALL be effect styles `Means/Light|Dark/Panel|Raised|Popover|Dialog` with the CSS values. Font stacks SHALL be string variables kept for reference, not bound to text.

#### Scenario: Panel shadow
- **WHEN** the `Means/Light/Panel` effect style is read
- **THEN** it has two drop shadows matching `--wm-shadow-panel` in The Means' light appearance

#### Scenario: Dialog shadow
- **WHEN** the `Means/Dark/Dialog` effect style is read
- **THEN** it matches `--wm-shadow-dialog` in The Means' dark appearance

### Requirement: Variable collections
The file SHALL have a `Primitives` collection (one mode, `Value`; variables hidden from publishing and from pickers) and one collection per theme named after it (`Means` with Light and Dark, `Board` with Dark, `Site` with Light), each holding every role except shadows. Variable names SHALL be token paths with `/` (`color/primary`); roles SHALL alias the primitive they alias in `tokens.json`, or hold the raw value; every variable SHALL have WEB code syntax `var(<css variable>)`. Scopes SHALL be set and never all scopes: fills for backgrounds, text and shape fill for foregrounds and `-ink`/`fg`, fills and stroke for event colours, stroke for border, input and ring, corner radius for radii, width and height for control heights, font size for `text/base`, none for primitives, line heights, font stacks, layers and motion.

#### Scenario: Site primary in Figma
- **WHEN** `color/primary` in the Site collection is inspected
- **THEN** it aliases `palette/brand/orange` (`#ff5f1f`) and its code syntax is `var(--wm-primary)`

#### Scenario: Counts
- **WHEN** the variables are counted
- **THEN** Primitives has as many variables as `tokens.json` has primitives, and each theme collection has as many as its non-shadow roles, with a value in every mode

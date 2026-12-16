# Spec Delta

## MODIFIED Requirements

### Requirement: Variable collections
The file SHALL have a `Primitives` collection (one mode, `Value`; variables hidden from publishing and from pickers, except `space/*`, which are published so files using the library, such as an app's own design file, can bind padding and gaps) and one collection per theme named after it (`Means` with Light and Dark, `Board` with Dark, `Site` with Light, `Paper` with Light), each holding every role except shadows. Variable names SHALL be token paths with `/` (`color/primary`); roles SHALL alias the primitive they alias in `tokens.json`, or hold the raw value; every variable SHALL have WEB code syntax `var(<css variable>)`. Scopes SHALL be set and never all scopes: fills for backgrounds, text and shape fill for foregrounds and `-ink`/`fg`, fills and stroke for event colours, stroke for border, input and ring, corner radius for radii, width and height for control heights, font size for the `text/*` roles, gap (which covers padding) for `space/*`, none for the other primitives, line heights, font stacks, letter spacing (`size/tracking/*` and the `tracking/*` roles, in percent, kept for reference because Figma binds letter spacing in pixels), layers and motion.

#### Scenario: Site primary in Figma
- **WHEN** `color/primary` in the Site collection is inspected
- **THEN** it aliases `palette/brand/orange` (`#ff5f1f`) and its code syntax is `var(--wm-primary)`

#### Scenario: Paper in Figma
- **WHEN** `color/background` and `color/foreground` in the Paper collection are inspected
- **THEN** they alias `palette/white` and `palette/black`

#### Scenario: Counts
- **WHEN** the variables are counted
- **THEN** Primitives has as many variables as `tokens.json` has primitives, and each theme collection has as many as its non-shadow roles, with a value in every mode

#### Scenario: Spacing in a file using the library
- **WHEN** a frame in another file that uses the library sets its padding
- **THEN** it can bind `space/12` from the library, and no other primitive is offered

### Requirement: Shadows and fonts
Shadows SHALL be effect styles `Means/Light|Dark/Panel|Raised|Popover|Dialog|Page` with the CSS values. Font stacks SHALL be string variables kept for reference, not bound to text.

#### Scenario: Panel shadow
- **WHEN** the `Means/Light/Panel` effect style is read
- **THEN** it has two drop shadows matching `--wm-shadow-panel` in the default theme's light appearance

#### Scenario: Dialog shadow
- **WHEN** the `Means/Dark/Dialog` effect style is read
- **THEN** it matches `--wm-shadow-dialog` in the default theme's dark appearance

#### Scenario: Page shadow
- **WHEN** the `Means/Light/Page` effect style is read
- **THEN** it has two drop shadows matching `--wm-shadow-page`

### Requirement: Documentation pages
The file SHALL have the pages Cover, Token mapping, Colour (role swatches per theme appearance, the brand palette with its inks, cost categories), Stage colours, Type (sizes bound to their variables), Space/radius/shadow and Changelog. Swatches and samples SHALL be bound to variables, with each theme column set to its collection's mode. The Changelog SHALL get an entry for each change pushed.

#### Scenario: Colour page columns
- **WHEN** the Colour page is opened
- **THEN** it shows Means Light, Means Dark, Board Dark, Site Light and Paper Light, each bound to its own collection

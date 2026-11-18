# figma Specification

## Purpose

The Figma file that carries the tokens as variables and documentation pages, and how it is kept in step with the source.

## Requirements

### Requirement: The file
The tokens SHALL be published to the Figma file "Ways & Means Design System" (https://www.figma.com/design/b7iGYLKt8osuuMeRIVizvM, file key `b7iGYLKt8osuuMeRIVizvM`), currently in a personal Figma team rather than a Ways & Means one.

#### Scenario: Finding the file
- **WHEN** someone needs the design-side tokens
- **THEN** the link above opens the file

### Requirement: Pushed from tokens.json only
Figma variables and documentation SHALL be created and updated only from `packages/tokens/dist/tokens.json`, through the Figma MCP. Edits made in Figma SHALL NOT be treated as source until they are pulled into `packages/tokens/src` (see change-intake), and Figma SHALL be pulled before it is pushed so such edits are not overwritten.

#### Scenario: After a token change
- **WHEN** primitives, roles, themes or values change and the tests pass
- **THEN** Figma is updated from the new `tokens.json`

### Requirement: Variable collections
The file SHALL have a `Primitives` collection (one mode, `Value`; variables hidden from publishing and from pickers) and one collection per theme named after it (`Means` with Light and Dark, `Board` with Dark, `Site` with Light), each holding every role except shadows. Variable names SHALL be token paths with `/` (`color/primary`); roles SHALL alias the primitive they alias in `tokens.json`, or hold the raw value; every variable SHALL have WEB code syntax `var(<css variable>)`. Scopes SHALL be set and never all scopes: fills for backgrounds, text and shape fill for foregrounds and `-ink`/`fg`, fills and stroke for event colours, stroke for border, input and ring, corner radius for radii, width and height for control heights, font size for `text/base`, none for primitives, line heights, font stacks, layers and motion.

#### Scenario: Site primary in Figma
- **WHEN** `color/primary` in the Site collection is inspected
- **THEN** it aliases `palette/brand/orange` (`#ff5f1f`) and its code syntax is `var(--wm-primary)`

#### Scenario: Counts
- **WHEN** the variables are counted
- **THEN** Primitives has as many variables as `tokens.json` has primitives, and each theme collection has as many as its non-shadow roles, with a value in every mode

### Requirement: Shadows and fonts
Shadows SHALL be effect styles `Means/Light|Dark/Panel|Raised|Popover|Dialog` with the CSS values. Font stacks SHALL be string variables kept for reference, not bound to text.

#### Scenario: Panel shadow
- **WHEN** the `Means/Light/Panel` effect style is read
- **THEN** it has two drop shadows matching `--wm-shadow-panel` in The Means' light appearance

#### Scenario: Dialog shadow
- **WHEN** the `Means/Dark/Dialog` effect style is read
- **THEN** it matches `--wm-shadow-dialog` in The Means' dark appearance

### Requirement: Documentation pages
The file SHALL have the pages Cover, Token mapping, Colour (role swatches per theme appearance, the brand palette with its inks, cost categories), Stage colours, Type (sizes bound to their variables), Space/radius/shadow and Changelog. Swatches and samples SHALL be bound to variables, with each theme column set to its collection's mode. The Changelog SHALL get an entry for each change pushed.

#### Scenario: Colour page columns
- **WHEN** the Colour page is opened
- **THEN** it shows Means Light, Means Dark, Board Dark and Site Light, each bound to its own collection

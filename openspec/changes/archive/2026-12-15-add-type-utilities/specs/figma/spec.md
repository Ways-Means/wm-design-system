# Spec Delta

## MODIFIED Requirements

### Requirement: Variable collections
The file SHALL have a `Primitives` collection (one mode, `Value`; variables hidden from publishing and from pickers, except `space/*`, which are published so files using the library, such as an app's own design file, can bind padding and gaps) and one collection per theme named after it (`Means` with Light and Dark, `Board` with Dark, `Site` with Light), each holding every role except shadows. Variable names SHALL be token paths with `/` (`color/primary`); roles SHALL alias the primitive they alias in `tokens.json`, or hold the raw value; every variable SHALL have WEB code syntax `var(<css variable>)`. Scopes SHALL be set and never all scopes: fills for backgrounds, text and shape fill for foregrounds and `-ink`/`fg`, fills and stroke for event colours, stroke for border, input and ring, corner radius for radii, width and height for control heights, font size for the `text/*` roles, gap (which covers padding) for `space/*`, none for the other primitives, line heights, font stacks, letter spacing (`size/tracking/*` and the `tracking/*` roles, in percent, kept for reference because Figma binds letter spacing in pixels), layers and motion.

#### Scenario: Site primary in Figma
- **WHEN** `color/primary` in the Site collection is inspected
- **THEN** it aliases `palette/brand/orange` (`#ff5f1f`) and its code syntax is `var(--wm-primary)`

#### Scenario: Counts
- **WHEN** the variables are counted
- **THEN** Primitives has as many variables as `tokens.json` has primitives, and each theme collection has as many as its non-shadow roles, with a value in every mode

#### Scenario: Spacing in a file using the library
- **WHEN** a frame in another file that uses the library sets its padding
- **THEN** it can bind `space/12` from the library, and no other primitive is offered

### Requirement: Text styles
The file SHALL have text styles for each type size role, with the font size bound to that role's variable. A style's size is named after its role: `Caption` (`text/caption`), `Small` (`text/small`), `Body` (`text/base`), `Subtitle`, `Title`, `Heading`, `Page title` and `Display`. Below, `<size>` is one of those names:
- `Sans/<size>/Regular`, `Sans/<size>/Medium` and `Sans/<size>/Semibold` in Inter;
- `Mono/<size>/Regular` and `Mono/<size>/Medium` in JetBrains Mono;
- `Sans/Caption/Bold`, for the selection sum's label, with `tracking/caps`'s letter spacing (6%, set in percent, not bound);
- `Sans/Title/Bold`, for the selection sum's total (a `<strong>`);
- `Sans/Caption/Semibold/Tracked`, for a heading row's cells, with `tracking/caps`'s letter spacing (6%);
- `Sans/Small/Semibold/Caps`, for PanelTitle: uppercase, with `tracking/caps`'s letter spacing (6%).

These are the weights the components use, so a component's text never overrides its style's weight. The line height SHALL be the `size.leading.normal` value as a percentage (140%), the body line height the components inherit. Where a component sets its own line height, it SHALL have its own style:
- `Sans/Body/Medium/None` at 100%, for Label's `leading-none`;
- `Sans/Title/Semibold/Tight` and `Sans/Page title/Semibold/Tight` at 125%, for the Dialog, AlertDialog and Page titles' `leading-tight`. When a type size or leading value changes, the text styles SHALL be updated in the same push as the variables.

#### Scenario: Base size
- **WHEN** the `Sans/Body/Regular` text style is read
- **THEN** it is Inter Regular, its font size is bound to `text/base` (13px), and its line height is 140%

#### Scenario: Mono figures
- **WHEN** the `Mono/Small/Regular` text style is read
- **THEN** it is JetBrains Mono with its font size bound to `text/small` (12px)

#### Scenario: A caption style
- **WHEN** the `Sans/Caption/Regular` text style is read
- **THEN** its font size is bound to `text/caption` (11px)

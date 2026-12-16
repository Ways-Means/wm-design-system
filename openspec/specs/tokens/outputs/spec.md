# tokens/outputs Specification

## Purpose

The files `@ways-means/tokens` builds for each kind of consumer, and the names each uses.

## Requirements

### Requirement: Package exports
`@ways-means/tokens` SHALL export `./tokens.css`, `./theme.css`, `./tailwind-preset`, `./tokens.json`, `./WMTokens.swift` and `./fonts.css`, each built into `packages/tokens/dist` by `npm run build`.

#### Scenario: Importing the CSS
- **WHEN** an app imports `@ways-means/tokens/tokens.css`
- **THEN** every role is available as a `--wm-*` variable for the theme and appearance in effect

### Requirement: CSS variables
`tokens.css` SHALL declare every primitive once on `:root` as `--wm-<path>` (e.g. `--wm-palette-gray-50`) and every role per theme appearance. A role's variable SHALL be `--wm-` followed by its path with the leading `color.` and a trailing `default` dropped and dots as dashes (`color.background` → `--wm-background`, `color.stage.post` → `--wm-stage-post`, `radius.default` → `--wm-radius`). Role values SHALL be resolved values, not references to primitive variables.

#### Scenario: Category tint name
- **WHEN** `color.category.petty-cash.bg` is built
- **THEN** it is `--wm-category-petty-cash-bg`

### Requirement: Tailwind v4 theme
`theme.css` SHALL be an `@theme inline` block mapping each role to a Tailwind theme variable that points at its `--wm-*` variable, so utilities follow theme changes:
- colours as `--color-<name>`
- shadows as `--shadow-<name>`
- `radius.default` as `--radius-control`, `radius.panel` as `--radius-panel`, and other radii as `--radius-<name>`
- control heights as `--spacing-control-<name>`
- `motion.ease` as `--ease-standard`
- fonts as `--font-<name>`
- `text.base` / `leading.base` as `--text-body` / `--text-body--line-height` (not `--text-base`, which Tailwind apps rely on being 16px)
- the other text roles as `--text-<name>` (`--text-caption`, `--text-small`, `--text-subtitle`, `--text-title`, `--text-heading`, `--text-page-title`, `--text-display`), each with no line height of its own, so their utilities set the font size and the line height is inherited
- the tracking roles as `--tracking-<name>` (`--tracking-heading`, `--tracking-label`, `--tracking-caps`)

`z.*` and `motion.duration.fast` SHALL have no Tailwind name; they are used through their `--wm-*` variables.

`theme.css` SHALL also map Tailwind's stock scales onto the roles, so stock shadcn/ui classes take the tokens:
- `--radius-md` → `radius.default`
- `--radius-xl` → `radius.panel`
- `--shadow-xs` → `shadow.raised`
- `--shadow-sm` → `shadow.panel`
- `--shadow-md` → `shadow.popover`
- `--shadow-lg` → `shadow.dialog`

Every value in `theme.css` SHALL be a `var(--wm-*)` reference. `theme.css` SHALL NOT set Tailwind's stock type or letter-spacing steps (`--text-xs` … `--text-9xl`, `--text-base`, `--tracking-tight` … `--tracking-widest`), so they keep Tailwind's values in every app.

#### Scenario: Utility follows the theme
- **WHEN** an element with `bg-primary` is inside `data-wm-theme="site"`
- **THEN** its background is `#ff5f1f`

#### Scenario: Stock shadcn radius
- **WHEN** an element with `rounded-md` is inside `data-wm-theme="board"`
- **THEN** its corner radius is 6px, the board control radius

#### Scenario: Control height
- **WHEN** an element has `h-control-md`
- **THEN** its height is `var(--wm-control-md)`, 28px in every theme

#### Scenario: A caption
- **WHEN** an element with `text-caption` sits inside text with the body line height
- **THEN** its font size is `var(--wm-text-caption)`, 11px, and its line height is the inherited one

#### Scenario: Stock steps untouched
- **WHEN** an app using `theme.css` has an element with `text-sm` and another with `tracking-wide`
- **THEN** they are 14px and 0.025em, Tailwind's own values

### Requirement: Tailwind v3 preset
`tailwind-preset.cjs` SHALL extend `colors`, `borderRadius`, `boxShadow`, `fontFamily`, `fontSize` and `letterSpacing` with the same names as the v4 theme, each pointing at its `--wm-*` variable. `body` keeps its line height; the other font sizes set the size only.

#### Scenario: v3 colour
- **WHEN** a Tailwind v3 app uses the preset
- **THEN** `bg-muted-foreground` resolves to `var(--wm-muted-foreground)`

### Requirement: Swift values
`WMTokens.swift` SHALL define `WMTokens.<Theme>.<Appearance>` with a static value for each colour role (`Color` in sRGB with opacity), dimension role (`CGFloat`, points) and number role. Shadows, font stacks and motion SHALL NOT be emitted, and their `swift` name in `tokens.json` SHALL be null. Names SHALL be the path without `color.`, in lower camel case (`color.stage.production` → `stageProduction`).

#### Scenario: Board background in Swift
- **WHEN** `WMTokens.Board.Dark.background` is read
- **THEN** it is the colour `#0e1013`

### Requirement: tokens.json
`tokens.json` SHALL contain `defaultTheme`; `themes` (description and appearances of each); `primitives` (path, type, value, CSS name); and `roles`, each with path, type, description, CSS name, Tailwind name, shadcn name or null, Swift name or null, The Means' old name or null, and `values` keyed `<theme>.<appearance>` holding the resolved value and the primitive it aliases (or null). It SHALL be the one file Storybook, Figma and the dials read.

#### Scenario: A role's values
- **WHEN** `color.background` is read from `tokens.json`
- **THEN** `values["site.light"]` is `{ "value": "#e4e4e4", "alias": "palette.neutral.100" }`

### Requirement: Fonts
The package SHALL ship the typefaces its typeface primitives name that devices don't have, each with its licence:
- Inter, as the variable fonts `dist/fonts/InterVariable.woff2` and `dist/fonts/InterVariable-Italic.woff2` from Inter's official release, with `OFL.txt`. `fonts.css` SHALL declare `@font-face` for family `Inter` from those files, with `font-weight: 100 900` and normal and italic styles.
- ABC Areal, as the variable font `dist/fonts/ABCArealVariable.woff2` from Dinamo's release, with Dinamo's licensing terms. `fonts.css` SHALL declare `@font-face` for family `ABC Areal` from that file, with `font-weight: 400 700`, and upright and slanted text both drawn from that one file.

Every `@font-face` SHALL use relative URLs and `font-display: swap`. `tokens.css` SHALL NOT import `fonts.css`; an app opts in by importing it. No font SHALL be loaded from a third-party server.

#### Scenario: An app loads Inter
- **WHEN** an app imports `@ways-means/tokens/tokens.css` and `@ways-means/tokens/fonts.css` and its bundler resolves the font URLs
- **THEN** text set in `var(--wm-font-sans)` under `means` or `site` is drawn in Inter at weights 400, 500, 600 and 700, with no request to another host

#### Scenario: An app that doesn't opt in
- **WHEN** an app imports only `tokens.css`
- **THEN** no font file is downloaded

#### Scenario: Areal is declared but not fetched until used
- **WHEN** an app imports `fonts.css` and no element is set in `ABC Areal`
- **THEN** `ABCArealVariable.woff2` is not downloaded

#### Scenario: Text set in Areal
- **WHEN** an element's font family is `var(--wm-typeface-areal)` at weights 400, 500 and 700, upright and italic
- **THEN** each is drawn from `ABCArealVariable.woff2` from the package, with no weight or slant synthesised by the browser

### Requirement: A colour set at runtime
`theme.css` SHALL define the Tailwind colour `--color-tint` as `var(--wm-tint, var(--wm-muted-foreground))`, so every colour utility and opacity modifier can read a colour that an element sets at runtime. The v3 preset SHALL define a `tint` colour with the same value. `--wm-tint` SHALL be an input, not a role:
- `tokens.css` and every theme appearance SHALL leave it unset;
- `roles.json` SHALL NOT list it;
- `tokens.json` SHALL describe it under `inputs`, with its fallback and the utilities that read it.

#### Scenario: A mark in a runtime colour
- **WHEN** an element with `style="--wm-tint: #d1453b"` has `bg-tint`
- **THEN** its background is `#d1453b`

#### Scenario: A soft fill
- **WHEN** an element with `--wm-tint` set has `bg-tint/20`
- **THEN** its background is that colour at 20% over whatever is behind it

#### Scenario: Not set
- **WHEN** an element with `bg-tint` sits where no ancestor sets `--wm-tint`
- **THEN** its background is `var(--wm-muted-foreground)`

#### Scenario: Not a role
- **WHEN** `tokens.css`, the theme appearances and `roles.json` are read
- **THEN** none sets or lists `--wm-tint`, and `tokens.json` describes it under `inputs`

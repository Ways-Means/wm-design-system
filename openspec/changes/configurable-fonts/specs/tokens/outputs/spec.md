# Spec Delta

## MODIFIED Requirements

### Requirement: Package exports
`@ways-means/tokens` SHALL export `./tokens.css`, `./theme.css`, `./tailwind-preset`, `./tokens.json`, `./WMTokens.swift`, `./fonts.css` and `./fonts` (the font config, as JavaScript with TypeScript declarations), each built into `packages/tokens/dist` by `npm run build`, and SHALL provide the `wm-fonts` command.

#### Scenario: Importing the CSS
- **WHEN** an app imports `@ways-means/tokens/tokens.css`
- **THEN** every role is available as a `--wm-*` variable for the theme and appearance in effect

#### Scenario: Importing the font config
- **WHEN** a TypeScript file imports `defineFonts` from `@ways-means/tokens/fonts`
- **THEN** it resolves, and its config argument is type-checked

### Requirement: CSS variables
`tokens.css` SHALL declare every primitive once on `:root` as `--wm-<path>` (e.g. `--wm-palette-gray-50`) and every role per theme appearance. A role's variable SHALL be `--wm-` followed by its path with the leading `color.` and a trailing `default` dropped and dots as dashes (`color.background` → `--wm-background`, `color.stage.post` → `--wm-stage-post`, `radius.default` → `--wm-radius`). Role values SHALL be resolved values, not references to primitive variables, except that `font.sans` and `font.mono` SHALL be `var(--wm-custom-font-sans, <resolved stack>)` and `var(--wm-custom-font-mono, <resolved stack>)`, so an app's custom font variable takes their place (see tokens/custom-fonts).

#### Scenario: Category tint name
- **WHEN** `color.category.petty-cash.bg` is built
- **THEN** it is `--wm-category-petty-cash-bg`

#### Scenario: A font role
- **WHEN** `font.sans` is built for any theme appearance
- **THEN** it is `--wm-font-sans: var(--wm-custom-font-sans, Inter, …)`, with the theme's resolved stack as the fallback

### Requirement: tokens.json
`tokens.json` SHALL contain `defaultTheme`; `themes` (description and appearances of each); `primitives` (path, type, value, CSS name); and `roles`, each with path, type, description, CSS name, Tailwind name, shadcn name or null, Swift name or null, The Means' old name or null, the custom variable an app sets to replace it or null, and `values` keyed `<theme>.<appearance>` holding the resolved value and the primitive it aliases (or null). It SHALL be the one file Storybook, Figma and the dials read.

#### Scenario: A role's values
- **WHEN** `color.background` is read from `tokens.json`
- **THEN** `values["site.light"]` is `{ "value": "#e4e4e4", "alias": "palette.neutral.100" }`

#### Scenario: A font role's custom variable
- **WHEN** `font.mono` is read from `tokens.json`
- **THEN** its custom variable is `--wm-custom-font-mono`, and `color.background`'s is null

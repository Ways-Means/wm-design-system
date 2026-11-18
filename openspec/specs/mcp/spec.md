# mcp Specification

## Purpose
A read-only MCP server that lets agents find and use the Ways & Means tokens by any name, in any theme, without guessing.

## Requirements

### Requirement: Read-only server over stdio
`@ways-means/mcp` SHALL run as a stdio MCP server named `wm-design-system` whose version is the installed `@ways-means/tokens` version. It SHALL read `@ways-means/tokens/tokens.json` through package resolution, change no files, and mark every tool read-only and idempotent. stdout SHALL carry only protocol messages.

#### Scenario: Startup
- **WHEN** a client connects after `npm run build` in `packages/tokens`
- **THEN** it lists the tools `get_system`, `find_tokens`, `get_token`, `get_theme`, `compare_themes` and the resource `wm://tokens/tokens.json`

### Requirement: System overview
`get_system` SHALL return the default theme, each theme with its description and appearances, the import paths for CSS, fonts, Tailwind v4, Tailwind v3, Swift and JSON, the role and primitive counts, and rules for using the tokens (use roles, how to choose a theme and appearance, fill/text pairs, never edit built files, do not invent names).

#### Scenario: Themes listed
- **WHEN** `get_system` is called
- **THEN** it lists `means` (light, dark), `board` (dark) and `site` (light), with `means` as default

#### Scenario: Font import
- **WHEN** `get_system` is called
- **THEN** its imports include `fonts` as `@ways-means/tokens/fonts.css`

### Requirement: Look up a role by any name
`get_token` SHALL accept a role's path, CSS variable (with or without `var()`), Tailwind name, shadcn name, Swift name or The Means' old variable, ignoring case, and return the role with all its names and its value and alias in every theme appearance. For a primitive it SHALL return the primitive and the roles that use it. For an unknown name it SHALL return an error with near matches and no invented token.

#### Scenario: Old The Means name
- **WHEN** `get_token` is called with `--accent-fill`
- **THEN** it returns `color.primary` with `site.light` value `#ff5f1f`

#### Scenario: Unknown name
- **WHEN** `get_token` is called with `--wm-brand-primary`
- **THEN** the result is an error `unknown_token` with suggestions

### Requirement: Search
`find_tokens` SHALL return roles where every word of the query appears in a name, the description, a value or an alias, optionally limited to one theme and appearance, with a limit (default 20). Primitives SHALL be searched only when asked.

#### Scenario: By value
- **WHEN** `find_tokens` is called with `#ff5f1f`
- **THEN** the results include `color.brand.orange` and `color.primary`

### Requirement: A theme's values
`get_theme` SHALL return every role's CSS variable and value for one theme and appearance (the theme's first appearance when none is given), the theme's description, and the attributes that apply it. An appearance the theme lacks SHALL be an error naming the ones it has.

#### Scenario: Board in light
- **WHEN** `get_theme` is called with `board` and `light`
- **THEN** the result is an error listing `dark`

### Requirement: Differences between themes
`compare_themes` SHALL list, for an optional path prefix, the roles whose value is not the same in every theme appearance, with each value, and count the roles that are the same.

#### Scenario: Stage colours
- **WHEN** `compare_themes` is called with `color.stage`
- **THEN** no roles differ and four are the same

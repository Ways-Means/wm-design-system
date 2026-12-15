# Spec Delta

## ADDED Requirements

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

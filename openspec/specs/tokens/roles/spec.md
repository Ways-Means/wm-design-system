# tokens/roles Specification

## Purpose

The named roles apps use, what each is for, and what it is called in every place it appears.

## Requirements

### Requirement: Role registry
`src/roles.json` SHALL list every role with its path and a description of what it is for. A role MAY name its shadcn/ui variable (`shadcn`) and the variable The Means used before the tokens (`means`). There SHALL be 67 roles.

#### Scenario: Looking up a role
- **WHEN** `color.primary` is read from `tokens.json`
- **THEN** it has the description "The one accent fill: the main button, the scenario being edited.", shadcn name `primary` and The Means' old name `--accent-fill`

### Requirement: Role groups
The roles SHALL be:
- the shadcn colour roles `background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`, `primary`, `primary-foreground`, `secondary`, `secondary-foreground`, `muted`, `muted-foreground`, `accent`, `accent-foreground`, `destructive`, `border`, `input`, `ring`
- the additional colour roles `secondary-hover`, `destructive-wash`, `warn`, `warn-wash`, `good`, `border-strong` and `bar`
- the job stages `color.stage.bidding|production|post|wrapped`
- the Ways & Means palette `color.brand.<name>` with a text colour `color.brand.<name>-ink` for each of green, blue, orange, yellow, purple and red
- the cost category tints `color.category.<name>.bg|fg` for invoice, timecard, expense, check, petty-cash, credit-card, eft, projection and internal
- `shadow.panel` and `shadow.raised`; `radius.default` and `radius.panel`; `font.sans` and `font.mono`; `text.base` and `leading.base`

#### Scenario: shadcn compatibility
- **WHEN** a shadcn/ui component asks for `bg-card` or `text-muted-foreground`
- **THEN** a role of that name exists

### Requirement: Brand palette is the same everywhere
`color.brand.*` and `color.brand.*-ink` SHALL have the same value in every theme and appearance. Each `-ink` SHALL be black when its fill's relative luminance is above 0.179 and white otherwise, the rule ways-means.co uses.

#### Scenario: Ink for orange and blue
- **WHEN** the brand roles are read in any theme
- **THEN** `color.brand.orange-ink` is black and `color.brand.blue-ink` is white

### Requirement: Stage colours are the same everywhere
`color.stage.*` SHALL have the same value in every theme and appearance, so a job's stage reads the same in every app.

#### Scenario: Production
- **WHEN** `color.stage.production` is read in means.light, means.dark, board.dark or site.light
- **THEN** it is `#e8c37f`

### Requirement: The Means' old names
Each of the 25 variables The Means used before the tokens (`--paper`, `--surface`, `--ink`, `--muted`, `--rule`, `--rule-strong`, `--accent`, `--accent-fill`, `--on-accent`, `--accent-wash`, `--head`, `--control`, `--control-hover`, `--bar`, `--warn`, `--warn-wash`, `--bad`, `--bad-wash`, `--good`, `--shadow`, `--raised`, `--radius`, `--radius-panel`, `--sans`, `--mono`) SHALL map to exactly one role.

#### Scenario: Old accent names
- **WHEN** the mapping is read
- **THEN** `--accent` maps to `color.accent-foreground`, `--accent-fill` to `color.primary` and `--accent-wash` to `color.accent`

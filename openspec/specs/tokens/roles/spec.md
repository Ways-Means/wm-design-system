# tokens/roles Specification

## Purpose

The named roles apps use, what each is for, and what it is called in every place it appears.

## Requirements

### Requirement: Role registry
`src/roles.json` SHALL list every role with its path and a description of what it is for. A role MAY name its shadcn/ui variable (`shadcn`) and the variable The Means used before the tokens (`means`). There SHALL be 104 roles.

#### Scenario: Looking up a role
- **WHEN** `color.primary` is read from `tokens.json`
- **THEN** it has the description "The one accent fill: the main button, the scenario being edited.", shadcn name `primary` and The Means' old name `--accent-fill`

#### Scenario: Looking up a type role
- **WHEN** `text.caption` is read from `tokens.json`
- **THEN** it has a description, no shadcn name, no old name, Tailwind name `--text-caption` and the value 11px in every theme appearance

### Requirement: Role groups
The roles SHALL be:
- the shadcn colour roles `background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`, `primary`, `primary-foreground`, `secondary`, `secondary-foreground`, `muted`, `muted-foreground`, `accent`, `accent-foreground`, `destructive`, `border`, `input`, `ring`
- the additional colour roles `secondary-hover`, `destructive-wash`, `warn`, `warn-wash`, `good`, `good-wash`, `border-strong`, `bar` and `overlay` (the backdrop behind a modal)
- the job stages `color.stage.bidding|production|post|wrapped`
- the calendar event kinds `color.event.<kind>` for bid-due, award, prep, scout, shoot, wrap, post, delivery, payment, payroll and creative-dev
- the Ways & Means palette `color.brand.<name>` with a text colour `color.brand.<name>-ink` for each of green, blue, orange, yellow, purple and red
- the cost category tints `color.category.<name>.bg|fg` for invoice, timecard, expense, check, petty-cash, credit-card, eft, projection and internal
- `shadow.panel`, `shadow.raised`, `shadow.popover` (menus and popovers) and `shadow.dialog` (modal windows)
- `radius.xs`, `radius.sm`, `radius.default` (controls), `radius.lg` and `radius.panel`, in increasing order in every theme
- `control.xs`, `control.sm` and `control.md`: the heights of small, compact and standard controls
- `z.sticky`, `z.dock`, `z.modal`, `z.popover` and `z.toast`: stacking layers, in increasing order. Menus and popovers are above modals because they also open from inside them.
- `motion.duration.fast` and `motion.ease`
- `font.sans` and `font.mono`; `text.base` and `leading.base`
- the type sizes `text.caption`, `text.small`, `text.subtitle`, `text.title`, `text.heading`, `text.page-title` and `text.display`, aliasing `size.text.xs`, `sm`, `md`, `lg`, `xl`, `2xl` and `3xl`, in increasing order in every theme, with `text.base` between `text.small` and `text.subtitle`
- the letter spacings `tracking.heading` (slightly tight, for large headings and names), `tracking.label` (small labels) and `tracking.caps` (uppercase labels and heading rows)

#### Scenario: shadcn compatibility
- **WHEN** a shadcn/ui component asks for `bg-card` or `text-muted-foreground`
- **THEN** a role of that name exists

#### Scenario: Radius steps in The Means
- **WHEN** the radius roles are read in `means.light`
- **THEN** `radius.xs`, `radius.sm`, `radius.default`, `radius.lg` and `radius.panel` are 4, 6, 8, 10 and 12px

#### Scenario: Layers stack in order
- **WHEN** the `z.*` roles are read in any theme appearance
- **THEN** `z.sticky` < `z.dock` < `z.modal` < `z.popover` < `z.toast`

#### Scenario: A modal's backdrop
- **WHEN** `color.overlay` is read in `means.light` and `means.dark`
- **THEN** it is black at 30% and black at 50%

#### Scenario: Type steps in order
- **WHEN** the text roles are read in `means.light`
- **THEN** `text.caption`, `text.small`, `text.base`, `text.subtitle`, `text.title`, `text.heading`, `text.page-title` and `text.display` are 11, 12, 13, 14, 15, 17, 22 and 28px

#### Scenario: Letter spacing
- **WHEN** the tracking roles are read in any theme appearance
- **THEN** `tracking.heading`, `tracking.label` and `tracking.caps` are −0.02em, 0.04em and 0.06em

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

### Requirement: Event colours are the same everywhere
`color.event.*` SHALL have the same value in every theme and appearance, so a calendar entry's kind reads the same in every app.

#### Scenario: Shoot days
- **WHEN** `color.event.shoot` is read in means.light, means.dark, board.dark or site.light
- **THEN** it is `#d1453b`

### Requirement: Readable text in The Means and the board
In `means.light`, `means.dark` and `board.dark`, each text-on-fill pair the components use SHALL have a contrast ratio of at least 4.5:1 (WCAG AA for normal text):
- `primary-foreground` on `primary`
- `secondary-foreground` on `secondary` and on `secondary-hover`
- `foreground` on `background` and on `card`
- `muted-foreground` on `background`, `card` and `muted`
- `accent-foreground` on `accent` and on `background`
- `destructive` on `destructive-wash` and on `background`
- `warn` on `warn-wash`
- `good` on `good-wash`, `background` and `card`
- each `color.category.<name>.fg` on its `.bg`

The site theme keeps ways-means.co's own values and is not held to this.

#### Scenario: Primary button in dark
- **WHEN** `color.primary-foreground` and `color.primary` are read in `means.dark`
- **THEN** their contrast ratio is at least 4.5:1

#### Scenario: Good badge
- **WHEN** `color.good` and `color.good-wash` are read in `means.light`
- **THEN** their contrast ratio is at least 4.5:1

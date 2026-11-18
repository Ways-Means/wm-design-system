## MODIFIED Requirements

### Requirement: Role registry
`src/roles.json` SHALL list every role with its path and a description of what it is for. A role MAY name its shadcn/ui variable (`shadcn`) and the variable The Means used before the tokens (`means`). There SHALL be 93 roles.

#### Scenario: Looking up a role
- **WHEN** `color.primary` is read from `tokens.json`
- **THEN** it has the description "The one accent fill: the main button, the scenario being edited.", shadcn name `primary` and The Means' old name `--accent-fill`

### Requirement: Role groups
The roles SHALL be:
- the shadcn colour roles `background`, `foreground`, `card`, `card-foreground`, `popover`, `popover-foreground`, `primary`, `primary-foreground`, `secondary`, `secondary-foreground`, `muted`, `muted-foreground`, `accent`, `accent-foreground`, `destructive`, `border`, `input`, `ring`
- the additional colour roles `secondary-hover`, `destructive-wash`, `warn`, `warn-wash`, `good`, `border-strong` and `bar`
- the job stages `color.stage.bidding|production|post|wrapped`
- the calendar event kinds `color.event.<kind>` for bid-due, award, prep, scout, shoot, wrap, post, delivery, payment, payroll and creative-dev
- the Ways & Means palette `color.brand.<name>` with a text colour `color.brand.<name>-ink` for each of green, blue, orange, yellow, purple and red
- the cost category tints `color.category.<name>.bg|fg` for invoice, timecard, expense, check, petty-cash, credit-card, eft, projection and internal
- `shadow.panel`, `shadow.raised`, `shadow.popover` (menus and popovers) and `shadow.dialog` (modal windows)
- `radius.xs`, `radius.sm`, `radius.default` (controls), `radius.lg` and `radius.panel`, in increasing order in every theme
- `control.xs`, `control.sm` and `control.md`: the heights of small, compact and standard controls
- `z.sticky`, `z.dock`, `z.popover`, `z.modal` and `z.toast`: stacking layers, in increasing order
- `motion.duration.fast` and `motion.ease`
- `font.sans` and `font.mono`; `text.base` and `leading.base`

#### Scenario: shadcn compatibility
- **WHEN** a shadcn/ui component asks for `bg-card` or `text-muted-foreground`
- **THEN** a role of that name exists

#### Scenario: Radius steps in The Means
- **WHEN** the radius roles are read in `means.light`
- **THEN** `radius.xs`, `radius.sm`, `radius.default`, `radius.lg` and `radius.panel` are 4, 6, 8, 10 and 12px

#### Scenario: Layers stack in order
- **WHEN** the `z.*` roles are read in any theme appearance
- **THEN** `z.sticky` < `z.dock` < `z.popover` < `z.modal` < `z.toast`

## ADDED Requirements

### Requirement: Event colours are the same everywhere
`color.event.*` SHALL have the same value in every theme and appearance, so a calendar entry's kind reads the same in every app.

#### Scenario: Shoot days
- **WHEN** `color.event.shoot` is read in means.light, means.dark, board.dark or site.light
- **THEN** it is `#d1453b`

# Spec Delta

## MODIFIED Requirements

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

## MODIFIED Requirements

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

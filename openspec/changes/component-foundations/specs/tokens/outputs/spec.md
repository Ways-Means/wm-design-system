## MODIFIED Requirements

### Requirement: Tailwind v4 theme
`theme.css` SHALL be an `@theme inline` block mapping each role to a Tailwind theme variable that points at its `--wm-*` variable, so utilities follow theme changes:
- colours as `--color-<name>`
- shadows as `--shadow-<name>`
- `radius.default` as `--radius-control`, `radius.panel` as `--radius-panel`, and other radii as `--radius-<name>`
- control heights as `--spacing-control-<name>`
- `motion.ease` as `--ease-standard`
- fonts as `--font-<name>`
- `text.base` / `leading.base` as `--text-body` / `--text-body--line-height` (not `--text-base`, which Tailwind apps rely on being 16px)

`z.*` and `motion.duration.fast` SHALL have no Tailwind name; they are used through their `--wm-*` variables.

`theme.css` SHALL also map Tailwind's stock scales onto the roles, so stock shadcn/ui classes take the tokens:
- `--radius-md` → `radius.default`
- `--radius-xl` → `radius.panel`
- `--shadow-xs` → `shadow.raised`
- `--shadow-sm` → `shadow.panel`
- `--shadow-md` → `shadow.popover`
- `--shadow-lg` → `shadow.dialog`

Every value in `theme.css` SHALL be a `var(--wm-*)` reference.

#### Scenario: Utility follows the theme
- **WHEN** an element with `bg-primary` is inside `data-wm-theme="site"`
- **THEN** its background is `#ff5f1f`

#### Scenario: Stock shadcn radius
- **WHEN** an element with `rounded-md` is inside `data-wm-theme="board"`
- **THEN** its corner radius is 6px, the board control radius

#### Scenario: Control height
- **WHEN** an element has `h-control-md`
- **THEN** its height is `var(--wm-control-md)`, 28px in every theme

### Requirement: Swift values
`WMTokens.swift` SHALL define `WMTokens.<Theme>.<Appearance>` with a static value for each colour role (`Color` in sRGB with opacity), dimension role (`CGFloat`, points) and number role. Shadows, font stacks and motion SHALL NOT be emitted, and their `swift` name in `tokens.json` SHALL be null. Names SHALL be the path without `color.`, in lower camel case (`color.stage.production` → `stageProduction`).

#### Scenario: Board background in Swift
- **WHEN** `WMTokens.Board.Dark.background` is read
- **THEN** it is the colour `#0e1013`

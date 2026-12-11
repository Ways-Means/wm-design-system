# Spec Delta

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

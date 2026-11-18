# Proposal

## Why

`@ways-means/ui` (shadcn on Radix, Tailwind v4) is the next step in the
component-library plan. Its components use Tailwind's stock scales: `rounded-xs`
to `rounded-xl` and `shadow-xs` to `shadow-lg`. The tokens only give two radii
(`--radius-control`, `--radius-panel`) and two shadows. Without more, shadcn's
stock classes fall back to Tailwind's default values instead of the tokens.

The Means also hard-codes values that every component will need:
- 14 radii
- 13 unnamed z-index values
- control heights of 20, 22 and 28px
- one motion value
- 11 calendar event colours as raw hex (issue the-means#3, Phase 1)

They belong in the tokens before components are built on them.

## What Changes

- **Radius:** new roles `radius.xs`, `radius.sm` and `radius.lg` fill the steps
  around `radius.default` (control, the `md` step) and `radius.panel` (the `xl`
  step). Means and site use 4/6/8/10/12; board uses 2/4/6/8/8.
- **Shadows:** new roles `shadow.popover` (menus, popovers) and `shadow.dialog`
  (modal windows), from the two shadows The Means draws by hand today.
  `theme.css` also exposes Tailwind's scale on the roles:
  - `shadow-xs` → raised
  - `shadow-sm` → panel
  - `shadow-md` → popover
  - `shadow-lg` → dialog
- **Control heights:** new roles `control.xs|sm|md` (20, 22, 28px), available
  in Tailwind as `h-control-xs`, `h-control-sm` and `h-control-md`.
- **Layers:** new roles `z.sticky|dock|popover|modal|toast` (10, 20, 40, 50,
  60), as `--wm-z-*` variables.
- **Motion:** new roles `motion.duration.fast` (120ms) and `motion.ease`
  (CSS `ease`), as `--wm-*` variables, plus `ease-standard` in Tailwind.
- **Calendar event colours:** `color.event.<kind>` for bid-due, award, prep,
  scout, shoot, wrap, post, delivery, payment, payroll and creative-dev. Like
  the stage colours, they are the same in every theme and appearance, and take
  the values The Means uses now.
- **`theme.css` aliases:** `--radius-md` points at the control radius and
  `--radius-xl` at the panel radius, so stock shadcn classes resolve to the
  tokens.

No existing role is renamed, removed or changed.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `tokens/roles`: the registry grows from 67 to 93 roles. The role groups gain
  the radius, shadow, control, layer, motion and event roles. Event colours are
  the same everywhere.
- `tokens/outputs`: the Tailwind v4 theme maps the new roles and Tailwind's
  radius and shadow scales. Swift leaves out motion as well as shadows and font
  stacks.
- `storybook`: the Stage page also shows the calendar colours, Space/radius/shadow
  shows controls, layers and motion, and the mapping marks roles with no
  Tailwind name.
- `figma`: the effect styles include Popover and Dialog for each Means
  appearance.

## Impact

- **Consumers:**
  - **Storybook:** the Space/radius/shadow page shows the new steps, and the
    token mapping lists the new roles.
  - **Figma:** new variables and two effect styles per appearance, plus a
    Changelog line.
  - **The Means:** nothing changes until components use these roles. Its 25 old
    variables resolve as before.
  - **Statusboard and ways-means.co:** no effect.
- **Visible values:** none change. Every new role is additive.
- **Version:** `@ways-means/tokens` 0.3.0 → **0.4.0** (minor: new roles).
- **Code:** `src/roles.json`, `src/themes/means/{light,dark}.json`,
  `src/themes/board/dark.json`, and `build.mjs` (Tailwind names for the new
  groups and the scale aliases), plus tests.

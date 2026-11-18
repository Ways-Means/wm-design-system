# Design

## Context

See proposal.md for why. The work is in `packages/tokens/build.mjs`, which
writes every output from `roles.json` and the theme files:

- **`tailwindName()`** maps each role's group to a Tailwind theme variable. It
  throws on any group it doesn't know, so `control`, `z` and `motion` need
  cases.
- **The Tailwind v3 preset** is built from the same names, grouped by role group.
- **Swift** emits colour, dimension and number roles only. That decides by type,
  so `$type: duration` and `cubicBezier` are already left out.
- **Style Dictionary** resolves the themes with the `color/css`,
  `shadow/css/shorthand` and `fontFamily/css` transforms. There is no transform
  for `cubicBezier` yet.

The values come from The Means' `styles.css`:
- **Radii:** 6px (×24), 10px (×14), 8px, 4px and 999px.
- **z-index:** small numbers (1–6) for sticky cells. 20–70 for the
  changes panel, landing panel, popovers (30–40), menus and dialog backdrops
  (50), the drop overlay and order window (60), and the cell offers list (70).
- **Popover shadow:** `0 8px 24px rgba(0,0,0,0.16)`.
- **Dialog shadow:** `0 12px 40px rgba(0,0,0,0.25)`.
- **Motion:** `0.12s ease`.
- **Calendar kinds:** `.kind-*` at lines 3901–3956, one value in both appearances.

## Goals / Non-Goals

**Goals:**
- Stock shadcn/ui classes (`rounded-md`, `shadow-xs`, `shadow-lg`) resolve to
  the tokens with no per-component overrides.
- Every new value is a role, so it can vary by theme and the dials and Figma
  can see it.

**Non-Goals:**
- Changing any existing value, or how The Means looks.
- Moving The Means' own z-index values onto the layers. That happens as its
  overlays move to `@ways-means/ui`, which uses `z.*`.
- Chart, sidebar or `destructive-foreground` roles. They wait until a component
  needs them.
- A spacing scale. Tailwind's 4px `--spacing` already matches `space.*`.
- Focus-ring width and offset. shadcn's ring utilities on `color.ring` are
  enough for now.

## Decisions

**Radius steps as roles that vary by theme, not as primitives in `theme.css`.**
`radius.xs|sm|lg` are roles (4/6/10 in means and site; 2/4/8 in board).
`radius.default` stays the `md` step and `radius.panel` the `xl` step. The
board theme's softer controls (6/8) then carry through to every stock class.
Rejected: pointing `--radius-sm` straight at a primitive, which would ignore the
board theme.

**Tailwind's scale as aliases in `theme.css`, not as more roles.** The four
stock shadow steps and `--radius-md`/`--radius-xl` are extra lines in
`theme.css` that point at the purpose-named roles' `--wm-*` variables:
- `--shadow-xs` → `var(--wm-shadow-raised)`
- `--shadow-sm` → `var(--wm-shadow-panel)`
- `--shadow-md` → `var(--wm-shadow-popover)`
- `--shadow-lg` → `var(--wm-shadow-dialog)`
- `--radius-md` → `var(--wm-radius)`
- `--radius-xl` → `var(--wm-radius-panel)`

Roles stay named by purpose (the project rule), and nothing is duplicated.
Rejected: roles named `shadow.xs` and the like (named by size, not purpose), and
DTCG references between roles (`tokens.json` aliases must point at primitives;
a test enforces this).

**Control heights through the spacing namespace.**
`control.xs|sm|md` → `--spacing-control-xs|sm|md`. In Tailwind v4 that gives
`h-control-md`, `min-h-control-sm` and `size-control-xs` with no plugin. Raw
values (20/22/28px) live in the means files and the other themes inherit them.

**Layers and duration as CSS variables only.** Tailwind v4 has no `z-index` or
`duration` theme namespace. Components write `z-(--wm-z-modal)` and
`duration-(--wm-motion-duration-fast)`. Their `tailwind` name in `tokens.json`
is `null`. The `theme.css` writer, the v3 preset and the Storybook mapping table
skip null names. `z.*` are `number` roles, so Swift gets them; motion has no
Swift value.

**`motion.ease` as a DTCG `cubicBezier` `[0.25, 0.1, 0.25, 1]`** (CSS `ease`),
written out by adding Style Dictionary's `cubicBezier/css` transform.
Tailwind: `--ease-standard`.

**Event colours as raw values in `means/light.json` and `means/dark.json`**
(each appearance is its own file chain). Board and site inherit them from the
means file they start from, like the stage colours. A test asserts they're
identical everywhere. The same goes for `control`, `z` and `motion`. They aren't primitives because each is used by
exactly one role.

**CSS names follow the existing rule:**
- `--wm-event-shoot`
- `--wm-control-md`
- `--wm-z-modal`
- `--wm-motion-duration-fast`
- `--wm-motion-ease`
- `--wm-radius-xs`
- `--wm-shadow-dialog`

## Risks / Trade-offs

- [Board and site inherit `control`, `z` and `motion` from the means files] →
  intended. These are behaviour, not look. A theme can still override them.
- [Popover and dialog shadows are the same in light and dark] → that's what
  The Means draws today. Dark can be tuned later as a value change.
- [`--radius-md` and the others shadow Tailwind's own defaults for every app
  that imports `theme.css`] → this is the point. An app that wants Tailwind's
  stock radii doesn't import `theme.css`.
- [93 roles makes the Figma theme collections larger] → the counts stay derived
  from `tokens.json`, and the read-back check catches drift.

## Migration Plan

Tokens 0.4.0, published on merge. Figma gets the new variables, the two new
effect styles per Means appearance, and a Changelog line. The Means takes 0.4.0
when `@ways-means/ui` needs it (phase C of the plan). Nothing visible changes in
the meantime.

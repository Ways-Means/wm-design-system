# Proposal

## Why

The tokens have a type scale (`size.text.xs` … `3xl`, 11–28px), but only one step reaches Tailwind: `text.base` as `text-body` (13px). The other steps are primitives with no role, so `theme.css` gives them no utility. The components get around this with arbitrary values: 29 `text-[length:var(--wm-size-text-*)]` and three `tracking-[…]` in `packages/ui/src`.

An app that follows the system's own rules (no arbitrary values for how something looks, no hand-written `var(--…)`) has no legal way to set 11px or 12px text, which is what dense views, figures, captions and table headings use most. Tailwind's stock `text-xs` (12px) and `text-sm` (14px) are available, but they aren't tokens and don't match the scale.

Letter spacing has the same gap. Small uppercase labels and headings need a few fixed amounts, and there's no token for any of them. An app migrating to the system currently uses seven different amounts: 0.02, 0.04, 0.05, 0.06 and 0.08em for caps and labels, and −0.01 and −0.02em for headings.

## What Changes

- **Type size roles**, one per step of the scale, named by purpose so they don't collide with Tailwind's stock names:

  | Role | Size | Utility | For |
  |---|---|---|---|
  | `text.caption` | `size.text.xs`, 11px | `text-caption` | hints, table headings, small labels |
  | `text.small` | `size.text.sm`, 12px | `text-small` | figures, secondary text in dense views |
  | `text.base` | `size.text.base`, 13px | `text-body` (unchanged) | body text |
  | `text.subtitle` | `size.text.md`, 14px | `text-subtitle` | a step above body: a subtitle, a prominent field |
  | `text.title` | `size.text.lg`, 15px | `text-title` | dialog and panel titles, a total that stands out |
  | `text.heading` | `size.text.xl`, 17px | `text-heading` | a heading inside a page |
  | `text.page-title` | `size.text.2xl`, 22px | `text-page-title` | a page's title |
  | `text.display` | `size.text.3xl`, 28px | `text-display` | the largest figure or name on a screen |

  Each utility sets the font size only. The line height stays inherited (the body's 1.4), as it does with today's arbitrary values, so swapping one for the other changes nothing. A `leading-*` utility is added where a different line height is wanted.
- **Letter-spacing roles**, three steps collapsing today's seven:

  | Role | Value | Utility | For |
  |---|---|---|---|
  | `tracking.heading` | −0.02em | `tracking-heading` | large headings and names, set slightly tight |
  | `tracking.label` | 0.04em | `tracking-label` | small labels in sentence or title case |
  | `tracking.caps` | 0.06em | `tracking-caps` | uppercase labels and heading rows |

  New primitives `size.tracking.tight` (−0.02em), `wide` (0.04em) and `caps` (0.06em) hold the values.
- **`theme.css` and the v3 preset** map the new roles: `text.<name>` to `--text-<name>` (as `text.base` already maps to `--text-body`), and `tracking.<name>` to `--tracking-<name>`. Tailwind's stock `text-xs` … `text-9xl` and `tracking-tight` … `tracking-widest` are left as they are.
- **The components use the utilities**:
  - Every `text-[length:var(--wm-size-text-*)]` becomes the matching `text-*` utility.
  - The three `tracking-[…]` become `tracking-caps`.
  - A rule in `test/rules.test.ts` forbids arbitrary sizes and letter spacing from coming back.
  - Sizes don't change. The one visible change is PanelTitle's letter spacing, 0.05 → 0.06em (see design.md).

## Capabilities

### New Capabilities

### Modified Capabilities
- `tokens/roles`: the type size and letter-spacing roles.
- `tokens/source`: the letter-spacing primitives.
- `tokens/outputs`: the new Tailwind names in `theme.css` and the v3 preset.
- `components`: type sizes and letter spacing only through the utilities.
- `figma`: the new variables, and text styles named after the roles.
- `storybook`: the Type page shows each role with its utility.

## Impact

- **Consumers:**
  - **Apps on the packages:** they gain `text-caption`, `text-small`, `text-subtitle`, `text-title`, `text-heading`, `text-page-title`, `text-display`, `tracking-heading`, `tracking-label` and `tracking-caps`. Nothing an app uses today changes value: Tailwind's stock `text-xs`/`text-sm` and `tracking-*` keep their values, and so do `text-body` and the `--wm-size-text-*` variables. Apps move to the new utilities at their own pace.
  - **Components:** no size changes. PanelTitle's letter spacing is 0.01em wider (about 0.1px per letter at 12px).
  - **Figma:** ten new variables in each theme collection, and the text styles renamed after the roles.
  - **Storybook:** the Type page lists the roles and their utilities.
- **Visible values:** no existing token changes value. The only visible change is PanelTitle's letter spacing, as above.
- **Versions:**
  - `@ways-means/tokens`: 0.8.0 → next minor, by changeset (new roles and primitives; nothing renamed or removed).
  - `@ways-means/ui`: next minor, by changeset (it now needs the new tokens, and PanelTitle's letter spacing changes slightly).
- **Order with `add-paper-theme`** (open as #5):
  - Both changes add roles, so their counts and the "Role groups" list touch the same lines.
  - Whichever is archived second rebases its spec deltas on the other. The role count then adds up: 95 + 3 (paper) + 10 (this change) = 108.
  - If paper lands first, this change's apply also sets the new roles in the paper theme. They inherit `means` light's values unless paper wants its own, so nothing extra is needed unless paper's 12px body should bring its smaller steps down with it.

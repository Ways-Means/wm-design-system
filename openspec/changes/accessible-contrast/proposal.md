# Proposal

## Why

The first story tests for `@ways-means/ui` (accessibility checks in The Means'
light and dark) found two token problems:
- **White on The Means' dark `primary`** (`#0a84ff`) is 3.65:1, under WCAG AA's
  4.5:1 for 13px text. Every primary button in dark fails, and the board, which
  takes `primary` from The Means' dark, does too.
- **`good` has no wash colour.** `warn` and `destructive` have one; a good-toned
  badge built from `good` at low opacity can't reach 4.5:1.

A full check of every text-on-fill pair the components use, in The Means' and
the board's appearances, finds no other failures. The site theme keeps
ways-means.co's own faint values on purpose and is not held to contrast.

## What Changes

- **The Means' dark `color.primary`:** `palette.blue.500` (`#0a84ff`) →
  `palette.blue.600` (`#0071e3`), the light appearance's blue. White on it is
  4.70:1. The board follows, since it inherits `primary`. **Visible change:**
  primary buttons, the scenario being edited and checked checkboxes in dark are
  a deeper blue.
- **New role `color.good-wash`:** a pale fill behind `good` text, like
  `warn-wash` and `destructive-wash`. It's `#e8f6ec` in light (4.83:1) and
  `#14301c` in dark (7.07:1, and 7.96:1 with the board's `good`). These are new
  primitives `palette.green.100` and `palette.green.950`.
- **A contrast test:** every text-on-fill pair the components use must reach
  4.5:1 in The Means' light and dark and the board's dark.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `tokens/roles`: 94 roles. The additional colour roles gain `good-wash`. A new
  requirement holds text-on-fill pairs to 4.5:1 in The Means and the board.

## Impact

- **The Means:**
  - In dark, `--accent-fill` (its old name for `primary`) becomes `#0071e3`; it's
    the one visible change.
  - In light, nothing changes.
- **Board:** the same deeper blue for `primary`. The statusboard doesn't use the
  tokens yet.
- **Site, Storybook and Figma:**
  - Site: no change.
  - Storybook: the new role appears on the Colour roles page.
  - Figma: the new primitives and role, the dark primary's alias, and a Changelog
    line.
- **Version:** `@ways-means/tokens` 0.4.0 → **0.5.0** (minor: a changed value
  and a new role).
- **`@ways-means/ui`:** it then requires `^0.5.0`. Its good badge uses
  `good-wash`.

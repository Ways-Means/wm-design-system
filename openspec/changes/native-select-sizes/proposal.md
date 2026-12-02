# Proposal

## Why

Moving The Means' selects onto NativeSelect (the-means#3, #57 to #60) found two looks it doesn't have:

- **Small pickers** in the Proposal editor ("Insert a field…", a list item's section link): 22px tall, 11px text. #58 kept that look by sizing the inner `select` from outside (`[&_select]:h-control-sm …`).
- **Selects on a toolbar's track** in the Title page and Bid letter tools (Size, Colour, Letter, Margin, Field): no border, on `card`, on the segmented track beside ToggleGroup items. There are seven of them, and they're still raw because NativeSelect is always bordered and 28px.

Both looks are about the select itself, so they belong in the component, not in overrides in each app.

## What Changes

- **NativeSelect** takes `size`, `md` (default, `control.md`, body text, as today) or `sm` (`control.sm`, `size.text.sm`, a smaller chevron).
- **NativeSelect** takes `variant`, `default` (as today: bordered with `border-strong`, on `card`) or `track`: no border, on `card`, with `radius.md`, for a select set on a segmented track beside its items. A `track` select is meant to be `size="sm"`, the height of a track's items.
- The `select` element's own `size` attribute (rows shown in a list box) is left out of the props, since a list box isn't what NativeSelect is for.
- **Storybook:** the NativeSelect page shows both sizes and a select on a track beside a ToggleGroup.

## Capabilities

### Modified Capabilities

- `components`: NativeSelect's sizes and variants.

## Impact

- **Consumers:**
  - **The Means**, in its own PRs: the seven toolbar selects move onto `variant="track" size="sm"`, and #58's two pickers drop their `[&_select]` overrides for `size="sm"`.
  - **Storybook:** two new stories.
  - **Figma, statusboard and ways-means.co:** none.
- **Visible values:** none for existing uses (the defaults are today's look). In The Means:
  - The toolbar selects go from 24px to 22px tall, level with the toggle items beside them.
  - The small pickers go from 11px to 12px text.
- **Version:** `@ways-means/ui` 0.7.0 → 0.8.0, a minor bump for new props. `@ways-means/tokens` is unchanged.

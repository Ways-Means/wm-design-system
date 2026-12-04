# Proposal

## Why

The Means has three sortable table headings, each built by hand, and each different:

- **Recorded costs** (`CostsView`'s `head()`): a text-sized button. Hover and the sorted column turn `accent`, with an 8px arrow.
- **Fringes and Globals** (`useSortHeadings`): the whole `th` is clickable, but there's no button. The headings can't be reached or sorted from the keyboard.
- **History and Past jobs** (`SortTh`): a button that fills the heading, `foreground` on hover and when sorted, with a 9px arrow.

The global button rule also gives two of them a grey hover fill. A sortable heading is a common part of a table, so Table should have one: one look, keyboard-operable, with `aria-sort`.

## What Changes

- **TableHead `sort` and `onSort`:** `sort` is `ascending`, `descending` or `none`, and `onSort` is called when the heading is clicked or pressed.
  - With `sort` set, the head's children become a button that fills the head.
  - The button is `muted-foreground`, and `foreground` when hovered or when its column is sorted.
  - An arrow shows which way: after the label, or before it in a `numeric` head. Its space is kept when the column isn't sorted, so nothing shifts.
  - There's no hover fill, and the button has the usual focus ring.
  - The head carries `aria-sort`.
- **Sorting stays the app's.** Table doesn't order rows. Costs and History sort what's shown, while Fringes and Globals reorder the budget itself. Each keeps its own logic and passes `sort` and `onSort`.
- **Storybook:** a Table story, "Sortable columns", with a play test (click, keyboard, `aria-sort`, widths), and an MDX section.

## Capabilities

### Modified Capabilities

- `components`: TableHead's `sort` and `onSort`, and the accessibility of a sortable heading.

## Impact

- **Consumers:**
  - **The Means**, in its own PR: Costs, Fringes, Globals, History and Past jobs move to `sort` and `onSort`. `SortTh` and `useSortHeadings`' heading props go, and so do the legacy `th.sortable`, `button.sort` and `.sort-arrow` rules.
  - **Storybook:** one new story.
  - **Figma, statusboard and ways-means.co:** none.
- **Visible values:** none for existing Table uses. In The Means, all five tables change slightly, to the one look:
  - Costs loses its accent hover.
  - History loses its grey hover fill.
  - Fringes and Globals gain a button and a tab stop.
  - Every arrow takes the same size.

  The Means' PR will show these with before and after screenshots.
- **Version:** `@ways-means/ui` 0.12.0 → 0.13.0, a minor bump for new props. `@ways-means/tokens` is unchanged.

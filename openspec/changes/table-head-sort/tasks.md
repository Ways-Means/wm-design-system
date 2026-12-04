# Tasks

## 1. Component

- [ ] 1.1 TableHead `sort` (`ascending` | `descending` | `none`) and `onSort`. With `sort`, the children go in a button that fills the head: `muted-foreground`, and `foreground` on hover and when sorted, with no fill. The head's padding moves to the button, and the focus ring is the usual `ring-3 ring-ring/50`, inset. `ArrowUp` or `ArrowDown` at 12px, `aria-hidden`, goes after the label or before it in a `numeric` head, with its slot kept when `none`. The head takes `aria-sort`. Without `sort`, the head is unchanged. Add type tests (an unknown `sort` value is an error). Verify the type check and the rules tests.

## 2. Storybook

- [ ] 2.1 Story "Sortable columns" (a vendor list sorted by name, with a figure column), with a play test:
  - clicking a head calls `onSort` and the story re-sorts
  - Enter on the focused button sorts
  - `aria-sort` follows
  - an unsorted head is as wide as a sorted one
  - a sorted label is `foreground`
  - a numeric head's arrow comes before its label

  Add an MDX section. Verify the story tests and a11y in means light and dark.

## 3. Release

- [ ] 3.1 Bump `packages/ui` to 0.13.0 and the README's install line. Verify `openspec validate table-head-sort --strict`, `npm test`, the Storybook build and the story tests. Open a pull request. After the merge, confirm 0.13.0 is published.

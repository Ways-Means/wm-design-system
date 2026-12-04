# Tasks

## 1. Component

- [x] 1.1 TableHead `aside?: React.ReactNode`, rendered after the children, and with `sort` after the button rather than in it. With `aside`, the head is `aria-labelledby` its label (the button, or a span around the children). Add a type test. Verify the type check and the rules tests.

## 2. Storybook

- [x] 2.1 Give the "Sortable columns" story's heads a `ResizeHandle` each through `aside`, and extend its play test:
  - the handle is in the head but not in the button
  - the button's name and the column header's are the label alone
  - dragging the handle, or pressing a key on it, doesn't call `onSort`
  - the button still fills the head

  Update the MDX section. Verify the story tests and a11y in means light and dark.

## 3. Release

- [ ] 3.1 Bump `packages/ui` to 0.14.0 and the README's install line. Verify `openspec validate table-head-aside --strict`, `npm test`, the Storybook build and the story tests. Open a pull request. After the merge, confirm 0.14.0 is published.

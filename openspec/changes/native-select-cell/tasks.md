# Tasks

## 1. Component

- [x] 1.1 Move Badge's category class map to `lib/category.ts`. NativeSelect: `variant="cell"` (full width and height, no border, no fill, `px-1`, small chevron, inset ring, inherited font size and colour) and `category` (a pill in Badge's colours for that category, chevron in its `fg`). Type checks (an unknown category is an error). Verify the type check and the rules tests.

## 2. Storybook

- [x] 2.1 Stories "In a table cell" (a Table row of cell selects) and "A category" (each category as a pill in a cell), with play tests: a cell select is as tall as its row and has no border; a category pill has that category's background; focus shows an inset ring. MDX sections. Verify the story tests and a11y in means light and dark.

## 3. Release

- [ ] 3.1 Bump `packages/ui` to 0.11.0 and the README's install line. Verify `openspec validate native-select-cell --strict`, `npm test`, the Storybook build and the story tests. Open a pull request. After the merge, confirm 0.11.0 is published.

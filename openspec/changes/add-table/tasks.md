# Tasks

## 1. Components

- [ ] 1.1 Add Table, TableScroll, TableHeader, TableBody, TableFooter, TableRow (`variant` default, heading, total, detail; `selected`; `interactive`), TableHead and TableCell (`numeric`, `focus`, `sticky` true or pixels; TableHead `scope="col"` by default) and TableCaption, with the shadcn CLI and rewritten onto the roles. Export them with their props types. Add type checks. Verify the type check and the rules tests.

## 2. Storybook

- [ ] 2.1 A Table page: a ledger (vendors, with an interactive row holding a link, and a selected row), a top sheet (heading, charge and total rows, a focus column, an opened section in a detail row) and a section's lines (sticky No. and Description, in TableScroll). Play tests: the header stays at the top as its window scrolls; the sticky columns stay in view as the lines scroll sideways; a figure is right-aligned in the mono face; the table is named by its caption; heads are column headers. Verify the story tests and the a11y checks in means light and dark.

## 3. Release

- [ ] 3.1 Bump `packages/ui` to 0.9.0 and the README's install line. Verify `openspec validate add-table --strict`, `npm test`, the Storybook build and the story tests. Open a pull request. After the merge, confirm 0.9.0 is published.

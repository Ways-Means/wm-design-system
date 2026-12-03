# Tasks

## 1. Component

- [ ] 1.1 TableHeader `variant` `default` | `quiet`, passed to TableHead by context. In `quiet`, a TableHead is on `card` at `size.text.sm`, semibold; a `focus` head keeps `accent`. Type checks (an unknown variant is an error). Verify the type check and the rules tests.

## 2. Storybook

- [ ] 2.1 Story "Quiet headings" (a log) with a play test: a quiet head is on `card`, 12px, 600, with the `border` rule under it, and still sticks. MDX section on when to use which. Verify the story tests and a11y in means light and dark.

## 3. Release

- [ ] 3.1 Bump `packages/ui` to 0.12.0 and the README's install line. Verify `openspec validate table-header-quiet --strict`, `npm test`, the Storybook build and the story tests. Open a pull request. After the merge, confirm 0.12.0 is published.

# Tasks

## 1. Component

- [ ] 1.1 `useSuggestions({ items, open, onPick })` → `{ inputProps, onKeyDown, listProps }`, and `SuggestionList` on a non-modal Radix Popover anchored to the field, with focus kept in the field. Item type: `value`, `label`, `detail?`, `named?`, `disabled?`. Export both and their types. Type tests. Verify the type check and the rules tests.

## 2. Storybook

- [ ] 2.1 A Suggestions page with play tests in means light and dark, with a11y:
  - typing filters budget lines
  - the input is a `combobox` whose `aria-activedescendant` follows ArrowDown and ArrowUp
  - Enter with nothing highlighted keeps the text
  - Enter on a choice picks it
  - a click picks without blurring the field
  - Escape closes the list and leaves the field focused
  - inside an open Dialog, the list is topmost and Escape closes only the list

  Add its docs.

## 3. Release

- [ ] 3.1 Bump `packages/ui` to 0.16.0 and the README's install line. Verify `openspec validate suggestions --strict`, `npm test`, the Storybook build and the story tests. Open a pull request. After the merge, confirm 0.16.0 is published.

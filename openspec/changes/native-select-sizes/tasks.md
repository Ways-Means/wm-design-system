# Tasks

## 1. Component

- [x] 1.1 NativeSelect: `size` (`md`, `sm`) and `variant` (`default`, `track`) as typed `cva` variants, the chevron sized with them, and the `select`'s own `size` attribute left out of the props. Export `nativeSelectVariants`. Add type checks. Verify the type check and the rules tests.

## 2. Storybook

- [x] 2.1 Stories: Small, and On a track (beside a ToggleGroup on `segmentedListVariants`), with play tests: `sm` is `control.sm` tall, `track` has no border, both still choose with the keyboard. MDX: a Sizes section and an On a track section. Verify the story tests and the a11y checks in means light and dark.

## 3. Release

- [ ] 3.1 Bump `packages/ui` to 0.8.0 and the README's install line. Verify `openspec validate native-select-sizes --strict`, `npm test`, the Storybook build and the story tests. Open a pull request. After the merge, confirm 0.8.0 is published.

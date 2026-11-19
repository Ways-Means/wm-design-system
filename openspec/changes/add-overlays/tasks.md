# Tasks

## 1. Tokens 0.6.0

- [x] 1.1 Add `palette.scrim.light` (`rgba(0, 0, 0, 0.3)`) and `palette.scrim.dark` (`rgba(0, 0, 0, 0.5)`) to `primitives/color.json`; add `color.overlay` to `roles.json` (purpose: the backdrop behind a modal); set it in means light and dark. Add a test that `color.overlay` is set in every appearance and is translucent. Verify `npm test` in `packages/tokens` passes and The Means' 25 old variables resolve the same in light and dark.
- [x] 1.2 Bump `packages/tokens` to 0.6.0. Show the overlay on the Storybook colour page. Verify the Storybook build passes.
- [x] 1.3 Pull Figma's variables and compare with the expected hash before pushing; push the new primitives and role from `tokens.json`; add a Changelog line for 0.6.0. Verify by reading back the variable count and hash.

## 2. Components

- [x] 2.1 In `packages/ui`: raise the tokens peer to `^0.6.0`, add `cmdk`, and run `npx shadcn@4 add dialog alert-dialog dropdown-menu context-menu popover tooltip command menubar` (CSS to a scratch file, deleted afterwards). Rewrite `cn` imports to `../lib/cn`. Verify the files exist and the package type-checks.
- [x] 2.2 Make Dialog and AlertDialog match the spec: `color.overlay` backdrop, `bg-popover`, `shadow-dialog`, `rounded-panel`, `z-(--wm-z-modal)`, header/body/footer parts, `size` `sm|md|lg`, AlertDialog action `destructive|primary`, motion from the tokens and none under reduced motion. Strip `dark:` and other variables. Verify the rules tests pass.
- [x] 2.3 Make DropdownMenu, ContextMenu, Menubar, Popover and Tooltip match the spec: `bg-popover`, `shadow-popover`, `z-(--wm-z-popover)`, `destructive` items, Kbd shortcuts, checkbox and radio items, submenus. Verify the rules tests pass.
- [x] 2.4 Make Command match the spec and write Combobox (`Combobox<T>` over `{ value, label }` options, `value`, `onValueChange`, `placeholder`, `emptyText`). Export everything from `src/index.ts`; add type tests (a Combobox's `onValueChange` gets `T`). Verify type check, build and tests.

## 3. Storybook

- [x] 3.1 A story file and an MDX page per component (use, don'ts, accessibility), with `play` tests: open by keyboard, Tab stays in a modal, Escape closes the top layer only (a DropdownMenu inside a Dialog), focus returns to the trigger, AlertDialog ignores backdrop clicks, a menu in an `overflow: hidden` box is not clipped, Combobox filters and selects. Verify the story tests and a11y checks pass in means light and dark, and check the pages in the browser in all four theme appearances.

## 4. Release

- [x] 4.1 Bump `packages/ui` to 0.2.0; update the README's install line. Run the distribution check (packed tarballs in a scratch Vite app: a Dialog opens, its backdrop computes to `color.overlay`). Verify `openspec validate add-overlays --strict`, `npm test`, the Storybook build and the story tests pass.
- [ ] 4.2 Open a pull request (with the user's go-ahead); confirm Check and the Storybook preview pass. After merge, confirm tokens 0.6.0 and ui 0.2.0 are published.

## 5. Handover to The Means

- [ ] 5.1 Open a QA issue in the-means for the overlay migration, listing the risks from design.md (legacy element rules reaching components, window-level grid shortcuts behind dialogs, Radix scroll lock and the one-screen layout, portals outside `.app`) and, for each, what to check in each migration PR. Link it from the-means#3.

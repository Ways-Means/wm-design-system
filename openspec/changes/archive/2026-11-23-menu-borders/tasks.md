# Tasks

## 1. The prop

- [x] 1.1 Export `edgeVariants` (a `cva` with a boolean `bordered`) and `EdgeProps` from `packages/ui/src/lib/menu.ts`
- [x] 1.2 Add `bordered?: boolean` to DropdownMenuContent, DropdownMenuSubContent, ContextMenuContent, ContextMenuSubContent, MenubarContent, MenubarSubContent and PopoverContent, adding `edgeVariants({ bordered })`
- [x] 1.3 Add `bordered` to Combobox, passed to its PopoverContent
- [x] 1.4 Tests: each component's content carries `border-border` with `bordered` and not without it

## 2. Docs

- [x] 2.1 A Bordered story for DropdownMenu, ContextMenu, Menubar, Popover and Combobox, with the prop in their autodocs and a line in each guideline on when to use it (a menu over a table or a card of the same tone)

## 3. Release

- [x] 3.1 Bump `packages/ui/package.json` to 0.4.0 and update `package-lock.json`
- [x] 3.2 `npm test` at the root, and the Storybook build
- [x] 3.3 A bordered and an unbordered menu compared in means light and dark, for the PR (the Bordered stories, on the pull request's Storybook preview)

## 4. The Means

- [x] 4.1 In a the-means PR against `staging` (the-means#31, stacked on #30):
  - pin `@ways-means/ui` 0.4.0
  - set `bordered` on `RowMenu`'s menus and the formula cell's menu
  - drop the now-unneeded `h-auto px-0` from its link Buttons (0.3.1)

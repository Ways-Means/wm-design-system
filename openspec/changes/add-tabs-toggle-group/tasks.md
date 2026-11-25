# Tasks

## 1. Components

- [x] 1.1 Add `segmentedVariants` (track and item classes, `size` `md`/`sm`; chosen on `data-[state=active]` and `data-[state=on]`; `border-0 py-0 bg-transparent` set for apps without preflight). Verify the type check and the rules tests.
- [x] 1.2 Add Tabs, TabsList, TabsTrigger and TabsContent with the shadcn CLI (CSS to a scratch file, deleted after), rewritten onto `segmentedVariants`, with `size` and `activationMode`. Triggers spread evenly when the list is full width, and lay out a trailing `Num` count. Export them with their props types. Verify the type check and the rules tests.
- [x] 1.3 Add Toggle with `toggleVariants` (Button's `ghost` look and sizes; on is `bg-accent text-accent-foreground`). Require `aria-label` in the type for `icon` and `icon-sm`. Add a test that its sizes match Button's. Export it with its props type.
- [x] 1.4 Add ToggleGroup and ToggleGroupItem with `type`, `variant` (`segmented`, `ghost`) and `size` passed to the items through context. A `single` group ignores an empty value, so it can't be emptied. Export them with their props types. Verify the type check and the rules tests.

## 2. Storybook

- [x] 2.1 Add story files and MDX pages for Tabs, Toggle and ToggleGroup, covering use, writing and accessibility. The Tabs page says when to use Tabs and when to use a single ToggleGroup, and shows a count on a trigger and full-width tabs.
- [x] 2.2 Add play tests:
  - The Tabs arrow keys move and open, and Tab goes into the panel.
  - With `manual`, Tabs waits for Enter.
  - A panel is named by its trigger.
  - A single ToggleGroup can't be emptied.
  - A multiple ToggleGroup turns items on and off separately.
  - Toggle reports `aria-pressed`.

  Verify that the story tests and the a11y checks pass in means light and dark.

## 3. Release

- [ ] 3.1 Bump `packages/ui` to 0.5.0 and the README's install line.
  - Verify these pass: `openspec validate add-tabs-toggle-group --strict`, `npm test`, the Storybook build and the story tests.
  - Open a pull request, with the user's go-ahead.
  - After the merge, confirm that 0.5.0 is published.

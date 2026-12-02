# Tasks

## 1. Component

- [x] 1.1 ToggleGroup: a `multiple` group renders `role="group"` unless the app passes a `role`.
- [x] 1.2 Story test: the multiple story's group has role `group` and its name, and its items report `aria-pressed`. The MDX accessibility line says it's read as a group.

## 2. Release

- [x] 2.1 Bump `packages/ui` to 0.6.1 and the README's install line. Verify `openspec validate toggle-group-multiple-role --strict`, `npm test`, the Storybook build and the story tests. Open a pull request.
- [ ] 2.2 After the merge, confirm 0.6.1 is published.

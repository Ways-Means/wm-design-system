# Tasks

## 1. Package

- [x] 1.1 Export `ListIndentDecreaseIcon`, `ListIndentIncreaseIcon`, `ZoomInIcon` and `ZoomOutIcon` from `src/icons.ts`; add them to the list in `test/icons.test.ts` and set the browser build's icon count to nineteen in `test/browser.test.ts`; verify `npm test` passes
- [x] 1.2 A minor changeset for `@ways-means/ui` naming the four icons

## 2. Storybook

- [x] 2.1 Verify the Icons page shows the nineteen icons and `npm run build -w @ways-means/storybook` passes

## 3. Figma

- [x] 3.1 Draw `Icon/ListIndentDecrease`, `Icon/ListIndentIncrease`, `Icon/ZoomIn` and `Icon/ZoomOut` on the Icons page from the vendored path data, 16px, stroke bound to `color/foreground`, like the others; verify a read of the page lists nineteen `Icon/*` components and no others, and a screenshot
- [ ] 3.2 Changelog line in Figma naming the four icons and the `@ways-means/ui` version; publish the library (by hand)

## 4. Release

- [x] 4.1 `npm test`, the Storybook build and `openspec validate --all` pass; open the PR
- [ ] 4.2 After the release, archive this change (after `vendor-icons`)

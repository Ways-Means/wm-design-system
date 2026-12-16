# Tasks

## 1. Primitives, roles and the theme

- [x] 1.1 Add `typeface.helvetica-pdf` (`Helvetica`, `Arial`, `Liberation Sans`, `sans-serif`) and `size.leading.snug` (1.25) to `packages/tokens/src/primitives/size.json`, each with a description. Verify `npm run build` passes.
- [x] 1.2 Add `color.highlight`, `color.highlight-foreground` and `shadow.page` to `src/roles.json`, each with a description. Give them values: highlight and its foreground alias the same primitives as `warn-wash` and `warn` in `means/light.json` and `means/dark.json`; `board`, `site` and `paper` inherit them from the `means` file they start from; `shadow.page` is `0 1px 4px rgba(0,0,0,0.18), 0 10px 30px rgba(0,0,0,0.12)` in `means` light and dark. Verify the role count is 108 (105 before; the spec's 104 was a miscount) and no appearance is missing a role.
- [x] 1.3 Add `src/themes/paper/light.json` (background, card white; foreground, card-foreground black; border black; `font.sans` `{typeface.helvetica-pdf}`; `text.base` `{size.text.sm}`; `leading.base` `{size.leading.snug}`) and the `paper` entry in `src/themes.json`, `light` only, from `means/light.json` then `paper/light.json`, with a description that names no app. Verify `dist/tokens.css` has a `[data-wm-theme="paper"]` block with `color-scheme: light` and no dark block.

## 2. Tests

- [x] 2.1 In `packages/tokens/test.mjs`:
  - the type stack test allows `paper` its print stack and still requires Inter and JetBrains Mono everywhere else, and `font.mono` everywhere
  - the device-typeface set includes `typeface.helvetica-pdf`
  - `paper.light` background and card are `#ffffff`, foreground and border `#000000`
  - the contrast pairs run in `paper.light` too, plus `highlight-foreground` on `highlight` in `means`, `board` and `paper`
  - `shadow.page` is the same in every appearance
  - `--shadow-page` is in `theme.css` as `var(--wm-shadow-page)`
  - the 25 legacy variables resolve the same in `means` light and dark as before
- [x] 2.2 Update the MCP tests if they pin theme lists or role counts. Verify `npm test` passes at the root.
- [x] 2.3 No visible change elsewhere: diff `dist/tokens.css` against the last release's build; only new declarations and the new theme block appear.

## 3. Storybook

- [x] 3.1 The toolbar offers `paper` (from `tokens.json`). Add a sample page story: a white sheet with `data-wm-theme="paper"` and `shadow-page`, a heading, body text, a printed rule, a placeholder, a highlighted block, a chosen cell and a popover (its portalled content also carrying `data-wm-theme="paper"`), shown inside the chosen theme. Verify `npm run build -w @ways-means/storybook` passes and the story is checked in the browser in `means` light and dark: the sheet is white with black ink in both.

## 4. Release

- [ ] 4.1 Archive `public-release` first. Its "Primitive set" requirement lists the typeface primitives "exactly"; when this change is archived after it, add `helvetica-pdf` to that list and `snug` to its line heights in `openspec/specs/tokens/source/spec.md`, so the two requirements agree.
- [x] 4.2 A minor changeset for `@ways-means/tokens` (no version edit; Changesets bumps it). Verify `npm test`, the Storybook build and `openspec validate add-paper-theme --strict` pass.
- [ ] 4.3 Open a pull request with the user's go-ahead. After the Version packages pull request merges, confirm the new version is published on npm.
- [ ] 4.4 Pull Figma, then push from `dist/tokens.json`: the `Paper` collection (Light), the new primitives and roles in every collection, the `Means/Light|Dark/Page` effect styles, Paper Light on the Colour page, and a Changelog line. Verify by reading back the variable counts per collection.

# Tasks

## 1. Tokens 0.7.0

- [x] 1.1 Set `z.popover` to 55 in `themes/means/light.json` and `dark.json`; update the layer-order test in `test.mjs` to `sticky < dock < modal < popover < toast`. Verify `npm test` in `packages/tokens` passes and The Means' 25 old variables resolve the same.
- [x] 1.2 Bump `packages/tokens` to 0.7.0. Verify the Storybook build passes.
- [x] 1.3 Pull Figma's variables and compare with the expected hash; push `z/popover` (55 in every theme); add a Changelog line. Verify by reading back the count and hash.

## 2. The check

- [x] 2.1 In the Dialog "A menu inside" story, assert each menu item is the element `elementFromPoint` finds at its own position. Verify it fails with `z.popover` at 40 and passes at 55.

## 3. Release

- [x] 3.1 Verify `openspec validate fix-overlay-layers --strict`, `npm test`, the Storybook build and the story tests pass. Open a pull request (with the user's go-ahead); after merge, confirm tokens 0.7.0 is published.

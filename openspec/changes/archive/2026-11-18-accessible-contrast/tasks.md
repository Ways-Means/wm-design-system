# Tasks

## 1. Tokens

- [x] 1.1 Add primitives `palette.green.100` (`#e8f6ec`) and `palette.green.950` (`#14301c`). Add role `color.good-wash` to `roles.json`, with its value in `means/light.json` (`{palette.green.100}`) and `means/dark.json` (`{palette.green.950}`). Point `color.primary` in `means/dark.json` at `{palette.blue.600}`. Verify `npm run build` passes with 94 roles.
- [x] 1.2 Add the contrast test to `packages/tokens/test.mjs`, covering the spec's pairs in `means.light`, `means.dark` and `board.dark`. Verify it fails on the 0.4.0 values (dark primary 3.65) and passes now.
- [x] 1.3 Check the impact: diff `dist/tokens.css` against 0.4.0. Only `--wm-primary` in means dark (and board) changes, plus the new `--wm-good-wash` and primitives. In The Means, light is unchanged and in dark only `--accent-fill` resolves differently.

## 2. Release

- [x] 2.1 Bump `@ways-means/tokens` to 0.5.0. Verify `npm test`, the Storybook build and `openspec validate accessible-contrast --strict` pass.
- [x] 2.2 Open a pull request, merge it once checks pass, and confirm `@ways-means/tokens@0.5.0` is published.
- [x] 2.3 Pull Figma, then push: the two primitives, `color/good-wash` in each theme, and the Means Dark `color/primary` alias set to `palette/blue/600`. Add a 0.5.0 Changelog line. Verify by reading the variables back and comparing with `tokens.json`.

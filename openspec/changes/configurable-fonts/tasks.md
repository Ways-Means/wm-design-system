# Tasks

## 1. Tokens: the custom variables

- [ ] 1.1 `roles.json`: add `"custom": "--wm-custom-font-sans"` to `font.sans` and `"custom": "--wm-custom-font-mono"` to `font.mono`; `build.mjs` writes `custom` (or null) on every role in `tokens.json`
- [ ] 1.2 `build.mjs`: write each role with `custom` as `var(<custom>, <resolved value>)` in every theme block of `tokens.css`; other roles unchanged
- [ ] 1.3 `test.mjs`: each font role in every appearance is `var(--wm-custom-font-*, <stack>)` with the same stack as its alias's value; only the font roles have `custom`; the 25 legacy variables still resolve as before

## 2. Tokens: the config and command

- [ ] 2.1 Add `typescript` 5.9.3 (exact) as a dev dependency of `packages/tokens`, and a `tsconfig.json` compiling `fonts/*.ts` to `dist/` (ESM, declarations); `npm run build` runs it after `build.mjs`
- [ ] 2.2 `fonts/fonts.ts`: the config types (a face has `family` with optional `faces`, or `variable`; optional `fallback`), `defineFonts` and `fontsCss` (design 3), throwing on every mistake the spec lists
- [ ] 2.3 `fonts/cli.ts`: `wm-fonts [config] [--out path]` (design 4): find the config, import it, check each `src` exists, rewrite URLs relative to the output, write only when everything passes, print what it wrote
- [ ] 2.4 `package.json`: `exports["./fonts"]` with `types` and `default`, `bin.wm-fonts`, and both files in `dist`
- [ ] 2.5 Tests (`node --test`): `fontsCss` output for a face with files, one with a variable, both faces, and each mistake; the command on a fixture TypeScript config (writes the expected CSS with rewritten URLs, and fails without writing on a missing file); a `.ts` file using `defineFonts` with a bad config fails `tsc --noEmit`

## 3. MCP

- [ ] 3.1 `server.mjs`: `imports.fontsConfig` and the fonts rule (design 6)
- [ ] 3.2 Tests: `get_system` has both; `get_token font.mono` shows `custom: --wm-custom-font-mono`

## 4. Storybook

- [ ] 4.1 `preview.tsx`: the Fonts toolbar control (`shipped`, `system`; default `shipped`) setting or removing the two variables on `<html>`
- [ ] 4.2 The Type page: "Your own fonts", with the config, the command and the CSS-only form
- [ ] 4.3 A story test: with `system`, a Button's and a `Num`'s computed font family start with the system stacks under `means` and `board`; with `shipped`, Inter and JetBrains Mono
- [ ] 4.4 `npm run build -w @ways-means/storybook` passes

## 5. Docs and release

- [ ] 5.1 README → Fonts: the config, `wm-fonts`, `next/font` (`variable`), a page with no build step (the two variables by hand), weights to include, licensing, and the scale being tuned to Inter
- [ ] 5.2 Changesets: `@ways-means/tokens` minor and `@ways-means/mcp` minor, each with its changelog line
- [ ] 5.3 `npm test`, the Storybook build and `openspec validate --all` pass
- [ ] 5.4 Archive this change after release (after `public-release`, whose type-stack requirement it builds on)

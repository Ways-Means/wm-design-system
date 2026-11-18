# Tasks

## 1. Font files

- [x] 1.1 Copy `ABC Areal/WOFF2/ABCArealVariable.woff2` from `~/Library/CloudStorage/Dropbox/--FONTS/ABCAreal_2026-09-14-074527_mlsx/` to `packages/tokens/src/fonts/`, and `Dinamo Licensing Terms.pdf` to `packages/tokens/src/fonts/ABCAreal-LICENSE.pdf` (copy, never move); verify both files exist and the WOFF2 is 181,360 bytes
- [x] 1.2 Add an ABC Areal entry to `packages/tokens/src/fonts/README.md` (Dinamo release folder and date, axes `wght` 400–700, `slnt` −12–0, `DRKM` left at default, licence file); verify by reading it

## 2. Tokens and build

- [x] 2.1 Add `typeface.areal` to `packages/tokens/src/primitives/size.json`: `"ABC Areal"` then Inter's system fallbacks without Inter, with a `$description`; verify `npm run build` succeeds and `dist/tokens.json` lists `typeface.areal` with CSS name `--wm-typeface-areal`
- [x] 2.2 Rewrite the `fonts.css` helper in `packages/tokens/build.mjs` to build from a list of faces (family, style, weight range, file): Inter normal and italic `100 900`, ABC Areal normal and italic `400 700` from the one variable file (see design: italic); header names each licence file; verify `dist/fonts.css` has four `@font-face` rules and `dist/fonts/ABCArealVariable.woff2` exists
- [x] 2.3 Add tests to `packages/tokens/test.mjs`: every `@font-face` URL in `fonts.css` names a file in `dist/fonts/`; `fonts.css` declares `ABC Areal` with `font-weight: 400 700`; `typeface.areal` starts with `ABC Areal`, ends with `sans-serif`, and no theme appearance's `font.sans` or `font.mono` aliases it; verify `npm test` passes at the repo root
- [x] 2.4 Check that no visible value changed: diff `dist/tokens.css` against a 0.2.0 build and confirm the only addition is `--wm-typeface-areal` on `:root`, and The Means' 25 old variables resolve the same in light and dark

## 3. Storybook

- [x] 3.1 Add a typeface specimen to the Type page (`apps/storybook/src/tokens.tsx`, `tokens.stories.tsx`): every `typeface.*` primitive with CSS name, stack, and a sample line at 400, 500 and 700, upright and italic; verify `npm run build -w @ways-means/storybook` succeeds
- [ ] 3.2 Run `npm run storybook` and check in Chrome and Safari that the Areal rows render in ABC Areal at each weight, that italic is the font's own slant (not a browser skew), and that `ABCArealVariable.woff2` is requested only when the page shows Areal (Network panel on a page without it); if either browser synthesises italic, apply the static-italic fallback from design.md and update the spec scenario note before going on

## 4. Release

- [x] 4.1 Bump `packages/tokens/package.json` to `0.3.0` and the lockfile (`npm install`); verify `npm test` and the Storybook build pass and `openspec validate add-abc-areal-font --strict` passes
- [x] 4.2 Open a pull request (with the user's go-ahead) and confirm the Check workflow passes; after merge, confirm `publish.yml` published `@ways-means/tokens@0.3.0`
- [x] 4.3 Re-push Figma from `dist/tokens.json` through the Figma MCP (pull any Figma edits into `src/` first): `typeface/areal` appears as a string variable in Primitives with no scopes, and add a Changelog line for 0.3.0 (new typeface primitive, ABC Areal in `fonts.css`, no value changes); verify by reading the variable back

## 5. The Means dials (in `~/dev/ways-means/the-means`, by that repo's process)

- [x] 5.1 Pin `@ways-means/tokens` to `0.3.0` in `web/package.json`; verify `npm install` succeeds and The Means looks the same (still Inter)
- [x] 5.2 In `web/src/dev/dials.ts`, add `sans` and `mono` selects to "Type and shape", options from `tokens.primitives` of type `fontFamily` (labels without `typeface.`), starting at the means alias; record under `both` as the primitive path, apply by setting `--wm-font-sans` / `--wm-font-mono` to that primitive's value, compare paths (not numbers) for font roles, and write `{typeface.<name>}` in `diff()`; verify the app type-checks and builds, and the production bundle has no dials
- [x] 5.3 In `npm run dev`, pick `areal` for sans: text redraws in ABC Areal in light and dark; Reset returns it to Inter; Export gives `tokens-diff.json` with only `font.sans` = `{typeface.areal}` in both `means/light.json` and `means/dark.json`
- [x] 5.4 Round trip without committing: merge that export into a scratch copy of `packages/tokens/src/themes/means/`, rebuild, and confirm `tokens.json` records `font.sans` in `means.light` and `means.dark` as aliasing `typeface.areal`; then discard the scratch copy (adopting Areal is a separate change)

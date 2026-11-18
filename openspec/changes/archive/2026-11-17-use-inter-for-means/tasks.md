# Tasks

## 1. Fonts

- [x] 1.1 Download `InterVariable.woff2`, `InterVariable-Italic.woff2` and `OFL.txt` from rsms/inter v4.1 (github.com release) into `packages/tokens/src/fonts/`, after your OK; record the source and version in a README beside them
- [x] 1.2 `build.mjs`: copy `src/fonts/` to `dist/fonts/` and write `dist/fonts.css` (`@font-face` for Inter, 100–900, normal and italic, `font-display: swap`, relative URLs)
- [x] 1.3 `package.json`: export `./fonts.css` (and `./fonts/*`)

## 2. Tokens

- [x] 2.1 `src/themes/means/light.json` and `dark.json`: `font.sans` → `{typeface.inter}`
- [x] 2.2 `test.mjs`: means' `--wm-font-sans` starts with Inter in both appearances; `fonts.css` exists, names only package-relative URLs, and isn't imported by `tokens.css`
- [x] 2.3 Bump `packages/tokens/package.json` to 0.2.0; `npm test` passes

## 3. Storybook and Figma

- [x] 3.1 Storybook imports `@ways-means/tokens/fonts.css`; the Type page shows Inter; Storybook builds
- [x] 3.2 Push Figma from `tokens.json` (Means `font/sans` in Light and Dark) and add a Changelog line for 0.2.0 (also corrected the older headings to the published versions: 0.1.0 first published, 0.1.1, and the unpublished 16 November draft; Type page intro says The Means uses Inter)

## 4. Docs

- [x] 4.1 README: `fonts.css`, what it loads, and that apps opt in
- [x] 4.2 MCP `get_system` lists the fonts import (mcp spec delta)

## 5. Release and The Means

- [x] 5.1 PR to `main`; after merge, confirm 0.2.0 is published (published 2026-11-17)
- [x] 5.2 The Means, on `design-tokens` (PR #5): pin `@ways-means/tokens` 0.2.0 and import `fonts.css`; check the budget tables, top sheet and dialogs in light and dark for truncation or wrapping; confirm the 25 old variables are unchanged apart from fonts (Ways-Means/the-means#5, 0d44a63: only --sans changed; the build keeps the fonts as their own files, npm run page embeds them)

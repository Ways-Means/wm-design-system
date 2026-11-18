# Proposal

## Why

The Means should use Inter, Ways & Means' typeface from ways-means.co, instead of the device's system font. The tokens only name a font and don't load one. Inter isn't installed on most Macs, so naming it in `means` alone would change nothing on screen. That is already true of the `site` theme: it names Inter, yet falls back to the system font. To make the change visible, the package also has to ship Inter itself.

## What Changes

- **`means` (light and dark):** `font.sans` changes from the system stack to `typeface.inter` (Inter, then the same system fallbacks). `font.mono` stays the system monospace.
- **Inter ships in the package**, so any app that uses the tokens gets the real font:
  - `dist/fonts/InterVariable.woff2` and `InterVariable-Italic.woff2`, the variable fonts from Inter's official release (rsms/inter v4.1, SIL Open Font License, with `OFL.txt`).
  - `dist/fonts.css`, which declares `@font-face` for Inter over the full weight range (100–900). The Means uses 400, 500, 600 and 700.
  - Both are exported as `@ways-means/tokens/fonts.css`. It is self-hosted: no Google Fonts request, and it works offline in the desktop app.
- `tokens.css` doesn't import the fonts itself. An app opts in by importing `fonts.css`, so apps that don't use Inter download nothing.
- **Storybook** imports `fonts.css`, so its type pages show Inter.
- **Consumers:**
  - **The Means:** visible. All interface text changes from SF to Inter. Inter is a little wider, so the tables need checking for truncation. On the `design-tokens` branch (PR #5), The Means pins the new version and imports `fonts.css`.
  - **`site`:** now actually shows Inter wherever `fonts.css` is loaded.
  - **`board`:** unchanged (Helvetica Neue).
  - **Figma:** the Means `font/sans` variable changes.
  - **Statusboard and ways-means.co** don't use the package yet.
- **Version:** `@ways-means/tokens` goes from 0.1.1 to **0.2.0** (minor: a changed value plus a new output).

## Capabilities

### Modified Capabilities
- `tokens/themes`: `means` uses Inter.
- `tokens/outputs`: the package also exports `fonts.css` and the Inter font files.

## Impact

- `src/themes/means/light.json` and `src/themes/means/dark.json` change. `build.mjs` copies the fonts and writes `fonts.css`.
- The font files are committed under `packages/tokens/src/fonts/` with `OFL.txt`, about 0.7 MB in all. **This needs your OK:** a download of the two woff2 files from github.com/rsms/inter's v4.1 release.
- Out of scope: the PDF page previews keep their own Helvetica stack, and the proposal fonts in `web/public/fonts` stay as they are.

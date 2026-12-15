# Design

## Context

- **Where the fonts are set.** `font.sans` and `font.mono` are roles. Every theme appearance aliases them to `typeface.inter` and `typeface.jetbrains-mono` (public-release, "One type stack").
- **How they're written out.** `build.mjs` writes each role's resolved value into every theme block of `tokens.css`. The selectors are `:root`, `[data-wm-theme="…"]` and their `[data-theme]` and `prefers-color-scheme` variants.
- **Who reads them.**
  - `theme.css` maps `--font-sans`/`--font-mono` to `var(--wm-font-sans|mono)`, and the v3 preset does the same.
  - Tailwind's preflight sets the page font from `--font-sans`.
  - The components use only the utilities, and `ui.css` and `browser.js` are compiled from them.
  - So everything that draws text reaches a typeface through the two `--wm-font-*` variables.
- **What doesn't work today.** An app can't simply override `--wm-font-sans`. Each theme block declares it again on any element carrying `data-wm-theme`, so an override on `:root` is lost inside a nested theme, and losing it under a non-default theme would take selectors at least as specific as the build's.
- **`fonts.css`** declares `@font-face` for the two shipped faces with relative URLs. A face is downloaded only when text uses it.
- **The package's code today.** `packages/tokens` is plain ESM with no TypeScript build. TypeScript 5.9.3 is already a dev dependency of `ui` and Storybook. Node 22.18+ runs `.ts` files with their types stripped.

## Goals / Non-Goals

**Goals:**
- One place to name an app's sans and mono faces, which reaches every theme, nested themes included, and every consumer of the roles.
- A typed config, with mistakes caught by TypeScript and by the generator.
- Defaults that are exactly today's output. Storybook stays on them.
- Works with font files the app ships, with font loaders that expose a CSS variable (`next/font`), and on pages with no build step.

**Non-Goals:**
- Changing type sizes, line heights or weights per font. The scale is tuned to Inter, so an app with a very different face may want to adjust it, but that is not part of this change.
- Per-theme custom fonts. Every theme already shares one type stack, so one setting covers them all.
- Subsetting, preloading or hosting fonts. `font-display: swap` is the only loading behaviour set.
- Figma or Swift output. Font stacks are reference-only in Figma and absent from Swift.

## Decisions

### 1. The roles fall back through a custom variable
`build.mjs` writes `--wm-font-sans: var(--wm-custom-font-sans, <resolved stack>)` and the same for mono, in every theme block. Because custom properties inherit and `var()` resolves on the element that declares it, setting the custom variable once on `:root` (or any ancestor) wins in every theme block below it. Nothing about specificity or order of imports matters. Unset, the fallback is today's resolved stack, so the computed value is unchanged. The other roles stay resolved values.

*Alternatives:*
- (a) Put `tokens.css` in a cascade layer so an app's unlayered `:root { --wm-font-sans }` wins. This fails for nested themes: the theme element declares the variable itself, and the app's rule doesn't match that element.
- (b) Tell apps to override Tailwind's `--font-sans` in `@theme`. That reaches only Tailwind utilities, not `var(--wm-font-sans)` in app CSS or Storybook's pages.
- (c) Generic overrides for every role. That's more surface than asked for. The pattern can extend to other roles later through a change.

### 2. `tokens.json` names the custom variable
Each role gets `custom`: `--wm-custom-font-sans` / `--wm-custom-font-mono` for the font roles, null for the others. The build takes it from a `custom` key in `roles.json`, so the MCP server, Storybook and tests read the name rather than hard-coding it. That keeps `tokens.json` the one catalogue (config rule).

### 3. A typed config module, compiled into `dist/`
`packages/tokens/fonts/` holds `fonts.ts`, the types, `defineFonts` and `fontsCss`, and `cli.ts`, the `wm-fonts` command. Both are TypeScript. The tokens build compiles them with `tsc` (TypeScript 5.9.3, exact, as in `ui`) into `dist/fonts.js`, `dist/fonts.d.ts` and `dist/cli.js`. `package.json` gains `"./fonts": { "types", "default" }` and `"bin": { "wm-fonts": "./dist/cli.js" }`. The config type is a union: a face with `family` (optionally `faces`) or one with `variable`, never both. Unknown keys are a type error. `fontsCss` validates the same rules at runtime for JavaScript configs.

The `@font-face` rules follow `fonts.css`: family, style, weight (a range for variable fonts), `font-display: swap`, and `src: url(...) format(...)`, with the format from the extension (woff2, woff, truetype, opentype). Family names are quoted. Fallbacks are written as given. The defaults are `system-ui, sans-serif` and `ui-monospace, monospace`.

*Alternative:* a CSS-only interface, setting the two variables by hand. It's still supported and documented, because the generator's output is only that. The config adds types, validation and the `@font-face` boilerplate, which was the ask.

### 4. The command reads the config with Node
`wm-fonts [config] [--out path]` looks for `fonts.config.{ts,mts,js,mjs}` when no path is given. It imports the config with `import()`, so a TypeScript config needs Node 22.18 or later (types stripped, no loader). A JavaScript config runs on any Node the package supports. It resolves each `src` from the config's folder, checks the file exists, rewrites the URL relative to the output file, and writes the file only when everything passes. A first line names the config it came from. The output is the same each time it runs, so it can be committed or generated in a `prebuild` script.

*Alternative:* a Vite or PostCSS plugin. That ties the package to one toolchain. A file plus a command works with all of them and with Next.js.

### 5. Storybook previews the system fonts
A third toolbar control, "Fonts" (`shipped` or `system`), sets `--wm-custom-font-sans: var(--wm-typeface-system)` and `--wm-custom-font-mono: var(--wm-typeface-system-mono)` on `<html>` when `system` is chosen, and removes them otherwise. These are existing primitives, so no new font is shipped. The default is `shipped`, so the stories, their accessibility checks and the deployed site use Inter and JetBrains Mono. A Fonts page, after Icons, has the guide (config, command, imports, the CSS-only form, what to check) and a sample: a Button and a `Num` in `means` and in `board` set on an inner element. Its two stories, with the shipped fonts and with `system` fixed through story globals, check the sample's computed fonts. It is a page of its own because the token pages skip story tests. The Type page points to it.

### 6. MCP
`get_system` adds `imports.fontsConfig: "@ways-means/tokens/fonts"` and a rule: set an app's own typefaces with `defineFonts` and `wm-fonts`, or the two `--wm-custom-font-*` variables, never by overriding `--wm-font-*` or Tailwind's `--font-*`. `get_token` already returns each role's fields, so `custom` appears with no tool change.

## Risks / Trade-offs

- [A face with different metrics changes how dense views fit] → The README says the scale is tuned to Inter and that an app should check tables and controls with its face. Sizes stay tokens, so a later change can address them.
- [A missing weight is synthesised by the browser] → The config's `weight` takes a range, and the README says to list the weights 400–700 the components use.
- [The app's fonts may not be licensed for the web] → The README says the app brings and licenses its own files. The package ships nothing new.
- [`tsc` in the tokens build] → It's an exact dev dependency, already in the workspace. The build output is checked by the package tests (`dist/fonts.js` loads, and `fontsCss` matches fixtures).
- [`var()` in the font roles changes `tokens.css` byte-for-byte] → Computed values are unchanged. `test.mjs` checks the fallback equals the old resolved stack in every appearance.

## Migration Plan

1. Release as a tokens and mcp minor with the waiting changesets (Version packages pull request).
2. Apps that want their own fonts add `fonts.config.ts`, run `wm-fonts`, and import its CSS after `tokens.css`. Others do nothing.
3. Rollback: apps drop the generated CSS and fall back to the shipped fonts. Pinning the previous tokens version also works, since nothing is removed.

## Open Questions

- The variable names: `--wm-custom-font-*` reads plainly, and a later change can extend the `custom` pattern to other roles. It can still be renamed before the release without changing the approach.

# Proposal

## Why

Every theme sets text in Inter and figures in JetBrains Mono, and an app on the system can't change that. It can override Tailwind's `--font-sans`, but that misses everything set through `var(--wm-font-sans)`: the compiled `ui.css`, the browser build and any app CSS. Overriding `--wm-font-sans` itself works only for the default theme, because each theme's block on a `[data-wm-theme]` element sets the variable again. An app that uses its own typeface needs one place to name it, from which it reaches every theme, every Tailwind `font-*` utility and every component. The defaults should stay what the package ships, and Storybook should keep using them.

## What Changes

- **A typed font config.** `@ways-means/tokens/fonts` exports `defineFonts()`, which takes the app's `sans` and/or `mono` face: a family name, its fallbacks and its font files (`src`, weight range, style). As an alternative to the family name, a face can name a CSS variable that already holds the family, which is how `next/font` and similar loaders give it.
- **A generator.** The package's `wm-fonts` command reads the config (`fonts.config.ts`, `.mts`, `.js` or `.mjs`) and writes one CSS file for the app to import after `tokens.css`. The file holds an `@font-face` for each file, with URLs relative to where the CSS is written, and the two font variables below. `fontsCss(config)` returns the same CSS to scripts. A config with an unknown key, a missing family, a font file that doesn't exist or an unsupported file type fails, with a message naming the problem.
- **Two CSS variables underneath:** `--wm-custom-font-sans` and `--wm-custom-font-mono`. The `font.sans` and `font.mono` roles take them when they are set, in every theme and appearance, including themes set on an element inside the page. Unset, the roles are what they are today. Through the roles they reach Tailwind's `font-sans`/`font-mono` (v4 theme and v3 preset), every component, `ui.css` and the browser build. A page with no build step can set them by hand.
- **`tokens.json`** names each font role's custom variable, so the MCP server and other tools read it from the one catalogue.
- **MCP:** `get_system` adds the font config to its imports and a rule saying how to use your own fonts. `get_token` for `font.sans` shows its custom variable.
- **Storybook** keeps the shipped fonts. A toolbar control switches the preview to the system fonts through the two variables, to show the setting reaching every component. A Fonts page shows the config and a sample in two themes, and its tests check the sample's fonts.
- **README:** a Fonts section on configuring them: the config, the generator, `next/font`, a page with no build step, and licensing of the app's own fonts.

## Capabilities

### New Capabilities

- `tokens/custom-fonts`: an app names its own sans and mono typefaces once, in a typed config or two CSS variables, and they replace the shipped faces everywhere the font roles reach.

### Modified Capabilities

- `tokens/outputs`: the package also exports `./fonts` (the config and generator) and the `wm-fonts` command, and the font roles in `tokens.css` take the custom variables when they are set.
- `mcp`: `get_system` lists the font config among the imports and gains a rule on using an app's own fonts.
- `storybook`: a toolbar control previews the components with the system fonts through the custom variables, and a Fonts page shows the config.

## Impact

- **Apps on the package:** nothing changes until an app sets its own fonts. Unset, every role, utility and component looks the same as now, and no visible value changes. An app that sets them gets its faces in every theme. It brings and licenses its own font files; the package ships only Inter and JetBrains Mono, as now.
- **Figma:** unchanged. Font stacks are kept there for reference only, and the shipped faces stay the defaults.
- **Storybook:** keeps Inter and JetBrains Mono, and gains the toolbar control and a Fonts page.
- **Versions:**
  - `@ways-means/tokens`: minor (a new export and command; the font roles' CSS changes but resolves to the same values).
  - `@ways-means/mcp`: minor (`get_system`'s answer changes).
  - `@ways-means/ui`: none; it already reaches fonts only through the roles.
  - Each goes in as a changeset, so the release can include the icons and the type roles already waiting.
- **Code:**
  - `packages/tokens`: `build.mjs` (font role output, `tokens.json`), a TypeScript fonts module and command built into `dist/`, `package.json` (`exports`, `bin`, `typescript` as a dev dependency), and tests.
  - `packages/mcp`: `server.mjs` and its tests.
  - `apps/storybook`: the preview toolbar and the Fonts page with its tests.
  - README.

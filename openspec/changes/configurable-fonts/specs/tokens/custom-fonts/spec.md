# Spec Delta

## Purpose

Lets an app replace the shipped typefaces with its own, named once, so they reach every theme, Tailwind font utility and component while the shipped faces stay the defaults.

## ADDED Requirements

### Requirement: Custom font variables
The `font.sans` and `font.mono` roles SHALL take the value of `--wm-custom-font-sans` and `--wm-custom-font-mono` respectively when that variable is set on the element or an ancestor, in every theme and appearance, including a theme set on an element inside the page. When it is not set, each role SHALL resolve to the same font stack as without this requirement. Because Tailwind's `font-sans` and `font-mono` (v4 theme and v3 preset), the components, `ui.css` and the browser build all reach fonts through the roles, they SHALL follow the variables with no other setting.

#### Scenario: Nothing set
- **WHEN** an app imports `tokens.css` and sets neither variable
- **THEN** `--wm-font-sans` computes to a stack starting with Inter and `--wm-font-mono` to one starting with JetBrains Mono, in every theme appearance

#### Scenario: Set once on the root
- **WHEN** an app sets `--wm-custom-font-sans: "Söhne", system-ui, sans-serif` on `:root`
- **THEN** in every theme and appearance, `--wm-font-sans` computes to that stack, an element with Tailwind's `font-sans` and a Button render in Söhne, and `--wm-font-mono` still starts with JetBrains Mono

#### Scenario: A theme inside the page
- **WHEN** the variable is set on `:root` and a section inside the page has `data-wm-theme="board"`
- **THEN** text in that section is in the app's face, not Inter

#### Scenario: No build step
- **WHEN** a page links the package's CSS from a CDN and sets `--wm-custom-font-mono` in a `<style>` element
- **THEN** figures in `Num` and table cells render in that face

### Requirement: Font config
`@ways-means/tokens/fonts` SHALL export `defineFonts(config)`, typed for TypeScript, and `fontsCss(config)`. A config SHALL have `sans`, `mono` or both. Each face SHALL have either `family` (the font family name) or `variable` (a CSS custom property that already holds the family, such as one from a font loader), an optional `fallback` list (default `system-ui, sans-serif` for sans and `ui-monospace, monospace` for mono), and, with `family`, optional `faces`: font files, each with `src`, an optional `weight` (a number or a range such as `"100 900"`, default 400) and an optional `style` (`normal` or `italic`, default `normal`). `fontsCss` SHALL return CSS with an `@font-face` for each file (that family, weight and style, `font-display: swap`, and its format from the file extension) and a `:root` rule setting the custom font variable for each face given.

#### Scenario: A face with files
- **WHEN** `fontsCss` is given `sans: { family: "Söhne", faces: [{ src: "./soehne.woff2", weight: "100 900" }] }`
- **THEN** it returns an `@font-face` for family `Söhne` from `./soehne.woff2` as `woff2`, weights 100 to 900, normal style, `font-display: swap`, and `:root { --wm-custom-font-sans: "Söhne", system-ui, sans-serif; }`, and sets no mono variable

#### Scenario: A face from a font loader
- **WHEN** the config is `mono: { variable: "--font-plex-mono" }`
- **THEN** the CSS has no `@font-face` and sets `--wm-custom-font-mono: var(--font-plex-mono), ui-monospace, monospace`

#### Scenario: A mistake in the config
- **WHEN** a config has a face with neither `family` nor `variable`, both, an unknown key, a file type other than woff2, woff, ttf or otf, or no `sans` or `mono`
- **THEN** `fontsCss` throws an error naming the face and the problem, and TypeScript rejects the same config in `defineFonts`

### Requirement: Font generator
The package SHALL provide a `wm-fonts` command that reads a font config file (the path given, or `fonts.config.ts`, `.mts`, `.js` or `.mjs` in the current folder, whose default export is the config) and writes the CSS from `fontsCss` to the `--out` path (default `wm-fonts.css` beside the config). Each `src` SHALL be read relative to the config file and written relative to the output file. The command SHALL fail, writing nothing, when the config is invalid or a font file doesn't exist. It SHALL run on the Node versions the package supports, with no build step for a TypeScript config.

#### Scenario: Generating an app's fonts
- **WHEN** an app runs `npx wm-fonts --out src/styles/fonts.css` beside a `fonts.config.ts` whose sans face lists `./fonts/soehne.woff2`
- **THEN** `src/styles/fonts.css` is written with `src: url("../../fonts/soehne.woff2")`, and importing it after `tokens.css` sets the app's text in Söhne

#### Scenario: A missing file
- **WHEN** a face lists `./fonts/missing.woff2` and that file doesn't exist
- **THEN** the command exits non-zero, names the file, and writes no CSS

#### Scenario: Shipped fonts kept
- **WHEN** an app configures only `sans`
- **THEN** figures stay in JetBrains Mono, loaded by `fonts.css` if the app imports it

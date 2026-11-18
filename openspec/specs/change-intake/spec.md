# change-intake Specification

## Purpose

How token changes tried outside the source (live in The Means, or in Figma) come back into it.

## Requirements

### Requirement: Dials export
The Means' dev build (`npm run dev`) SHALL offer dials for the means theme's colour roles (hex values only), stage colours, base text size, line height, both radii and both font roles (`font.sans`, `font.mono`), and a light/dark/device switch. Each font dial SHALL be a select listing every `typeface.*` primitive in the installed `tokens.json`, starting at the primitive the means theme aliases; a typeface added to the tokens SHALL appear there with no change to The Means. Changes SHALL apply live by setting `--wm-*` variables on the page, kept apart for light and dark. **Export changes** SHALL download `tokens-diff.json` and copy it to the clipboard: a `$description`, then one object per changed file (`means/light.json`, `means/dark.json`) holding only the changed tokens in DTCG form (`{ "color": { "primary": { "$value": "#c2410c" } } }`); type, radius and font changes SHALL go into both files, and a font change SHALL be written as an alias to the chosen primitive (`{ "font": { "sans": { "$value": "{typeface.areal}" } } }`), not as a resolved stack. **Reset** SHALL remove every change. The dials SHALL NOT be in a production build.

#### Scenario: Export after one change
- **WHEN** only the light primary colour is changed to `#c2410c` and exported
- **THEN** the file holds only `means/light.json` → `color.primary` = `#c2410c`

#### Scenario: Round trip
- **WHEN** an export is merged into `src/themes/` and the tokens are rebuilt
- **THEN** `tokens.css` gives the exported values

#### Scenario: Trying a typeface
- **WHEN** the sans dial is set to `areal`
- **THEN** text set in `var(--wm-font-sans)` is drawn in ABC Areal in both light and dark, and **Reset** returns it to Inter

#### Scenario: Exporting a typeface
- **WHEN** only the sans dial is changed to `areal` and exported
- **THEN** both `means/light.json` and `means/dark.json` hold only `font.sans` = `{typeface.areal}`, and after merging and rebuilding, `tokens.json` records `font.sans` in `means.light` and `means.dark` as aliasing `typeface.areal`

### Requirement: Figma pull
A change made to variables in the Figma file SHALL be brought in by reading the variables through the Figma MCP, comparing them with `tokens.json`, showing the differences, and writing them to the matching source file: Primitives → `src/primitives/*.json`; a theme collection's mode → `src/themes/<theme>/<appearance>.json` (or the file that sets it); an alias as `{path}`, a raw value as the value. The tests SHALL then pass before Figma is pushed again.

#### Scenario: Primary changed in Figma
- **WHEN** Site's `color/primary` is pointed at `palette/brand/blue` in Figma and pulled
- **THEN** `src/themes/site/light.json` sets `color.primary` to `{palette.brand.blue}`

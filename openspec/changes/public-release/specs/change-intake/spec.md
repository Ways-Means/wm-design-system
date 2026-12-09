# Spec Delta

## MODIFIED Requirements

### Requirement: Dials export
The Means' dev build (`npm run dev`) SHALL offer dials for the means theme's colour roles (hex values only), stage colours, base text size, line height, both radii and both font roles (`font.sans`, `font.mono`), and a light/dark/device switch. Each font dial SHALL be a select listing every `typeface.*` primitive in the installed `tokens.json`, starting at the primitive the means theme aliases; a typeface added to or removed from the tokens SHALL appear in or drop out of the list with no change to The Means. Changes SHALL apply live by setting `--wm-*` variables on the page, kept apart for light and dark. **Export changes** SHALL download `tokens-diff.json` and copy it to the clipboard: a `$description`, then one object per changed file (`means/light.json`, `means/dark.json`) holding only the changed tokens in DTCG form (`{ "color": { "primary": { "$value": "#c2410c" } } }`); type, radius and font changes SHALL go into both files, and a font change SHALL be written as an alias to the chosen primitive (`{ "font": { "sans": { "$value": "{typeface.helvetica}" } } }`), not as a resolved stack. **Reset** SHALL remove every change. The dials SHALL NOT be in a production build.

#### Scenario: Export after one change
- **WHEN** only the light primary colour is changed to `#c2410c` and exported
- **THEN** the file holds only `means/light.json` → `color.primary` = `#c2410c`

#### Scenario: Round trip
- **WHEN** an export is merged into `src/themes/` and the tokens are rebuilt
- **THEN** `tokens.css` gives the exported values

#### Scenario: Trying a typeface
- **WHEN** the sans dial is set to `helvetica`
- **THEN** text set in `var(--wm-font-sans)` is drawn in Helvetica Neue (or its fallback) in both light and dark, and **Reset** returns it to Inter

#### Scenario: Exporting a typeface
- **WHEN** only the sans dial is changed to `helvetica` and exported
- **THEN** both `means/light.json` and `means/dark.json` hold only `font.sans` = `{typeface.helvetica}`, and after merging and rebuilding, `tokens.json` records `font.sans` in `means.light` and `means.dark` as aliasing `typeface.helvetica`

#### Scenario: A removed typeface
- **WHEN** The Means installs a tokens version without `typeface.areal`
- **THEN** the font dials no longer list `areal`

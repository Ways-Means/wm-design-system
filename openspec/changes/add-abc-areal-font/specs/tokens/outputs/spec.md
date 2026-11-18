## MODIFIED Requirements

### Requirement: Fonts
The package SHALL ship the typefaces its typeface primitives name that devices don't have, each with its licence:
- Inter, as the variable fonts `dist/fonts/InterVariable.woff2` and `dist/fonts/InterVariable-Italic.woff2` from Inter's official release, with `OFL.txt`. `fonts.css` SHALL declare `@font-face` for family `Inter` from those files, with `font-weight: 100 900` and normal and italic styles.
- ABC Areal, as the variable font `dist/fonts/ABCArealVariable.woff2` from Dinamo's release, with Dinamo's licensing terms. `fonts.css` SHALL declare `@font-face` for family `ABC Areal` from that file, with `font-weight: 400 700`, and upright and slanted text both drawn from that one file.

Every `@font-face` SHALL use relative URLs and `font-display: swap`. `tokens.css` SHALL NOT import `fonts.css`; an app opts in by importing it. No font SHALL be loaded from a third-party server.

#### Scenario: An app loads Inter
- **WHEN** an app imports `@ways-means/tokens/tokens.css` and `@ways-means/tokens/fonts.css` and its bundler resolves the font URLs
- **THEN** text set in `var(--wm-font-sans)` under `means` or `site` is drawn in Inter at weights 400, 500, 600 and 700, with no request to another host

#### Scenario: An app that doesn't opt in
- **WHEN** an app imports only `tokens.css`
- **THEN** no font file is downloaded

#### Scenario: Areal is declared but not fetched until used
- **WHEN** an app imports `fonts.css` and no element is set in `ABC Areal`
- **THEN** `ABCArealVariable.woff2` is not downloaded

#### Scenario: Text set in Areal
- **WHEN** an element's font family is `var(--wm-typeface-areal)` at weights 400, 500 and 700, upright and italic
- **THEN** each is drawn from `ABCArealVariable.woff2` from the package, with no weight or slant synthesised by the browser

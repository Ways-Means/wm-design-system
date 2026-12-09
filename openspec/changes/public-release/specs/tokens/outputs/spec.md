# Spec Delta

## ADDED Requirements

### Requirement: Shipped typefaces
The package SHALL ship every typeface the themes use that devices don't have, each with its licence text, and nothing it may not redistribute:
- Inter, as the variable fonts `dist/fonts/InterVariable.woff2` and `dist/fonts/InterVariable-Italic.woff2` from Inter's official release, under the SIL Open Font License. `fonts.css` SHALL declare `@font-face` for family `Inter` from those files, with `font-weight: 100 900` and normal and italic styles.
- JetBrains Mono, as variable fonts (upright and italic) in `dist/fonts/` from JetBrains' official release, under the SIL Open Font License. `fonts.css` SHALL declare `@font-face` for family `JetBrains Mono` from those files, with `font-weight: 100 800` and normal and italic styles.

Every `@font-face` SHALL use relative URLs and `font-display: swap`, so the files load from wherever `fonts.css` is served (an app's bundle or a CDN) and from nowhere else. `tokens.css` SHALL NOT import `fonts.css`; an app opts in by importing it.

#### Scenario: An app loads the fonts
- **WHEN** an app imports `@ways-means/tokens/tokens.css` and `@ways-means/tokens/fonts.css` and its bundler resolves the font URLs
- **THEN** in every theme appearance, text set in `var(--wm-font-sans)` is drawn in Inter and text set in `var(--wm-font-mono)` in JetBrains Mono, at weights 400, 500, 600 and 700, upright and italic, with no weight or slant synthesised by the browser and no request to another host

#### Scenario: An app that doesn't opt in
- **WHEN** an app imports only `tokens.css`
- **THEN** no font file is downloaded

#### Scenario: Loaded from a CDN
- **WHEN** a page links `https://cdn.jsdelivr.net/npm/@ways-means/tokens@0.8.0/dist/fonts.css`
- **THEN** every font file it uses is fetched from the same package on jsDelivr

#### Scenario: Only redistributable fonts
- **WHEN** the published package's `dist/fonts/` is listed
- **THEN** it holds the Inter and JetBrains Mono files and their licence texts, and nothing else

## REMOVED Requirements

### Requirement: Fonts
**Reason**: Replaced by "Shipped typefaces": ABC Areal is removed (its licence does not allow public redistribution) and JetBrains Mono is shipped, so every theme's type renders the same without installed fonts.
**Migration**: Nothing to change for apps that import `fonts.css`; it now also declares JetBrains Mono. Any app that set text in `var(--wm-typeface-areal)` or `"ABC Areal"` must load Areal itself under its own licence.

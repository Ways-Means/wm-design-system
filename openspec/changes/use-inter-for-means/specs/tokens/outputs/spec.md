## MODIFIED Requirements

### Requirement: Package exports
`@ways-means/tokens` SHALL export `./tokens.css`, `./theme.css`, `./tailwind-preset`, `./tokens.json`, `./WMTokens.swift` and `./fonts.css`, each built into `packages/tokens/dist` by `npm run build`.

#### Scenario: Importing the CSS
- **WHEN** an app imports `@ways-means/tokens/tokens.css`
- **THEN** every role is available as a `--wm-*` variable for the theme and appearance in effect

## ADDED Requirements

### Requirement: Fonts
The package SHALL ship the typefaces its themes name that devices don't have: Inter, as the variable fonts `dist/fonts/InterVariable.woff2` and `dist/fonts/InterVariable-Italic.woff2` from Inter's official release, with its licence (`OFL.txt`). `fonts.css` SHALL declare `@font-face` for family `Inter` from those files, with relative URLs, `font-weight: 100 900`, normal and italic styles, and `font-display: swap`. `tokens.css` SHALL NOT import `fonts.css`; an app opts in by importing it. No font SHALL be loaded from a third-party server.

#### Scenario: An app loads Inter
- **WHEN** an app imports `@ways-means/tokens/tokens.css` and `@ways-means/tokens/fonts.css` and its bundler resolves the font URLs
- **THEN** text set in `var(--wm-font-sans)` under `means` or `site` is drawn in Inter at weights 400, 500, 600 and 700, with no request to another host

#### Scenario: An app that doesn't opt in
- **WHEN** an app imports only `tokens.css`
- **THEN** no font file is downloaded

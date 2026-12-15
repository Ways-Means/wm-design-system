# Spec Delta

## MODIFIED Requirements

### Requirement: System overview
`get_system` SHALL return the default theme, each theme with its description and appearances, the import paths for CSS, fonts, the font config, Tailwind v4, Tailwind v3, Swift and JSON, the role and primitive counts, and rules for using the tokens (use roles, how to choose a theme and appearance, fill/text pairs, how to use an app's own fonts, never edit built files, do not invent names).

#### Scenario: Themes listed
- **WHEN** `get_system` is called
- **THEN** it lists `means` (light, dark), `board` (dark) and `site` (light), with `means` as default

#### Scenario: Font import
- **WHEN** `get_system` is called
- **THEN** its imports include `fonts` as `@ways-means/tokens/fonts.css`

#### Scenario: An app's own fonts
- **WHEN** `get_system` is called
- **THEN** its imports include `fontsConfig` as `@ways-means/tokens/fonts`, and a rule says to set an app's typefaces with `defineFonts` and `wm-fonts` (or `--wm-custom-font-sans`/`--wm-custom-font-mono`), never by overriding `--wm-font-*` or Tailwind's `--font-*`

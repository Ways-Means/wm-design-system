# Spec Delta

## MODIFIED Requirements

### Requirement: Package exports
`@ways-means/tokens` SHALL export `./tokens.css`, `./theme.css`, `./tailwind-preset`, `./tokens.json` and `./WMTokens.swift`, each built into `packages/tokens/dist` by `npm run build`.

#### Scenario: Importing the CSS
- **WHEN** an app imports `@ways-means/tokens/tokens.css`
- **THEN** every role is available as a `--wm-*` variable for the theme and appearance in effect

# Spec Delta

## MODIFIED Requirements

### Requirement: Built from tokens.json
`apps/storybook` (Storybook 10, React, Vite) SHALL load `@ways-means/tokens/tokens.css` and build every token page from `@ways-means/tokens/tokens.json`. Values shown SHALL be read from the live CSS variables. It SHALL run with `npm run storybook` (port 6006) and build with `npm run build` in `apps/storybook`.

#### Scenario: A new role
- **WHEN** a role is added to the tokens and Storybook is rebuilt
- **THEN** it appears on the relevant pages with no Storybook change

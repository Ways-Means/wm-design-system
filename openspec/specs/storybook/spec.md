# storybook Specification

## Purpose

A browsable reference of the tokens in every theme, drawn from the build so it cannot drift.

## Requirements

### Requirement: Built from tokens.json
`apps/storybook` (Storybook 10, React, Vite) SHALL load `@ways-means/tokens/tokens.css` and build every token page from `@ways-means/tokens/tokens.json`. Values shown SHALL be read from the live CSS variables. It SHALL run with `npm run storybook` (port 6006) and build with `npm run build` in `apps/storybook`.

#### Scenario: A new role
- **WHEN** a role is added to the tokens and Storybook is rebuilt
- **THEN** it appears on the relevant pages with no Storybook change

### Requirement: Theme and appearance toolbar
The toolbar SHALL offer every theme in `tokens.json` and light/dark, applied to the page as `data-wm-theme` and `data-theme`. A theme with one appearance SHALL show that appearance whatever is chosen.

#### Scenario: Site theme with dark chosen
- **WHEN** the toolbar is set to `site` and `dark`
- **THEN** the pages show the site theme's light values

### Requirement: Pages
Storybook SHALL have an Introduction (tiers, direction of truth, how to propose a change) and token pages: Colour roles (excluding stage, brand and category roles), Stage colours, Brand palette, Cost categories (pills and swatches), Type, Space/radius/shadow, and Token mapping (every role with its path, CSS, Tailwind v4, shadcn, Swift and old The Means name, and its value now).

#### Scenario: Mapping table
- **WHEN** Token mapping is opened
- **THEN** it lists all roles, with "—" where a role has no shadcn, Swift or old name

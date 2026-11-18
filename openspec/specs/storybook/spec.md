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
Storybook SHALL have an Introduction (tiers, direction of truth, how to propose a change) and token pages: Colour roles (excluding stage, event, brand and category roles), Stage and calendar colours, Brand palette, Cost categories (pills and swatches), Type, Space/radius/shadow (with control heights, layers and motion), and Token mapping (every role with its path, CSS, Tailwind v4, shadcn, Swift and old The Means name, and its value now).

#### Scenario: Mapping table
- **WHEN** Token mapping is opened
- **THEN** it lists all roles, with "—" where a role has no Tailwind, shadcn, Swift or old name

#### Scenario: Calendar colours
- **WHEN** Stage and calendar colours is opened
- **THEN** it shows the four stage colours and the eleven `color.event.*` colours

### Requirement: Public deployment
Storybook SHALL be deployed as a public static site on Vercel (team DB13 for now, project `wm-design-system`) by a workflow in this repo. The deploy SHALL be production on a push to `main` that changes `packages/tokens`, `apps/storybook` or the workflow, and only after `npm test` passes. Every pull request SHALL get a preview deploy with its URL in the job summary. Deploys SHALL use the Vercel CLI with credentials from the repo's secrets, not Vercel's Git integration.

#### Scenario: Token change merged
- **WHEN** a pull request that changes a token is merged to `main` and the tests pass
- **THEN** the production Storybook shows the new value

#### Scenario: Failing tests
- **WHEN** `npm test` fails on `main`
- **THEN** the production Storybook is not changed

#### Scenario: Pull request
- **WHEN** a pull request changes Storybook
- **THEN** its workflow run's summary links to a preview with the change

### Requirement: Not indexed
Every page of the deployed Storybook SHALL ask search engines not to index it (`<meta name="robots" content="noindex">`).

#### Scenario: Robots meta
- **WHEN** the production site's HTML is fetched
- **THEN** it contains `<meta name="robots" content="noindex">`

### Requirement: Shows what it was built from
The Introduction page SHALL show the `@ways-means/tokens` version and the commit the site was built from (or "local" for a local build).

#### Scenario: Production build
- **WHEN** the production Introduction page is opened after a deploy from commit `abc1234`
- **THEN** it shows the tokens version and `abc1234`

# storybook Specification

## Purpose

A browsable reference of the design system: the tokens in every theme, drawn from the build so they cannot drift, and the `@ways-means/ui` components, each with its variants, typed props and usage guidelines, rendered from source and checked for accessibility.

## Requirements

### Requirement: Built from tokens.json
`apps/storybook` (Storybook 10, React, Vite, Tailwind v4) SHALL load `@ways-means/tokens/tokens.css` and build every token page from `@ways-means/tokens/tokens.json`. Values shown SHALL be read from the live CSS variables. Component pages SHALL render `@ways-means/ui` from this repo's source, styled through `@ways-means/ui/styles.css`, as an app would. It SHALL run with `npm run storybook` (port 6006) and build with `npm run build` in `apps/storybook`.

#### Scenario: A new role
- **WHEN** a role is added to the tokens and Storybook is rebuilt
- **THEN** it appears on the relevant pages with no Storybook change

#### Scenario: A component change
- **WHEN** a component in `packages/ui/src` changes while `npm run storybook` runs
- **THEN** its page shows the change without building the package

### Requirement: Theme and appearance toolbar
The toolbar SHALL offer every theme in `tokens.json` and light/dark, applied to the page as `data-wm-theme` and `data-theme`. A theme with one appearance SHALL show that appearance whatever is chosen.

#### Scenario: Site theme with dark chosen
- **WHEN** the toolbar is set to `site` and `dark`
- **THEN** the pages show the site theme's light values

### Requirement: Pages
Storybook SHALL have an Introduction (tiers, direction of truth, how to propose a change), token pages, component pages and a Writing page.
- The token pages are Colour roles (excluding stage, event, brand and category roles), Stage and calendar colours, Brand palette, Cost categories (pills and swatches), Type (each text role with its size, its utility and a sample, then the tracking roles), Space/radius/shadow (with control heights, layers and motion), and Token mapping (every role with its path, CSS, Tailwind v4, shadcn, Swift and old The Means name, and its value now).
- Each component in `@ways-means/ui` SHALL have a page with its props table generated from its TypeScript types, a story for every variant and state, and guidance on when to use it, when not to, and its accessibility.
- The Writing page SHALL describe the interface voice: plain, sentence-like labels and messages, with examples.

#### Scenario: Mapping table
- **WHEN** Token mapping is opened
- **THEN** it lists all roles, with "—" where a role has no Tailwind, shadcn, Swift or old name

#### Scenario: Calendar colours
- **WHEN** Stage and calendar colours is opened
- **THEN** it shows the four stage colours and the eleven `color.event.*` colours

#### Scenario: Button page
- **WHEN** Components → Button is opened
- **THEN** it shows the props table, every variant and size, the disabled state, and the button guidelines

#### Scenario: Type page
- **WHEN** Type is opened
- **THEN** it lists `text-caption` through `text-display` with `text-body` in its place, each with its size, and `tracking-heading`, `tracking-label` and `tracking-caps` with a sample

### Requirement: Public deployment
Storybook SHALL be deployed as a public static site on Vercel (team DB13 for now, project `wm-design-system`) by a workflow in this repo. The deploy SHALL be production on a push to `main` that changes `packages/tokens`, `packages/ui`, `apps/storybook` or the workflow, and only after `npm test` passes. Every pull request SHALL get a preview deploy with its URL in the job summary. Deploys SHALL use the Vercel CLI with credentials from the repo's secrets, not Vercel's Git integration.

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

### Requirement: Stories are checked
Every component story SHALL run as a test in CI (`check.yml`): it SHALL render without errors, pass its interaction checks (`play`), and pass the axe accessibility checks. A failure SHALL fail the pull request's checks.

#### Scenario: An inaccessible change
- **WHEN** a pull request gives a component text that fails colour contrast in a story
- **THEN** the Check workflow fails naming that story

### Requirement: Runtime colour
Storybook SHALL have a Tint story that shows:
- Badge's `tint` in at least four colours, in Light and Dark;
- the `tint` utilities composed into a solid swatch, a soft fill with an edge and its hover, and a dashed outline;
- the guidance on where a tint may carry text.

The Token mapping page SHALL list `--color-tint` and the `--wm-tint` input, read from `tokens.json`.

#### Scenario: Tint in Dark
- **WHEN** the Tint story is shown with the appearance set to Dark
- **THEN** each tinted Badge shows its colour at 16% behind `foreground` text on the dark card

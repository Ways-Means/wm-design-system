# Spec Delta

## ADDED Requirements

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

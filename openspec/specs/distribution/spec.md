# distribution Specification

## Purpose
How the tokens package is versioned, published to the Ways-Means org and installed by apps, so apps build anywhere without this repo beside them.

## Requirements

### Requirement: Private package in the org registry
The tokens SHALL be published as `@ways-means/tokens` and the components as `@ways-means/ui`, to GitHub Packages (`https://npm.pkg.github.com`), private to the Ways-Means org. A published version SHALL contain its built files (`dist/`) and, for the tokens, `src/`, so consumers never build it.

#### Scenario: Installing a version
- **WHEN** an app with read access runs `npm install @ways-means/tokens@0.1.0`
- **THEN** `node_modules/@ways-means/tokens/dist/tokens.css` exists without running a build

#### Scenario: Installing the components
- **WHEN** an app with read access runs `npm install @ways-means/ui@0.1.0`
- **THEN** `node_modules/@ways-means/ui/dist/index.js`, its type declarations and `styles.css` exist without running a build

### Requirement: Publishing
A workflow in this repo SHALL publish each of `packages/tokens` and `packages/ui` when a push to `main` contains a version of it not yet in the registry. It SHALL publish only after `npm test` and the Storybook build pass, and SHALL use the workflow's own token, with no stored secret. A version that is already published SHALL be skipped with a message saying so.

#### Scenario: Version bumped
- **WHEN** a push to `main` changes `packages/tokens/package.json` from `0.1.0` to `0.2.0` and the checks pass
- **THEN** `@ways-means/tokens@0.2.0` is published

#### Scenario: Tokens changed without a bump
- **WHEN** a push changes tokens but leaves the version at a published one
- **THEN** nothing is published and the job says the version is already published

#### Scenario: Failing checks
- **WHEN** `npm test` fails
- **THEN** nothing is published

#### Scenario: Only the components bumped
- **WHEN** a push to `main` bumps `packages/ui` and leaves the tokens at a published version
- **THEN** only the new `@ways-means/ui` version is published

### Requirement: Versioning
Each package SHALL follow semver. Before 1.0:
- **Tokens:** a changed value or a new role SHALL be a minor bump, a renamed or removed role SHALL be a minor bump marked breaking in the changelog, and a fix that keeps the specs true SHALL be a patch.
- **Components:** a new component, variant or prop SHALL be a minor bump, a renamed or removed component, variant or prop, or a visible change to an existing variant, SHALL be a minor bump marked breaking, and a fix that keeps the specs true SHALL be a patch. `@ways-means/ui` SHALL declare the range of `@ways-means/tokens` it needs as a peer dependency.

#### Scenario: New role
- **WHEN** a role is added
- **THEN** the minor version goes up

#### Scenario: New variant
- **WHEN** a variant is added to a component
- **THEN** the minor version of `@ways-means/ui` goes up

### Requirement: Installing in an app
An app SHALL pin exact versions and point the `@ways-means` scope at GitHub Packages in its `.npmrc`, reading the token from `NODE_AUTH_TOKEN`. On GitHub Actions it SHALL use the workflow's own token with `packages: read`, which works once each package grants that repo Actions access. Locally a developer SHALL set `NODE_AUTH_TOKEN` to a token with `read:packages`. An app using the components SHALL import `tailwindcss`, `@ways-means/tokens/tokens.css` and `@ways-means/ui/styles.css` in its stylesheet.

#### Scenario: The Means in CI
- **WHEN** The Means' `ci`, `deploy` or `mac-app` workflow runs `npm ci` in `web/`
- **THEN** `@ways-means/tokens` installs with no stored secret

#### Scenario: Missing access
- **WHEN** `npm ci` runs without a valid token
- **THEN** it fails naming `npm.pkg.github.com`, and the README says how to fix it

### Requirement: Trying unpublished tokens
An app SHALL be able to use a local build of this repo in place of the published version without editing its `package.json`, and go back with `npm ci`.

#### Scenario: Local tokens in The Means
- **WHEN** a developer runs `npm install --no-save ../../wm-design-system/packages/tokens` in The Means' `web/` and starts `npm run dev`
- **THEN** the dev server serves the local build, and `npm ci` restores the pinned version

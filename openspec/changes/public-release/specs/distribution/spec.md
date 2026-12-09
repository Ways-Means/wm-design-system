# Spec Delta

## ADDED Requirements

### Requirement: Public packages on npm
The tokens SHALL be published as `@ways-means/tokens`, the components as `@ways-means/ui` and the MCP server as `@ways-means/mcp`, publicly, to the npm registry (`https://registry.npmjs.org`) under the `@ways-means` organisation. A published version SHALL contain its built files and, for the tokens, `src/`, so consumers never build it. Each version SHALL carry npm provenance linking it to the workflow run and commit that built it.

#### Scenario: Installing a version
- **WHEN** any machine with no npm login and no `.npmrc` runs `npm install @ways-means/tokens@0.8.0`
- **THEN** it installs, and `node_modules/@ways-means/tokens/dist/tokens.css` exists without running a build

#### Scenario: Installing the components
- **WHEN** an app runs `npm install @ways-means/ui@0.19.0`
- **THEN** `node_modules/@ways-means/ui/dist/index.js`, its type declarations, `styles.css` and `dist/ui.css` exist without running a build

#### Scenario: Provenance
- **WHEN** `npm view @ways-means/tokens@0.8.0 --json` is read, or the package page on npmjs.com is opened
- **THEN** it shows provenance from `Ways-Means/wm-design-system`'s publish workflow

### Requirement: Use without a build
`@ways-means/ui` SHALL export `./ui.css`: a plain CSS file, needing no Tailwind or other build, holding every style its components use and the utilities a page needs around them (layout, spacing, sizes, type, and `bg-`, `text-` and `border-` for every colour role), each colour, radius, shadow, font and size resolved through `var(--wm-*)`. It SHALL also export `./browser` (`dist/browser.js`): one ES module with no imports, React, ReactDOM and htm inside, exporting the components and hooks, `React`, `createRoot`, `render(element, container)` and `html` (htm bound to React), so a page has exactly one React. With `@ways-means/tokens/tokens.css`, `@ways-means/tokens/fonts.css` and `@ways-means/ui/ui.css` loaded from jsDelivr (`https://cdn.jsdelivr.net/npm/<package>@<version>/<file>`), and `dist/browser.js` imported from jsDelivr, a static HTML page (such as a Claude artifact) SHALL render the components as Storybook does, in any theme and appearance, with every request going to jsDelivr. The README SHALL give that snippet, pinned to the current versions.

#### Scenario: An artifact with a button
- **WHEN** a static HTML page with no build step loads the three stylesheets from jsDelivr, imports `html`, `render` and `Button` from `@ways-means/ui`'s `dist/browser.js` on jsDelivr, and renders html`<${Button} variant="primary">Save<//>`
- **THEN** the button has the means theme's primary colour, control radius and Inter, and the page makes no request to any other host

#### Scenario: Theme on a CDN page
- **WHEN** that page sets `data-wm-theme="site"` on `<html>`
- **THEN** the button's background is `#ff5f1f`

#### Scenario: Laying out around the components
- **WHEN** that page puts the button in `<div class="flex gap-4 p-6 text-muted-foreground">`
- **THEN** the div is a flex row with a 16px gap and 24px padding, in the theme's muted foreground

#### Scenario: Tokens only
- **WHEN** a static page loads only `tokens.css` and `fonts.css` from jsDelivr and sets an element's colour to `var(--wm-primary)` and its font to `var(--wm-font-mono)`
- **THEN** it shows `#0071e3` (light) and JetBrains Mono

## MODIFIED Requirements

### Requirement: Publishing
A workflow in this repo SHALL publish each of `packages/tokens`, `packages/ui` and `packages/mcp` when a push to `main` contains a version of it not yet on npm. It SHALL publish only after `npm test` and the Storybook build pass, SHALL authenticate through npm trusted publishing (OIDC) with no stored npm token, and SHALL publish with provenance and public access. A version that is already published SHALL be skipped with a message saying so.

#### Scenario: Version bumped
- **WHEN** a push to `main` changes `packages/tokens/package.json` from `0.8.0` to `0.9.0` and the checks pass
- **THEN** `@ways-means/tokens@0.9.0` is published on npm with provenance

#### Scenario: Tokens changed without a bump
- **WHEN** a push changes tokens but leaves the version at a published one
- **THEN** nothing is published and the job says the version is already published

#### Scenario: Failing checks
- **WHEN** `npm test` fails
- **THEN** nothing is published

#### Scenario: Only the components bumped
- **WHEN** a push to `main` bumps `packages/ui` and leaves the tokens and MCP at published versions
- **THEN** only the new `@ways-means/ui` version is published

#### Scenario: No stored token
- **WHEN** the repository's secrets are listed
- **THEN** none is an npm token

### Requirement: Versioning
Each package SHALL follow semver. Before 1.0:
- **Tokens:** a changed value or a new role SHALL be a minor bump, a renamed or removed role or primitive SHALL be a minor bump marked breaking in the changelog, and a fix that keeps the specs true SHALL be a patch.
- **Components:** a new component, variant or prop SHALL be a minor bump, a renamed or removed component, variant or prop, or a visible change to an existing variant, SHALL be a minor bump marked breaking, and a fix that keeps the specs true SHALL be a patch. `@ways-means/ui` SHALL declare the range of `@ways-means/tokens` it needs as a peer dependency.
- **MCP server:** a new tool or a changed answer SHALL be a minor bump, a renamed or removed tool SHALL be a minor bump marked breaking, and a fix SHALL be a patch. `@ways-means/mcp` SHALL depend on the range of `@ways-means/tokens` it reads.

#### Scenario: New role
- **WHEN** a role is added
- **THEN** the minor version goes up

#### Scenario: New variant
- **WHEN** a variant is added to a component
- **THEN** the minor version of `@ways-means/ui` goes up

#### Scenario: Removed primitive
- **WHEN** a primitive is removed
- **THEN** the minor version of `@ways-means/tokens` goes up and the changelog marks it breaking

### Requirement: Installing in an app
An app SHALL pin exact versions and install them from the npm registry with no `@ways-means` scope line in its `.npmrc` and no token, locally and in CI. An app using the components with Tailwind SHALL import `tailwindcss`, `@ways-means/tokens/tokens.css` and `@ways-means/ui/styles.css` in its stylesheet; an app without Tailwind SHALL import `@ways-means/tokens/tokens.css` and `@ways-means/ui/ui.css`. An app that uses the shipped typefaces SHALL also import `@ways-means/tokens/fonts.css`.

#### Scenario: The Means in CI
- **WHEN** The Means' `ci`, `deploy` or `mac-app` workflow runs `npm ci` in `web/`
- **THEN** `@ways-means/tokens` installs from npm with no secret and no `.npmrc` scope line

#### Scenario: Missing access
- **WHEN** a developer with no npm login and no `NODE_AUTH_TOKEN` clones an app and runs `npm ci`
- **THEN** the `@ways-means` packages install, because no access is needed

## REMOVED Requirements

### Requirement: Private package in the org registry
**Reason**: The packages are public on npm so that artifacts and any app can load them without credentials; see "Public packages on npm".
**Migration**: Apps remove the `@ways-means:registry=https://npm.pkg.github.com` line and `NODE_AUTH_TOKEN` from their `.npmrc` and CI, and reinstall at 0.8.0 (tokens) / 0.19.0 (ui) or later. Versions already on GitHub Packages stay there until deprecated, but receive no new releases.

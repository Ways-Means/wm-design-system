# Spec Delta

## ADDED Requirements

### Requirement: Changesets
A pull request that changes a published package (`packages/tokens`, `packages/ui` or `packages/mcp`) SHALL add a changeset in `.changeset/` naming each changed package, its bump (patch or minor, by the Versioning rules) and a summary for the changelog. A change that needs no release (tests, docs, tooling) SHALL add an empty changeset. A pull request SHALL NOT change the `version` of any package's `package.json`, except the Version packages pull request. The pull request check SHALL fail, naming the problem, when a changed package has no changeset, when a version is edited by hand, or when a changeset asks for a major bump of a package below 1.0.

#### Scenario: A component change
- **WHEN** a pull request adds a variant to a component and adds a changeset with `"@ways-means/ui": minor`
- **THEN** the check passes and no version changes in the pull request

#### Scenario: A missing changeset
- **WHEN** a pull request changes `packages/tokens/src` and adds no changeset
- **THEN** the check fails and says a changeset is needed for `@ways-means/tokens`

#### Scenario: A hand-edited version
- **WHEN** a pull request that isn't the Version packages pull request changes `packages/ui/package.json`'s `version`
- **THEN** the check fails and says to add a changeset instead

#### Scenario: A major bump before 1.0
- **WHEN** a changeset asks for `"@ways-means/tokens": major` while the tokens are at 0.8.0
- **THEN** the check fails and says a breaking change is a minor bump marked "**Breaking:**"

### Requirement: Release notes
Each published package SHALL ship a `CHANGELOG.md` with an entry per release, listing that release's changeset summaries; a breaking change SHALL start with "**Breaking:**". Each published version SHALL have a git tag (`@ways-means/<package>@<version>`) and a GitHub release with that version's entry.

#### Scenario: Reading what changed
- **WHEN** `@ways-means/ui` 0.21.0 is published
- **THEN** its tarball's `CHANGELOG.md` has a 0.21.0 entry, and the repository has the tag `@ways-means/ui@0.21.0` and a GitHub release with the same entry

## MODIFIED Requirements

### Requirement: Publishing
A workflow in this repo SHALL keep one Version packages pull request open while `main` has unreleased changesets: it applies them (bumping versions, updating the lockfile and writing each package's changelog) and is updated on each push to `main`. Merging it SHALL publish each of `packages/tokens`, `packages/ui` and `packages/mcp` whose version is not yet on npm; no other merge SHALL publish anything. The workflow SHALL publish only after `npm test` and the Storybook build pass, SHALL authenticate through npm trusted publishing (OIDC) with no stored npm token, and SHALL publish with provenance and public access. A version that is already published SHALL be skipped with a message saying so. The Version packages pull request SHALL run the same checks as any other.

#### Scenario: Merging a change
- **WHEN** a pull request with a changeset for `@ways-means/tokens` is merged
- **THEN** nothing is published, and the Version packages pull request is opened or updated to bump `@ways-means/tokens` with that changeset's summary

#### Scenario: Version bumped
- **WHEN** the Version packages pull request, bumping `@ways-means/tokens` from 0.8.0 to 0.9.0, is merged and the checks pass
- **THEN** `@ways-means/tokens@0.9.0` is published on npm with provenance

#### Scenario: Tokens changed without a bump
- **WHEN** a push to `main` changes tokens and leaves every version at a published one
- **THEN** nothing is published

#### Scenario: Only the components bumped
- **WHEN** the Version packages pull request bumps `@ways-means/ui` and leaves the tokens and MCP at published versions
- **THEN** only the new `@ways-means/ui` version is published

#### Scenario: Several changes in one release
- **WHEN** three pull requests with minor changesets for `@ways-means/ui` are merged before the Version packages pull request
- **THEN** that pull request bumps `@ways-means/ui` one minor version, and its changelog entry lists all three

#### Scenario: Failing checks
- **WHEN** `npm test` fails on the release merge
- **THEN** nothing is published

#### Scenario: No stored token
- **WHEN** the repository's secrets are listed
- **THEN** none is an npm token

### Requirement: Versioning
Each package SHALL follow semver, and its version SHALL be chosen by its changesets. Before 1.0:
- **Tokens:** a changed value or a new role SHALL be a minor bump, a renamed or removed role or primitive SHALL be a minor bump marked breaking in the changelog, and a fix that keeps the specs true SHALL be a patch.
- **Components:** a new component, variant or prop SHALL be a minor bump, a renamed or removed component, variant or prop, or a visible change to an existing variant, SHALL be a minor bump marked breaking, and a fix that keeps the specs true SHALL be a patch. `@ways-means/ui` SHALL declare the range of `@ways-means/tokens` it needs as a peer dependency.
- **MCP server:** a new tool or a changed answer SHALL be a minor bump, a renamed or removed tool SHALL be a minor bump marked breaking, and a fix SHALL be a patch. `@ways-means/mcp` SHALL depend on the range of `@ways-means/tokens` it reads.

A release of one package SHALL NOT bump another whose range already accepts the new version; dependency ranges change only by hand, in a change.

#### Scenario: New role
- **WHEN** a role is added
- **THEN** its changeset is a minor bump of `@ways-means/tokens`

#### Scenario: New variant
- **WHEN** a variant is added to a component
- **THEN** its changeset is a minor bump of `@ways-means/ui`

#### Scenario: Removed primitive
- **WHEN** a primitive is removed
- **THEN** its changeset is a minor bump of `@ways-means/tokens` whose summary starts with "**Breaking:**"

#### Scenario: Tokens released alone
- **WHEN** the Version packages pull request bumps `@ways-means/tokens` from 0.8.0 to 0.9.0 and `@ways-means/ui` accepts `>=0.8.0 <1.0.0`
- **THEN** `@ways-means/ui`'s version and peer range are unchanged

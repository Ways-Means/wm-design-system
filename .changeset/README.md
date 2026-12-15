# Changesets

Each pull request that changes `@ways-means/tokens`, `@ways-means/ui` or
`@ways-means/mcp` adds a changeset here: run `npx changeset`, pick the packages
and the bump, and write the line for the changelog. A change that needs no
release (tests, docs, tooling) adds `npx changeset --empty`.

Bumps follow the semver rules in the README (Releasing): a minor for anything
new or changed, a patch for a fix that keeps the specs true. Below 1.0 there is
no major: a breaking change is a minor whose summary starts with
"**Breaking:**". Never edit a package's `version` by hand.

Merged changesets wait in the "Version packages" pull request, which bumps the
versions and writes the changelogs. Merging it publishes the release.

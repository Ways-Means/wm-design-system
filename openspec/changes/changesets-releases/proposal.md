# Proposal

## Why

A merge to `main` that bumps a package's version publishes it at once, so every pull request has to decide the next version number. Two open pull requests can both claim the same one (two at once claimed `@ways-means/ui` 0.21.0), and there is no way to gather several merged changes into one release. Releases should be cut on purpose, separately from merging, and each should say what changed.

## What Changes

- **Changesets** (`@changesets/cli`) manages versions. A pull request that changes a published package adds a changeset (`.changeset/*.md`) naming each package it changes, the bump (patch or minor) and a line for the changelog. Pull requests no longer edit `version` in any package's `package.json`.
- **A standing "Version packages" pull request.** When `main` has unreleased changesets, the publish workflow opens or updates one pull request that applies them: it bumps the versions, updates the lockfile and writes each package's `CHANGELOG.md`. Nothing is published until it is merged.
- **Cutting a release is merging that pull request.** The workflow then publishes each package whose version is new, exactly as today (trusted publishing, provenance, after `npm test` and the Storybook build), and tags each published version with a GitHub release carrying its changelog section.
- **Checks on every pull request:** a pull request that changes a published package without a changeset fails (an empty changeset marks a change that needs no release); one that edits a package version by hand fails, unless it is the Version packages pull request; and a changeset that asks for a major bump fails while the packages are below 1.0, where breaking changes are minor bumps marked breaking.
- **Changelogs.** Each published package ships a `CHANGELOG.md`; a breaking entry starts with "**Breaking:**".
- **Docs and agent rules** (README → Releasing, CLAUDE.md → Rules, `openspec/config.yaml`'s task rules) describe adding a changeset instead of bumping a version.
- Pull requests already open that bump a version replace the bump with a changeset once this is merged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `distribution`: Publishing happens when the Version packages pull request is merged, not on any merge that bumps a version; versions are chosen by changesets, which every package change must carry; each release has a changelog and a GitHub release.

## Impact

- **Consumers:** apps on the packages see no change in what they install; releases come less often and each says what changed. Figma and Storybook are untouched. No token value or component changes.
- **Versions:** this change publishes nothing and bumps nothing. The next release (the Version packages pull request after it) is the first cut this way.
- **Code:** `.changeset/` (config and README), root `package.json` (dev dependencies and scripts), `.github/workflows/publish.yml` (version and publish jobs; same file name, so npm's trusted publisher settings are unchanged), `.github/workflows/check.yml` (changeset checks), a check script under `scripts/`, README, CLAUDE.md, `openspec/config.yaml`.
- **Repository settings (by hand):** a GitHub App installed on the repository, whose token opens the Version packages pull request, with its client ID in the repository variable `RELEASE_APP_CLIENT_ID` and its private key in the secret `RELEASE_APP_PRIVATE_KEY`. A pull request opened with the workflow's own token doesn't trigger `check`, which `main` requires.
- **Ordering:** `public-release` modifies the same distribution requirements and should be archived first; this change's delta is written against its text.

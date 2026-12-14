# Design

## Context

`publish.yml` runs on each push to `main` that touches a package, runs `npm test` and the Storybook build, and publishes each of `packages/tokens`, `packages/ui` and `packages/mcp` whose `package.json` version isn't on npm, through npm trusted publishing (OIDC, npm 11.21.3, no stored token, no `registry-url` in setup-node). npm's trusted publisher for each package names this workflow file. `main` requires the `check` status (`check.yml`). The repo is npm workspaces; `apps/storybook` is private. `@ways-means/ui` peers on `@ways-means/tokens >=0.8.0 <1.0.0`, `@ways-means/mcp` depends on a tokens range, and `test/rules.test.ts` checks this repo's tokens meet ui's peer range. No package has a changelog. Repository setting "Allow GitHub Actions to create and approve pull requests" is off.

## Goals / Non-Goals

**Goals:**
- Merging a feature never publishes; merging the Version packages pull request does.
- Versions are computed from changesets, so parallel pull requests never collide on a number.
- Each release has a changelog entry, a tag and a GitHub release.
- Publishing keeps today's guarantees: tests and Storybook build first, OIDC only, provenance.

**Non-Goals:**
- Prereleases, snapshots or npm's staged publishing.
- Changing the semver rules themselves, or reaching 1.0.
- Versioning the Figma library or Storybook; they follow the packages as now.

## Decisions

### 1. Changesets v3, configured for 0.x and hand-kept ranges
Pin `@changesets/cli` 3.2.0 and `@changesets/changelog-github` 2.0.1 as root dev dependencies. `.changeset/config.json`:
- `"access": "public"`, `"baseBranch": "main"`, `"commit": false`;
- `"changelog": ["@changesets/changelog-github", { "repo": "Ways-Means/wm-design-system" }]`, so each entry links its pull request;
- `"privatePackages": { "version": false, "tag": false }`, so Storybook is never versioned;
- `"bumpVersionsWithWorkspaceProtocolOnly": true` and `"___experimentalUnsafeOptions_WILL_CHANGE_IN_PATCH": { "onlyUpdatePeerDependentsWhenOutOfRange": true }`. Without them, a tokens minor would rewrite ui's peer range and force a ui major bump. Ranges stay hand-kept, as the Versioning requirement says, and `rules.test.ts` keeps checking them.

Root scripts: `"changeset": "changeset"` and `"version-packages": "changeset version && npm install --package-lock-only --ignore-scripts"`, so the Version packages pull request carries an up-to-date lockfile.

*Alternatives:* (a) Bump by hand in a release pull request, publishing on GitHub Release: no changelog and no protection against two pull requests choosing the same number. (b) release-please: derives bumps from Conventional Commit messages, which this repo doesn't use and whose commit-message rules would be a second convention to enforce.

### 2. One workflow file, three jobs
`publish.yml` keeps its name (npm's trusted publishers name it) and runs on every push to `main` and on `workflow_dispatch`:
- **plan** (no write permissions): installs, then reports whether `.changeset/` holds changesets and which packages have a version not on npm.
- **version** (when there are changesets): mints a GitHub App token and runs `changesets/action/version@v2.1.2` with `script: npm run version-packages`, `pr-title: "Version packages"`, opening or updating the pull request from branch `changeset-release/main`.
- **publish** (when no changesets and some version is unpublished; `id-token: write`, `contents: write`): today's steps unchanged (npm 11.21.3, `npm ci`, `npm test`, Storybook build, the per-package publish loop), then for each package it published, a tag `@ways-means/<pkg>@<version>` and `gh release create` with that version's section of the package's `CHANGELOG.md`.

The publish loop stays ours rather than `changeset publish`/`changesets/action/publish`: it is the path proven to work with OIDC (the action writes an `.npmrc` auth line, the failure mode fixed in `publish-oidc-only`), and it already skips published versions with a notice.

### 3. A GitHub App opens the Version packages pull request
A pull request opened with the workflow's `GITHUB_TOKEN` triggers no workflows, so `check` would never report and the required check would block its merge. The version job uses `actions/create-github-app-token@v3.4.0` with the repository variable `RELEASE_APP_CLIENT_ID` (a client ID isn't secret) and the secret `RELEASE_APP_PRIVATE_KEY` for an App ("W&M Release", contents and pull requests read/write) installed only on this repository. Its pull requests run `check` like anyone's, and "Allow GitHub Actions to create pull requests" can stay off.

*Alternative:* a fine-grained personal token in a secret. Simpler to make, but it acts as one person and expires.

### 4. Pull request checks in `check.yml`
A step runs `node scripts/check-changesets.mts` (TypeScript as `.mts`, which Node 22.18+ runs as ESM with its types stripped) after checkout with full history:
- `changeset status --since=origin/main` fails when a changed published package has no changeset; the script turns that into a message naming the package and the fix (`npx changeset`, or `npx changeset --empty` for no release).
- compares each `packages/*/package.json` `version` with `origin/main`'s and fails on a difference, unless the head branch is `changeset-release/main`;
- reads each `.changeset/*.md` front matter and fails on `major` for a package whose version is below 1.0.0.
Its pure parts (front matter parsing, the rules) are covered by `scripts/check-changesets.test.mts`, run by the root `npm test`.

### 5. Changelogs ship with the packages
`CHANGELOG.md` is added to `files` in each published package, so it is in the tarball whatever npm's default inclusions are. The first Version packages pull request creates the three files.

### 6. Docs and rules
README → Releasing describes: add a changeset with `npx changeset` (bump by the semver rules; breaking = minor with "**Breaking:**"); merging the Version packages pull request releases; the Figma variant check runs on that pull request when it bumps ui. CLAUDE.md → Rules replaces "Publishing is by version" with the same. `openspec/config.yaml`'s task rule "Include bumping packages/tokens/package.json…" becomes "Include a changeset…", and its context line about publishing names the Version packages pull request.

## Risks / Trade-offs

- [The App's private key is a stored secret] → It can only open pull requests and push the release branch on this repo; it can't publish to npm. Rotating it is regenerating the key.
- [Experimental Changesets option may change in a patch] → Changesets is pinned exactly; the "Tokens released alone" scenario is checked by running `changeset version` on a test changeset before upgrading.
- [Forgotten changesets block pull requests] → The failure says exactly what to run; `--empty` covers no-release changes.
- [A release merge runs the full test suite again] → Same as today's publish runs; plan skips publish entirely on pushes with nothing to release.

## Migration Plan

1. Merge this change (it carries an empty changeset). Nothing is published.
2. Create the App, install it on the repository, add the two secrets (by hand).
3. Open pull requests that bump a version replace the bump with a changeset; `vendor-icons` adds a minor changeset for `@ways-means/ui`.
4. The next push to `main` with a changeset opens the first Version packages pull request; merging it is the first release cut this way.
5. Rollback: restore the previous `publish.yml` and bump versions by hand again; `.changeset/` and changelogs can stay.

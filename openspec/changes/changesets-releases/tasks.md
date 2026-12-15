# Tasks

## 1. Changesets

- [x] 1.1 Add `@changesets/cli` 3.2.0 and `@changesets/changelog-github` 2.0.1 as exact root dev dependencies, the `changeset` and `version-packages` scripts, and `.changeset/config.json` and `.changeset/README.md` as in design 1; verify `npx changeset status` runs and lists tokens, ui and mcp but not Storybook
- [x] 1.2 Add `CHANGELOG.md` to `files` in `packages/tokens`, `packages/ui` and `packages/mcp`
- [x] 1.3 Verify the configuration in a scratch copy: a minor tokens changeset run through `npm run version-packages` bumps only tokens (ui's version and peer range unchanged), updates the lockfile and writes a tokens `CHANGELOG.md`; a ui changeset bumps only ui; three ui minors make one minor bump listing all three. Discard the copy

## 2. Pull request checks

- [x] 2.1 Write `scripts/check-changesets.mts` (design 4): missing changeset for a changed published package, a hand-edited version outside `changeset-release/main`, a major changeset below 1.0, each failing with a message naming the package and the fix
- [x] 2.2 Add `scripts/check-changesets.test.mts` for the front matter parsing and the three rules, and run it from the root `npm test`
- [x] 2.3 Run it in `check.yml` (checkout with `fetch-depth: 0`); verify on a scratch branch that it fails for a tokens change with no changeset, a hand-edited ui version and a major changeset, and passes once each is fixed

## 3. Release workflow

- [x] 3.1 Rewrite `publish.yml` as plan, version and publish jobs (design 2, 3), keeping its file name, the OIDC setup and the publish loop; publish also tags and creates a GitHub release per published version from its changelog section
- [x] 3.2 Add this change's own empty changeset

## 4. Docs

- [x] 4.1 README → Releasing: adding a changeset, the Version packages pull request, breaking changes as "**Breaking:**" minors, and the Figma variant check on a release that bumps ui
- [x] 4.2 CLAUDE.md → Rules: replace "Publishing is by version" with the changeset rule
- [x] 4.3 `openspec/config.yaml`: the publishing context line and the task rule on bumping become the changeset versions

## 5. Release and hand-off

- [x] 5.1 `npm test`, the Storybook build and `openspec validate --all` pass
- [x] 5.2 Open the pull request; it says what the maintainer sets up by hand (task 5.3) and that open pull requests replace bumps with changesets
- [ ] 5.3 By hand: create the "W&M Release" GitHub App (contents and pull requests read/write), install it on this repository only, and add its client ID as the repository variable `RELEASE_APP_CLIENT_ID` and a private key as the secret `RELEASE_APP_PRIVATE_KEY`
- [ ] 5.4 After merge: the first push with a changeset opens the Version packages pull request, and its `check` runs; merging it publishes with provenance, tags and GitHub releases
- [ ] 5.5 Archive this change after `public-release`

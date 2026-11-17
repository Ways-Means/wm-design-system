# Design

## Context

- `packages/tokens/dist` is gitignored; consumers need the built files.
- The Means' web app is built in three GitHub Actions workflows (`ci.yml`, `deploy.yml` for Cloud Run, `mac-app.yml` for the Tauri app), each running `npm ci` in `web/`. The Dockerfile copies the already built `web/dist`, so Docker never installs packages.
- Both repos are private in the Ways-Means org. A workflow's `GITHUB_TOKEN` can read only its own repo's contents. It can read another repo's GitHub Packages package once that package grants the repo Actions access.
- The Means already fetches one generated artifact (the engine) from a branch of its own repo, so it has no cross-repo fetching to reuse.

## Goals / Non-Goals

**Goals:**
- `npm ci` in The Means works on GitHub Actions and on a laptop, with no folder next to the repo.
- Exact, reviewable versions: a token change reaches an app only when that app's lockfile changes.
- No stored secrets in CI.

**Non-Goals:**
- Publishing publicly or to npmjs.com.
- Automatic upgrades in apps (Renovate or Dependabot can come later).
- Publishing the MCP server or Storybook.

## Decisions

### GitHub Packages, scoped `@ways-means`
Chosen because it gives versioned, private packages that every org repo can install the same way. CI reads it with the built-in token once the package grants the repo access.

Alternatives considered:
- **Git dependency on a built branch** (`github:Ways-Means/wm-design-system#tokens-dist`, like the engine-wasm branch). No rename and no registry. But the-means' `GITHUB_TOKEN` can't clone another private repo, so CI would need a stored deploy key or personal token. Versions would be commits or tags rather than semver.
- **Git dependency on `main`.** npm can't install a subfolder (`packages/tokens`) of a git repo, and `dist/` isn't committed.
- **Copying the built files into The Means** (a sync script plus a CI check that they match a version). No auth anywhere, but two copies that can drift, and each app needs the script.

### Publish on a version change
`publish.yml` runs on pushes to `main` that touch `packages/tokens`. It runs `npm ci`, `npm test` and the Storybook build. If `npm view @ways-means/tokens@<version>` finds nothing, it runs `npm publish -w @ways-means/tokens`, with `permissions: packages: write` and `GITHUB_TOKEN`. A token change without a version bump publishes nothing; the tasks rule and the proposal rule in `config.yaml` ask for a bump.

### Versioning
Semver from `0.1.0`. Before 1.0:
- a changed value or a new role is a minor bump
- a renamed or removed role is a minor bump and called out as breaking
- a fix to keep the specs true is a patch

### Consumers
- `.npmrc` in the app's `web/`: `@ways-means:registry=https://npm.pkg.github.com` and `//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}`.
- In workflows: `actions/setup-node` with `registry-url: https://npm.pkg.github.com`, `scope: '@ways-means'`, `permissions: packages: read`, and `NODE_AUTH_TOKEN: ${{ github.token }}` on the `npm ci` step.
- Locally: `NODE_AUTH_TOKEN` set from a token with `read:packages` (for example `gh auth refresh -s read:packages`, then `export NODE_AUTH_TOKEN=$(gh auth token)`).

### Trying unpublished tokens
In The Means, `npm install --no-save ../../wm-design-system/packages/tokens` links the local build until the next `npm ci`. The `fs.allow` entry is then needed again, so it stays, but guarded: it's added only when the package resolves outside `node_modules`.

## Risks / Trade-offs

- **[Org admin step]** The package needs the Actions access grant before the-means CI can install. → First-publish task; until then, CI fails with a clear 403.
- **[Developer setup]** Everyone needs a `read:packages` token. → Documented in both READMEs; `npm ci` fails with a 401 that names the registry.
- **[Rename churn]** `@wm/*` → `@ways-means/*` across two repos and an open proposal. → Done once, before anything is published or merged.
- **[Forgotten bump]** Token changes merged without a version bump never publish. → Publish job prints "already published" so the omission is visible; proposal and tasks rules require the bump.

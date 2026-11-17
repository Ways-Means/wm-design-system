# Proposal

## Why

The Means' `design-tokens` branch can't be merged: it installs the tokens with `file:../../wm-design-system/packages/tokens`, a folder that only exists on a developer's machine. Its CI, deploy and Mac app builds all run `npm ci` in `web/` on GitHub Actions, where that folder isn't there. Both repos are private, so a `the-means` workflow can't read `wm-design-system` with its built-in token either. Statusboard and ways-means.co will need the tokens the same way.

## What Changes

- Publish the tokens package to the Ways-Means org's private npm registry on GitHub Packages, as **`@ways-means/tokens`**. **BREAKING**: GitHub Packages requires the scope to match the org, so `@wm/tokens` is renamed, along with its imports (`@ways-means/tokens/tokens.css` …). The `--wm-*` variables and every other name inside the package stay the same.
- A workflow in `wm-design-system` publishes a new version when `packages/tokens/package.json` has a version not yet published, and only if `npm test` and the Storybook build pass. The first published version is `0.1.0`.
- The package is published with its built `dist/` (and `src/`, for reference), so consumers never build it.
- Consumers pin an exact version. To change tokens in an app: bump and publish here, then update the version there.
- The Means (`design-tokens` branch) switches to `"@ways-means/tokens": "0.1.0"` from the registry. Its three workflows get read access with the built-in `GITHUB_TOKEN`, so no secret is stored. Its `vite.config.ts` drops the `fs.allow` workaround for the linked folder.
- No token values change. The Means looks the same.

## Capabilities

### New Capabilities
- `distribution`: how the tokens package is versioned, published and installed by apps, in CI and locally, including trying unpublished changes.

### Modified Capabilities
- `tokens/outputs`: the package is named `@ways-means/tokens`.
- `storybook`: imports `@ways-means/tokens`.

## Impact

- **wm-design-system**: rename in `packages/tokens`, `apps/storybook`, root scripts, `build.mjs` headers and the open `add-mcp-server` proposal (`@wm/mcp` → `@ways-means/mcp`, reading `@ways-means/tokens`). New `.github/workflows/publish.yml`; a version bump rule for token changes.
- **The Means** (`design-tokens` branch): `web/package.json` and lockfile, `web/.npmrc`, `styles.css` import, `src/dev/dials.ts` import, `vite.config.ts`, the `ci`, `deploy` and `mac-app` workflows, README.
- **GitHub settings, once, by an org admin**: grant `the-means` read access to the package under the package's "Manage Actions access".
- **Every developer, once**: a GitHub token with `read:packages`, for `npm install` in The Means. The `gh` login on this machine has `repo` but not `read:packages`.
- **Figma**: unaffected. **Statusboard, ways-means.co**: can install the package the same way later; not part of this change.

# Tasks

## 1. Rename (wm-design-system)

- [x] 1.1 `packages/tokens/package.json`: name `@ways-means/tokens`, `publishConfig.registry` `https://npm.pkg.github.com`, `repository` pointing at `Ways-Means/wm-design-system` (directory `packages/tokens`), drop `private`
- [x] 1.2 `apps/storybook` (`@ways-means/storybook`), root scripts, `build.mjs` generated headers: `@wm/` → `@ways-means/`
- [x] 1.3 Update the open `add-mcp-server` change to `@ways-means/mcp` and `@ways-means/tokens`
- [x] 1.4 `npm install`, `npm test`, Storybook build pass; `tokens.css` is identical apart from its header comment

## 2. Publish (wm-design-system)

- [x] 2.1 `.github/workflows/publish.yml`: on push to `main` touching `packages/tokens/**`; `npm ci`, `npm test`, Storybook build; publish if the version is new, else say it is already published; `permissions: contents: read, packages: write`
- [x] 2.2 `.github/workflows/check.yml`: `npm test` and Storybook build on pull requests
- [x] 2.3 `openspec/config.yaml`: proposal and tasks rules that any token change bumps the version (see design, Versioning)
- [x] 2.4 README: versioning rule, how to release (bump, merge), how apps install
- [x] 2.5 Merge; confirm `@ways-means/tokens@0.1.0` is in the org's packages
- [x] 2.6 Ask an org admin to give `Ways-Means/the-means` Actions read access in the package settings

## 3. The Means (`design-tokens` branch)

- [x] 3.1 `web/.npmrc` for the `@ways-means` scope; `web/package.json` `"@ways-means/tokens": "0.1.0"`; regenerate the lockfile
- [x] 3.2 `styles.css` import, `src/dev/dials.ts` import, comments: `@wm/tokens` → `@ways-means/tokens`
- [x] 3.3 `vite.config.ts`: add the `fs.allow` entry only when the tokens package resolves outside `node_modules`
- [x] 3.4 `ci.yml`, `deploy.yml`, `mac-app.yml`: `packages: read`, setup-node registry and scope, `NODE_AUTH_TOKEN: ${{ github.token }}` for `npm ci`
- [x] 3.5 README: the one-time `read:packages` token, and trying unpublished tokens with `npm install --no-save`
- [x] 3.6 Check: `npm ci`, typecheck, build and tests in `web/`; the 25 old variables resolve to the same values; the dials still load in dev; CI passes on the pushed branch

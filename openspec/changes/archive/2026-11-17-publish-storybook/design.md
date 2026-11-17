# Design

## Context

- `apps/storybook` builds to `apps/storybook/storybook-static` with `npm run build -w @ways-means/storybook`; it is plain static files.
- The repo is private and owned by the Ways-Means GitHub org; the Vercel team (DB13) is personal. Vercel's Git integration for an org-owned private repo depends on the Vercel plan and on installing Vercel's GitHub app in the org.
- The repo already has `check.yml` (pull requests) and `publish.yml` (package releases on `main`).

## Goals / Non-Goals

**Goals:**
- A stable public link to Storybook built from `main`, and a link per pull request.
- Nothing to install in the Ways-Means GitHub org; no dependency on the Vercel plan.

**Non-Goals:**
- A custom domain (e.g. `design.ways-means.co`): later, once DNS ownership is clear.
- Access control: the site is public by decision.
- A hosted MCP server.
- Moving to a Ways & Means Vercel team.

## Decisions

### Deploy from GitHub Actions with the Vercel CLI
The workflow builds Storybook itself and uploads the static folder with `vercel deploy <dir> --prod` (or without `--prod` for previews), authenticated by `VERCEL_TOKEN` (the one secret) and pointed at the project by `VERCEL_ORG_ID` / `VERCEL_PROJECT_ID`, which are not secret and are set in the workflow. The CLI version is pinned.
- **Alternative: Vercel's Git integration.** It would need Vercel's GitHub app in the Ways-Means org and possibly a paid plan for an org's private repo, and it would build on Vercel's machines, where `npm ci` would need the Storybook workspace only.
- **Alternative: GitHub Pages.** Not chosen: you picked Vercel.

### Production only from main, after tests
The production job runs `npm ci`, `npm test`, then the Storybook build, then deploys. A failing test publishes nothing. Paths: `packages/tokens/**`, `apps/storybook/**`, `.github/workflows/storybook.yml`.

### Previews on pull requests
Same steps without `--prod`. The preview URL goes to the job summary. Pull requests from forks get no secrets, so they skip the deploy; that is fine for a private repo.

### Not indexed
`apps/storybook/.storybook/manager-head.html` and `preview-head.html` carry `<meta name="robots" content="noindex">`. It is easy to remove if the reference should be findable.

### Showing what was built
The Introduction page shows the `@ways-means/tokens` version (from its `package.json`) and the commit (`GITHUB_SHA`, injected at build time, or "local").

## Risks / Trade-offs

- **[Personal team]** The site lives in DB13. → Note it in the README and spec, as for Figma; moving it later changes the URL unless a custom domain is added first.
- **[Token in secrets]** A Vercel token with access to DB13 sits in the org repo's secrets. → Scope it to the DB13 team, set an expiry, and rotate it when the site moves.
- **[Public internals]** The pages show The Means' old variable names and cost categories. → Accepted; no values or data from the apps are shown.

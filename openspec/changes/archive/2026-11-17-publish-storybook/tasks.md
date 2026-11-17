# Tasks

## 1. Storybook

- [x] 1.1 `manager-head.html` and `preview-head.html` with `<meta name="robots" content="noindex">`
- [x] 1.2 Introduction shows the `@ways-means/tokens` version and the build commit (`GITHUB_SHA` via Vite `define`, else "local")
- [x] 1.3 Storybook builds; check the meta tag and version line in `storybook-static`

## 2. Vercel and secrets

- [x] 2.1 Create the Vercel project `wm-design-system` in DB13 (no Git connection, static output)
- [x] 2.2 You: create a DB13-scoped Vercel token with an expiry and add it to the repo's Actions secrets as `VERCEL_TOKEN` (the team and project IDs are not secret and sit in the workflow)

## 3. Workflow

- [x] 3.1 `.github/workflows/storybook.yml`: on push to `main` (paths) → `npm ci`, `npm test`, build, `vercel deploy --prod`; on pull requests → same without `--prod`, URL to the job summary; skip the deploy when secrets are missing; pinned Vercel CLI
- [x] 3.2 Open the change as a pull request; confirm the preview deploy and its link
- [x] 3.3 After merge: confirm the production deploy, the `noindex` tag and the version line on the live site

## 4. Docs

- [x] 4.1 README and `openspec/config.yaml` context: the Storybook URL, that it is public and not indexed, and that it sits in DB13 for now

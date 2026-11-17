# Proposal

## Why

Storybook is the readable reference for the tokens, but today it only exists for someone who clones the repo and runs `npm run storybook`. Designers, developers on other Ways & Means apps and anyone reviewing a token change should be able to open a link. It is fine for it to be public.

## What Changes

- Storybook is deployed as a public static site on Vercel, in the DB13 team for now (as the Figma file sits in a personal team), project `wm-design-system`.
- A workflow in this repo deploys it:
  - **production**, on every push to `main` that touches the tokens, Storybook or the workflow, after `npm test` passes
  - a **preview** for each pull request, with its link in the job summary
- Deploys go through the Vercel CLI from GitHub Actions, using a Vercel token stored as a repo secret. Vercel's Git integration is not used, so the org-owned private repo deploys the same on any Vercel plan.
- The site asks search engines not to index it (`noindex`). It is public to anyone with the link, but it is a working reference, not a marketing page.
- Each page shows which `@ways-means/tokens` version and commit it was built from.
- No token values change; no consumer app changes; Figma is untouched. No package version bump.

## Capabilities

### New Capabilities
<!-- none -->

### Modified Capabilities
- `storybook`: adds the public deployment (where, when it updates, previews, not indexed, shows its version).

## Impact

- New `.github/workflows/storybook.yml`; Storybook gets a `noindex` meta tag and a version line on the Introduction.
- **One-time setup by you:**
  - a Vercel token for the DB13 team, saved in wm-design-system's GitHub secrets as `VERCEL_TOKEN`
  - the Vercel project `wm-design-system` in DB13, whose org and project IDs go in as `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`
  - I can create the project; the token has to come from you
- The MCP server stays local (stdio). A hosted MCP server is a possible later change, not part of this one.

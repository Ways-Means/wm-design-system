# Tasks

Groups 1–7 are the code PR in the current private repo (migration step 1). Groups 8–12 happen outside the code, in order, and each needs the user's go-ahead.

## 1. Fonts and type stack

- [x] 1.1 Copy `JetBrainsMono[wght].woff2` and `JetBrainsMono-Italic[wght].woff2` from JetBrains/JetBrainsMono at commit `02bb50b` to `packages/tokens/src/fonts/JetBrainsMono-Variable.woff2` and `JetBrainsMono-Variable-Italic.woff2`, with the release's `OFL.txt` as `JetBrainsMono-OFL.txt`; rename Inter's `OFL.txt` to `Inter-OFL.txt`; verify the file sizes match the release (113,672 and 123,160 bytes)
- [x] 1.2 Remove `ABCArealVariable.woff2`, `ABCAreal-LICENSE.pdf`, the Areal entry in `src/fonts/README.md` and `typeface.areal` in `src/primitives/size.json`, and add a JetBrains Mono entry to the README; verify `grep -ri areal packages/tokens/src` finds nothing
- [x] 1.3 In `build.mjs`, replace the Areal faces with JetBrains Mono normal and italic at `100 800`, and name both licence files in the `fonts.css` header; verify `dist/fonts.css` has four `@font-face` rules and every URL exists in `dist/fonts/`
- [x] 1.4 Set `font.mono` to `{typeface.jetbrains-mono}` in `themes/means/light.json` and `means/dark.json`, and drop the `font` block from `themes/board/dark.json`; verify `tokens.json` has every appearance's `font.sans` aliasing `typeface.inter` and `font.mono` aliasing `typeface.jetbrains-mono`
- [x] 1.5 Update `packages/tokens/test.mjs`: drop the Areal tests; add tests that no `areal` appears in `tokens.json` or `fonts.css`, that every theme appearance uses Inter and JetBrains Mono, that every non-system typeface used by a theme has a face in `fonts.css`, and that `dist/fonts/` holds only the four WOFF2s and two licences; keep The Means' 25 old variables pinned, updating only the mono one's expected value; verify `npm test` in `packages/tokens` passes

## 2. Packages for npm

- [x] 2.1 Add `LICENSE` (MIT, Ways & Means) at the root and in `packages/tokens`, `packages/ui` and `packages/mcp`; set `"license": "MIT"`, `homepage`, `description` and `keywords` in each package; verify `npm pack --dry-run -w <pkg>` lists `LICENSE` for all three
- [x] 2.2 Replace each `publishConfig` with `{ "access": "public", "provenance": true }` (no registry); verify `npm pack --dry-run` shows no GitHub Packages registry
- [x] 2.3 `@ways-means/mcp`: drop `private`, depend on `@ways-means/tokens` `">=0.8.0 <1.0.0"`, `files` `src`, `LICENSE`, `README.md`; add a README with the `npx -y @ways-means/mcp` client config; verify `npm test -w @ways-means/mcp` passes and `npm pack --dry-run -w @ways-means/mcp` lists the bin
- [x] 2.4 `@ways-means/ui` `ui.css`: `build-css.mjs` compiling the components' styles plus page utilities (layout, spacing, type, every colour role) with a pinned `@tailwindcss/cli` into `dist/ui.css`; export `./ui.css`; verify `dist/ui.css` holds no Tailwind directives and contains the Button's classes and `.text-muted-foreground`
- [x] 2.5 `@ways-means/ui` `browser.js`: `src/browser.ts` as a second tsup entry bundling everything, React and htm included, exporting `React`, `createRoot`, `render` and `html` with the components; export `./browser`; add tests that it has no imports and exports what a page needs; verify `npm test -w @ways-means/ui` passes
- [x] 2.6 Build a static HTML page from the README snippet (three stylesheets, one module), pointed at the local `dist/` files, and open it in Chrome; verify a primary Button renders in Inter with the means primary colour, `data-wm-theme="site"` turns it orange, layout utilities apply, figures are in JetBrains Mono, and every request stays on the page's host

## 3. Publishing workflow and repository files

- [x] 3.1 Rewrite `.github/workflows/publish.yml` for npm: `id-token: write`, pinned npm ≥ 11.5.1, `NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}` as the fallback, `tokens`, `ui` and `mcp` in the loop, skipped while the repo is private; verify by reading it against design decision 2 (actionlint isn't installed here; GitHub validates it on push)
- [x] 3.2 Add `CONTRIBUTING.md` (members of Ways-Means only; issues welcome) and `.github/workflows/close-outside-prs.yml` (`pull_request_target`, `gh` only, no checkout, closes with a comment unless `author_association` is OWNER, MEMBER or COLLABORATOR); verify by reading it (GitHub validates it on push)
- [ ] 3.3 (Not done: held back for a decision; the cutover scan in 10.1 covered it once) Add a history check to `check.yml` that fails if `git log --all` holds any `ABCAreal*` path (full-depth checkout); verify it fails on the current history and note that it passes only after the cutover in 10.x

## 4. Storybook

- [x] 4.1 Rewrite the docs prose that names The Means (Introduction, component `.mdx` guidance, token page intros and titles in `tokens.tsx` / `tokens.stories.tsx`), keeping story sample content; verify `grep -rn "The Means\|the-means" apps/storybook/src --include=*.mdx` finds nothing and the remaining hits are in story sample content
- [x] 4.2 Reword the role, primitive and theme descriptions in `packages/tokens/src` that mention The Means to describe the value; verify `tokens.json` descriptions no longer name The Means and no value changed (diff `tokens.css` against main: only the font roles and Areal differ)
- [x] 4.3 Remove the old-name column from Token mapping and show Inter and JetBrains Mono (weights, upright and italic) on the Type page; verify both pages in `npm run storybook`
- [x] 4.4 Add the "Use in an artifact" page with the snippet, pinned to the built versions; verify the snippet copied into an empty HTML file works (as in 2.6, against jsDelivr once published)
- [x] 4.5 Add a check (`apps/storybook/test/copy.test.ts`, a Node project in its vitest config) that the docs pages, token page titles and intros, and token and theme descriptions contain no "The Means"; verify `npm run build -w @ways-means/storybook` and the story tests pass

## 5. README

- [x] 5.1 Rewrite the README's install and release sections for public npm (no `.npmrc`, no token), the CDN/artifact snippet, the MCP's `npx` config, the type stack and the licence; verify every command in it runs against the local build (the `npm install` line can only run once published: 11.1)

## 6. Versions and checks

- [x] 6.1 Bump `@ways-means/tokens` to 0.8.0, `@ways-means/ui` to 0.19.0 (peer range on tokens `>=0.8.0 <1.0.0`) and `@ways-means/mcp` to 0.2.0, and update the lockfile; verify `npm test`, the Storybook build and `npx --yes @fission-ai/openspec@1.13.1 validate --all --no-interactive` pass

## 7. Code PR

- [x] 7.1 Open the PR (breaking: registry, Areal removed, font roles changed), with before/after Type page screenshots in light and dark; after merge, verify the production Storybook no longer serves `ABCArealVariable` (check the deployed asset list) and that `publish.yml` was skipped

## 8. Figma

- [x] 8.1 Pull any Figma edits into `src/` first, then re-push from `dist/tokens.json` through the Figma MCP: `typeface/areal` removed, font modes on Inter and JetBrains Mono, with a Changelog line for 0.8.0; verify by reading the variables back

## 9. Before the cutover (user)

- [x] 9.1 ~~Delete or protect the Vercel deployments made before the code PR~~ Skipped by decision (9 December 2026): the old deployments stay. Production no longer references the Areal file; older deployment URLs still serve it
- [x] 9.2 Confirm with the user the cutover date, that nobody has unpushed work on the old repo, and that the Ways-Means org allows a public repo

## 10. Cutover (user's go-ahead)

- [x] 10.1 Mirror-clone, run `git filter-repo` removing both Areal paths, and run gitleaks over the whole rewritten history; verify no `ABCAreal*` path in `git log --all` and no gitleaks findings
- [x] 10.2 Rename the existing repo to `Ways-Means/wm-design-system-archive` (private), create a new public `Ways-Means/wm-design-system`, and push `main` and the release tags; verify no `ABCAreal*` path in the pushed history (the 3.3 check job was not added)
- [x] 10.3 Apply the repository settings: branch protection on `main` (PR plus `check.yml`), secret scanning and push protection, Actions approval for outside contributors, pull requests limited to collaborators if offered; re-add the Vercel secrets; verify `check.yml` and the Storybook deploy pass on the new repo (Storybook deployed from the new repo on 9 December 2026; `check` runs on this progress PR)

## 11. First publish (user's go-ahead)

- [x] 11.1 Add a granular npm token (publish on `@ways-means`, 1-day expiry) as `NPM_TOKEN`, run `publish.yml` by hand; verify `npm view @ways-means/tokens@0.8.0`, `@ways-means/ui@0.19.0` and `@ways-means/mcp@0.2.0` with no login, and provenance on npmjs.com
- [x] 11.2 Configure a trusted publisher (`Ways-Means/wm-design-system`, `publish.yml`) on each package, delete `NPM_TOKEN` and revoke the token; verify the repo's secrets hold no npm token (NPM_TOKEN deleted; trusted publishing is first exercised by the next version bump)
- [x] 11.3 Publish a Claude artifact from the README snippet against jsDelivr; verify a themed Button renders and every request goes to jsDelivr (checked in a private artifact: tokens.css, ui.css, all four font faces and browser.js load; the Artifact tool's documented CSP is stricter than what it enforces)

## 12. After

- [ ] 12.1 The Means PR (from `staging`): drop the `@ways-means` scope lines from `.npmrc` and `NODE_AUTH_TOKEN` from CI, pin tokens 0.8.0 and ui 0.19.0, before/after screenshots (mono face), check the `npm run page` size; verify its CI installs with no token
- [ ] 12.2 Deprecate the GitHub Packages versions with a message pointing at npm; verify `npm view` on GitHub Packages shows the deprecation

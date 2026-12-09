# Proposal

## Why

Claude artifacts can only load scripts and stylesheets from public CDNs (jsDelivr, unpkg, cdnjs), and those serve only public npm packages. While the packages sit in the org's private GitHub Packages registry, no artifact can use the Ways & Means tokens or components. Publishing them publicly also removes the token setup every consuming app needs today, and The Means is the only consumer to move.

## What Changes

- **Licence.** MIT for the repo and for each published package (`LICENSE` at the root and in each package, `"license": "MIT"`).
- **Public repo, org-only contributions.** `Ways-Means/wm-design-system` becomes public. Only Ways-Means org members contribute. A `CONTRIBUTING.md` says so, pull requests are limited to collaborators (or outside ones are closed automatically, if GitHub can't limit them), and issues stay open for reports. Before the switch, the full git history is checked for secrets and anything confidential.
- **BREAKING (for installing).** `@ways-means/tokens`, `@ways-means/ui` and `@ways-means/mcp` move from GitHub Packages to public npm (npmjs.org, `@ways-means` org), published with provenance by `publish.yml` through npm trusted publishing (OIDC), so no stored token. An app no longer needs an `.npmrc` scope line or `NODE_AUTH_TOKEN`. The Means drops both.
- **`@ways-means/mcp` published.** It is the read-only MCP server that answers questions about the tokens (`get_system`, `find_tokens`, `get_token`, `get_theme`, `compare_themes`) from the installed `tokens.json`. Nothing in it is about anything but the design system, so it loses `private` and gets a `bin`, which makes `npx -y @ways-means/mcp` work.
- **Usable without a build (for artifacts).** `@ways-means/ui` ships a precompiled stylesheet with every class its components use (today `styles.css` is Tailwind source and only works in an app that runs Tailwind). The README and Storybook show the exact jsDelivr URLs for `tokens.css`, `fonts.css`, the compiled UI CSS and the ESM build, pinned to a version.
- **BREAKING: ABC Areal removed.** It is a licensed Dinamo purchase, and a public package or repo would redistribute it. The `typeface.areal` primitive (`--wm-typeface-areal`), its `@font-face` rules in `fonts.css`, `ABCArealVariable.woff2`, `ABCAreal-LICENSE.pdf` and its README entry go. No theme uses it, so its removal changes nothing on screen. The Means' font dials list the typeface primitives from `tokens.json`, so Areal drops out of them with no change there. The dial example in the change-intake spec moves from `areal` to another primitive.
- **One type stack: Inter and JetBrains Mono, both shipped.** `font.sans` is `typeface.inter` and `font.mono` is `typeface.jetbrains-mono` in every theme appearance, and `fonts.css` ships both as variable WOFF2 files (upright and italic) under the SIL Open Font License, so every theme renders the same wherever it loads, artifacts included, with nothing depending on installed fonts. Visible changes: the board's sans goes from Helvetica Neue to Inter, and the mono in `means` (light and dark) and `site` goes from the system monospace to JetBrains Mono. That includes figures in `Num`, which stays on `font.mono`. The `system`, `system-mono` and `helvetica` primitives stay as options for the dials; no theme uses them.
- **History purged before going public.** Both Areal files are in the history from `16465a9`. They are removed from every commit (`git filter-repo`) before the visibility switch, and the deployed Storybook, which serves the font today, is redeployed without it.
- **Storybook speaks about the design system, not The Means.** Introduction, component guidance and token page copy are rewritten without references to The Means (its classes, its QA issues, its Mac app, its dials). The "old The Means name" column is removed from Token mapping. The stub data (budgets, cost categories) stays. Token descriptions in `src/` that show on those pages are reworded the same way.
- **Unchanged.** Every other token value, role name and theme id. The font roles are the only values that change, and Areal is the only primitive removed. The `means` theme keeps its id, because renaming it would break The Means. The old-variable metadata in `roles.json` and its pin in `test.mjs` stay in the package (The Means and the MCP's `get_token` use them). They are only no longer presented in Storybook.

## Capabilities

### New Capabilities
- `repository`: the repo's public status, MIT licence, contribution policy (org members only) and the pre-publication history check.

### Modified Capabilities
- `distribution`: public npm in place of GitHub Packages, trusted publishing with provenance in place of the workflow token, `@ways-means/mcp` published alongside, installing without a token, a compiled UI stylesheet, and loading from a CDN with no build (artifacts).
- `tokens/source`: the typeface primitives no longer include `areal`; the "Areal is an option" scenario goes.
- `tokens/outputs`: Fonts ships Inter and JetBrains Mono (variable, upright and italic, OFL); the Areal `@font-face` requirement and scenarios go.
- `tokens/themes`: every theme appearance sets `font.sans` to Inter and `font.mono` to JetBrains Mono (the board's Helvetica Neue and the means and site system monospace go).
- `change-intake`: the font dial scenarios use a primitive other than `areal`.
- `storybook`: copy and token pages free of The Means-specific language; Token mapping without the old-name column; an "Use in an artifact" page with the CDN snippet.
- `mcp`: runnable from npm (`npx -y @ways-means/mcp`); setup in the README points at the published package rather than a workspace checkout.

## Impact

- **Consumers.** The Means: switch its `.npmrc` and CI from GitHub Packages to npm, then pin the new versions. It is the only app consumer, so this is one PR there, and it must import `fonts.css` if it doesn't already. Its mono text and figures change from the system monospace to JetBrains Mono; the PR shows before and after. Storybook: copy and pages, Type page without Areal and with both shipped faces. Figma: re-push removes the `typeface/areal` variable and updates the font modes, with a Changelog line (JetBrains Mono must be available to the Figma file). statusboard and ways-means.co don't install the packages yet, so they aren't touched.
- **Versions.** `@ways-means/tokens` 0.7.0 → 0.8.0 (minor, marked breaking: new registry, `typeface.areal` removed; changed `font.sans`/`font.mono` values). `@ways-means/ui` 0.18.0 → 0.19.0 (minor: new compiled CSS export, new registry). `@ways-means/mcp` 0.1.0 → 0.2.0, its first published version. No role changes.
- **Code.** `packages/*/package.json` (`license`, `publishConfig`, `files`, `exports`, `bin`), `packages/ui` build (compiled CSS), `packages/tokens/build.mjs` (fonts list), `packages/tokens/src/fonts/` (JetBrains Mono files, Areal out), the font entries in `src/themes/*`, `.github/workflows/publish.yml`, `README.md`, new `LICENSE`/`CONTRIBUTING.md`, `apps/storybook` copy, token descriptions in `packages/tokens/src`.
- **Outside the repo (need an owner).** The `@ways-means` org exists on npmjs.org (https://www.npmjs.com/org/ways-means). Trusted publishing is set per package, and npm only allows it once the package exists, so each package's first version is published once by hand (or with a short-lived granular token), then trusted publishing is configured and the token revoked. Rewrite history and force-push `main` (every clone must re-clone afterwards). Flip the repo's visibility and PR settings. Optionally deprecate or delete the GitHub Packages versions after The Means moves.
- **Confidentiality.** Making the repo public exposes its history, `openspec/` (including archived changes), the Figma file key and the Storybook URL. The history check above happens first, and the visibility switch is a separate, explicit step after it.

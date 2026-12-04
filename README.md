# Ways & Means design system

Design tokens and components shared by Ways & Means apps, documented in
Storybook. The tokens are the system: DTCG JSON in `packages/tokens/src`, built
by Style Dictionary into everything else. The components (`@ways-means/ui`) are
shadcn/ui on Radix and Tailwind v4, taking every value from the tokens.

**Storybook:** https://wm-design-system.vercel.app (public, not indexed by
search engines). It is deployed by `.github/workflows/storybook.yml` from
`main` after the tests pass; each pull request gets a preview link in its run
summary. It sits in the DB13 Vercel team for now and needs the `VERCEL_TOKEN`
repo secret (a DB13-scoped Vercel token with an expiry).

| Path | What it is |
|---|---|
| `packages/tokens/src/primitives` | Palette, type sizes, space, radii, typefaces |
| `packages/tokens/src/roles.json` | Every role (shadcn names plus `warn`, `good`, `stage.*`, `category.*`), what it is for, and The Means' old name for it |
| `packages/tokens/src/themes.json` | The themes and the files each is built from |
| `packages/tokens/src/themes` | Each theme's values for the roles: `means` (light, dark), `board` (dark), `site` (light, from ways-means.co) |
| `packages/tokens/dist` | Built: `tokens.css`, `theme.css` (Tailwind v4), `tailwind-preset.cjs` (v3), `WMTokens.swift`, `tokens.json`, `fonts.css` with `fonts/` (Inter) |
| `packages/ui` | `@ways-means/ui`: the components (TypeScript, built with `tsup`) and `styles.css` |
| `apps/storybook` | Token pages drawn from `tokens.json`, and a page per component |
| `packages/mcp` | Read-only MCP server that answers questions about the tokens |

```
npm install
npm run build        # the tokens, then the components
npm test             # tokens, components (typecheck, build, rules), then the MCP server
npm run storybook    # http://localhost:6006
npm run mcp          # the MCP server, on stdio
```

## Themes

A theme gives every role a value; apps use the roles (`--wm-primary`), never
a theme's values directly. `themes.json` lists each theme's appearances and
the files they are built from, in order, so a theme only states what differs
from the one it starts from (`board` and `site` start from `means`). The build
fails if any theme leaves a role without a value.

On a page, `tokens.css` applies `means` by default. `data-wm-theme="board"` or
`"site"` on `<html>` (or any element, for a part of the page) switches theme,
and `data-theme="light"|"dark"` overrides the device's appearance where the
theme has both. To add a theme, add its file under `src/themes/` and an entry
in `themes.json`.

## Specs

The system is specified with OpenSpec in `openspec/specs/` (tokens, themes,
outputs, validation, Storybook, Figma, change intake). New work starts as a
proposal in `openspec/changes/`; see `CLAUDE.md`.

Change a token in the JSON, never in a built file. In The Means, `npm run dev`
has dials (bottom right) to try values live; **Export changes** gives a DTCG
file to merge into `src/themes/`.

Figma: [Ways & Means Design System](https://www.figma.com/design/b7iGYLKt8osuuMeRIVizvM)
(variables and token pages, pushed from `tokens.json`; never edited by hand).
For now it is in a personal Figma team, not a Ways & Means one.

Repo: https://github.com/Ways-Means/wm-design-system (private).

## Using the tokens in an app

The tokens are published as `@ways-means/tokens` to the Ways-Means org's
private npm registry on GitHub Packages. In the app (next to its
`package.json`), add an `.npmrc`:

```
@ways-means:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}
```

and pin an exact version: `npm install --save-exact @ways-means/tokens@0.1.0`.
Then `@import "@ways-means/tokens/tokens.css";` (and `theme.css` for
Tailwind v4, or the `@ways-means/tokens/tailwind-preset` preset for v3).

`means` and `site` set text in Inter, which most devices don't have. Add
`@import "@ways-means/tokens/fonts.css";` to load it: Inter's variable fonts
(every weight, normal and italic) from the package itself, with no request to
Google or any other host. Your bundler copies the files. Without it, text
falls back to the system font. `tokens.css` doesn't load any font.

- **On your machine**, `NODE_AUTH_TOKEN` must be a GitHub token that can read
  packages. Once: `gh auth refresh -s read:packages`; then
  `export NODE_AUTH_TOKEN=$(gh auth token)` (e.g. in your shell profile).
  Without it `npm install` fails with 401 from `npm.pkg.github.com`.
- **On GitHub Actions**, give the job `permissions: packages: read`, set up
  Node with `registry-url: https://npm.pkg.github.com` and
  `scope: "@ways-means"`, and set `NODE_AUTH_TOKEN: ${{ github.token }}`. No
  secret is needed, but the repo must be given access once: package settings →
  Manage Actions access → add the repo (Read). Without it, 403.
- **Trying unpublished tokens**: in the app,
  `npm install --no-save ../../wm-design-system/packages/tokens` (after
  `npm run build` here) uses your local build until the next `npm ci`.

## Using the components in an app

`@ways-means/ui` installs the same way as the tokens (same `.npmrc`, pinned
exactly, Actions access granted once per repo) and needs React 19 and
Tailwind v4: `npm install --save-exact @ways-means/ui@0.14.0 @ways-means/tokens@0.7.0`.
The app's stylesheet imports, in this order:

```css
@import "tailwindcss";
@import "@ways-means/tokens/tokens.css";
@import "@ways-means/tokens/fonts.css";   /* if the theme uses Inter or Areal */
@import "@ways-means/ui/styles.css";
```

`styles.css` brings the tokens' Tailwind theme and points Tailwind at the
components' classes, so nothing else needs configuring. Then
`import { Button, Field, Input } from "@ways-means/ui"`. Every component and
variant is on its Storybook page, with its props.

Dialogs, menus, popovers and tooltips are drawn in a portal at the end of
`<body>`, so put `data-wm-theme` and `data-theme` on `<html>` (or `<body>`),
not on an inner element, or the overlays fall back to the default theme.

Components only use the tokens: no literal colours, no Tailwind default
palette, no `dark:` (light and dark come from the variables), each variant a
typed prop. `npm test` enforces this.

## MCP server

`packages/mcp` is a read-only MCP server so agents can use the tokens without
guessing names. It answers from the built `tokens.json` (run `npm run build`
first) and changes nothing.

| Tool | Gives |
|---|---|
| `get_system` | themes and appearances, how to apply them, what to import, the rules |
| `find_tokens` | roles matching a name, purpose ("error text") or value ("#ff5f1f") |
| `get_token` | one role by any name: `color.primary`, `--wm-primary`, `--color-primary`, `primary`, or The Means' old `--accent-fill` |
| `get_theme` | every role's value in one theme and appearance |
| `compare_themes` | the roles that differ between themes |

To use it from Claude Code in any project on this machine:

```
claude mcp add --scope user wm-design-system -- node /path/to/wm-design-system/packages/mcp/src/server.mjs
```

## Releasing

Publishing is automatic: `.github/workflows/publish.yml` runs on every push to
`main` that touches `packages/tokens` or `packages/ui`, runs the tests and the
Storybook build, and publishes each package whose `package.json` has a version
that isn't published yet. A change without a version bump publishes nothing
(the job says so).

Versions follow semver. Before 1.0: a changed value or a new role is a minor
bump; a renamed or removed role is a minor bump, marked breaking in the Figma
changelog; a fix that keeps the specs true is a patch. For the components, a new
component, variant or prop is a minor bump; renaming or removing one, or
visibly changing an existing variant, is a minor bump marked breaking. Apps take
a new version by changing their pinned version.

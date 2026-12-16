# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Ways & Means design tokens and components. `README.md` covers consuming the package, the MCP
server's tools and releasing; `openspec/config.yaml` has the project context
(consumers, Figma file key, Storybook deploy).

## Spec first

This repo uses OpenSpec (`openspec/`, schema `spec-driven`). The specs in
`openspec/specs/` describe the system as it is; `openspec/config.yaml` has the
project context and per-artifact rules (consumers touched, version bump,
Figma re-push).

- Any new feature or change of behaviour starts as a change proposal
  (`/opsx:propose`, or `openspec new change <name>`), is reviewed, then built
  (`/opsx:apply`) and archived (`/opsx:archive`), which updates the specs.
- Don't implement ahead of an approved proposal. Fixes that keep the specs
  true don't need one.
- `openspec validate --specs` and `openspec validate <change>` must pass. CI
  runs `npx --yes @fission-ai/openspec@1.13.1 validate --all --no-interactive`.

## Commands

npm workspaces, Node 22.18+. `packages/tokens` and `packages/mcp` are plain ESM
(`.mjs`), except the tokens' font config and `wm-fonts` command
(`packages/tokens/fonts/*.ts`, compiled by `tsc` in its build); `packages/ui`
and `apps/storybook` are TypeScript (strict).

```
npm run build                         # tokens (build.mjs → dist/), then ui (tsup → dist/)
npm test                              # token tests, ui (tsc, tsup, vitest), then MCP protocol tests
npm test -w @ways-means/ui            # just the components
npm run build -w @ways-means/storybook  # Storybook build (CI runs this too)
npm run storybook                     # dev server on :6006
npm run mcp                           # MCP server on stdio
```

Single test (node:test): `cd packages/tokens && node build.mjs && node --test --test-name-pattern "alias" test.mjs`
(same pattern in `packages/mcp`). Both test files read the built
`dist/tokens.json`, so build first. `dist/` is gitignored.

CI (`check.yml` on PRs) = `npm test` + Storybook build + openspec validate.

## Architecture

One direction of truth: `packages/tokens/src` (DTCG JSON) → `build.mjs`
(Style Dictionary 5) → `dist/`. Everything else reads `dist/tokens.json`:
Storybook pages, the MCP server (via the installed `@ways-means/tokens`
workspace package), the Figma push, and apps' DialKit dials. Don't add a
parallel catalog; extend `tokens.json` instead.

Three tiers:
- **Primitives** (`src/primitives/`): palette, sizes, typefaces. Emitted once
  on `:root`.
- **Roles** (`src/roles.json`): the public names apps use (shadcn names plus
  `warn`, `good`, `stage.*`, `category.*` …), each with its purpose and the
  legacy variable name it replaced (`means`). Name tokens by role, never by
  primitive or value.
- **Themes** (`src/themes.json` + `src/themes/<theme>/<appearance>.json`):
  each appearance is a list of files merged in order, so `board`, `site` and
  `paper` layer over `means` files. The first theme is the default (`:root`).

`build.mjs` fails if any theme appearance leaves a role unset, or sets a path
that is neither a primitive nor in `roles.json`. Every role gets a name per
output (`cssName` → `--wm-*`, `tailwindName` → `--color-*` etc., `swiftName`);
renaming a role changes all of them and is a breaking (minor) bump.
`test.mjs` also pins the 25 legacy variables to exactly one role each; when
a change shouldn't alter apps already on them, those must still resolve the
same in light and dark.

`packages/ui` (`@ways-means/ui`) is shadcn/ui (radix-nova, Radix) copied in
with the shadcn CLI and then owned: components use only role utilities that
resolve to `--wm-*` (no literal colours, Tailwind default palette, `dark:` or
other `var(--…)`), every variant is a typed `cva` prop, and `cn()`
(`src/lib/cn.ts`) has tailwind-merge taught the token names. `test/rules.test.ts`
enforces this; `styles.css` is what apps import. Icons are lucide's: the
whole set is vendored in `packages/ui/vendor/lucide-react` (written only by
`scripts/vendor-lucide.ts`), and each icon in use is a component in a file of
its own in `src/icons/` (`zoom-in.tsx` → `ZoomInIcon`, which Figma's Code
Connect points at), re-exported by `src/icons/index.ts`; they are all the
bundler keeps. An icon lucide lacks is drawn in its own file there through
lucide's `Icon` base (the pattern is in `index.ts`). `test/icons.test.ts`
holds the list and checks a file per icon.
Storybook renders the ui source directly (alias in `.storybook/main.ts`), so
no build is needed to see a change.

## Releasing

`README.md` → Releasing is the full process. In short:
`.github/workflows/publish.yml` keeps a "Version packages" pull request
(branch `changeset-release/main`, opened by the "W&M Release" GitHub App)
open while changesets wait on `main`. Merging it publishes each new version
to npm through trusted publishing (OIDC, no token), then tags and releases it
on GitHub. The user merges it; never merge it yourself.

When asked to prepare or check a release:
1. Read the Version packages pull request: its versions, its changelog
   entries (fix unclear ones in their changesets on `main`) and `check`.
2. If tokens change: check Figma for edits to pull into `src/` first, then
   push the new variables and styles. If ui is bumped, run the variant check
   (`scripts/figma-read-variants.js`, then
   `scripts/compare-figma-variants.mjs`). Add a Changelog entry in Figma
   naming the versions. The user publishes the Figma library.
3. After the merge: watch the "Publish packages" run, then confirm each
   version on npm with provenance, and its tag and GitHub release.
4. If publishing fails, fix the cause and re-run the failed job
   (`gh run rerun <id> --failed`). Published versions are skipped, so never
   bump a version or add a changeset to retry. `ENEEDAUTH` means a package's
   trusted publisher on npmjs.com is missing or wrong: the user fixes that.
5. Archive the OpenSpec changes the release shipped, in a pull request.

## Rules

- `packages/tokens/src` is the only source. Never edit `dist/`.
- `npm test` (repo root) must pass. Rebuild Storybook when tokens or outputs change.
- Releases go through Changesets. A change to `packages/tokens`, `packages/ui`
  or `packages/mcp` adds a changeset (`npx changeset`; `--empty` when it needs
  no release) and never edits a `version` by hand. Merging the "Version
  packages" pull request publishes; no other merge does. Below 1.0 there is no
  major: a breaking change is a minor whose summary starts with "**Breaking:**".
  Semver rules are in `README.md` → Releasing.
- Figma (https://www.figma.com/design/b7iGYLKt8osuuMeRIVizvM) is pushed from
  `dist/tokens.json` through the Figma MCP. Pull its edits into `src/` before
  pushing (see `openspec/specs/figma` and `change-intake`).
- Icons come only from `@ways-means/ui`. A new one gets its own file in
  `src/icons/` (wrapping the vendored icon, or drawn there when lucide has
  none) through a change (listed in
  `openspec/specs/icons`, shown on Storybook's Icons page and Figma's, a minor
  release). Never add `lucide-react` or another icon package here or in an
  app, and never edit `packages/ui/vendor/` by hand.
- Use npm; this is an npm workspace.
- Keep apps out. This repository and the Figma file are public, so they hold
  the general system only. Don't name the apps that use it, and don't
  describe their screens, features, data or business: no
  app screenshots, view pages, screen inventories or app-specific examples in
  code, stories, specs, changes, commit messages, PR text or Figma. Word
  requirements and examples generically ("an app", "a table of figures").
  App designs and app-specific parts live in each app's own private repo and
  Figma file. The `means` theme, the `means` legacy names in `roles.json` and
  the `category.*` roles predate this rule and are public API; renaming them
  is a breaking change through a proposal, not a drive-by edit.

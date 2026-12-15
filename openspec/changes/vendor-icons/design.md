# Design

## Context

`@ways-means/ui` 0.20.0 depends on `lucide-react` 1.75.0 and keeps it external in the tsup build, so apps install it alongside. Ten component files import ten icons from it; five Storybook stories import five more. `lucide-react`'s ESM build (`dist/esm`) is 2,402 icon modules, each a few lines of path data passed to `createLucideIcon`, plus a small runtime (`Icon`, `createLucideIcon`, a context provider and helpers that set size, stroke, classes and `aria-hidden`). It is ISC-licensed. See proposal.md for why we own it, and specs/icons for what is exported and how an icon behaves.

## Goals / Non-Goals

**Goals:**
- The whole lucide set lives in the repo, so adding an icon is an export line, not a download.
- Icons render byte-for-byte as they do today.
- Only the exported icons reach `dist/index.js` and `browser.js`.
- Updating lucide later is a repeatable copy, not a hand edit.

**Non-Goals:**
- Changing any icon's drawing, stroke width or default size.
- Our own icon designs, or a second icon set.
- Making icons part of `tokens.json` or the MCP server; icons are components, not tokens.

## Decisions

### 1. Vendor `lucide-react`'s own ESM build, unchanged
`packages/ui/vendor/lucide-react/` holds what the published `lucide-react@1.75.0` tarball ships for ESM: `dist/esm/**/*.mjs` (without source maps or their `sourceMappingURL` comments), its type declarations, `LICENSE` and a trimmed `package.json` (name, version, licence, `"sideEffects": false`). A script, `packages/ui/scripts/vendor-lucide.ts <version>` (TypeScript, which Node 22.18+ runs directly), fetches that version with `npm pack`, replaces the directory and writes the version into a README beside it. The script is the only way the directory changes.

*Alternatives:* (a) Extract every icon's path data into one JSON file and write our own `Icon` component. That is a rewrite of lucide's runtime (sizing, `absoluteStrokeWidth`, `aria-hidden` rules, class names) that we would then have to keep identical by hand. (b) Vendor `lucide-static`'s SVG files. Its tarball is 57 MB with fonts and sprites, and we'd still need a React component. (c) Keep `lucide-react` as a dependency and re-export the fifteen. That still installs the package in every app and doesn't give us the set. Vendoring the build as published is the smallest change that keeps behaviour identical and contains the whole set.

### 2. One icons module re-exports the list
`packages/ui/src/icons.ts` re-exports the fifteen icons by name from the vendored barrel (`vendor/lucide-react/dist/esm/lucide-react.mjs`) and the props type as `IconProps` (lucide's `LucideProps`). The vendored typings are copied beside the barrel as `lucide-react.d.mts`, so TypeScript resolves the `.mjs` import to them. `src/index.ts` re-exports `./icons`. Components and stories import icons from `./icons` (or `@ways-means/ui`), never from the vendor path directly.

*Alternative:* import each icon's module file directly (`vendor/.../icons/check.mjs`). That needs a declaration per file. The barrel has the types already, and the bundler drops the rest (decision 3).

### 3. Tree-shaking keeps the bundles to the fifteen
The vendored `package.json` keeps `"sideEffects": false`, so esbuild (tsup) drops every icon module the fifteen don't reach, for both `dist/index.js` and `browser.js`. `lucide-react` is removed from tsup's `external` list and from `dependencies`. The browser test (already in `test/browser.test.ts`) gains a check that `browser.js` holds exactly fifteen icon definitions, including a listed icon's path data (search) and not an unlisted one's (trash).

### 4. The tests hold the list
A new `test/icons.test.ts`:
- reads every `.ts`, `.tsx` and `.mdx` file under `packages/ui/src`, `packages/ui/test` and `apps/storybook/src` and fails on an import from `lucide-react`, `@lucide/*`, `react-icons`, `@heroicons/*` or `@radix-ui/react-icons`, naming the file;
- compares the names `src/icons.ts` exports with the list in specs/icons (kept as a constant in the test) and fails naming any difference;
- checks `package.json` has no icon package in `dependencies` or `peerDependencies`;
- renders each exported icon and checks it is an `svg` with `stroke="currentColor"` and `aria-hidden="true"`, and that `aria-label` removes `aria-hidden`.

`test/rules.test.ts` skips `vendor/`, which isn't our component code.

### 5. The published package carries the licence, not the set
`files` gains `vendor/lucide-react/LICENSE` and its README (the version). The set itself is source in the repo; the published `dist/` contains only the bundled fifteen. This matches specs/icons: the set is the package's source, and the tarball ships the licence.

### 6. Storybook Icons page
`apps/storybook/src/icons.stories.tsx`, titled Icons and placed after the token pages. It is a story page like theirs, not MDX, so its story test runs axe in light and dark: a grid of the exported icons at 16px (`size-4`) and 24px, each labelled with its import name, read from the package's exports so it can't drift. Below, how to add an icon (the Adding an icon requirement, in plain words).

### 7. Figma
Five new components on the Icons page (`Icon/AArrowDown`, `Icon/AArrowUp`, `Icon/Ellipsis`, `Icon/Lock`, `Icon/Plus`), drawn from the vendored path data at 16px with the stroke bound to `color/foreground`, as the existing ten are. The page note says the icons are `@ways-means/ui`'s vendored lucide set. Code Connect for all fifteen points at `packages/ui/src/icons.ts`, with the component name set to the export (`CheckIcon`); on the Pro plan this is entered in Figma's Code Connect panel by hand. The library is published again.

### 8. Rules for people and agents
`CLAUDE.md` gets a rule under Rules: icons come only from `@ways-means/ui`; a new one is exported from the vendored set through a change; never add `lucide-react` or another icon package to this repo or an app. The README's "Use in an app" section names the icon exports and the same rule.

## Risks / Trade-offs

- [About 2,400 vendored files make diffs and clones heavier] → They change only when the script runs; source maps are left out. It is about 13 MB (9.5 MB of icon modules, 3 MB of typings) and never reaches the published package. `vendor/` is marked `linguist-vendored linguist-generated` in `.gitattributes`, so it stays out of language stats and its diffs collapse.
- [A barrel import could pull the whole set into a bundle if tree-shaking fails] → `sideEffects: false` plus the browser.js check in decision 3, which fails the build's tests if an unlisted icon appears.
- [Apps that already import other lucide icons directly lose nothing now, but drift from the rule] → The rule and the README say to ask for an export. The package doesn't break them, so they can move one icon at a time.
- [The vendored runtime has lucide's `"use client"` directives and context provider] → Unchanged from today, since apps already get them through `lucide-react`.
- [Vendored code isn't upgraded by Dependabot or `npm update`] → Updating is the script plus a change (Adding an icon covers the case of a missing icon). Lucide is icon data with a tiny runtime, so security updates are unlikely to be urgent.

## Migration Plan

1. Release the next `@ways-means/ui` minor (the Version packages pull request after this merges) with the icons exported and `lucide-react` removed from its dependencies.
2. Each app pins that version, replaces its `lucide-react` imports of the fifteen with `@ways-means/ui`, and, if it uses other lucide icons, asks for them to be exported before removing `lucide-react`.
3. Rollback: apps pin the version before it again; nothing in it removes an API.

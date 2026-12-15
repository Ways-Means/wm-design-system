# Tasks

## 1. Vendor the set

- [x] 1.1 Write `packages/ui/scripts/vendor-lucide.ts <version>` (TypeScript, run with `node`): `npm pack lucide-react@<version>` into a temp dir, copy `dist/esm/**/*.mjs` (no source maps or their `sourceMappingURL` comments), the typings as `dist/esm/lucide-react.d.mts`, `LICENSE` and a trimmed `package.json` (name, version, licence, `"sideEffects": false`) into `packages/ui/vendor/lucide-react/`, replacing it, and write a README there naming the version and the script; verify by running it twice and seeing no diff the second time
- [x] 1.2 Run it for 1.75.0 and add `packages/ui/vendor/** linguist-vendored linguist-generated` to `.gitattributes`; verify `vendor/lucide-react/dist/esm/icons/` has 2,402 icon modules plus `index.mjs` and the README says 1.75.0

## 2. Export the icons

- [x] 2.1 Add `packages/ui/src/icons.ts` re-exporting the fifteen icons and `LucideProps` as `IconProps` from the vendored barrel, and re-export it from `src/index.ts`; verify `npm run typecheck -w @ways-means/ui` passes and `dist/index.d.ts` declares `SearchIcon` and `IconProps`
- [x] 2.2 Point the ten component files' icon imports at `./icons` (`../icons`) and remove `lucide-react` from tsup's `external` and from `dependencies`, updating the lockfile; verify `grep -r 'from "lucide-react"' packages/ui/src` finds nothing and `npm test -w @ways-means/ui` passes
- [x] 2.3 Add `vendor/lucide-react/LICENSE` and `vendor/lucide-react/README.md` to `files` in `packages/ui/package.json`; verify `npm pack --dry-run -w @ways-means/ui` lists them and no other vendor file
- [x] 2.4 Make `test/rules.test.ts` skip `vendor/` (it already reads only `src/components` and `dist/index.js`, so no change); verify it still passes on `src/` and on `dist/index.js` with the bundled icons

## 3. Tests

- [x] 3.1 Add `packages/ui/test/icons.test.ts`: no file under `packages/ui/src`, `packages/ui/test` or `apps/storybook/src` imports an icon package (naming the file); the exports of `src/icons.ts` equal the spec's fifteen (naming any difference); `package.json` has no icon package in `dependencies` or `peerDependencies`; each icon renders an `svg` with `stroke="currentColor"` and `aria-hidden="true"`, and `aria-label` removes `aria-hidden`. Verify it passes, then fails when a stray `lucide-react` import or an extra export is added, then passes again once that is removed
- [x] 3.2 Extend `test/browser.test.ts`: `dist/browser.js` contains a listed icon's path data (search) and not an unlisted one's (trash; `trash-2` is only its alias in 1.75.0), and exactly fifteen icon definitions; verify it passes, and fails if `src/icons.ts` is temporarily changed to `export *`

## 4. Storybook

- [x] 4.1 Point the five stories' icon imports (Button, Panel, DropdownMenu, Toolbar, Tooltip) at `@ways-means/ui`; verify `npm run build -w @ways-means/storybook` passes and the stories look unchanged
- [x] 4.2 Add `apps/storybook/src/icons.stories.tsx` (title "Icons", after Tokens in the sidebar; a story rather than MDX so its tests run axe in light and dark): every exported icon at 16px and 24px with its import name, read from the package's exports, and how to add an icon; verify it renders in light and dark and passes the axe checks

## 5. Figma

- [x] 5.1 Draw `Icon/AArrowDown`, `Icon/AArrowUp`, `Icon/Ellipsis`, `Icon/Lock` and `Icon/Plus` on the Icons page from the vendored path data, 16px, stroke bound to `color/foreground`, like the existing ten; update the page note to say the icons are `@ways-means/ui`'s vendored lucide set; verify a read of the page lists fifteen `Icon/*` components and no others, and a screenshot matches the Storybook page
- [x] 5.2 ~~Code Connect for the fifteen icons~~ Moved to the `icon-components` change: Figma's Code Connect panel rejects `packages/ui/src/icons.ts` (a barrel of re-exports from the vendored `.mjs` files is "not a supported language or framework"), so each icon first needs a `.tsx` file of its own
- [x] 5.3 Changelog line in Figma ("Icons: the fifteen `@ways-means/ui` exports, from its vendored lucide 1.75.0") and publish the library (by hand)

## 6. Docs and release

- [x] 6.1 `CLAUDE.md` → Rules: icons come only from `@ways-means/ui`; a new one is exported from the vendored set through a change; never add `lucide-react` or another icon package here or in an app. Also the Architecture paragraph on `packages/ui`: the vendored set and `src/icons.ts`; verify by reading it against specs/icons
- [x] 6.2 README → Use in an app: the icon exports, an icon-button example importing from `@ways-means/ui`, and the same rule; the Working on it table gains `packages/ui/vendor`; verify the example compiles by copying it into a story
- [x] 6.3 A minor changeset for `@ways-means/ui`, no version edit (the icons ship in the next release); `npm test`, the Storybook build and `openspec validate --all` pass
- [x] 6.4 Open the PR with a screenshot of the Storybook Icons page and the Figma Icons page
- [x] 6.5 After merge and publish, archive this change

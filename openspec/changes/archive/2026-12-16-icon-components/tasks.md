# Tasks

## 1. Icon files

- [x] 1.1 Replace `src/icons.ts` with `src/icons/`: one `<kebab-name>.tsx` per icon (a function wrapping the vendored component, imported by name from the barrel), `types.ts` (`IconProps`), and `index.ts` re-exporting them, with the "how to add" note and the custom-icon pattern in its header; verify typecheck and tsup pass and `dist/index.d.ts` declares the nineteen and `IconProps`
- [x] 1.2 Verify markup is unchanged: render all nineteen with no props and with `aria-label`, `className` and `strokeWidth`, on `main` and on this branch, and diff (no difference)

## 2. Checks

- [x] 2.1 `test/icons.test.ts`: exports ending in `Icon` equal the list; each has its own file exporting only it; `src/icons/` holds nothing else besides `index.ts` and `types.ts`; only `src/icons/` imports the vendored set. `test/browser.test.ts`: a note that custom icons need their own count. Verify it passes, then fails when an export has no file and when a component imports the vendored set, then passes again

## 3. Docs and release

- [x] 3.1 `CLAUDE.md` (Architecture, Rules) and README (icons): icons are files in `src/icons/`, lucide-backed or drawn here, and how to add each
- [x] 3.2 A patch changeset for `@ways-means/ui`
- [x] 3.3 `npm test`, the Storybook build and `openspec validate --all` pass; open the PR

## 4. Figma

- [x] 4.1 After the merge, Code Connect each `Icon/<Name>` to `packages/ui/src/icons/<kebab>.tsx` with the export as the component name, in the panel (by hand); verify the panel shows no unconnected icon
- [x] 4.2 After the release, archive this change

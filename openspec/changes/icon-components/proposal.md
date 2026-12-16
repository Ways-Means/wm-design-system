# Proposal

## Why

Figma's Code Connect panel can't connect the icons. It reads a file that defines a React component, and every icon comes from `packages/ui/src/icons.ts`, which only re-exports components from the vendored lucide `.mjs` files. The panel rejects it as "not a supported language or framework". It does accept our `.tsx` components; a Button connected to `button.tsx`.

There is a second need. Every icon today is a lucide icon, and an icon lucide doesn't have has no way in. If each icon is a component file of its own, a lucide icon and one drawn here have the same shape: one file, one export, one Code Connect entry, the same drawing rules.

## What Changes

- **One file per icon.** Each exported icon is a component defined in `packages/ui/src/icons/<kebab-name>.tsx`. Most wrap the vendored lucide component. `src/icons/index.ts` re-exports them and `IconProps`, replacing `src/icons.ts`.
- **Custom icons.** When lucide has no fitting icon, one can be drawn here, in its own file, through the vendored lucide `Icon` base:
  - a 24×24 grid, a 2px stroke, round caps and joins, and no fill;
  - so it draws, sizes, colours and hides from assistive technology like the rest.
  
  None ships in this change.
- **Checks.** `npm test` fails if an exported icon has no file of its own, if `src/icons/` holds a file that isn't one, or if anything outside `src/icons/` imports the vendored set.
- **Figma.** Each `Icon/<Name>` component's Code Connect points at its file, with the export as the component name. This is entered by hand in the panel after the merge, because the panel reads `main`.

## Capabilities

### Modified Capabilities

- `icons`: where an icon is defined, custom icons, and the checks.
- `figma`: icon components are drawn from their icon's source and Code Connected to their file.

## Impact

- **Apps on the package:** none. The same nineteen exports with the same names and the same markup.
- **Storybook:** none. The Icons page reads the exports.
- **Figma:** Code Connect for the nineteen icon components (by hand). No visual change.
- **Visible values:** none.
- **Versions:** `@ways-means/ui` patch. The package's API and output are unchanged; only its source layout changes. `@ways-means/tokens` and `@ways-means/mcp` are unchanged.

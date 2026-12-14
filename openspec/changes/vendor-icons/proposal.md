# Proposal

## Why

Icons come from `lucide-react`, a dependency of `@ways-means/ui` that apps also install on their own to put an icon in a button. That leaves the icon set outside the design system: an app can pick any of lucide's icons, at any version, and nothing records which icons the system uses. Owning the icons, like the tokens and components, gives one source and one list.

## What Changes

- Vendor the whole of `lucide-react` 1.75.0's icon set into `packages/ui` as owned source, with lucide's ISC licence beside it. `lucide-react` is no longer a dependency of `@ways-means/ui`.
- Export from `@ways-means/ui` only the icons in use today, under lucide's names with the `Icon` suffix:
  - The ten the components draw: `ArrowDownIcon`, `ArrowUpIcon`, `CheckIcon`, `ChevronDownIcon`, `ChevronRightIcon`, `ChevronsUpDownIcon`, `DotIcon`, `GripVerticalIcon`, `SearchIcon`, `XIcon`.
  - The five the Storybook pages use for icon buttons: `AArrowDownIcon`, `AArrowUpIcon`, `EllipsisIcon`, `LockIcon`, `PlusIcon`.
- The components and stories import icons from the vendored source, not from `lucide-react`.
- A rule for new icons: an app never installs `lucide-react` or another icon set. An icon it needs is exported from the vendored set through a change, which also adds it to Figma's Icons page. Recorded in the components spec, `CLAUDE.md` and the README.
- A test fails if anything in `packages/ui` or `apps/storybook` imports `lucide-react`, or if the exported icons differ from the list in the spec.
- Figma's Icons page gains the five Storybook icons, and its icon components link to the vendored source through Code Connect.

No visible change: the icons draw exactly as before.

## Capabilities

### New Capabilities
- `icons`: the vendored icon set, which icons are exported, how they draw, and how a new icon is added.

### Modified Capabilities
- `components`: The package's dependencies no longer include `lucide-react`, and its root exports the icons.
- `figma`: the Icons page lists the exported icons (fifteen), drawn from the vendored set rather than the `lucide-react` version.

## Impact

- **Apps on the package:** can import the fifteen icons from `@ways-means/ui` and remove their own `lucide-react`. Nothing breaks for an app that keeps it, but the rule says to move. No visible value changes.
- **`@ways-means/ui`:** a minor bump (new exports, one dependency removed, no API removed), but not made in this change: the icons ship in the next `@ways-means/ui` minor, cut together with `configurable-fonts`. `@ways-means/tokens` and `@ways-means/mcp` are unchanged.
- **Storybook:** stories import icons from the package. A new Icons page shows the exported set.
- **Figma:** five icon components added to the Icons page, the page note updated, and each icon's Code Connect link pointed at the vendored file. The library is published again.
- **Code:** a vendored lucide directory in `packages/ui` (its icon data plus the small component that draws an icon), an icons entry in `src/index.ts`, the imports in the components that draw icons, and `package.json`'s dependencies. The `browser.js` build includes only the exported icons.

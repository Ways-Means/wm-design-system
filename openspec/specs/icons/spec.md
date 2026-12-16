# icons Specification

## Purpose
The icons Ways & Means apps use: a vendored copy of the lucide icon set owned by `@ways-means/ui`, of which only the icons in use are exported, so the system has one icon source and one list of icons.

## Requirements

### Requirement: Vendored icon set
`@ways-means/ui` SHALL contain the whole lucide icon set at one recorded lucide version (1.75.0), as its own source, with lucide's ISC licence and that version recorded beside it. The published package SHALL include the licence. `@ways-means/ui` SHALL NOT depend on `lucide-react` or any other icon package.

#### Scenario: No icon dependency
- **WHEN** `@ways-means/ui`'s published `package.json` is read
- **THEN** neither `dependencies` nor `peerDependencies` names `lucide-react` or another icon package

#### Scenario: Licence ships
- **WHEN** the published `@ways-means/ui` tarball is listed
- **THEN** it contains lucide's ISC licence and the lucide version the icons came from

### Requirement: Exported icons
The package root SHALL export exactly these icons, each a React component with the `Icon` suffix, named after its lucide icon or, for an icon drawn here, after what it shows. Each SHALL be defined in a file of its own, `packages/ui/src/icons/<kebab-case name>.tsx`, that exports only it: `AArrowDownIcon`, `AArrowUpIcon`, `ArrowDownIcon`, `ArrowUpIcon`, `CheckIcon`, `ChevronDownIcon`, `ChevronRightIcon`, `ChevronsUpDownIcon`, `DotIcon`, `EllipsisIcon`, `GripVerticalIcon`, `ListIndentDecreaseIcon`, `ListIndentIncreaseIcon`, `LockIcon`, `PlusIcon`, `SearchIcon`, `XIcon`, `ZoomInIcon` and `ZoomOutIcon`. It SHALL also export the icons' props type, `IconProps`. No other icon SHALL be exported, and the `browser.js` build SHALL contain only the exported icons.

#### Scenario: An exported icon
- **WHEN** a TypeScript app imports `{ SearchIcon, type IconProps } from "@ways-means/ui"`
- **THEN** it compiles, and `<SearchIcon />` renders lucide's search icon

#### Scenario: List and zoom icons
- **WHEN** an app imports `{ ListIndentIncreaseIcon, ZoomInIcon } from "@ways-means/ui"`
- **THEN** it compiles, and they render lucide's list-indent-increase and zoom-in icons

#### Scenario: An icon that isn't exported
- **WHEN** an app imports `{ TrashIcon } from "@ways-means/ui"`
- **THEN** the import does not compile, because only the listed icons are exported

#### Scenario: An icon's file
- **WHEN** a developer looks for where `ZoomInIcon` is defined
- **THEN** it is `packages/ui/src/icons/zoom-in.tsx`, which exports only `ZoomInIcon`

### Requirement: How an icon draws
An icon SHALL render an inline `<svg>` with its paths (lucide's for that icon at the vendored version, or its own for an icon drawn here), a 24 by 24 viewBox, no fill and a stroke in `currentColor` with round caps and joins, so it takes the colour of the text around it. It SHALL be 24px by default and take `size`, `strokeWidth`, `className` and any other SVG attribute. It SHALL be hidden from assistive technology (`aria-hidden="true"`) unless it is given an accessible name (`aria-label`, `aria-labelledby` or `title`). Components that draw icons SHALL draw them unchanged in look from the `lucide-react` icons they replace.

#### Scenario: Sized and coloured by its classes
- **WHEN** an app renders `<ChevronDownIcon className="size-4 text-muted-foreground" />`
- **THEN** the svg is 16px square and its stroke is `color.muted-foreground`

#### Scenario: Decorative by default
- **WHEN** `<XIcon />` is rendered inside a button named "Close"
- **THEN** the svg has `aria-hidden="true"` and the button's name is "Close"

### Requirement: Adding an icon
Apps SHALL take icons only from `@ways-means/ui`, never by installing `lucide-react` or another icon package. An icon not yet exported SHALL be added through a change to this system that exports it from the vendored set, adds it to the list in Exported icons, shows it on Storybook's Icons page and adds it to Figma's Icons page, released as a minor version of `@ways-means/ui`. An icon lucide has but the vendored version lacks SHALL come with a change that updates the whole vendored set to a newer lucide version. An icon lucide doesn't have SHALL be drawn here, in its own file, through the vendored set's `Icon` base: on a 24 by 24 grid with a 2px stroke, round caps and joins and no fill, its file saying it is drawn here; it is then listed, shown and released like any other.

#### Scenario: An app needs a new icon
- **WHEN** an app needs a trash icon
- **THEN** a change exports `TrashIcon` from the vendored set, lists it, adds it to Storybook and Figma, and is released as a minor version, and the app imports it from `@ways-means/ui`

#### Scenario: An icon lucide doesn't have
- **WHEN** an app needs an icon that no lucide icon fits
- **THEN** a change draws it in `src/icons/<name>.tsx` on the 24px grid through the `Icon` base, lists it, adds it to Storybook and Figma, and is released as a minor version

### Requirement: Icons are checked
`npm test` SHALL fail if any file in `packages/ui` or `apps/storybook` imports `lucide-react` or another icon package, if a file outside `packages/ui/src/icons` imports the vendored set, if the icons the package root exports differ from the list in Exported icons, or if an exported icon has no file of its own in `packages/ui/src/icons` (or that folder holds a file that isn't one, its index or its props type).

#### Scenario: A stray import
- **WHEN** a component imports `{ PlusIcon } from "lucide-react"`
- **THEN** `npm test` fails and names the file

#### Scenario: An unlisted export
- **WHEN** `TrashIcon` is exported from the package root but not added to the list
- **THEN** `npm test` fails and names `TrashIcon`

#### Scenario: An icon without its file
- **WHEN** `TrashIcon` is added to the list and exported from `src/icons/index.ts` without `src/icons/trash.tsx`
- **THEN** `npm test` fails and names `TrashIcon`

### Requirement: Icons page in Storybook
Storybook SHALL have an Icons page showing every exported icon at 16px and 24px, each labelled with its import name, in the theme and appearance chosen in the toolbar, and saying how to add an icon.

#### Scenario: Finding an icon's name
- **WHEN** a developer opens Storybook's Icons page
- **THEN** they see every icon in Exported icons, each with the name to import from `@ways-means/ui`

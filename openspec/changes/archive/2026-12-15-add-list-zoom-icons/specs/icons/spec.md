# Spec Delta

## MODIFIED Requirements

### Requirement: Exported icons
The package root SHALL export exactly these icons, each a React component named after its lucide icon with the `Icon` suffix: `AArrowDownIcon`, `AArrowUpIcon`, `ArrowDownIcon`, `ArrowUpIcon`, `CheckIcon`, `ChevronDownIcon`, `ChevronRightIcon`, `ChevronsUpDownIcon`, `DotIcon`, `EllipsisIcon`, `GripVerticalIcon`, `ListIndentDecreaseIcon`, `ListIndentIncreaseIcon`, `LockIcon`, `PlusIcon`, `SearchIcon`, `XIcon`, `ZoomInIcon` and `ZoomOutIcon`. It SHALL also export the icons' props type, `IconProps`. No other icon from the vendored set SHALL be exported, and the `browser.js` build SHALL contain only the exported icons.

#### Scenario: An exported icon
- **WHEN** a TypeScript app imports `{ SearchIcon, type IconProps } from "@ways-means/ui"`
- **THEN** it compiles, and `<SearchIcon />` renders lucide's search icon

#### Scenario: List and zoom icons
- **WHEN** an app imports `{ ListIndentIncreaseIcon, ZoomInIcon } from "@ways-means/ui"`
- **THEN** it compiles, and they render lucide's list-indent-increase and zoom-in icons

#### Scenario: An icon that isn't exported
- **WHEN** an app imports `{ TrashIcon } from "@ways-means/ui"`
- **THEN** the import does not compile, because only the listed icons are exported

### Requirement: Icons page in Storybook
Storybook SHALL have an Icons page showing every exported icon at 16px and 24px, each labelled with its import name, in the theme and appearance chosen in the toolbar, and saying how to add an icon.

#### Scenario: Finding an icon's name
- **WHEN** a developer opens Storybook's Icons page
- **THEN** they see every icon in Exported icons, each with the name to import from `@ways-means/ui`

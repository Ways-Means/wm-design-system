# @ways-means/ui

## 0.24.0

### Minor Changes

- [#25](https://github.com/Ways-Means/wm-design-system/pull/25) [`0fd2dbb`](https://github.com/Ways-Means/wm-design-system/commit/0fd2dbb335283535e4af802891614007877ac4fd) Thanks [@johnwheelright](https://github.com/johnwheelright)! - TableHead and TableCell take `tint`, a colour known only at runtime, to colour a table's column: give it to the column's head and each of its cells. Cells take a soft fill; the head lays the colour over its own fill, with a top edge and its label in `foreground`. The column being edited (`focus`) keeps its colour, stronger, with a `primary` edge along its head's bottom; `sticky` and a row's own fill keep theirs. Without `tint`, nothing changes.

## 0.23.0

### Minor Changes

- [#23](https://github.com/Ways-Means/wm-design-system/pull/23) [`bd4e99b`](https://github.com/Ways-Means/wm-design-system/commit/bd4e99b36dc8fcaf1b73d9efb46b06b1831f8a23) Thanks [@dblodorn](https://github.com/dblodorn)! - Badge takes `tint`, a colour known only at runtime: `<Badge tint="#2a9d8f">` draws a soft fill of it (`bg-tint/16`) behind `foreground` text. It is an alternative to `tone` and `category` (only one of the three). Badge without `tint` is unchanged. Needs `@ways-means/tokens` 0.10.0 or later.

### Patch Changes

- [#21](https://github.com/Ways-Means/wm-design-system/pull/21) [`391fc74`](https://github.com/Ways-Means/wm-design-system/commit/391fc741c6cdb8d76f6101e863e2156d60296224) Thanks [@dblodorn](https://github.com/dblodorn)! - Icons: each is a component in a file of its own in `src/icons/`, so Figma's Code Connect can point at it, with room for icons drawn here. The exports and their markup are unchanged.

## 0.22.0

### Minor Changes

- [#16](https://github.com/Ways-Means/wm-design-system/pull/16) [`c90cbc6`](https://github.com/Ways-Means/wm-design-system/commit/c90cbc6dc3836fb8db891c8c91f333aeae72ce4e) Thanks [@dblodorn](https://github.com/dblodorn)! - Icons: export `ListIndentDecreaseIcon`, `ListIndentIncreaseIcon`, `ZoomInIcon` and `ZoomOutIcon` from the vendored lucide set.

## 0.21.0

### Minor Changes

- [#6](https://github.com/Ways-Means/wm-design-system/pull/6) [`dc5e9de`](https://github.com/Ways-Means/wm-design-system/commit/dc5e9debdf6ecb2190a4b489ee0aafd8831fc3af) Thanks [@dblodorn](https://github.com/dblodorn)! - Components set their type with the new size and letter-spacing utilities instead of arbitrary values, so `@ways-means/ui` now needs `@ways-means/tokens` 0.9.0 or later. PanelTitle's letter spacing changes slightly, from 0.05em to 0.06em; nothing else looks different.

- [#7](https://github.com/Ways-Means/wm-design-system/pull/7) [`5fbbaff`](https://github.com/Ways-Means/wm-design-system/commit/5fbbaff571d39d732492dc2149d559b21244e243) Thanks [@dblodorn](https://github.com/dblodorn)! - Export fifteen icons and their props type `IconProps`, drawn from lucide 1.75.0 vendored into the package: `AArrowDownIcon`, `AArrowUpIcon`, `ArrowDownIcon`, `ArrowUpIcon`, `CheckIcon`, `ChevronDownIcon`, `ChevronRightIcon`, `ChevronsUpDownIcon`, `DotIcon`, `EllipsisIcon`, `GripVerticalIcon`, `LockIcon`, `PlusIcon`, `SearchIcon` and `XIcon`. `lucide-react` is no longer a dependency of `@ways-means/ui`; import these icons from `@ways-means/ui`.

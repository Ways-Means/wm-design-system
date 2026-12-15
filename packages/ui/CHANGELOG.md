# @ways-means/ui

## 0.22.0

### Minor Changes

- [#16](https://github.com/Ways-Means/wm-design-system/pull/16) [`c90cbc6`](https://github.com/Ways-Means/wm-design-system/commit/c90cbc6dc3836fb8db891c8c91f333aeae72ce4e) Thanks [@dblodorn](https://github.com/dblodorn)! - Icons: export `ListIndentDecreaseIcon`, `ListIndentIncreaseIcon`, `ZoomInIcon` and `ZoomOutIcon` from the vendored lucide set.

## 0.21.0

### Minor Changes

- [#6](https://github.com/Ways-Means/wm-design-system/pull/6) [`dc5e9de`](https://github.com/Ways-Means/wm-design-system/commit/dc5e9debdf6ecb2190a4b489ee0aafd8831fc3af) Thanks [@dblodorn](https://github.com/dblodorn)! - Components set their type with the new size and letter-spacing utilities instead of arbitrary values, so `@ways-means/ui` now needs `@ways-means/tokens` 0.9.0 or later. PanelTitle's letter spacing changes slightly, from 0.05em to 0.06em; nothing else looks different.

- [#7](https://github.com/Ways-Means/wm-design-system/pull/7) [`5fbbaff`](https://github.com/Ways-Means/wm-design-system/commit/5fbbaff571d39d732492dc2149d559b21244e243) Thanks [@dblodorn](https://github.com/dblodorn)! - Export fifteen icons and their props type `IconProps`, drawn from lucide 1.75.0 vendored into the package: `AArrowDownIcon`, `AArrowUpIcon`, `ArrowDownIcon`, `ArrowUpIcon`, `CheckIcon`, `ChevronDownIcon`, `ChevronRightIcon`, `ChevronsUpDownIcon`, `DotIcon`, `EllipsisIcon`, `GripVerticalIcon`, `LockIcon`, `PlusIcon`, `SearchIcon` and `XIcon`. `lucide-react` is no longer a dependency of `@ways-means/ui`; import these icons from `@ways-means/ui`.

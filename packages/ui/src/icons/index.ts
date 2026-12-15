// The icons @ways-means/ui exports: the only ones apps and components use.
// Each is a component in a file of its own here (which is what Figma's Code
// Connect reads). To add one, add its file and export it here through a
// change, and add it to the list in openspec/specs/icons, test/icons.test.ts,
// Storybook's Icons page and Figma.
//
// A lucide icon wraps the component from the whole set vendored in
// vendor/lucide-react (see its README), imported by name so the bundler keeps
// only these. An icon lucide doesn't have is drawn here, on a 24px grid with a
// 2px stroke, round caps and joins and no fill, through lucide's Icon base so
// it draws like the rest:
//
//   import { Icon } from "../../vendor/lucide-react/dist/esm/lucide-react.mjs";
//   import type { IconProps } from "./types";
//
//   /** Drawn here: a … */
//   const node = [["path", { d: "…", key: "a" }]] satisfies IconNode;
//   export function NameIcon(props: IconProps) {
//     return <Icon iconNode={node} {...props} />;
//   }
export { AArrowDownIcon } from "./a-arrow-down";
export { AArrowUpIcon } from "./a-arrow-up";
export { ArrowDownIcon } from "./arrow-down";
export { ArrowUpIcon } from "./arrow-up";
export { CheckIcon } from "./check";
export { ChevronDownIcon } from "./chevron-down";
export { ChevronRightIcon } from "./chevron-right";
export { ChevronsUpDownIcon } from "./chevrons-up-down";
export { DotIcon } from "./dot";
export { EllipsisIcon } from "./ellipsis";
export { GripVerticalIcon } from "./grip-vertical";
export { ListIndentDecreaseIcon } from "./list-indent-decrease";
export { ListIndentIncreaseIcon } from "./list-indent-increase";
export { LockIcon } from "./lock";
export { PlusIcon } from "./plus";
export { SearchIcon } from "./search";
export { XIcon } from "./x";
export { ZoomInIcon } from "./zoom-in";
export { ZoomOutIcon } from "./zoom-out";
export type { IconProps } from "./types";

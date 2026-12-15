// The icons @ways-means/ui exports: the only ones apps and components use.
// They come from the whole lucide set vendored in vendor/lucide-react (see its
// README); the bundler keeps only these. To add one, export it here through a
// change and add it to the list in openspec/specs/icons, test/icons.test.ts,
// Storybook's Icons page and Figma.
export {
  AArrowDownIcon,
  AArrowUpIcon,
  ArrowDownIcon,
  ArrowUpIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  DotIcon,
  EllipsisIcon,
  GripVerticalIcon,
  ListIndentDecreaseIcon,
  ListIndentIncreaseIcon,
  LockIcon,
  PlusIcon,
  SearchIcon,
  XIcon,
  ZoomInIcon,
  ZoomOutIcon,
  type LucideProps as IconProps,
} from "../vendor/lucide-react/dist/esm/lucide-react.mjs";

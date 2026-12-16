# Spec Delta

## MODIFIED Requirements

### Requirement: Icons
The file SHALL have an Icons page with a component for each icon `@ways-means/ui` exports (AArrowDown, AArrowUp, ArrowDown, ArrowUp, Check, ChevronDown, ChevronRight, ChevronsUpDown, Dot, Ellipsis, GripVertical, ListIndentDecrease, ListIndentIncrease, Lock, Plus, Search, X, ZoomIn, ZoomOut), drawn from the icon's source (the package's vendored lucide set, or the icon's own paths), at 16px with its stroke bound to a colour variable. An icon added to the package's exports SHALL be added to the page in the same change. Each icon component SHALL be Code Connected to its file in `packages/ui/src/icons`, with the export as the component name.

#### Scenario: An icon in a component
- **WHEN** NativeSelect's chevron is inspected in Figma
- **THEN** it is an instance of the ChevronDown icon component

#### Scenario: Every exported icon is drawn
- **WHEN** the Icons page's components are compared with the icons `@ways-means/ui` exports
- **THEN** each exported icon has exactly one component, named `Icon/<Name>`, and there are no others

#### Scenario: An icon's code
- **WHEN** `Icon/ZoomIn` is inspected in Dev Mode
- **THEN** Code Connect shows `ZoomInIcon` from `packages/ui/src/icons/zoom-in.tsx`

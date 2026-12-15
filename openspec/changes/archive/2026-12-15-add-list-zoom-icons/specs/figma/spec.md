# Spec Delta

## MODIFIED Requirements

### Requirement: Icons
The file SHALL have an Icons page with a component for each icon `@ways-means/ui` exports (AArrowDown, AArrowUp, ArrowDown, ArrowUp, Check, ChevronDown, ChevronRight, ChevronsUpDown, Dot, Ellipsis, GripVertical, ListIndentDecrease, ListIndentIncrease, Lock, Plus, Search, X, ZoomIn, ZoomOut), drawn from the package's vendored lucide set, at 16px with its stroke bound to a colour variable. An icon added to the package's exports SHALL be added to the page in the same change.

#### Scenario: An icon in a component
- **WHEN** NativeSelect's chevron is inspected in Figma
- **THEN** it is an instance of the ChevronDown icon component

#### Scenario: Every exported icon is drawn
- **WHEN** the Icons page's components are compared with the icons `@ways-means/ui` exports
- **THEN** each exported icon has exactly one component, named `Icon/<Name>`, and there are no others

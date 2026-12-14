# Spec Delta

## MODIFIED Requirements

### Requirement: The package
`packages/ui` SHALL be published as `@ways-means/ui`. It SHALL export every component and its props type from the package root, the icons listed in the icons spec, and `@ways-means/ui/styles.css`. Each published version SHALL contain built ESM JavaScript and TypeScript declarations, so apps never build it. `react` and `react-dom` 19 and `@ways-means/tokens` SHALL be peer dependencies. Components SHALL draw icons from the package's vendored icon set, so the package depends on no icon package.

#### Scenario: Importing a component
- **WHEN** a TypeScript app imports `{ Button, type ButtonProps } from "@ways-means/ui"`
- **THEN** it compiles, and `ButtonProps["variant"]` is the union of the button's variants

#### Scenario: An icon button with no icon package
- **WHEN** an app with no `lucide-react` installed renders `<Button size="icon" aria-label="Add"><PlusIcon /></Button>`, both imported from `@ways-means/ui`
- **THEN** it compiles and draws the plus icon in the button

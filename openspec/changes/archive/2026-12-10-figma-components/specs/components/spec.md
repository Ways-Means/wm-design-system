# Spec Delta

## ADDED Requirements

### Requirement: Variant manifest
The package SHALL publish `@ways-means/ui/variants.json`, written by the build from the sources. For each component exported from the package's entry, it SHALL hold:
- its source file;
- each of its props declared in the package's source (not inherited from Radix, React or the HTML element) whose type is string literals or `boolean`, apart from props the build names as behaviour (`asChild`, `activationMode`, ToggleGroup's `type`);
- each such prop's values in source order (booleans as `false` and `true`) and its default.

A component with no such props SHALL be listed with no props. A component that gives no classes to what it renders and renders no other component of the package (a Radix root, trigger, group or provider) SHALL be marked `"figma": "none"`. Every prop of every `cva()` call in the package's source SHALL be a prop, with all its values, of an exported component that calls it, or the build SHALL fail. The exceptions are calls the build names as internal, each with a reason, because they follow a prop of another component (NativeSelect's chevron, the segmented items).

#### Scenario: Button
- **WHEN** `variants.json` is read after a build
- **THEN** `Button` has `variant` with values `default`, `primary`, `destructive`, `ghost`, `link` and default `default`, and `size` with values `md`, `sm`, `xs`, `icon`, `icon-sm` and default `md`

#### Scenario: A prop outside cva
- **WHEN** `variants.json` is read
- **THEN** `DropdownMenuItem` has `variant` with values `default` and `destructive`, and `DropdownMenuContent` has `bordered` with values `false` and `true` and default `false`

#### Scenario: A component without visual props
- **WHEN** `variants.json` is read
- **THEN** `Checkbox` is listed with no props, and `DialogTrigger` is marked `"figma": "none"` while `AlertDialogAction`, which renders a Button, is not

#### Scenario: A variant nobody exposes
- **WHEN** a value is added to a `cva()` call in `src/lib` and no component that calls it has that value in its props
- **THEN** the build fails, naming the call and the prop

#### Scenario: Importing it
- **WHEN** an app or script imports `@ways-means/ui/variants.json`
- **THEN** it resolves to the published file

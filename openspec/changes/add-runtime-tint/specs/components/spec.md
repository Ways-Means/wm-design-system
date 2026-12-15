# Spec Delta

## ADDED Requirements

### Requirement: Badge in a runtime colour
Badge SHALL take `tint`, a CSS colour known only at runtime, as an alternative to `tone` and `category`; at most one of the three SHALL be set, enforced by its type. With `tint`:
- Badge SHALL set `--wm-tint` on its root to that colour, and `data-tint`;
- it SHALL draw a soft fill of the colour (`bg-tint/16`) with text in `foreground`, and keep its height, radius, padding and type.

Without `tint`, Badge SHALL render exactly as before. `tint` SHALL NOT appear in the variant manifest, as it is a value, not a variant.

#### Scenario: A label in a person's chosen colour
- **WHEN** `<Badge tint="#2a9d8f">Design</Badge>` renders
- **THEN** its root has `--wm-tint: #2a9d8f` and `data-tint`, its background is that colour at 16%, and its text is `var(--wm-foreground)`

#### Scenario: Only one of three
- **WHEN** code passes both `tint` and `tone` to Badge
- **THEN** TypeScript rejects it

#### Scenario: Unchanged without it
- **WHEN** a Badge with `tone="warn"` renders before and after this change
- **THEN** its classes and computed styles are the same

### Requirement: Components take a runtime colour only through --wm-tint
A component that draws a colour known only at runtime SHALL take it as a prop and set it only as `--wm-tint` through `style`, reading it with the `tint` colour utilities. A component's `style` SHALL NOT set any other colour, and the rules tests SHALL check both.

#### Scenario: A colour set inline
- **WHEN** a component sets `style={{ background: colour }}` or `style={{ "--k": colour }}`
- **THEN** `npm test` fails naming the component, and `style={{ "--wm-tint": colour }}` with `bg-tint/16` passes

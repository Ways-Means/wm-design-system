# Spec Delta

## MODIFIED Requirements

### Requirement: Components in this version
The package SHALL contain:
- **Button:** `variant` `default` (quiet fill, `secondary` → `secondary-hover` on hover), `primary`, `destructive`, `ghost` and `link`. `size` `md` (`control.md`), `sm` (`control.sm`), `xs` (`control.xs`), `icon` and `icon-sm`. Supports `asChild`.
- **Badge:** `tone` `neutral`, `warn`, `good`, `destructive` and `accent`, or `category` set to a cost category (that category's `bg`/`fg` roles).
- **Input** and **NativeSelect:** bordered with `border-strong`, `card` background and `control.md` height, with an invalid state from `aria-invalid`.
- **Checkbox** (Radix), **Label**, **Separator** and **Kbd**.
- **Textarea:** Input's look and invalid state over several lines, resizing vertically only, wired to a Field like Input.
- **RadioGroup** and **RadioGroupItem** (Radix): one choice of several, `orientation` `vertical` (default) or `horizontal`. The arrow keys move and choose, and the group is a single Tab stop. An item is a circle on `border-strong`, with a `primary` dot when chosen. Each item is labelled by a Label, which dims with a disabled control whether it wraps it or sits beside it.
- **Field:** a label, one control, an optional hint and an optional error. The control is described by the hint and error.
- **Text:** `variant` `body`, `hint` (11px, `muted-foreground`) and `label`.
- **Num:** right-aligned tabular figures in `font.mono`, with `tone` `over` (`destructive`) or `under` (`good`). It renders the value it is given and SHALL NOT format or compute numbers.
- **Dialog:** a modal window on `color.popover` with `shadow.dialog`, over a `color.overlay` backdrop. A header with a title and an optional hint, a body, and a footer whose buttons sit at the end with the primary action last. `size` `sm`, `md` (default) and `lg`.
- **AlertDialog:** a modal confirm for destructive or irreversible actions: a title, a sentence saying what will happen, a Cancel button and an action button (`destructive` by default, `primary` when the action is not destructive). Clicking the backdrop SHALL NOT close it.
- **DropdownMenu** (opened from a trigger) and **ContextMenu** (opened by right click or the context-menu key): items, `destructive` items, separators, labels, checkbox and radio items, a shortcut shown as Kbd, and submenus. On `color.popover` with `shadow.popover`. The content and submenu content take `bordered` (default false) to add a 1px `color.border` edge.
- **Popover:** non-modal floating content anchored to a trigger, on the same surface as the menus, with the same optional `bordered` edge.
- **Tooltip:** a short label shown on hover and on keyboard focus after a delay, never holding interactive content.
- **Command:** a list filtered by typing, with groups, an empty state and keyboard selection.
- **Combobox:** picks one value from a long list: a trigger showing the current value, opening a Popover that holds a Command. Typed over its options' value type. Takes `bordered` for its Popover.
- **Menubar:** a horizontal bar of menus with the same item kinds as DropdownMenu, and the same optional `bordered` edge, moving between menus with the arrow keys.

#### Scenario: The quiet default button
- **WHEN** `<Button>Save draft</Button>` is rendered in means light
- **THEN** its background is `var(--wm-secondary)`, and on hover `var(--wm-secondary-hover)`

#### Scenario: A destructive confirm
- **WHEN** an AlertDialog asking "Delete this budget for everyone?" is open and the backdrop is clicked
- **THEN** it stays open; only Cancel, Escape or the action close it

#### Scenario: A figure over budget
- **WHEN** `<Num tone="over">12,500.00</Num>` is rendered
- **THEN** the text is `12,500.00`, in the mono face with tabular figures, coloured `var(--wm-destructive)`

#### Scenario: Choosing with the keyboard
- **WHEN** focus is on the first item of a RadioGroup of three and the down arrow is pressed
- **THEN** the second item is chosen and has focus, and one Tab from it leaves the group

#### Scenario: An address over several lines
- **WHEN** a Textarea in a Field with the hint "A line to a line" is given two lines
- **THEN** its value keeps both lines and its description is the hint

#### Scenario: A menu with an edge
- **WHEN** `<ContextMenuContent bordered>` is open in means dark
- **THEN** its content has a 1px border in `var(--wm-border)`

#### Scenario: A menu without one
- **WHEN** a DropdownMenuContent or PopoverContent is rendered without `bordered`
- **THEN** it has no border, as before

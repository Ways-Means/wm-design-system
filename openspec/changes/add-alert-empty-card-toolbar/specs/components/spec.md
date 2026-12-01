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
- **Tabs**, **TabsList**, **TabsTrigger** and **TabsContent** (Radix): each trigger shows its own panel. The list is a track on `secondary` with `radius.lg`. The chosen trigger is on `card` with `shadow.raised`, and the others are transparent and `foreground`. A chosen trigger keeps the same weight as the others. `size` is `md` (default) or `sm`. `activationMode` is `automatic` (default), which opens a panel as the arrow keys reach its trigger, or `manual`, which waits for Enter or Space. A list given full width spreads its triggers evenly. A closed panel SHALL NOT be displayed, whatever display classes the app gives it.
- **Toggle** (Radix): one on/off button with Button's `ghost` look and sizes, on `accent` with `accent-foreground` when on.
- **ToggleGroup** and **ToggleGroupItem** (Radix): `type` is `single` (one item chosen, and choosing it again keeps it chosen) or `multiple` (each item on or off). `variant` is `segmented` (default), which uses Tabs' track and chosen look, or `ghost`, which uses Toggle's look. `size` is `md` (default) or `sm`.
- **Alert**, **AlertTitle**, **AlertDescription** and **AlertActions**: a message about a place. `tone` is `info` (`accent` / `accent-foreground`), `warn` (`warn-wash` / `warn`), `destructive` (`destructive-wash` / `destructive`) or `neutral` (`secondary` / `foreground`). `variant` is `band` (default: edge to edge with a `border` rule under it) or `inset` (`radius.md`, no rule). The description wraps and the actions move below it when the line is too narrow. A `default` Button inside an Alert has no fill and a `currentColor` edge, in the Alert's text colour; other Button variants keep their look.
- **Empty:** a sentence saying a list or page has nothing yet, in `muted-foreground` at body size with 12px padding. Renders a `p`, or its child with `asChild` (such as a table cell spanning the row).
- **Card**, **CardHeader**, **CardTitle**, **CardDescription**, **CardContent** and **CardFooter:** a surface on `card` with a `border` edge and `radius.lg`. Supports `asChild`. A Card containing a checked RadioGroupItem or Checkbox SHALL show as chosen, with a `ring` edge on `accent`, without the app setting any state on the Card.
- **Toolbar**, **ToolbarButton**, **ToolbarToggleGroup**, **ToolbarToggleItem** and **ToolbarSeparator** (Radix): a named row of tools on `card` with a `border` edge and `radius.panel`, wrapping when narrow. ToolbarButton takes Button's `variant` and `size`. ToolbarToggleGroup takes ToggleGroup's `type`, `variant` (default `segmented`) and `size`, and a `single` group can't be emptied. A button or toggle item named by `aria-label` shows that name in a Tooltip.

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

#### Scenario: Tabs with the arrow keys
- **WHEN** focus is on the first of three TabsTriggers with automatic activation and the right arrow is pressed
- **THEN** the second trigger has focus and its panel is shown, and one Tab moves focus into that panel

#### Scenario: Tabs that wait
- **WHEN** a Tabs has `activationMode="manual"`, focus is on its first trigger and the right arrow is pressed
- **THEN** the second trigger has focus and the first panel is still shown, until Enter or Space is pressed

#### Scenario: A segmented choice beside tabs
- **WHEN** a ToggleGroup with the default variant has "By line" chosen, in means light
- **THEN** that item's background is `var(--wm-card)` with the `shadow.raised` shadow, on a track of `var(--wm-secondary)`, as a chosen TabsTrigger is

#### Scenario: A single choice can't be emptied
- **WHEN** the chosen item of a `type="single"` ToggleGroup is clicked
- **THEN** it stays chosen, reported as checked, and the group's value is unchanged

#### Scenario: Several toggles at once
- **WHEN** Bold and Italic are clicked in a `type="multiple"` ToggleGroup
- **THEN** both report `aria-pressed="true"`, and clicking Bold again turns only Bold off

#### Scenario: A failed save
- **WHEN** `<Alert tone="destructive">` with the description "This budget is not being saved on The Means." and a `default` Button "Try again" is rendered in means light
- **THEN** its role is `alert`, its background is `var(--wm-destructive-wash)`, its text `var(--wm-destructive)`, and the button has no fill and a 1px edge in that colour

#### Scenario: A note
- **WHEN** `<Alert tone="info">` is rendered without a `role`
- **THEN** its role is `status`

#### Scenario: Nothing yet, in a table
- **WHEN** `<Empty asChild><td colSpan={9}>No purchase orders yet.</td></Empty>` is rendered in a table row
- **THEN** the cell spans nine columns and its text is `var(--wm-muted-foreground)`

#### Scenario: A chosen card
- **WHEN** two Cards each wrap a RadioGroupItem of one RadioGroup as `label`s, and the second card is clicked
- **THEN** the second item is checked and that Card has a `var(--wm-ring)` edge on `var(--wm-accent)`, and the first Card has neither

#### Scenario: A closed panel with a display class
- **WHEN** a TabsContent with `className="flex"` belongs to a trigger that isn't chosen
- **THEN** the panel is not displayed

### Requirement: Accessible by default
Interactive components SHALL be keyboard operable and show a visible focus ring on `color.ring`. Field SHALL connect its label, hint and error to its control. Tabs SHALL connect each panel to its trigger, so the panel is labelled by the trigger. The list and a ToggleGroup SHALL each be one Tab stop, with the arrow keys moving within them. A ToggleGroup SHALL take an accessible name (`aria-label` or `aria-labelledby`). A Toggle and the items of a `multiple` ToggleGroup SHALL expose their state as pressed. A `single` ToggleGroup SHALL be exposed as a radio group whose chosen item is checked. An Alert SHALL be `role="alert"` when its tone is `destructive` or `warn` and `role="status"` otherwise, unless the app passes a `role`. A Toolbar SHALL take an accessible name and be one Tab stop: the left and right arrow keys move through all its buttons and toggle items across its groups, Home and End go to the first and last, and a toggle group inside it SHALL be a `group` rather than a nested `toolbar` or `radiogroup`. Icon-only buttons, icon-only Toggles and icon-only ToolbarButtons SHALL require an accessible name (`aria-label`) in their props type. Every story SHALL pass the axe accessibility checks Storybook runs, in The Means' light and dark appearances. (Other themes keep values their sources chose, such as the site's faint link grey, and are not held to contrast here.)

#### Scenario: Field wiring
- **WHEN** a Field with label "Vendor", hint "As it appears on the invoice" and an error is rendered
- **THEN** the input's accessible name is "Vendor" and its description includes the hint and the error

#### Scenario: Icon button without a name
- **WHEN** an app renders `<Button size="icon">` with no `aria-label`
- **THEN** TypeScript reports an error

#### Scenario: A panel named by its tab
- **WHEN** a Tabs with a "Rates" trigger is showing that trigger's panel
- **THEN** the panel's role is `tabpanel` and its accessible name is "Rates"

#### Scenario: Moving through a toolbar
- **WHEN** focus is on the last item of a Toolbar's first ToolbarToggleGroup and the right arrow is pressed
- **THEN** focus moves to the first item of the next group or button, and one Tab from it leaves the toolbar

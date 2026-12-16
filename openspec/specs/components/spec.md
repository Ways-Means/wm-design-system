# components Specification

## Purpose

The `@ways-means/ui` component library: React components built on the tokens that Ways & Means apps use instead of hand-written controls, typed and documented in one place.

## Requirements

### Requirement: The package
`packages/ui` SHALL be published as `@ways-means/ui`. It SHALL export every component and its props type from the package root, the icons listed in the icons spec, and `@ways-means/ui/styles.css`. Each published version SHALL contain built ESM JavaScript and TypeScript declarations, so apps never build it. `react` and `react-dom` 19 and `@ways-means/tokens` SHALL be peer dependencies. Components SHALL draw icons from the package's vendored icon set, so the package depends on no icon package.

#### Scenario: Importing a component
- **WHEN** a TypeScript app imports `{ Button, type ButtonProps } from "@ways-means/ui"`
- **THEN** it compiles, and `ButtonProps["variant"]` is the union of the button's variants

#### Scenario: An icon button with no icon package
- **WHEN** an app with no `lucide-react` installed renders `<Button size="icon" aria-label="Add"><PlusIcon /></Button>`, both imported from `@ways-means/ui`
- **THEN** it compiles and draws the plus icon in the button

### Requirement: Styles reach the app
`@ways-means/ui/styles.css` SHALL import `@ways-means/tokens/theme.css` and declare the package's built files as a Tailwind source. An app SHALL get every class the components use by importing `tailwindcss`, `@ways-means/tokens/tokens.css` and `@ways-means/ui/styles.css`, with no other configuration.

#### Scenario: A component in an app
- **WHEN** a Vite app with Tailwind v4 imports those three stylesheets and renders `<Button variant="primary">`
- **THEN** the button's background is `var(--wm-primary)`

### Requirement: Components use only the tokens
Every colour, radius, shadow, control height, type size, letter spacing, layer and duration in a component SHALL come from a utility or variable that resolves to a `--wm-*` variable. Components SHALL NOT contain literal colours (hex, `rgb`, `hsl`, `oklch`), Tailwind's default palette (`bg-blue-500`, `text-neutral-400`, …), variables other than `--wm-*` and Tailwind theme variables, `dark:` variants, or arbitrary type sizes and letter spacing (`text-[length:…]`, `tracking-[…]`); sizes and spacing come from the `text-*` and `tracking-*` utilities of the roles. The one exception is the measurements Radix sets on an overlay (`--radix-*`: available height, trigger width, transform origin), which size and place it but never colour it. Appearance and theme SHALL come only from the variables, so a component follows `data-theme`, `data-wm-theme` and the dev dials with no re-render.

#### Scenario: Switching theme
- **WHEN** a page with a `primary` Button switches from `data-wm-theme="means"` to `"site"`
- **THEN** the button's background changes from The Means' blue to `#ff5f1f` with no change to the component

#### Scenario: A literal colour sneaks in
- **WHEN** a component's source or built output contains `#0071e3`, `bg-blue-600` or `dark:bg-muted`
- **THEN** `npm test` fails naming the component

#### Scenario: A menu sized by Radix
- **WHEN** a DropdownMenu's content uses `max-h-(--radix-dropdown-menu-content-available-height)`
- **THEN** the rules tests pass, and they fail for `bg-(--brand-blue)` or any other variable that is neither `--wm-*` nor `--radix-*`

#### Scenario: An arbitrary size sneaks in
- **WHEN** a component's source or built output contains `text-[length:var(--wm-size-text-xs)]` or `tracking-[0.06em]`
- **THEN** `npm test` fails naming the component, and `text-caption` or `tracking-caps` passes

### Requirement: Typed variants
Every visual variant SHALL be a typed prop defined with `class-variance-authority`, with a default. Components SHALL accept `className` for layout only (margin, width, placement) and pass other props to their root element. Unions that mirror token groups (Badge `category`) SHALL match the roles in `tokens.json`.

#### Scenario: A wrong variant
- **WHEN** an app writes `<Button variant="blue">`
- **THEN** TypeScript reports an error

#### Scenario: Categories follow the tokens
- **WHEN** the cost category roles in `tokens.json` are compared with Badge's `category` union
- **THEN** they name the same nine categories

### Requirement: Components in this version
The package SHALL contain:
- **Button:** `variant` `default` (quiet fill, `secondary` → `secondary-hover` on hover), `primary`, `destructive`, `ghost` and `link`. `size` `md` (`control.md`), `sm` (`control.sm`), `xs` (`control.xs`), `icon` and `icon-sm`. Supports `asChild`.
- **Badge:** `tone` `neutral`, `warn`, `good`, `destructive` and `accent`, or `category` set to a cost category (that category's `bg`/`fg` roles).
- **Input** and **NativeSelect:** bordered with `border-strong`, `card` background and `control.md` height, with an invalid state from `aria-invalid`. NativeSelect also takes `size` `md` (default) or `sm` (`control.sm` tall, `size.text.sm` text), and `variant` `default`, `track` (no border, on `card` with `radius.md`, for a select set on a segmented track beside its items) or `cell` (fills its table cell, with no border or fill, inheriting the cell's font size and colour, and an inset `ring` on focus). It takes `category`, a cost category, which draws it as a pill in that category's `bg` and `fg` roles, as Badge's `category` does.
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
- **ResizeHandle:** sets one size in the app's units. `orientation` `vertical` (between things side by side; sets a width) or `horizontal` (between things one above another; sets a height). `value`, `min`, `max`, `step` (default 8, Shift × 4), `scale` (units per pixel, default 1), `reverse` (the value grows as the pointer moves left or up), `defaultValue` (restored by a double click or Enter), `onValueChange` while it moves and `onValueCommit` when it stops. `variant` `line` (default: a 2px line in `ring`, shown on hover, focus and drag; focus also shows a `ring` outline) or `bar` (a 12px bar on `card` with a `border` rule above and a pill in `border-strong`, `ring` on hover and focus). While it is dragged, the whole page shows the resize cursor and no text is selected. `useResizeDrag` (the pointer part alone, reporting the pixel delta from the start) is exported too.
- **Panel**, **PanelHeader**, **PanelTitle**, **PanelActions** and **PanelBody:** a titled region with a head and a scrolling body. PanelTitle is 12px, semibold, uppercase and tracked. PanelHeader takes `grip`, which shows a ⠿ and the move cursor; moving the panel is the app's.
- **Page**, **PageHeader**, **PageHeading**, **PageTitle**, **PageDescription**, **PageActions** and **PageBody:** a page of its own inside an app. PageHeader sticks to the top on `z.sticky`, on `card` with a `border` rule under it, and wraps, with the actions at the end. PageHeading holds PageTitle, an `h1` at `size.text.2xl`, with PageDescription under it.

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

#### Scenario: A dock widened by dragging
- **WHEN** a `reverse` ResizeHandle with `value={300}` and `max={320}` is dragged 40px to the left
- **THEN** `onValueChange` reports values up to 320 and no further, and `onValueCommit` reports 320 once, when the pointer is released

#### Scenario: A share of a row
- **WHEN** a `vertical` ResizeHandle with `value={1}` and `scale={0.01}` is dragged 20px to the right
- **THEN** it reports 1.2

#### Scenario: A panel named by its title
- **WHEN** a Panel titled "Fringes" is rendered
- **THEN** it is a region whose accessible name is "Fringes"

#### Scenario: A page's head stays
- **WHEN** a Page titled "Vendors" has a body taller than the window and the body is scrolled
- **THEN** the Page is a `main` named "Vendors", and its PageHeader stays at the top

#### Scenario: A select on a toolbar's track
- **WHEN** `<NativeSelect variant="track" size="sm">` is rendered beside a ToggleGroup's items on a segmented track, in means light
- **THEN** the select is `control.sm` tall like the items, has no border, and its background is `var(--wm-card)`

#### Scenario: The usual select is unchanged
- **WHEN** a NativeSelect is rendered without `size` or `variant`
- **THEN** it is `control.md` tall with a 1px `var(--wm-border-strong)` border, as before
- **Table**, **TableScroll**, **TableHeader**, **TableBody**, **TableFooter**, **TableRow**, **TableHead**, **TableCell** and **TableCaption:** a `table` with collapsed borders and tabular figures, with no scrolling wrapper; TableScroll is an opt-in one for a table that scrolls sideways on its own, a named region that is a Tab stop. Cells are `control.md` tall (28px) with a `border` rule under them and don't wrap. A TableHead sticks to the top of its scrolling area, 11px `muted-foreground` on `muted` with a `border` rule under it. TableHead and TableCell take `numeric` (right-aligned; a cell in `font.mono` at `size.text.sm`), `focus` (on `accent`, a head in `accent-foreground`) and `sticky` (`true` or pixels from the left: stays in view as the table scrolls sideways, on `card`). A TableHead also takes `sort` (`ascending`, `descending` or `none`) and `onSort`: its label becomes a button that fills the head, in `foreground` when hovered or sorted, with an arrow (up when ascending, down when descending) after the label, or before it in a `numeric` head, its space kept when the column isn't sorted, and no hover fill. A TableHead also takes `aside`, rendered in the head after its children and, with `sort`, outside the button: for something the head holds that isn't its label, such as a column's resize handle. A head with `aside` is named by its label alone (`aria-labelledby`), so the handle's own name isn't read as part of the column's. TableHeader takes `variant` `default` or `quiet`: in `quiet` its TableHeads are on `card` at `size.text.sm`, semibold, keeping their `border` rule, their stickiness and a `focus` head's `accent`. TableRow takes `variant` `default`, `heading` (small capitals, `muted-foreground`, no fill), `total` (semibold, `border-strong` above and below) or `detail` (height, padding and wrapping left to its contents), `selected` (on `accent`) and `interactive` (a hover wash and pointer).

#### Scenario: A header that stays
- **WHEN** a Table with a TableHeader is in a window taller than the window's view, and the window is scrolled
- **THEN** the TableHeads stay at the top of the window

#### Scenario: Description stays in view
- **WHEN** a section's lines in a TableScroll have No. and Description as `sticky` and `sticky={72}` cells, and the table is scrolled 300px to the right
- **THEN** No. and Description are where they were, over the figures

#### Scenario: A figure
- **WHEN** `<TableCell numeric>12,500.00</TableCell>` is rendered
- **THEN** it is right-aligned, in the mono face at 12px

#### Scenario: A total row
- **WHEN** `<TableRow variant="total">` is rendered in means light
- **THEN** its cells are semibold with a 1px `var(--wm-border-strong)` rule above and below

#### Scenario: A row's height
- **WHEN** a TableRow of TableCells holding one line of text is rendered
- **THEN** each cell is 28px tall, `control.md`, and the TableHead above has a 1px `var(--wm-border)` rule under it

#### Scenario: A select in a table cell
- **WHEN** `<NativeSelect variant="cell">` is the only content of a TableCell in a 28px row
- **THEN** it is as wide and as tall as the cell, with no border and no fill, and on keyboard focus shows a ring inside its edges

#### Scenario: A cost's type
- **WHEN** `<NativeSelect variant="cell" category="invoice">` is rendered in means light
- **THEN** it is a pill on `var(--wm-category-invoice-bg)` in `var(--wm-category-invoice-fg)`, as `<Badge category="invoice">` is

#### Scenario: Quiet headings
- **WHEN** `<TableHeader variant="quiet">` holds the TableHeads Date and Amount, in means light
- **THEN** each head's background is `var(--wm-card)`, its text 12px at weight 600 in `var(--wm-muted-foreground)`, with a 1px `var(--wm-border)` rule under it

#### Scenario: Headings by default
- **WHEN** a TableHeader is rendered without `variant`
- **THEN** its TableHeads are 11px, weight 500, on `var(--wm-muted)`, as before

#### Scenario: Sorting by a column
- **WHEN** `<TableHead sort="ascending" onSort={sortByDate}>Date</TableHead>` is rendered in means light and its button is clicked
- **THEN** the head has `aria-sort="ascending"`, holds a button named "Date" in `var(--wm-foreground)` with an up arrow after its label, and `sortByDate` is called once

#### Scenario: A column that could be sorted
- **WHEN** `<TableHead sort="none" onSort={sortByDate}>Date</TableHead>` is rendered beside the same head with `sort="ascending"`
- **THEN** it has `aria-sort="none"`, its button is in `var(--wm-muted-foreground)` with no arrow showing, and it is as wide as the sorted head

#### Scenario: A sorted figure column
- **WHEN** `<TableHead numeric sort="descending" onSort={f}>Total</TableHead>` is rendered
- **THEN** its label is right-aligned with the down arrow before it, so the label's right edge stays over the figures

#### Scenario: Headings that don't sort
- **WHEN** a TableHead is rendered without `sort`
- **THEN** it holds no button and no `aria-sort`, as before

#### Scenario: A sortable head with a resize handle
- **WHEN** `<TableHead sort="none" onSort={f} aside={<ResizeHandle aria-label="Width of Code" … />}>Code</TableHead>` is rendered and the handle is dragged or clicked
- **THEN** the handle is a sibling of the button, not inside it, the button and the column header are both named "Code", and `f` is not called

### Requirement: Accessible by default
Interactive components SHALL be keyboard operable and show a visible focus ring on `color.ring`. Field SHALL connect its label, hint and error to its control. Tabs SHALL connect each panel to its trigger, so the panel is labelled by the trigger. The list and a ToggleGroup SHALL each be one Tab stop, with the arrow keys moving within them. A ToggleGroup SHALL take an accessible name (`aria-label` or `aria-labelledby`). A `multiple` ToggleGroup SHALL be a `group`, not a `toolbar`, and a Toggle and its items SHALL expose their state as pressed. A `single` ToggleGroup SHALL be exposed as a radio group whose chosen item is checked. An Alert SHALL be `role="alert"` when its tone is `destructive` or `warn` and `role="status"` otherwise, unless the app passes a `role`. A Toolbar SHALL take an accessible name and be one Tab stop: the left and right arrow keys move through all its buttons and toggle items across its groups, Home and End go to the first and last, and a toggle group inside it SHALL be a `group` rather than a nested `toolbar` or `radiogroup`. A ResizeHandle SHALL be a `separator` with `aria-orientation`, reporting `aria-valuenow`, `aria-valuemin` and `aria-valuemax`, and SHALL require an accessible name (`aria-label`) in its props type. It SHALL be a Tab stop unless the app gives it `tabIndex={-1}`; the arrow keys along its axis step its value (Shift four times as far), Home and End go to `min` and `max`, and Enter restores `defaultValue`. A Panel SHALL be a region and a Page a `main`, each named by its title. A Table SHALL be named, by a TableCaption or `aria-label`, and a TableScroll SHALL require an `aria-label` in its props type and be keyboard-focusable, so it can be scrolled from the keyboard, and a TableHead SHALL be a column header (`scope="col"`) unless the app gives another scope. A sortable TableHead SHALL carry `aria-sort`, and its button SHALL be a Tab stop that sorts on Enter or Space, with a visible focus ring; its arrow SHALL be hidden from assistive technology. An `interactive` TableRow SHALL NOT be the only way to act on a row: what it opens SHALL also be reachable by a button or link in the row. Icon-only buttons, icon-only Toggles and icon-only ToolbarButtons SHALL require an accessible name (`aria-label`) in their props type. Every story SHALL pass the axe accessibility checks Storybook runs, in The Means' light and dark appearances. (Other themes keep values their sources chose, such as the site's faint link grey, and are not held to contrast here.)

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

#### Scenario: A multiple group is a group
- **WHEN** a `type="multiple"` ToggleGroup named "Text style" is rendered outside a Toolbar
- **THEN** its role is `group` and its name is "Text style", and its items report `aria-pressed`

#### Scenario: Resizing from the keyboard
- **WHEN** focus is on a `horizontal` ResizeHandle named "Height of the Proposal window" with `value={400}`, `min={200}`, `max={900}`, `defaultValue={480}`, and the down arrow, Shift+down arrow, End and Enter are pressed in turn
- **THEN** its `aria-valuenow` is 408, then 440, then 900, then 480

#### Scenario: A named table
- **WHEN** a Table with the TableCaption "Vendors" and the heads Name and Phone is rendered
- **THEN** its role is `table` with the name "Vendors", and Name and Phone are column headers

#### Scenario: Sorting from the keyboard
- **WHEN** focus is on a sortable TableHead's button and Enter is pressed
- **THEN** `onSort` is called once and a focus ring shows on the head

### Requirement: Overlay behaviour
Every overlay component SHALL render in a portal at the end of the document, so no ancestor's overflow or stacking clips it. Menus, popovers, tooltips and comboboxes SHALL stack on `z.popover` and dialogs on `z.modal`, so an overlay opened inside a dialog draws above it. When an overlay opens, focus SHALL move into it, except a SuggestionList, whose field keeps focus and points at the highlighted choice with `aria-activedescendant`; a modal SHALL keep focus inside itself, set `aria-modal`, and stop the page behind it from scrolling. Escape SHALL close only the topmost open overlay. On close, focus SHALL return to the element that opened it. Every overlay SHALL be openable and usable from the keyboard alone, and each component's stories SHALL check this with interaction tests.

#### Scenario: Focus stays in a dialog
- **WHEN** a Dialog with an input, Cancel and Save is open and Tab is pressed repeatedly
- **THEN** focus moves between those three only and never reaches the page behind

#### Scenario: Escape closes one layer
- **WHEN** a DropdownMenu is open inside an open Dialog and Escape is pressed
- **THEN** the menu closes and the Dialog stays open; a second Escape closes the Dialog and focus returns to the button that opened it

#### Scenario: A menu inside a scrolling pane
- **WHEN** a DropdownMenu opens from a button inside a container with `overflow: hidden`
- **THEN** the whole menu is visible above the page, not clipped by the container

#### Scenario: A menu inside a dialog is on top
- **WHEN** a DropdownMenu is opened from a button inside an open Dialog
- **THEN** each menu item is the topmost element at its own position, above the dialog and its backdrop, and can be clicked

#### Scenario: Suggestions inside a dialog
- **WHEN** a field with `useSuggestions` inside an open Dialog has its SuggestionList open, and Escape is pressed
- **THEN** each choice was the topmost element at its own position; the list closes, the Dialog stays open, and focus is still in the field

### Requirement: Table tools
The package SHALL export three hooks for tables built with Table's parts, each returning parts the app places itself, and a `SelectionSum` component:
- **`useColumnWidths({ storageKey, usual, names, fill })`:** returns `tableProps` (a `ref` and a fixed-layout `style`), a `colgroup`, and `edge(i)`, a `vertical` ResizeHandle for column `i`'s TableHead `aside`, centred on the edge at the head's left so it can be grabbed from either side of the line. `edge(0)` is `null`. A TableHead with an `aside` SHALL keep its overflow visible, whatever the app's own CSS says, so the edge isn't clipped; its label truncates instead. Each column other than the fill column SHALL have its own width in pixels, from `usual` or what was kept. The fill column (`fill`, by default the first of the widest in `usual`) SHALL take the rest of the table's width. The table SHALL be as wide as its container and no narrower than the other columns plus the larger of 64px and half the fill column's usual width; narrower than that, it overflows so its container can scroll sideways. Each non-fill column SHALL have exactly one edge that sizes it: an edge left of the fill column sizes the column on its left, and an edge right of the fill column sizes the column on its right, which grows as the edge moves left. Moving an edge SHALL change only the column it sizes, by the distance the pointer moves, and the fill column takes up the difference. An edge SHALL be named "Width of <name>" from `names` for the column it sizes. A column SHALL go no narrower than 28px and no wider than 1200px, except that a column already outside those limits starts from its own width, so pressing on its edge doesn't change it. Arrow keys move an edge 8px (Shift × 4). Enter or a double-click on an edge SHALL restore `usual`. Widths SHALL be kept in local storage under `storageKey` when a drag or key ends, and read back when the hook mounts. A stored value of the wrong length, or one that can't be read, SHALL be ignored.
- **`useRowDrag(onMove)`:** returns `rowProps(i)` for each TableRow and `handle(i, label)` for row `i`, a button with a grip icon in `muted-foreground`, named "Move <label>". When a row is dragged by its handle and let go over another row, `onMove(from, to)` SHALL be called. While it's dragged, its cells SHALL be at 45% opacity, and the row it would land on SHALL show a 2px `ring` line on the side it lands on. While dragging, the whole page SHALL show the grabbing cursor and select no text. ArrowUp and ArrowDown on a focused handle SHALL call `onMove(i, i - 1)` or `onMove(i, i + 1)`, except past the first or last row, and focus SHALL move to the handle at the row's new place.
- **`useSelectionSum(container, { figures, also })`:** returns `{ cents, count }` when two or more figures are chosen inside `container`, otherwise `null`. Figures are the cells matching `figures`, by default `td[data-numeric]`; TableCell `numeric` SHALL set `data-numeric`. ⌘-click (Ctrl-click) on a figure SHALL choose it or let it go. Shift-click SHALL choose the run down the column from the last figure chosen. A click without either, or Escape, SHALL let all go. Elements matching `also` SHALL count as chosen, so an app can add its own selection. A figure's value is read from its text, or its input's value: grouping commas and `$` are ignored, and a leading minus or parentheses mean a negative. Text and percentages are not figures. A chosen cell SHALL carry `data-sum` and show the `accent` wash.
- **`SelectionSum`:** takes `sum` (from `useSelectionSum`) and `format(cents)` (default: two decimals with en-US grouping). It renders nothing when `sum` is `null`. Otherwise it renders a `role="status"`, `aria-live="polite"` box fixed 16px from the lower left on `card`, with a `border` and the overlay shadow, reading "SUM", the formatted total and "<count> figures".

#### Scenario: Column widths
- **WHEN** a 600px-wide table has `useColumnWidths({ storageKey: "k", usual: [80, 220, 100, 120], names })` (Name, the widest, fills) and Code's edge is moved 40px wider with the arrow keys
- **THEN** Code is 120px, Percent and Flat amount are unchanged, Name is 40px narrower, and local storage `k` holds the new widths after the last key

#### Scenario: Narrower with the pointer
- **WHEN** in that table the edge between Percent and Flat amount is dragged 30px to the left
- **THEN** Flat amount is 30px wider, Code and Percent are unchanged, and Name is 30px narrower

#### Scenario: Wider than the window
- **WHEN** Code is made 400px wider in that table
- **THEN** no other non-fill column changes, Name stays at least 110px, and the table becomes wider than 600px

#### Scenario: Either side of the line
- **WHEN** the pointer is pressed 4px to the right of the line between Code and Name, and moved
- **THEN** Code's width follows it

#### Scenario: Already outside the limits
- **WHEN** a kept width is 20px and its edge is pressed and let go without moving
- **THEN** the column is still 20px

#### Scenario: Widths kept
- **WHEN** the same table is mounted again
- **THEN** its columns have the widths from local storage `k`; after Enter on a handle they are back to `usual`

#### Scenario: A row moved from the keyboard
- **WHEN** the handle of row 2 of 4 is focused and ArrowDown is pressed
- **THEN** `onMove(2, 3)` is called once, and focus is on the handle of the row now at index 3

#### Scenario: A row dragged
- **WHEN** row 0's handle is dragged and let go over row 2
- **THEN** `onMove(0, 2)` is called once; during the drag row 0's cells are at 45% opacity and row 2 has a `ring` line on its bottom edge

#### Scenario: Adding up figures
- **WHEN** ⌘-click chooses two figure cells showing "1,200.00" and "(300.00)" in a table inside `container`
- **THEN** `SelectionSum` shows "900.00" and "2 figures", each chosen cell has `data-sum` and the `accent` wash, and Escape clears them and hides the box

#### Scenario: Not a figure
- **WHEN** ⌘-click is on a numeric cell showing "22%" and one showing "1,000.00"
- **THEN** only one figure is chosen, so the sum is `null` and nothing is shown

### Requirement: Suggestions
The package SHALL export `useSuggestions({ items, open, onPick })` and `SuggestionList`, for choices offered under a field the app owns as its text is typed. An item has `label`, and optionally `value` (shown first in `font.mono` at `size.text.sm`: a line number, say), `detail` (under the label, `size.text.xs`, `muted-foreground`), `named` (the value in the reading face at weight 600, on a line of its own) and `disabled`.
- `inputProps` SHALL give the field `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded` (true while the list shows), `aria-controls` (the list) and `aria-activedescendant` (the highlighted choice, if any).
- `onKeyDown(e)` SHALL handle ArrowDown and ArrowUp (highlight the next or previous choice, wrapping, starting from the first or last), Enter while a choice is highlighted (call `onPick` with it and its index), and Escape while the list shows (close it). It SHALL return whether it handled the key, and leave every other key to the app. Nothing SHALL be highlighted until an arrow key is pressed or the pointer rests on a choice.
- `SuggestionList` SHALL render while `open` and there are items: a `listbox` of `option`s in a non-modal Popover anchored under the field, 2px below it, flipping above when there's no room below, at least as wide as the field and 280px, at most 460px wide and 320px tall, scrolling. It's on `popover` with a `border`, `shadow.popover` and the panel radius. The highlighted choice SHALL be `accent` with `accent-foreground`. A click on a choice SHALL pick it without moving focus from the field.

#### Scenario: Typing and choosing from the keyboard
- **WHEN** a field with suggestions has "1" typed and three choices show, and ArrowDown is pressed twice and then Enter
- **THEN** after the first ArrowDown the field's `aria-activedescendant` is the first option's id and it is `aria-selected`; Enter calls `onPick` with the second choice; focus stays in the field throughout

#### Scenario: Enter keeps the text
- **WHEN** choices show and Enter is pressed without an arrow key
- **THEN** `onKeyDown` returns false, so the app's own Enter runs, and `onPick` is not called

#### Scenario: Picking with the pointer
- **WHEN** a choice is clicked
- **THEN** `onPick` is called with it, and the field never lost focus (no blur event)

#### Scenario: Near the bottom of the window
- **WHEN** the field is 60px above the bottom of the window and the list is taller than that
- **THEN** the list opens above the field, wholly inside the window

### Requirement: EditableCell
The package SHALL export `EditableCell`, an input with a spreadsheet's behaviour for a table's cells and fields like them, and `navigate(from, key)`.
- **States:** an EditableCell is *chosen* when it has focus and *open* when it's being edited. It SHALL carry `data-cell` and `data-nav`, plus `data-editing` while open, `data-formula` while it holds a formula, and `data-untouched` while nothing has been typed since it was chosen. Code outside SHALL be able to rely on these attributes.
- **Look:** at rest, like the table around it, 27px tall. Hovered, a 1px `border-strong` inset ring. Chosen, a 2px `primary` inset ring, transparent. Open, on `card` with a 2px `primary` ring and a 3px halo of `primary` at 30%. Holding a formula and not open, a 7% `primary` tint with a 5px `primary` corner. Marked `data-range` by the app, a 22% `primary` wash and a 55% hairline. `numeric` right-aligns it in `font.mono` at 12px with tabular figures. `bare` gives none of this look: the page around it draws it.
- **Choosing and opening:** landing on it SHALL select its text, and typing SHALL replace it and open it. Enter or a double-click SHALL open it, a formula cell showing its formula with the caret at the end.
- **Closing:** while open, Enter SHALL call `onCommit` with the text if it changed, close it, and, inside a table, choose the cell below (Shift+Enter, above). Escape SHALL close it and put back what it held. Losing focus any other way SHALL keep the change.
- **Moving:** while chosen, an arrow key SHALL call `onArrow(from, key)` if given, else `navigate`. `navigate` SHALL move among the `[data-nav]` elements in the nearest `[data-nav-scope]`, or else the table: left and right along the row, up and down to the nearest element in the next row with one, and return whether it used the key. While open, arrows SHALL move the caret.
- **Formulas:** with `formula`, it SHALL show `value` and open as `formula`. Copying while chosen SHALL put the formula on the clipboard. ⌘⇧C (Ctrl+Shift+C) SHALL copy the value (`exact` if given). A right-click while chosen SHALL offer Copy value and Copy formula.
- **Pasting** onto it while chosen SHALL call `onCommit` with the first field of the pasted text, if it differs.
- **Suggestions:** with `suggest(text)`, it SHALL offer choices through `useSuggestions` while open, or as soon as it's clicked with `suggestAtOnce`. Picking one SHALL call the choice's `onPick` and close it.
- Its accessible name is `label`, with ", formula …" added while it holds one.

#### Scenario: Typing replaces
- **WHEN** a chosen EditableCell holding "Line Producer" receives the keys "Grip" and then Enter
- **THEN** it was open from the first key, `onCommit("Grip")` is called once, it's no longer open, and the cell below it in the table is chosen

#### Scenario: Escape puts back
- **WHEN** an open EditableCell holding "1,200.00" has "9" typed and then Escape
- **THEN** it shows "1,200.00", `onCommit` isn't called, it's still chosen, and `data-editing` is gone

#### Scenario: Arrows in and out
- **WHEN** an EditableCell in the second column of a row is chosen and ArrowRight is pressed, then Enter, then ArrowLeft
- **THEN** the third column's cell is chosen; once open, ArrowLeft moves the caret within it and the cell stays chosen

#### Scenario: A formula
- **WHEN** an EditableCell with `value` "1,800.00" and `formula` "=1200*1.5" is chosen, copied, then opened
- **THEN** the clipboard holds "=1200*1.5", and once open it shows "=1200*1.5" with `data-formula` and `data-editing`

#### Scenario: Pasting onto a chosen cell
- **WHEN** "4\t5\n" is pasted onto a chosen EditableCell holding "2"
- **THEN** `onCommit("4")` is called once and the cell isn't open

#### Scenario: An app's own moves
- **WHEN** an EditableCell has `onArrow` returning true, and ArrowUp is pressed while it's chosen
- **THEN** `onArrow` is called with the cell and "ArrowUp", and `navigate` isn't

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

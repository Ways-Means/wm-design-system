## MODIFIED Requirements

### Requirement: Components use only the tokens
Every colour, radius, shadow, control height, layer and duration in a component SHALL come from a utility or variable that resolves to a `--wm-*` variable. Components SHALL NOT contain literal colours (hex, `rgb`, `hsl`, `oklch`), Tailwind's default palette (`bg-blue-500`, `text-neutral-400`, …), variables other than `--wm-*` and Tailwind theme variables, or `dark:` variants. The one exception is the measurements Radix sets on an overlay (`--radix-*`: available height, trigger width, transform origin), which size and place it but never colour it. Appearance and theme SHALL come only from the variables, so a component follows `data-theme`, `data-wm-theme` and the dev dials with no re-render.

#### Scenario: Switching theme
- **WHEN** a page with a `primary` Button switches from `data-wm-theme="means"` to `"site"`
- **THEN** the button's background changes from The Means' blue to `#ff5f1f` with no change to the component

#### Scenario: A literal colour sneaks in
- **WHEN** a component's source or built output contains `#0071e3`, `bg-blue-600` or `dark:bg-muted`
- **THEN** `npm test` fails naming the component

#### Scenario: A menu sized by Radix
- **WHEN** a DropdownMenu's content uses `max-h-(--radix-dropdown-menu-content-available-height)`
- **THEN** the rules tests pass, and they fail for `bg-(--brand-blue)` or any other variable that is neither `--wm-*` nor `--radix-*`

### Requirement: Components in this version
The package SHALL contain:
- **Button:** `variant` `default` (quiet fill, `secondary` → `secondary-hover` on hover), `primary`, `destructive`, `ghost` and `link`. `size` `md` (`control.md`), `sm` (`control.sm`), `xs` (`control.xs`), `icon` and `icon-sm`. Supports `asChild`.
- **Badge:** `tone` `neutral`, `warn`, `good`, `destructive` and `accent`, or `category` set to a cost category (that category's `bg`/`fg` roles).
- **Input** and **NativeSelect:** bordered with `border-strong`, `card` background and `control.md` height, with an invalid state from `aria-invalid`.
- **Checkbox** (Radix), **Label**, **Separator** and **Kbd**.
- **Field:** a label, one control, an optional hint and an optional error. The control is described by the hint and error.
- **Text:** `variant` `body`, `hint` (11px, `muted-foreground`) and `label`.
- **Num:** right-aligned tabular figures in `font.mono`, with `tone` `over` (`destructive`) or `under` (`good`). It renders the value it is given and SHALL NOT format or compute numbers.
- **Dialog:** a modal window on `color.popover` with `shadow.dialog`, over a `color.overlay` backdrop. A header with a title and an optional hint, a body, and a footer whose buttons sit at the end with the primary action last. `size` `sm`, `md` (default) and `lg`.
- **AlertDialog:** a modal confirm for destructive or irreversible actions: a title, a sentence saying what will happen, a Cancel button and an action button (`destructive` by default, `primary` when the action is not destructive). Clicking the backdrop SHALL NOT close it.
- **DropdownMenu** (opened from a trigger) and **ContextMenu** (opened by right click or the context-menu key): items, `destructive` items, separators, labels, checkbox and radio items, a shortcut shown as Kbd, and submenus. On `color.popover` with `shadow.popover`.
- **Popover:** non-modal floating content anchored to a trigger.
- **Tooltip:** a short label shown on hover and on keyboard focus after a delay, never holding interactive content.
- **Command:** a list filtered by typing, with groups, an empty state and keyboard selection.
- **Combobox:** picks one value from a long list: a trigger showing the current value, opening a Popover that holds a Command. Typed over its options' value type.
- **Menubar:** a horizontal bar of menus with the same item kinds as DropdownMenu, moving between menus with the arrow keys.

#### Scenario: The quiet default button
- **WHEN** `<Button>Save draft</Button>` is rendered in means light
- **THEN** its background is `var(--wm-secondary)`, and on hover `var(--wm-secondary-hover)`

#### Scenario: A destructive confirm
- **WHEN** an AlertDialog asking "Delete this budget for everyone?" is open and the backdrop is clicked
- **THEN** it stays open; only Cancel, Escape or the action close it

#### Scenario: A figure over budget
- **WHEN** `<Num tone="over">12,500.00</Num>` is rendered
- **THEN** the text is `12,500.00`, in the mono face with tabular figures, coloured `var(--wm-destructive)`

## ADDED Requirements

### Requirement: Overlay behaviour
Every overlay component SHALL render in a portal at the end of the document, so no ancestor's overflow or stacking clips it. Menus, popovers, tooltips and comboboxes SHALL stack on `z.popover` and dialogs on `z.modal`. When an overlay opens, focus SHALL move into it; a modal SHALL keep focus inside itself, set `aria-modal`, and stop the page behind it from scrolling. Escape SHALL close only the topmost open overlay. On close, focus SHALL return to the element that opened it. Every overlay SHALL be openable and usable from the keyboard alone, and each component's stories SHALL check this with interaction tests.

#### Scenario: Focus stays in a dialog
- **WHEN** a Dialog with an input, Cancel and Save is open and Tab is pressed repeatedly
- **THEN** focus moves between those three only and never reaches the page behind

#### Scenario: Escape closes one layer
- **WHEN** a DropdownMenu is open inside an open Dialog and Escape is pressed
- **THEN** the menu closes and the Dialog stays open; a second Escape closes the Dialog and focus returns to the button that opened it

#### Scenario: A menu inside a scrolling pane
- **WHEN** a DropdownMenu opens from a button inside a container with `overflow: hidden`
- **THEN** the whole menu is visible above the page, not clipped by the container

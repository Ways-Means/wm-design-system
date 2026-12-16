# figma Specification

## Purpose

The Figma file that carries the tokens as variables and documentation pages, and how it is kept in step with the source.

## Requirements

### Requirement: The file
The tokens SHALL be published to the Figma file "Ways & Means Design System" (https://www.figma.com/design/b7iGYLKt8osuuMeRIVizvM, file key `b7iGYLKt8osuuMeRIVizvM`), currently in a personal Figma team rather than a Ways & Means one.

#### Scenario: Finding the file
- **WHEN** someone needs the design-side tokens
- **THEN** the link above opens the file

### Requirement: Pushed from tokens.json only
Figma variables and documentation SHALL be created and updated only from `packages/tokens/dist/tokens.json`, through the Figma MCP. Edits made in Figma SHALL NOT be treated as source until they are pulled into `packages/tokens/src` (see change-intake), and Figma SHALL be pulled before it is pushed so such edits are not overwritten.

#### Scenario: After a token change
- **WHEN** primitives, roles, themes or values change and the tests pass
- **THEN** Figma is updated from the new `tokens.json`

### Requirement: Variable collections
The file SHALL have a `Primitives` collection (one mode, `Value`; variables hidden from publishing and from pickers, except `space/*`, which are published so files using the library, such as an app's own design file, can bind padding and gaps) and one collection per theme named after it (`Means` with Light and Dark, `Board` with Dark, `Site` with Light), each holding every role except shadows. Variable names SHALL be token paths with `/` (`color/primary`); roles SHALL alias the primitive they alias in `tokens.json`, or hold the raw value; every variable SHALL have WEB code syntax `var(<css variable>)`. Scopes SHALL be set and never all scopes: fills for backgrounds, text and shape fill for foregrounds and `-ink`/`fg`, fills and stroke for event colours, stroke for border, input and ring, corner radius for radii, width and height for control heights, font size for the `text/*` roles, gap (which covers padding) for `space/*`, none for the other primitives, line heights, font stacks, letter spacing (`size/tracking/*` and the `tracking/*` roles, in percent, kept for reference because Figma binds letter spacing in pixels), layers and motion.

#### Scenario: Site primary in Figma
- **WHEN** `color/primary` in the Site collection is inspected
- **THEN** it aliases `palette/brand/orange` (`#ff5f1f`) and its code syntax is `var(--wm-primary)`

#### Scenario: Counts
- **WHEN** the variables are counted
- **THEN** Primitives has as many variables as `tokens.json` has primitives, and each theme collection has as many as its non-shadow roles, with a value in every mode

#### Scenario: Spacing in a file using the library
- **WHEN** a frame in another file that uses the library sets its padding
- **THEN** it can bind `space/12` from the library, and no other primitive is offered

### Requirement: Shadows and fonts
Shadows SHALL be effect styles `Means/Light|Dark/Panel|Raised|Popover|Dialog` with the CSS values. Font stacks SHALL be string variables kept for reference, not bound to text.

#### Scenario: Panel shadow
- **WHEN** the `Means/Light/Panel` effect style is read
- **THEN** it has two drop shadows matching `--wm-shadow-panel` in The Means' light appearance

#### Scenario: Dialog shadow
- **WHEN** the `Means/Dark/Dialog` effect style is read
- **THEN** it matches `--wm-shadow-dialog` in The Means' dark appearance

### Requirement: Documentation pages
The file SHALL have the pages Cover, Token mapping, Colour (role swatches per theme appearance, the brand palette with its inks, cost categories), Stage colours, Type (sizes bound to their variables), Space/radius/shadow and Changelog. Swatches and samples SHALL be bound to variables, with each theme column set to its collection's mode. The Changelog SHALL get an entry for each change pushed.

#### Scenario: Colour page columns
- **WHEN** the Colour page is opened
- **THEN** it shows Means Light, Means Dark, Board Dark and Site Light, each bound to its own collection

### Requirement: Text styles
The file SHALL have text styles for each type size role, with the font size bound to that role's variable. A style's size is named after its role: `Caption` (`text/caption`), `Small` (`text/small`), `Body` (`text/base`), `Subtitle`, `Title`, `Heading`, `Page title` and `Display`. Below, `<size>` is one of those names:
- `Sans/<size>/Regular`, `Sans/<size>/Medium` and `Sans/<size>/Semibold` in Inter;
- `Mono/<size>/Regular` and `Mono/<size>/Medium` in JetBrains Mono;
- `Sans/Caption/Bold`, for the selection sum's label, with `tracking/caps`'s letter spacing (6%, set in percent, not bound);
- `Sans/Title/Bold`, for the selection sum's total (a `<strong>`);
- `Sans/Caption/Semibold/Tracked`, for a heading row's cells, with `tracking/caps`'s letter spacing (6%);
- `Sans/Small/Semibold/Caps`, for PanelTitle: uppercase, with `tracking/caps`'s letter spacing (6%).

These are the weights the components use, so a component's text never overrides its style's weight. The line height SHALL be the `size.leading.normal` value as a percentage (140%), the body line height the components inherit. Where a component sets its own line height, it SHALL have its own style:
- `Sans/Body/Medium/None` at 100%, for Label's `leading-none`;
- `Sans/Title/Semibold/Tight` and `Sans/Page title/Semibold/Tight` at 125%, for the Dialog, AlertDialog and Page titles' `leading-tight`. When a type size or leading value changes, the text styles SHALL be updated in the same push as the variables.

#### Scenario: Base size
- **WHEN** the `Sans/Body/Regular` text style is read
- **THEN** it is Inter Regular, its font size is bound to `text/base` (13px), and its line height is 140%

#### Scenario: Mono figures
- **WHEN** the `Mono/Small/Regular` text style is read
- **THEN** it is JetBrains Mono with its font size bound to `text/small` (12px)

#### Scenario: A caption style
- **WHEN** the `Sans/Caption/Regular` text style is read
- **THEN** its font size is bound to `text/caption` (11px)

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

### Requirement: Component pages
The file SHALL have one page per component family:
- Buttons & toggles
- Form controls
- Content
- Feedback
- Overlays
- Menus
- Table & cells
- Layout

Together they SHALL hold a component for every component in `variants.json` not marked `"figma": "none"`, named as in the manifest. It SHALL be a component set when it has variant properties, and a single component when it has none. A component set:
- **Variant properties:** SHALL include each manifest prop, with the same name and values. A prop whose default is `null` (not set) SHALL also have the value `none`, or `unset` when `none` is already one of its values (TableHead's `sort`). It MAY also have:
  - `state` (some of `default`, `hover`, `focus`, `disabled`, `invalid` where the code styles `aria-invalid`, and a component's own states named as the code names them: EditableCell's `editing`, `formula` and `range`);
  - properties for states the component's Radix primitive sets (`checked`, `pressed`, `active`, `open`, `selected`), or that its look follows (Card's `checked` when it holds a chosen control);
  - for a part whose look comes from its parent through context (TabsTrigger from TabsList, ToggleGroupItem from ToggleGroup), the parent's manifest props.

  It SHALL have no other variant properties.
- **Layout:** SHALL use auto layout.
- **Values:** every fill, stroke, corner radius, gap, padding and control height SHALL be bound to a variable from the file, and every text SHALL use one of the text styles. The raw values allowed are the text styles' line heights, and spacing the code takes from Tailwind's own scale where no token matches (NativeSelect's `pr-7` and `pr-5`, the inset menu rows' `pl-7`, the dialogs' `px-5`, PageBody's `pb-8`), and arbitrary values the code itself sets (EditableCell's 27px height and 5px corners, and its `color-mix()` tints of primary, drawn as primary at the same strength by layer opacity), and sizes from Tailwind's scale with no token (ResizeHandle's 12px hit area and its 44px by 4px grip, Kbd's and Badge's 20px height). The bindings check SHALL list each of these.
- **Appearances:** SHALL show Light and Dark by setting the Means collection's mode on a frame, not by drawing the component twice.
- **Compound components** (Dialog, AlertDialog, the menus, Command, Combobox, Table, Panel, Page, Card, Field, Toolbar): each SHALL also have a composed example built from instances of its parts.
- **Looks:** each SHALL match its Storybook story in both appearances.

#### Scenario: Button's properties
- **WHEN** the Button component set's variant properties are read
- **THEN** `variant` has exactly `default`, `primary`, `destructive`, `ghost` and `link`, `size` has exactly `md`, `sm`, `xs`, `icon` and `icon-sm`, and the only other property is `state`

#### Scenario: Bound, not raw
- **WHEN** the primary Button's fill is inspected
- **THEN** it is bound to `color/primary`, its height to `control/md` and its text uses `Sans/base/Medium`

#### Scenario: Dark
- **WHEN** a frame holding the Badge set has the Means mode set to Dark
- **THEN** each tone shows its Dark values with no second drawing

#### Scenario: A composed Dialog
- **WHEN** the Overlays page is opened
- **THEN** it has a Dialog example built from instances of its header, body, footer and Button

### Requirement: Published library
The design system file SHALL be published as a library, and a push to it SHALL end with publishing it (Assets → Publish), since the Plugin API can't publish. Apps SHALL design their screens in their own Figma files that use the library. The design system file SHALL hold no app's screens, and this repository SHALL record nothing about them.

#### Scenario: A library update
- **WHEN** a Button variant changes in the design system file and the library is published
- **THEN** a file that uses the library offers the update, and accepting it changes its Button instances

#### Scenario: No app screens
- **WHEN** the design system file's pages are listed
- **THEN** they are the Cover, the token pages, Icons, the component pages and the Changelog, and none shows an app's screen

### Requirement: Variants kept in step with the code
On each `@ways-means/ui` release, the component sets' properties SHALL be read through the Figma MCP (`scripts/figma-read-variants.js`, once per component page) and compared with that release's `variants.json` (`scripts/compare-figma-variants.mjs`):
- a component missing on either side;
- a prop missing on either side;
- a value that differs, apart from the `none` (or `unset`) value a prop with no default has in Figma.

Each difference SHALL be fixed before that release's Changelog line is written, in Figma, or in the code through a change. The Changelog line SHALL say "Variants match ui <version>".

#### Scenario: A new variant released
- **WHEN** ui adds Button `size` `lg` and is released
- **THEN** the comparison reports Button `size` missing `lg` in Figma, and the Changelog line for that release is written only after the set has an `lg` variant

### Requirement: Badge's runtime colour drawn as an example
The Content page SHALL show an example of Badge's `tint` beside its component set, in Light and Dark: instances of Badge with a sample hue at 16% behind text in `foreground`. It is not a variant, since `tint` is a value, not a variant property. Its fill has no variable to bind to, because the colour is set at runtime, so the bindings check SHALL list it as an allowed raw value, with that reason. The Content page's Badge note SHALL say the colour comes from the app at runtime. No variable SHALL be pushed for `--wm-tint`.

#### Scenario: The bindings check
- **WHEN** the bindings check runs over the Content page
- **THEN** the tint example's fills are reported as allowed raw values, and no fill in the Badge component set is raw

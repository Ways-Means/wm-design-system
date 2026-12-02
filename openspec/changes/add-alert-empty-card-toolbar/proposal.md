# Proposal

## Why

Phase E of the-means#3 continues with the pieces that say something about a place or hold its tools. The Means builds them from global classes:

- **`.message`** (67 uses: 35 `error`, 14 `info`, 13 `warning`, the rest built from a `kind`): a band across a panel or window with a sentence and up to three buttons. Tone is a wash (`accent`, `warn-wash`, `destructive-wash`). Its buttons are restyled to a transparent, `currentColor`-bordered look by descendant rules. Most set `role="alert"` or `role="status"` by hand, and some set neither.
- **`.empty`** (17) and **`.page-none`** (4): a muted sentence where a list or page has nothing yet, often in a table cell spanning the row ("No purchase orders yet…").
- **A chosen card**: the new budget's template choice (`.choice` / `.choice.on`) and the clash picker (`.clash-pick` / `.chosen`) are labels wrapping a RadioGroupItem, with the chosen one outlined and washed by a class the app sets from its own state.
- **`.page-tools`**: the Title page and Bid letter toolbars (`role="toolbar"`), with groups of `aria-pressed` buttons (B/I/U, alignment, edges, A−/A+). The groups already look like the segmented pill. They have no roving focus, so each of about twenty buttons is its own Tab stop.

The-means#3 also named `.bar`, `.controls` and `.actions` for Toolbar. They are not toolbars: `.actions` is a row of buttons (36 uses) and `.controls` a row of filters with selects and inputs (12). An ARIA toolbar takes the arrow keys, which a select or a text input needs. They stay layout, written with utilities in The Means or folded into the PageShell pattern later, and are not part of this change.

## What Changes

- **Alert, AlertTitle, AlertDescription and AlertActions:**
  - `tone`: `info` (`accent` / `accent-foreground`), `warn` (`warn-wash` / `warn`), `destructive` (`destructive-wash` / `destructive`) and `neutral` (`secondary` / `foreground`).
  - `variant`: `band` (default), edge to edge with a `border` rule under it, as a message across a panel is today; or `inset`, with `radius.md` and no rule, for a message inside a window or dialog.
  - It sets its role from its tone: `destructive` and `warn` are `role="alert"`, `info` and `neutral` are `role="status"`. An app can override it (a warning that's only a note can be `status`).
  - AlertActions holds ordinary Buttons at the end of the line. A `default` Button inside an Alert takes the Alert's colour with a `currentColor` edge and no fill, so it reads on every wash; a `primary` Button keeps its own look.
  - The description wraps; the actions drop below it when the line is too narrow.
- **Empty:** a muted sentence for "nothing here yet": `muted-foreground`, body size, 12px padding. It renders a `p`, or with `asChild` its child (a `td` spanning a table's row). It can hold a link-style Button for the way out ("Add one with New contact").
- **Card, CardHeader, CardTitle, CardDescription, CardContent and CardFooter:** a surface on `card` with a `border` edge and `radius.lg`.
  - Card supports `asChild`, so it can be a `label`.
  - **A Card that holds a checked RadioGroupItem or Checkbox shows itself chosen:** its edge turns `ring` and its background `accent`. The chosen look follows the control, so the app sets no class and the two can't disagree.
- **Toolbar, ToolbarButton, ToolbarToggleGroup, ToolbarToggleItem, ToolbarSeparator**, on Radix:
  - The toolbar is one Tab stop. The left and right arrow keys move through every button and toggle in it, across groups; Home and End go to the first and last.
  - It is named with `aria-label`.
  - ToolbarButton takes Button's `variant` and `size`. ToolbarToggleGroup takes ToggleGroup's `type`, `variant` and `size`; its default `variant` is `segmented`, the look the page tools have today. Inside a Toolbar a group is a `group`, not a nested `toolbar` or `radiogroup`, and its items report `aria-pressed`, or `aria-checked` for `type="single"`.
  - Icon-only ToolbarButtons require `aria-label` in their type, as Button does. Any tool named by `aria-label` (an icon, or a symbol such as "B") shows that name in a Tooltip.
  - The bar's own look: `card` with a `border` edge and `radius.panel`, as the page tools have today, items `gap-3` apart, wrapping on a narrow window.
- **Tabs fix:** a closed TabsContent stays hidden even when the app gives it a `display` class (`flex`, `grid`). The Means adds `data-[state=inactive]:hidden` to each panel today (#38); the library does it instead.
- **Storybook:** a page for each, with play tests (see the spec).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `components`: Alert, Empty, Card and Toolbar join the components in this version; Tabs' closed panels stay hidden whatever their display; "Accessible by default" adds the Alert's role and the Toolbar's keyboard model.

## Impact

- **Consumers:**
  - **The Means**, in its own PRs against `staging`:
    - `.message` → Alert; `.empty` and `.page-none` → Empty; `.choice` and `.clash-pick` → Card; `.page-tools` → Toolbar, with Tooltips on the editor buttons that lack them.
    - The legacy CSS for each is removed with it, and the raw-button count drops (the page tools are about twenty buttons, the messages' buttons about seventy).
    - The `data-[state=inactive]:hidden` classes from #38 can go once it pins this version.
  - **Storybook:** four new component pages and a story for the Tabs fix.
  - **Figma, statusboard and ways-means.co:** none.
- **Visible values:** no tokens change. In The Means:
  - Alert buttons are Button `size="sm"` (22px) instead of the message's 2px × 8px padding; about the same height.
  - The chosen template card's edge is `ring` (today 1px `accent-fill` plus a 1px shadow) on the same wash.
  - The page tools' bar keeps its look, a little smaller: a toggle group is the segmented track at `md`, items 22px (`control.sm`) in a 26px track, where today they are 26px in a 30px one. Plain buttons in the bar are `control.md` (28px).
  - Messages that set no role get one from their tone.
- **Version:** `@ways-means/ui` goes from 0.5.1 to 0.6.0, a minor bump for new components. `@ways-means/tokens` is unchanged.

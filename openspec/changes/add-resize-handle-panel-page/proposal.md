# Proposal

## Why

Phase E of the-means#3 ends with its patterns: PageShell, DialogForm, SplitPanel, and "one Grip and `useDragResize` for the drag handles". Looking at The Means as it is now:

- **Drag handles.** Five kinds, each with its own pointer code and CSS:
  - `.dock-grip`: the inner edge of each dock of side panels (Fringes, Rates, Globals, Scenarios), in `Docks.tsx`
  - `.resize-grip`: the bar under a stacked window that sets its height, in `BudgetView`
  - `.col-divider`: the line between columns of windows, sharing the width, in `BudgetView`
  - `.col-grip`: a column's right edge in the budget's tables (`BudgetView`'s `Grip`) and in `Columns.tsx`'s tables

  All are `role="separator"`, but only `.resize-grip` and `.col-divider` can be reached and moved from the keyboard. The other two are mouse-only, and none reports its range. Each adds and removes a `resizing-*` class on `body` for the cursor. (The calendar's `.cal-grip` drags an event's start and end time; it changes data, not layout, and is not part of this.)
- **SplitPanel.** The panels in the docks share one chrome: a head with a ⠿ grip, an uppercase 12px title and a hide button, and a scrolling body (`.side-panel`, `.side-panel-head`, `.side-panel-body`). Where the docks go and how they're dragged between sides is The Means' own layout, used nowhere else.
- **PageShell.** `ListPage` gives vendors, contacts, people and access, past jobs and templates a page of their own: a sticky head with "‹ Budgets", a 20px title, a hint and actions, and a padded body (`.list-page*`). Closing on Escape and scrolling to the top are the app's.
- **DialogForm.** The dialogs that hold forms (New budget, Save as template, the calendar's) are already `Dialog` + `form` + `DialogBody` + `DialogFooter`. A wrapper would only move the `form` element; the Dialog page can show the recipe instead.

## What Changes

- **ResizeHandle:** a handle that sets one size, in the app's own units.
  - `orientation`: `vertical` (a line between things side by side; it sets a width, and the pointer moves it across) or `horizontal` (between things one above another; it sets a height).
  - `value`, `min`, `max`, and `onValueChange` while it moves, `onValueCommit` when it stops (the app keeps the size there).
  - `reverse`: the value grows as the pointer moves left or up (a dock on the right, a panel below).
  - `scale`: the app's units per pixel (default 1), for sizes kept as shares or weights.
  - `step` for the arrow keys (default 8 units; Shift × 4). Home and End go to `min` and `max`.
  - `defaultValue`: a double click or Enter puts it back.
  - `variant`: `line` (default; a 2px line that shows on hover, focus and drag, for dock edges, dividers and column edges) or `bar` (a 12px bar with a pill, for the edge under a window).
  - It is a focusable `separator` reporting `aria-valuenow`, `aria-valuemin` and `aria-valuemax`, and requires an `aria-label` in its type.
  - While it moves, the whole page shows the resize cursor and text isn't selected. The app sets no class.
- **useResizeDrag:** the pointer part of ResizeHandle on its own (`onDelta`, `onEnd`), exported for a handle that isn't a separator, such as a table's column edges driven by a shared width store.
- **Panel, PanelHeader, PanelTitle, PanelActions, PanelBody:** a titled region (`section`, named by its title) with a head and a scrolling body. PanelTitle is 12px, semibold, uppercase, tracked. PanelHeader takes an optional `grip` (shows ⠿ and the move cursor, for a panel that can be dragged); the dragging itself is the app's. PanelActions holds icon Buttons at the end of the head.
- **Page, PageHeader, PageHeading, PageTitle, PageDescription, PageActions, PageBody:** a page of its own inside the app.
  - PageHeader sticks to the top on `card` with a `border` rule under it, and wraps: a leading slot (for the app's back button), a PageHeading holding the title with the description under it, and the actions at the end.
  - PageTitle is an `h1` at `size.text.2xl`.
  - Page is a `main` named by its title.
  - Escape and scrolling stay in the app.
- **Dialog page:** a "Form in a dialog" story and section (the `form` inside DialogContent, wrapping DialogBody and DialogFooter, so Enter submits and the submit button is in the footer). No new component.
- **Storybook:** a page for each new component, with play tests (see the spec).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `components`: ResizeHandle, Panel and Page join the components in this version; "Accessible by default" adds the ResizeHandle's keyboard and value reporting.

## Impact

- **Consumers:**
  - **The Means**, in its own PRs against `staging`:
    - the four kinds of handle → ResizeHandle (or `useResizeDrag` for the column edges), each now moved from the keyboard, reporting its range, and putting the usual size back on Enter; the `body.resizing-*` classes go
    - the dock panels' chrome → Panel; the docks' layout and moving stay in `Docks.tsx`
    - `ListPage` → Page; its Escape and scroll stay in `ListPage`
    - the legacy CSS for each is removed with it
  - **Storybook:** three new component pages and a story on the Dialog page.
  - **Figma, statusboard and ways-means.co:** none.
- **Visible values:** no tokens change. In The Means:
  - The list pages' title goes from 20px to 22px (`size.text.2xl`); there is no 20px step.
  - The column edges and dock edges show a focus ring when tabbed to, which they couldn't be before.
  - The dock edge's line is `ring` on hover, as the divider's is today.
- **Version:** `@ways-means/ui` goes from 0.6.2 to 0.7.0, a minor bump for new components. `@ways-means/tokens` is unchanged.

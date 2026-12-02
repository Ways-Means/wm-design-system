# Tasks

## 1. Components

- [x] 1.1 Add `useResizeDrag` (primary button only, pointer capture, pixel delta from the start, end on up or cancel, `data-wm-resizing` on `<html>` while dragging) and the cursor and `user-select` rules for it in `styles.css`. Export it with its options type.
- [x] 1.2 Add ResizeHandle on it: `orientation`, `value`, `min`, `max`, `step` (Shift × 4), `scale`, `reverse`, `defaultValue` (double click and Enter), `onValueChange`, `onValueCommit`, `variant` (`line`, `bar`), a required `aria-label`. A focusable `separator` with `aria-valuenow`, `aria-valuemin`, `aria-valuemax`. Export it with its props type. Verify the type check and the rules tests.
- [x] 1.3 Add Panel, PanelHeader (with `grip`), PanelTitle (`asChild`), PanelActions and PanelBody. Panel is a `section` named by its title. Export them with their props types.
- [x] 1.4 Add Page, PageHeader, PageHeading, PageTitle, PageDescription, PageActions and PageBody. Page is a `main` named by its title; PageHeader sticks on `z.sticky`. Export them with their props types. Verify the type check and the rules tests.

## 2. Storybook

- [x] 2.1 Add story files and MDX pages for ResizeHandle, Panel and Page, covering use, writing and accessibility. The ResizeHandle page shows a dock edge, a divider between two columns (with `scale`), a window's height bar and a table's column edge, and lists the keys. The Panel page shows two docked panels with a handle between them. The Page page shows a list page with a back button, a description and actions.
- [x] 2.2 Add a "Form in a dialog" story and section to the Dialog page.
- [x] 2.3 Add play tests:
  - A ResizeHandle reports its value and range; the arrow keys step it, Shift steps four times as far, Home and End reach `min` and `max`, and Enter puts `defaultValue` back.
  - A pointer drag moves the value by its distance (30px down adds 30 to a height), the other way with `reverse`, by `scale` per pixel, and never past `max`; `onValueCommit` fires once at the end. A double click puts `defaultValue` back.
  - A focused handle shows a ring, and a table's column edges are each a Tab stop.
  - A Panel is a region named by its title.
  - A Page is a `main` named by its title, and its header stays at the top as the body scrolls.
  - Enter in the dialog form's field submits it.

  Verify that the story tests and the a11y checks pass in means light and dark.

## 3. Release

- [x] 3.1 Bump `packages/ui` to 0.7.0 and the README's install line.
  - Verify these pass: `openspec validate add-resize-handle-panel-page --strict`, `npm test`, the Storybook build and the story tests.
  - Open a pull request, with the user's go-ahead.
  - After the merge, confirm that 0.7.0 is published.

# Proposal

## Why

The Means builds every overlay by hand:
- 18 `role="dialog"` windows in 16 files, each copied from `PdfPreview` and each managing its own focus, Escape key and backdrop (39 `"Escape"` handlers in all)
- inline `.confirm` prompts for deletes
- a hand-positioned right-click menu (`useRowMenu`) and four `.line-menu` variants
- a browser menu bar drawn from the same data as the native Tauri menu

Backdrops already disagree (42% black behind the PDF preview, 28% behind the
order window), and none of them trap focus. This is phase D of
the-means#3: the overlay components in `@ways-means/ui`, so The Means can
replace its hand-built ones.

## What Changes

- **New components in `@ways-means/ui`**, shadcn on Radix, owned here and
  using only the tokens' roles like the first batch:
  - **Dialog:** a modal window with a header (title and an optional hint), a body and a footer (Cancel, then one primary action). Sizes `sm`, `md` and `lg`.
  - **AlertDialog:** a modal confirm for destructive or irreversible actions, with a destructive action button.
  - **DropdownMenu** (from a button) and **ContextMenu** (right click), with items, separators, labels, checkbox items, shortcuts (Kbd) and submenus.
  - **Popover** and **Tooltip**.
  - **Command** (a filterable list, on `cmdk`) and **Combobox** (a Popover holding a Command, for picking one value from a long list).
  - **Menubar**, for drawing an app menu bar in the browser.
- **Shared overlay behaviour**, provided by Radix and checked in stories:
  focus moves in on open, stays inside a modal, and returns to the trigger on
  close; Escape closes the topmost layer only; modals set `aria-modal` and
  lock page scroll; overlays render in a portal and stack on the `z.popover`
  and `z.modal` layers with `shadow.popover` and `shadow.dialog`.
- **New role `color.overlay`:** the backdrop behind a modal, from two new
  primitives `palette.scrim.light` (black at 30%) and `palette.scrim.dark`
  (black at 50%). It replaces the two greys The Means uses.
- **Storybook:** a page for each new component (props, variants, guidelines,
  accessibility), with interaction tests for opening by keyboard, focus
  trapping, Escape and focus return.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `components`: the overlay components join the list, with an overlay behaviour requirement.
- `tokens/roles`: `color.overlay` joins the additional colour roles.
- `tokens/source`: the scrim primitives join the primitive groups.

## Impact

- **Consumers:**
  - **The Means:** nothing changes until it moves its overlays over, in its own PRs against `staging` (PdfPreview first, then the other dialogs, destructive `.confirm` prompts as AlertDialog, then the menus and the browser MenuBar). Its 25 old variables keep their values. Cell's suggestion list and LineCombo stay as they are until phase G, though Combobox ships now.
  - **Storybook:** new component pages.
  - **Figma:** the new primitives and role are pushed as variables. Components in Figma are phase F.
  - **statusboard, ways-means.co:** none.
- **Visible values:** no existing value changes. `color.overlay` is new.
- **Versions:**
  - `@ways-means/tokens` 0.5.0 → 0.6.0 (minor: a new role).
  - `@ways-means/ui` 0.1.0 → 0.2.0 (minor: new components), with its tokens peer raised to `^0.6.0`.
- **Dependencies:** `cmdk` joins `@ways-means/ui`'s dependencies.

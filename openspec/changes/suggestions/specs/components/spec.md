## ADDED Requirements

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

## MODIFIED Requirements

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

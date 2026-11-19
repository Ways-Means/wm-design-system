## MODIFIED Requirements

### Requirement: Overlay behaviour
Every overlay component SHALL render in a portal at the end of the document, so no ancestor's overflow or stacking clips it. Menus, popovers, tooltips and comboboxes SHALL stack on `z.popover` and dialogs on `z.modal`, so an overlay opened inside a dialog draws above it. When an overlay opens, focus SHALL move into it; a modal SHALL keep focus inside itself, set `aria-modal`, and stop the page behind it from scrolling. Escape SHALL close only the topmost open overlay. On close, focus SHALL return to the element that opened it. Every overlay SHALL be openable and usable from the keyboard alone, and each component's stories SHALL check this with interaction tests.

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

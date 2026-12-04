## ADDED Requirements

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

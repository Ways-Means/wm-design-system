# Proposal

## Why

The Means' `Cell` (`web/src/Cell.tsx`) is the field people type into across the budget: about 65 of them, in a section's lines, the ledgers, Overages, the title page and the title bar. Its behaviour is a spreadsheet's:
- landing on a cell selects it, and typing replaces it
- Enter opens it, and Enter keeps a change and moves down
- Escape puts back what it held
- a formula shows its result and opens as the formula
- pasting onto a chosen cell replaces it

Since The Means #82 to #87, Cell draws itself only with the tokens, and its suggestions come from `useSuggestions` (0.16). What it does from the keyboard is still written only in the app, though, and tested by hand. The Means #86 was a regression in exactly that: other code couldn't tell an open Cell from a closed one.

In the package, the keyboard model would be written down as a spec, tested in Storybook, and documented. Its states (open, holding a formula, untouched) would be part of a published contract rather than a convention.

## What Changes

- **`EditableCell`:** an input with a spreadsheet's behaviour, typed and owned by the package.
  - **Look:** the token look Cell has now.
    - at rest, like the table around it
    - hovered: a 1px `border-strong` ring
    - chosen: a 2px `primary` ring
    - open for editing: on `card` with a 30% halo
    - holding a formula: a 7% `primary` tint and a 5px corner
    - in a range: a 22% `primary` wash with a 55% hairline
  - **Props:**
    - `numeric` for a figure
    - `bare` for a cell its page draws, as the title page does
  - **Keyboard and editing:**
    - selected vs open
    - typing replaces, Enter or a double-click opens
    - Enter keeps a change and moves down (Shift+Enter up) inside a table
    - Escape puts back what it held
    - leaving it any other way keeps the change
  - **Formulas** (`formula`, `exact`):
    - shows the value, opens as the formula
    - copying a chosen formula cell copies the formula
    - ⌘⇧C copies the value
    - a right-click menu offers Copy value and Copy formula
  - **Pasting** onto a chosen cell replaces it with the first field of what was pasted.
  - **Suggestions** through `useSuggestions` (`suggest`, `suggestAtOnce`).
  - **States on the element:** `data-cell`, `data-editing`, `data-formula` and `data-untouched` (nothing typed yet), documented for apps to read.
- **Moving between cells:** arrows on a chosen cell move to the next one, through `navigate(from, key)`. By default it uses every `[data-nav]` in the cell's table, or its nearest `[data-nav-scope]`. Left and right go along the row; up and down go to the nearest in the next row. An app can pass `onArrow` for its own moves, such as The Means stepping out to a section's row.
- **Storybook:** an EditableCell page, with a play test for each of the above and its docs.

## Capabilities

### Modified Capabilities

- `components`: a new requirement for EditableCell.

## Impact

- **Consumers:**
  - **The Means**, in its own PR:
    - `Cell` becomes a thin wrapper of `EditableCell`, so its 65 call sites don't change. It passes The Means' `navigate` as `onArrow`, and records each cell's `onCommit` for range selection, which today reaches into the input (`__commit`).
    - `attempt()` and `Refused` (turning a refused change into a message), range selection (`cellRange.ts`), formula evaluation and ⌘Z stay in the app.
    - #3's "stays in The Means" line changes to say Cell's field has moved and the budget's logic around it hasn't.
  - **Storybook:** a new page.
  - **Figma:** an EditableCell component with its states, pushed with the next release.
  - **statusboard and ways-means.co:** none.
- **Visible values:** none. EditableCell takes Cell's measured look as it is, and The Means' PR will measure its Cells before and after, as #82 to #87 did, and check the keyboard with real key presses.
- **Version:** `@ways-means/ui` 0.16.1 → 0.17.0, a minor bump for a new component. `@ways-means/tokens` is unchanged.

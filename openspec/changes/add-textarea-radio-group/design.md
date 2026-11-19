# Design

## Context

See proposal.md. Input's classes are `controlClasses` in `input.tsx`;
Checkbox shows how a Radix control takes a Field's wiring
(`useFieldControl`).

## Goals / Non-Goals

**Goals:** the two controls The Means needs, built like the others.

**Non-Goals:**
- An auto-growing textarea.
- A RadioGroup that renders its own labels from a list of options. The Means' radios carry extra controls inside their labels, such as the separate vendor's name field, so items stay composable.

## Decisions

**Textarea reuses `controlClasses`** and drops the fixed height for a
minimum one (`min-h-16`) with `py-1.5` and `resize-y`. One source for the
control look, so Input and Textarea can't drift.

**RadioGroup from shadcn, on Radix,** rewritten to the roles:
- the items have `border-strong` and `card`, and checked uses `primary`
- the focus ring is the same as the other controls
- `orientation` sets both the layout and the arrow keys

It takes `aria-invalid` and a Field's description like Checkbox.

**Labels are the app's.** An item is `<RadioGroupItem id=… />` with a
`<Label htmlFor=…>`, or both inside one `<Label>`. Radix makes the item a
`button` with `role="radio"`, so a wrapping `label` activates it.

## Risks / Trade-offs

- [A label wrapping an item and an input (the separate vendor's name) toggles the radio when the input is clicked] → Radix's item is a button; clicking an input inside the label focuses the input, and the label's activation goes to the first labelable descendant. In The Means, focusing the name field already chooses "separate", so either way it ends in the right state. The vendor window's QA checks it.

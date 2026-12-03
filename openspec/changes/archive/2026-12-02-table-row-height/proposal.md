# Proposal

## Why

`add-table` (ui 0.9.0) took Table's row height and head rule from the first table rule in The Means' `legacy.css`: 26px rows, a `border-strong` rule under the head. A later rule in the same file overrides it, and that's what The Means shows:

- rows are 28px (`th, td { height: 28px }`)
- the head's rule is `border` (`border-bottom-color: var(--rule)`)

Moving the first lists onto Table found it: the Vendors and Contacts rows went from 28px to 26px. The proposal promised no visible change, so Table is wrong, not The Means.

## What Changes

- **TableHead and TableCell** are `control.md` tall (28px), not 26px.
- **TableHead's** rule is `border`, not `border-strong`.
- Nothing else changes. Side padding stays `px-2` (8px): lists use 8px today, and the top sheet and lines (10px) set their own when they move.

## Capabilities

### Modified Capabilities

- `components`: Table's row height and head rule.

## Impact

- **Consumers:** none yet. No app uses Table: The Means' first move onto it (Vendors and Contacts) is waiting on this.
- **Visible values:** Table's rows grow 2px and its head rule is lighter, matching The Means.
- **Version:** `@ways-means/ui` 0.9.0 → 0.10.0, a minor bump marked breaking (a visible change to an existing component).

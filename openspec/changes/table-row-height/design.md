# Design

## Context

The Means' `legacy.css` sets tables twice. The first rule (under "Tables") has `height: 26px; padding: 0 8px` and a `--rule-strong` line under `th`. The second (under "Tables: hairlines, generous rows, quiet headings", about 1,100 lines later) has `height: 28px; padding: 0 10px` and sets the `th` line back to `--rule`. The second wins. Lists then set their cells' padding back to 8px (`.ledger td.fixed-cell`).

## Decisions

**28px is `control.md`.** Rows use `h-control-md` rather than a spacing step, so a row is a control's height.

**The head's rule is `border`.** The head stays on `muted`, as lists and lines show it. The top sheet's head is on `card`, and the sheet sets that itself when it moves.

**Padding stays 8px.** Lists are 8px. The top sheet and lines are 10px, and they set `px-2.5` when they move, rather than Table guessing.

## Risks / Trade-offs

- **Survey from computed styles, not source.** The mistake came from reading the first matching rule. → The Means' migration PRs measure rows before and after (the Vendors PR does).

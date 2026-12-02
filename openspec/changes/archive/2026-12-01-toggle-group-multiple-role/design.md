# Design

## Context

Radix ToggleGroup sets the role in its Impl components (`role: "toolbar"` for `multiple`, `"radiogroup"` for `single`) before spreading the props, so a `role` passed by the caller wins. ToolbarToggleGroup already relies on this to force `group`.

## Decisions

**Pass `role="group"` on the multiple branch, before the caller's props.** `<ToggleGroupPrimitive.Root role="group" {...props} …>`, so an app's own `role` still overrides it. The single branch is unchanged.

**Why not keep `toolbar`.** The ARIA toolbar pattern fits a roving-focus row of tools, but our groups are small sets of related toggles that often sit beside other controls or inside a Toolbar. A `group` with a name reads the same in both places, and keeps one rule for the docs.

## Risks / Trade-offs

- **A screen reader stops announcing "toolbar"** on these groups. The arrow keys still move within them; the MDX page already says so, and that is the cue the role gave.

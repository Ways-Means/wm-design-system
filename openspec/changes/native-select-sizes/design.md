# Design

## Decisions

**Two props, as Button has.** `size` and `variant` are typed `cva` variants. `sm` sets `h-control-sm`, `size.text.sm`, `pl-2 pr-6`, and a 12px chevron at `right-1.5`. `track` sets `border-0 bg-card rounded-md`. It keeps the focus ring (`ring-3 ring-ring/50`), since the border it would otherwise change is gone.

**`track` doesn't lift.** A chosen segmented item is on `card` with `shadow.raised`. A select on the track is on `card` without the shadow, so it reads as a control rather than a chosen item. That's how The Means' toolbars look today.

**No `sm` for Input yet.** Only selects need it so far. Input can take the same `size` later, from the same classes.

**The native `size` attribute is left out** of `NativeSelectProps`, so `size` means only the variant: `size="sm"` type-checks and `size={4}` doesn't.

## Risks / Trade-offs

- **12px instead of 11px** for The Means' small pickers. → There is no 11px control text in the system. The Means' PR shows before and after.

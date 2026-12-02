# Design

## Context

This change follows proposal.md. The Means' current looks, from `legacy.css` (later rules win), mapped to roles:

| Part | Today | Role |
|---|---|---|
| message | flex, wrap, 6px 12px gap, 8px block padding, 16px inline, `--rule` under | `band`: `flex flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-2 border-b border-border` |
| message in a window | 8px 12px margin, `--radius` | `inset`: `rounded-md`, no rule; the app keeps its margin |
| info / warning / error | `--accent-wash`; `--warn-wash` + `--warn`; `--bad-wash` + `--bad` | `bg-accent text-accent-foreground`; `bg-warn-wash text-warn`; `bg-destructive-wash text-destructive` |
| message button | transparent, 1px `currentColor`, hover 12% `currentColor` | a `default` Button inside: `border border-current bg-transparent hover:bg-current/12` |
| empty | 12px padding, `--muted` | `p-3 text-muted-foreground` |
| page-none | 12px 14px, `--muted`, 13px | the same Empty (`text-body` is 13px) |
| choice | 1px `--rule`, 10px radius, 8px 10px padding; on: `--accent-fill` edge, 1px shadow, `--accent-wash` | Card: `border-border rounded-lg`; chosen: `border-ring ring-1 ring-ring bg-accent` |
| page-tools | `--surface`, 1px `--rule`, `--radius-panel`, 8px 12px, gap 8px 12px | `bg-card border border-border rounded-panel px-3 py-2 gap-x-3 gap-y-2` |
| page-tools group | `--control` track, 2px padding, pressed on `--surface` + `--raised` | ToggleGroup `segmented` (the same, from `segmentedVariants`) |

## Goals / Non-Goals

**Goals:**
- one Alert with roles set for the app, instead of 67 hand-set bands
- the chosen state of a choice card derived from its control
- roving focus in the editor toolbars, replacing about twenty Tab stops each

**Non-Goals:**
- **Dismissal built into Alert:** The Means' "Dismiss" is an ordinary action; an Alert has no close button of its own.
- **Toasts (Sonner):** nothing in The Means needs a timed message yet.
- **A component for `.actions` and `.controls`:** they're layout (see proposal). PageShell may give `.controls` a home later.
- **Card as a link or button:** a Card is a surface; a clickable one wraps a control rather than being one.
- **An icon slot in Alert:** none of the 67 messages has one. It can be added as a child later.

## Decisions

**Alert's role comes from its tone.** `destructive` and `warn` messages in The Means interrupt (save failed, conflict, offline), so they're `alert`; `info` and `neutral` are `status`. The `role` prop overrides it. A test checks the defaults. Live regions only announce content that changes after they mount, which is how The Means shows them (conditionally rendered), so that's documented, not worked around.

**Buttons in an Alert keep being Buttons.** Restyling is by a descendant selector on the Alert, `[&_[data-slot=button][data-variant=default]]:…`, which keys off attributes Button already sets. `primary` and `destructive` Buttons are left alone; `link` inherits the colour. This keeps the Alert's buttons in the ratchet's count of real Buttons.

**AlertDescription grows, AlertActions doesn't.** `flex-1 basis-60 min-w-0` on the description (as `.message > span` is today), `flex gap-1.5 shrink-0` on the actions, so the actions wrap below on a narrow window.

**Empty is one look.** `.empty` and `.page-none` differ by 2px of inline padding; Empty takes `p-3`. `asChild` lets it be the `td`, keeping the app's `colSpan`.

**Card's chosen look uses `has-[]`.** `has-[[data-state=checked]]:border-ring has-[[data-state=checked]]:bg-accent …` on the Card. Radix RadioGroupItem and Checkbox both set `data-state="checked"`. A Card with a `label` child via `asChild` makes the whole card click the control. A chosen-and-focused card shows the control's own focus ring, not a second one on the card.

**Toolbar is Radix Toolbar, with the parts restyled.**
- `ToolbarButton` renders Radix `Toolbar.Button` `asChild` around Button, so it takes Button's variants and types (including the required `aria-label` on icon sizes).
- `ToolbarToggleGroup` renders Radix `Toolbar.ToggleGroup`, which joins the toolbar's roving focus and has the role `group`, with the classes from `segmentedVariants` (or Toggle's for `ghost`). Its single-choice wrapper reuses ToggleGroup's rule that a chosen item can't be emptied.
- `ToolbarToggleItem` takes its look and size from the group, as ToggleGroupItem does.
- A button or toggle item named by `aria-label` wraps itself in a Tooltip showing it. A tool's visible text must be part of its name (axe's `label-content-name-mismatch`), so a glyph such as "A−" named "Smaller type" becomes an icon; "B" named "Bold" is fine.

**No preflight (The Means today):** toolbar items set `border-0 py-0 bg-transparent` as other items do.

**Tabs fix.** TabsContent adds `data-[state=inactive]:hidden` to its classes. Radix already sets `hidden` on a closed panel; the class makes it win over a `flex` or `grid` the app adds. A story test renders a `flex` panel and checks a closed one isn't displayed.

## Risks / Trade-offs

- **Some messages set no role today.** Giving a `warn` one `role="alert"` makes a screen reader interrupt where it didn't before. → The Means' PR checks each such message and passes `role="status"` where it's only a note.
- **`currentColor` edges on a `warn` wash.** The edge is decorative; the button text is the Alert's text colour, which already meets 4.5:1 on its wash (Badge uses the same pairs). The axe run covers both appearances.
- **The page tools get smaller (30px → 26px groups).** → The Means' PR shows before and after; if it reads too tight, the toolbar can use `size="md"` items in a later patch without a spec change.
- **Roving focus in the toolbar changes how keyboard users reach the second group.** It's the ARIA toolbar pattern; the Storybook page says so, and Tab leaves the toolbar in one step.

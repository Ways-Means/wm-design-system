# Design

## Context

This change follows proposal.md. The Means' current pill look is the later rule in `legacy.css` (lines 1413–1446) and the `.segmented` rules, mapped to roles:

| Part | Today | Role |
|---|---|---|
| track | `--control`, 2px padding, 9px radius | `bg-secondary`, `p-0.5`, `rounded-lg` (10px) |
| item | transparent, `--ink`, 500, 4px 12px, 7px radius | `text-foreground`, `font-medium`, `px-3`, `rounded-md` (8px) |
| chosen item | `--surface` and `--raised` | `bg-card` and `shadow-raised` |
| small (`.segmented.small`) | 12px text, 2px 10px | `text-sm`, `px-2.5` |
| count (`.tabs .count`) | `--muted`, mono, 11px | `Num`, in the trigger's colour (`muted-foreground` on `secondary` is 4.18:1, under 4.5:1) |

## Goals / Non-Goals

**Goals:**
- one look and one keyboard model for tabs and for segmented choices
- the toggle parts the toolbars will need

**Non-Goals:**
- **Vertical tabs:** no consumer needs them yet. Radix supports them, so adding them later is a variant.
- **A `line` (underlined) tabs variant:** the accent-wash proposal tabs move to the shared look instead.
- **Toolbar:** it groups Toggles, ToggleGroups and Buttons with roving focus, and comes in the next change.
- **Tabs that keep closed panels mounted:** Radix's `forceMount` is there if an app needs it, but it isn't part of the spec.

## Decisions

**Tabs and ToggleGroup share one class source.** A `segmentedVariants` cva holds the track and item classes, with `size` `md`/`sm`. TabsList, TabsTrigger and ToggleGroup's `segmented` variant all use it, so the two components can't drift. The chosen state is selected by `data-[state=active]` on a tab and `data-[state=on]` on a toggle item. Both resolve to `bg-card shadow-raised`.

**Heights:**
- `md` items are `h-control-sm` (22px) inside a 2px track, so the bar is about 26px, close to a `control.md` button beside it.
- `sm` items are `h-control-xs` (20px).

**Toggle's classes are their own `toggleVariants`.** They match Button's `ghost` and `size` (`md`, `sm`, `xs`, `icon`, `icon-sm`), and `data-[state=on]` gives `bg-accent text-accent-foreground`. Toggle doesn't reuse `buttonVariants`, because the two would conflict over a pressed state Button doesn't have. A test checks that the sizes match. An icon-only Toggle requires `aria-label` in its type, as Button does.

**A single ToggleGroup can't be emptied.** Radix calls `onValueChange("")` when the chosen item is clicked again. The wrapper ignores an empty value for `type="single"`, so the group always has a value. This is spec'd because every single choice in The Means is a required mode. Nothing there is optional.

**Roles come from Radix.**
- A `single` group is a `radiogroup`, and its items are `radio`s with `aria-checked`. It is one Tab stop: the arrow keys move focus, and Space or Enter chooses.
- A `multiple` group is a `toolbar`, and its items carry `aria-pressed`.
- A lone Toggle carries `aria-pressed`.

**ToggleGroup `variant="ghost"`** puts Toggle-looking items in a row, with no track, for alignment in a toolbar. The same `variant` and `size` pass to the items through context, as shadcn's ToggleGroup does.

**Counts are a `Num` in the trigger.** No `TabsCount` part is added. A trigger lays out its children with `gap-1.5`, and the Storybook page shows the count pattern.

**Without preflight (The Means today):**
- Triggers and items set `border-0`, `py-0` and `bg-transparent` themselves, as Button and Checkbox already do.
- Without that, the app's `button` rule would give them a border and padding.

## Risks / Trade-offs

- **The bold-chosen look goes, so the chosen item is shown by the lift alone.** In means dark, `card` on `secondary` is a smaller step. → The Storybook a11y run checks contrast in both appearances. The Means' screenshots show the bar in light and dark before and after.
- **Automatic activation on the view bar would open each view as the arrow passes it.** → The bar uses `activationMode="manual"`. The Means' PR decides this and tests it.
- **A `multiple` ToggleGroup is itself a `toolbar`, so putting it in the coming Toolbar would nest one toolbar in another.** → The Toolbar change will set the group's role to `group` inside a Toolbar. That change will spec it.
- **Radix Tabs needs each panel inside the same Root as the list.** In The Means, the view bar is in the header and the views are in `main`. → One `Tabs` root wraps both, and each view sits in its own `TabsContent`. Closed panels unmount by default, as views do today.

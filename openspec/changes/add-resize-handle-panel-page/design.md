# Design

## Context

This change follows proposal.md. The Means' current looks, from `legacy.css` (later rules win), mapped to roles:

| Part | Today | Role |
|---|---|---|
| col-divider | 12px hit area, −6px margins, a 2px line shown on hover, focus and drag in `--accent-fill` | `line`, vertical: `w-3 -mx-1.5`, the line `bg-ring` |
| dock-grip | an edge strip, highlighted on hover | `line`, either orientation, the line `bg-ring` |
| col-grip | 8px hit area at a `th`'s right edge, a 2px line in `--rule-strong` while the heading is hovered, `--accent` on the grip | `useResizeDrag` with a `line` handle drawn by the app, or ResizeHandle `line` absolutely placed |
| resize-grip | 12px bar on `--surface`, `--rule` above, the bottom corners at `--radius-panel`, a 44 × 4px pill in `--rule-strong`, `--accent-fill` on hover and focus | `bar`, horizontal: `h-3 bg-card border-t border-border`, the pill `bg-border-strong`, `hover:bg-ring` |
| side-panel-head | flex, gap 8px, 8px 12px 4px 16px | PanelHeader: `flex items-center gap-2 pt-2 pr-3 pb-1 pl-4` |
| side-panel-head h2 | 12px, 600, 0.05em, uppercase | PanelTitle: `text-sm font-semibold uppercase tracking-[0.05em]` |
| side-panel-body | flex column, scrolls | PanelBody: `flex min-h-0 flex-1 flex-col overflow-auto` |
| list-page-head | sticky, z 5, wrap, gap 8px 16px, 14px 16px 12px, `--surface`, `--rule` under | PageHeader: `sticky top-0 z-sticky flex flex-wrap items-center gap-x-4 gap-y-2 px-4 pt-3.5 pb-3 bg-card border-b border-border` |
| list-page-title h1 | 20px, 1.2 | PageTitle: `text-2xl leading-tight` (22px) |
| list-page-body | column, gap 12px, 16px 16px 32px | PageBody: `flex flex-col gap-3 px-4 pt-4 pb-8` |

## Goals / Non-Goals

**Goals:**
- every layout handle in The Means works from the keyboard and reports its size, with one piece of pointer code
- the panels and list pages built from the library, so their chrome is in Storybook and Figma later

**Non-Goals:**
- **A splitter that owns the layout** (shadcn's Resizable, `react-resizable-panels`): The Means keeps sizes in its own units and stores (pixels per dock, weights per column of windows, shares per table column), and lays out with flex, grid and `colgroup`. A handle that reports a value fits all of them; a panel group would replace them.
- **Docking:** moving a panel between sides, the landing outline and the kept places stay in `Docks.tsx`. Only The Means docks.
- **DialogForm:** Dialog already composes with a `form` (see proposal).
- **Collapsing on Enter**, as the ARIA window splitter pattern suggests: none of The Means' handles collapses. Enter puts the usual size back, matching the double click.
- **The calendar's event grips:** they change an event's times.

## Decisions

**A value, not a delta.** ResizeHandle is controlled: the app gives `value`, `min`, `max` and gets the new value. On pointer down it remembers the value; each move sets `clamp(start + sign × pixels × scale)`, where the sign is −1 with `reverse`. So a dock on the right passes its width and `reverse`; the divider between two columns of windows passes the left column's weight with `scale` of the total weight over the row's width, and sets the right one from it. The keyboard uses the same clamp with `step`, and its arrows follow the pointer: right (or down, for `horizontal`) moves the handle the way a pointer moving right (or down) would, so it adds `step` and subtracts with `reverse`. The other axis's arrows do nothing, so they still scroll.

**Moves are cheap, commits are kept.** `onValueChange` fires on each pointer move and key press; `onValueCommit` on pointer up, and after each key press (there is no "key up" end to a keyboard resize). The Means' height grip sets the style straight on the window while dragging for speed; with the handle it can do the same in `onValueChange` and keep the value in `onValueCommit`.

**`useResizeDrag` underneath.** `useResizeDrag({ orientation, onStart, onDelta, onEnd })` returns `onPointerDown`. It ignores all but the primary button, captures the pointer, reports the pixel delta from the start, and on up or cancel ends. While dragging it sets `data-wm-resizing="x" | "y"` on `<html>`; `styles.css` gives that the `col-resize` or `row-resize` cursor everywhere and `user-select: none`. ResizeHandle is this hook plus the separator, keys and looks.

**The column edges.** `BudgetView`'s `Grip` reads widths from a context shared by every section, and `Columns.tsx` keeps shares of a table. Both can use ResizeHandle (a value per column, `scale` for shares). The handle sits absolutely at the heading's right edge; `line` takes `className` for that. The heading-hover line (`th:hover > .col-grip`) is the app's, since it depends on its table.

**Looks.**
- `line`: the element is the hit area (12px across, `touch-action: none`), with a centred 2px line in an `after:` pseudo-element, transparent until hover, focus-visible or `data-dragging`, then `bg-ring`. Focus shows the usual `ring` outline inset.
- `bar`: 12px tall, `bg-card`, `border-t border-border`, a 44 × 4px pill (`bg-border-strong`, then `bg-ring`). It doesn't round its corners; the app's window does (`overflow-hidden rounded-panel`).
- `data-orientation` and `aria-orientation` follow `orientation`. A `vertical` separator divides things side by side.

**Panel is a section named by its title.** Panel renders `section` with `aria-labelledby` to PanelTitle's generated id (an `h2` by default, `asChild` for another level). PanelHeader's `grip` shows a ⠿ (`aria-hidden`) and `cursor-move`, and passes its pointer handlers through, so `Docks.tsx` keeps its `startMove`. A pointer down on a button in the head isn't the start of a move; the app already checks that.

**Page is a main named by its title.** Page renders `main` with `aria-labelledby` to PageTitle. PageHeader stacks on `z.sticky`. Its leading slot is any child before PageHeading, which holds the title and description and takes the room left (`flex-[1_1_320px]`, as `.list-page-title` does), so PageActions sits at the end. PageHeading was added while building: without it the description can't sit under the title with the actions beside both. PageBody has no max width, as The Means' list pages use the whole width.

**No preflight (The Means today):** PageTitle and PanelTitle set `m-0`; the handle sets `p-0 border-0` where it is a `div`.

## Risks / Trade-offs

- **The list title grows 2px.** → The Means' PR shows before and after. If it reads too large, PageTitle can take `text-xl` (17px) in a patch, without a spec change.
- **Shift × 4 and Enter are conventions of this library.** → The ResizeHandle page documents them, and the handle's tooltip in The Means can say "Drag, or use the arrow keys".
- **Column edges become Tab stops.** A budget table with a dozen columns adds a dozen stops in its header. Decided: they ship as Tab stops, and whether that's in the way is checked in the-means#50. → If it is, The Means takes them out of the Tab order (`tabIndex={-1}`) and offers the widths from the Columns menu instead. The handle allows it; the spec says a handle is focusable unless the app opts out.

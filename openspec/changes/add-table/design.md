# Design

## Context

Today's looks, from The Means' `legacy.css`, mapped to roles:

| Part | Today | Table |
|---|---|---|
| table | `border-collapse`, 100% wide; `.sheet`, `.lines` tabular figures | Table: `w-full border-collapse tabular-nums` |
| th, td | `padding: 0 8px; height: 26px; border-bottom: 1px solid --rule; white-space: nowrap; text-align: left` | `h-6.5 px-2 border-b border-border whitespace-nowrap text-left` |
| th | sticky top, 500, 11px, `--muted`, on `--head`, `--rule-strong` under | `sticky top-0 font-medium text-[length:var(--wm-size-text-xs)] text-muted-foreground bg-muted border-border-strong` |
| .num | right, mono, 12px (a th keeps sans 11px) | `numeric`: `text-right`; cell `font-mono text-[length:var(--wm-size-text-sm)]` |
| .focus | `--accent-wash`; th `--accent` | `focus`: `bg-accent`; head `text-accent-foreground` |
| .lines td.no / td.desc | sticky left 0 / 72px, z 1, `--surface` | `sticky`: `sticky z-1 bg-card`, `left` from the prop |
| .sheet tr.heading td | `padding-top: 8px`, 11px, 600, 0.06em, `--muted`, transparent | `variant="heading"`: `pt-2 text-xs font-semibold tracking-[0.06em] text-muted-foreground bg-transparent` |
| .sheet tr.total td | 600, `--rule-strong` above and below | `variant="total"`: `font-semibold border-t border-border-strong` and `border-b-border-strong` |
| tr.detail > td | `height: auto`, own padding, wraps | `variant="detail"`: `h-auto whitespace-normal p-0` |
| tr.selected / tr.open td | `--accent-wash` | `selected`: `bg-accent` on its cells |
| tr.pickable | pointer, hover `--accent-wash` | `interactive`: `cursor-pointer hover:bg-accent` |

## Goals / Non-Goals

**Goals:**
- one set of table parts for all three families, so the global `table`/`th`/`td` rules can go
- the header and the first columns stay in view as they do today

**Non-Goals:**
- **A data grid** (TanStack, column definitions, virtual rows). The Means' tables are hand-built JSX with their own rows and editing, and stay that way.
- **Sorting, column sizing, row dragging, selection sums:** phase G's second step packages the hooks The Means already has.
- **Editing cells:** `Cell` and a cell look for NativeSelect come in phase G's third step.
- **A compact or roomy density:** every table is 26px today.

## Decisions

**No scrolling wrapper by default.** shadcn's Table wraps the `table` in an `overflow-x-auto` div. That makes the div the scrolling ancestor, so a sticky header sticks to it rather than to the window the table is in. The Means' headers stick to their window. `TableScroll` is a separate, opt-in wrapper for a table that scrolls sideways on its own (a section's lines, where No. and Description stay put).

**TableScroll is a Tab stop.** A sideways scroller with nothing focusable in it can't be scrolled from the keyboard (axe: `scrollable-region-focusable`). TableScroll is a `region`, named by a required `aria-label`, with `tabIndex={0}` and the usual focus ring. Found by the story tests while building.

**The sticky header is on the `th`, not the `thead`.** That matches today, and works in Safari, which doesn't stick a `thead`.

**`sticky` takes `true` or pixels.** The offset goes into an inline `left`, since it depends on the columns before it. The cell is on `card` so figures don't show through, at `z-1`, below the sticky header (`z-2` on a head that is also sticky to the left).

**Row variants style their cells.** `variant`, `selected` and `interactive` sit on TableRow and reach its cells through `[&>td]` and `[&>th]` selectors, so an app sets them once per row.

**Accessible defaults.** A table needs a name: TableCaption (which can be visually hidden), or `aria-label` on Table. TableHead sets `scope="col"` unless given another. An `interactive` row isn't a button: the app still puts a button or link in it, so it can be reached and used from the keyboard.

**No preflight (The Means today):** the parts set their own borders, padding and alignment, so The Means' bare `th`/`td` rules can be removed family by family without a gap.

## Risks / Trade-offs

- **The global rules and the parts overlap while The Means migrates.** The legacy rules are in a layer under the utilities, so where both set a property, the part wins. A table not yet migrated keeps today's look.
- **`interactive` without a control inside** would be mouse-only. → The Table page says so, and the story puts a link in each interactive row.

import * as React from "react";
import { GripVerticalIcon } from "lucide-react";
import { cn } from "../lib/cn";
import { ResizeHandle } from "./resize-handle";

// What a table built from Table's parts can do besides show its rows: columns
// made wider or narrower, rows dragged into another order, and figures added
// up. Each hook hands back parts; the app puts them where they go.

export type ColumnWidthsOptions = {
  /** Where the widths are kept in local storage, whole: "the-means.columns.fringes-2". */
  storageKey: string;
  /** Each column's usual width in pixels. */
  usual: number[];
  /** Each column's name, for its edge: "Width of Code". */
  names: string[];
  /** The column that takes the rest of the table's width. By default the widest in `usual`. */
  fill?: number;
};

// No column narrower or wider than these, unless it already is.
const LEAST_COLUMN = 28;
const MOST_COLUMN = 1200;

function storedWidths(key: string, usual: number[]): number[] {
  try {
    const kept: unknown = JSON.parse(localStorage.getItem(key) ?? "null");
    if (Array.isArray(kept) && kept.length === usual.length && kept.every((n) => typeof n === "number" && n > 0))
      return kept as number[];
  } catch {
    // The usual widths.
  }
  return usual;
}

/** The first of the widest columns. */
const widest = (usual: number[]) => usual.indexOf(Math.max(...usual));

/**
 * Columns each with their own width, one of them taking the rest of the
 * table's, with a handle on each edge between headings to make a column wider
 * or narrower. Spread `tableProps` on the Table, put `colgroup` first inside
 * it, and give each TableHead `aside={edge(i)}`. Widths are kept under
 * `storageKey`.
 */
function useColumnWidths({ storageKey, usual, names, fill: fillAt }: ColumnWidthsOptions) {
  const [kept, setWidths] = React.useState(() => storedWidths(storageKey, usual));
  const widths = kept.length === usual.length ? kept : usual;
  const fill = fillAt ?? widest(usual);
  const ref = React.useRef<HTMLTableElement>(null);
  // Narrower than this, the table overflows and its container scrolls sideways.
  const least =
    widths.reduce((sum, w, k) => (k === fill ? sum : sum + w), 0) + Math.max(64, Math.round(usual[fill] / 2));

  const keep = (next: number[]) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Kept for this visit only.
    }
  };
  const sized = (k: number, w: number) => widths.map((was, j) => (j === k ? w : was));
  const usually = () => {
    setWidths(usual);
    keep(usual);
  };

  const colgroup = (
    <colgroup>
      {widths.map((w, k) => (
        // The fill column has no width, so it takes what the others leave.
        <col key={k} style={k === fill ? undefined : { width: `${w}px` }} />
      ))}
    </colgroup>
  );
  /**
   * The edge on heading `i`'s left. Left of the fill column it sizes the
   * column before it; right of the fill column, the column it is in, which
   * grows as the edge moves left. Either way the line follows the pointer.
   */
  const edge = (i: number): React.ReactNode => {
    if (i < 1 || i >= widths.length) return null;
    const k = i - 1 < fill ? i - 1 : i;
    const w = widths[k];
    return (
      <ResizeHandle
        // Centred on the line, reaching over the head before it: heads are
        // sticky, so each paints over the one before, and this one is later.
        className="absolute inset-y-0 -left-1.5 z-[4]"
        aria-label={`Width of ${names[k] ?? `column ${k + 1}`}`}
        title="Drag, or use the arrow keys, to make this column wider or narrower. Double-click for the usual widths."
        value={w}
        min={Math.min(LEAST_COLUMN, w)}
        max={Math.max(MOST_COLUMN, w)}
        reverse={k === i}
        onValueChange={(next) => setWidths(sized(k, next))}
        onValueCommit={(next) => keep(sized(k, next))}
        onDoubleClick={(e) => {
          e.preventDefault();
          usually();
        }}
        onKeyDown={(e) => {
          if (e.key !== "Enter") return;
          e.preventDefault();
          usually();
        }}
      />
    );
  };
  const tableProps = {
    ref,
    style: { tableLayout: "fixed", width: "100%", minWidth: least } satisfies React.CSSProperties,
  };
  return { tableProps, colgroup, edge };
}

/**
 * Rows dragged into another order by a handle. Spread `rowProps(i)` on each
 * TableRow and put `handle(i, label)` in its first cell. Letting a row go over
 * another, or ArrowUp and ArrowDown on its handle, calls `onMove(from, to)`;
 * the app reorders its rows.
 */
function useRowDrag(onMove: (from: number, to: number) => void) {
  const [dragged, setDragged] = React.useState<number | null>(null);
  const [over, setOver] = React.useState<number | null>(null);
  // After a move from the keyboard, focus goes to the moved row's handle once
  // the app has reordered its rows.
  const pending = React.useRef<{ body: Element; index: number; label: string; until: number } | null>(null);
  React.useLayoutEffect(() => {
    const p = pending.current;
    if (!p) return;
    if (Date.now() > p.until) {
      pending.current = null;
      return;
    }
    const next = p.body.querySelector<HTMLButtonElement>(`[data-slot="row-handle"][data-row="${p.index}"]`);
    if (next?.dataset.label === p.label) {
      next.focus();
      pending.current = null;
    }
  });

  const start = (from: number, e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const grip = e.currentTarget;
    try {
      grip.setPointerCapture(e.pointerId);
    } catch {
      // A pointer the browser doesn't know (a synthetic event) can't be captured.
    }
    setDragged(from);
    document.documentElement.dataset.wmDragging = "";
    let target: number | null = null;
    const move = (ev: PointerEvent) => {
      // A table's rows are not hit themselves: their cells are.
      const row = document.elementFromPoint(ev.clientX, ev.clientY)?.closest<HTMLTableRowElement>("tr[data-index]");
      target = row ? Number(row.dataset.index) : target;
      setOver(target);
    };
    const done = () => {
      grip.removeEventListener("pointermove", move);
      grip.removeEventListener("pointerup", done);
      grip.removeEventListener("pointercancel", done);
      delete document.documentElement.dataset.wmDragging;
      setDragged(null);
      setOver(null);
      if (target !== null && target !== from) onMove(from, target);
    };
    grip.addEventListener("pointermove", move);
    grip.addEventListener("pointerup", done);
    grip.addEventListener("pointercancel", done);
  };

  const rowProps = (i: number) => ({
    "data-index": i,
    className: cn(
      dragged === i && "[&>td]:opacity-45",
      over === i && dragged !== null && dragged !== i &&
        (dragged < i ? "[&>td]:shadow-[inset_0_-2px_0_var(--wm-ring)]" : "[&>td]:shadow-[inset_0_2px_0_var(--wm-ring)]"),
    ),
  });

  /** The handle to move row `i` by; `label` names the row: "Move fringe PHM". */
  const handle = (i: number, label: string) => (
    <button
      type="button"
      data-slot="row-handle"
      data-row={i}
      data-label={label}
      aria-label={`Move ${label}`}
      title="Drag, or use the arrow keys, to move it up or down"
      onPointerDown={(e) => start(i, e)}
      onKeyDown={(e) => {
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
        e.preventDefault();
        const body = e.currentTarget.closest("tbody, table") ?? document.body;
        const rows = body.querySelectorAll("tr[data-index]").length;
        const to = e.key === "ArrowUp" ? i - 1 : i + 1;
        if (to < 0 || to >= rows) return;
        pending.current = { body, index: to, label, until: Date.now() + 1000 };
        onMove(i, to);
      }}
      // Every property an app's own button rule might set is set here.
      className="inline-flex h-5 cursor-grab items-center justify-center rounded-control border-0 bg-transparent px-1 py-0 text-muted-foreground shadow-none outline-none hover:bg-transparent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <GripVerticalIcon aria-hidden="true" className="size-3.5" />
    </button>
  );
  return { rowProps, handle };
}

export type SelectionSumOptions = {
  /** The cells that can be chosen. Default: a TableCell with `numeric`. */
  figures?: string;
  /** Elements the app marks as chosen itself, counted too: "input[data-range]". */
  also?: string;
};

export type Sum = { cents: number; count: number };

const PICK = "data-sum";

/** A figure as shown: "1,234.50", "$12", "(300.00)", "-5". Null for text and percentages. */
function figureOf(text: string): number | null {
  const t = text.trim();
  if (t === "" || t.endsWith("%")) return null;
  const negative = /^\(.*\)$/.test(t) || t.startsWith("-");
  const digits = t.replace(/[()$,\s-]/g, "");
  if (!/^\d*\.?\d+$/.test(digits)) return null;
  const cents = Math.round(Number(digits) * 100);
  return negative ? -cents : cents;
}

function valueIn(el: Element): number | null {
  if (el instanceof HTMLInputElement) return figureOf(el.value);
  const field = el.querySelector("input");
  if (field) return figureOf(field.value);
  if (el.querySelector("select")) return null;
  return figureOf(el.textContent ?? "");
}

/**
 * The sum of figures chosen inside `container`, as a spreadsheet shows it:
 * ⌘-click (Ctrl-click) chooses a figure or lets it go, Shift-click the run
 * down its column from the last one, and a plain click or Escape lets all go.
 * Null until two figures are chosen.
 */
function useSelectionSum(
  container: React.RefObject<HTMLElement | null>,
  { figures = "td[data-numeric]", also }: SelectionSumOptions = {},
) {
  const [sum, setSum] = React.useState<Sum | null>(null);
  React.useEffect(() => {
    const root = container.current;
    if (!root) return;
    let last: HTMLTableCellElement | null = null;

    const count = () => {
      let cents = 0;
      let n = 0;
      const seen = new Set<Element>();
      for (const el of root.querySelectorAll(also ? `[${PICK}], ${also}` : `[${PICK}]`)) {
        const cell = el.closest(figures) ?? el;
        if (seen.has(cell)) continue;
        seen.add(cell);
        const v = valueIn(el);
        if (v === null) continue;
        cents += v;
        n += 1;
      }
      setSum(n >= 2 ? { cents, count: n } : null);
    };
    const clear = () => {
      for (const el of root.querySelectorAll(`[${PICK}]`)) el.removeAttribute(PICK);
      last = null;
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      const target = e.target instanceof Element ? e.target : null;
      const cell = target?.closest<HTMLTableCellElement>(figures) ?? null;
      const adding = e.metaKey || e.ctrlKey;
      if (cell && root.contains(cell) && adding) {
        e.preventDefault();
        if (cell.hasAttribute(PICK)) cell.removeAttribute(PICK);
        else if (valueIn(cell) !== null) {
          cell.setAttribute(PICK, "");
          last = cell;
        }
        return;
      }
      if (cell && e.shiftKey && last && last.isConnected && !cell.querySelector("input, select")) {
        // A run down the column, from the last figure chosen to this one.
        const table = cell.closest("table");
        if (table && last.closest("table") === table) {
          e.preventDefault();
          const column = cell.cellIndex;
          const rows = Array.from(table.querySelectorAll("tr"));
          const a = rows.indexOf(last.parentElement as HTMLTableRowElement);
          const b = rows.indexOf(cell.parentElement as HTMLTableRowElement);
          for (const row of rows.slice(Math.min(a, b), Math.max(a, b) + 1)) {
            const c = row.children[column];
            if (c?.matches(figures) && valueIn(c) !== null) c.setAttribute(PICK, "");
          }
          return;
        }
      }
      if (!adding && !e.shiftKey) clear();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") clear();
    };

    const watch = new MutationObserver(count);
    const watched = [PICK];
    const named = also?.match(/\[([\w-]+)\]/g)?.map((a) => a.slice(1, -1)) ?? [];
    watch.observe(root, { subtree: true, attributes: true, attributeFilter: [...watched, ...named] });
    root.addEventListener("mousedown", onMouseDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      watch.disconnect();
      root.removeEventListener("mousedown", onMouseDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [container, figures, also]);
  return sum;
}

const twoPlaces = (cents: number) => {
  const sign = cents < 0 ? "-" : "";
  const c = Math.abs(cents);
  return `${sign}${Math.floor(c / 100).toLocaleString("en-US")}.${String(c % 100).padStart(2, "0")}`;
};

export type SelectionSumProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** From `useSelectionSum`; nothing shows while it's null. */
  sum: Sum | null;
  /** The total as shown. Default: two decimals, grouped. */
  format?: (cents: number) => string;
};

/** The sum of the chosen figures, in a small box in the lower left. */
function SelectionSum({ sum, format = twoPlaces, className, ...props }: SelectionSumProps) {
  if (!sum) return null;
  return (
    <div
      data-slot="selection-sum"
      role="status"
      aria-live="polite"
      className={cn(
        "fixed bottom-4 left-4 z-(--wm-z-popover) flex items-baseline gap-2.5 rounded-panel border border-border bg-card px-3.5 py-2 text-card-foreground tabular-nums shadow-popover",
        className,
      )}
      {...props}
    >
      <span className="text-[length:var(--wm-size-text-xs)] font-bold tracking-[0.06em] text-muted-foreground">SUM</span>
      <strong className="text-[length:var(--wm-size-text-lg)]">{format(sum.cents)}</strong>
      <span className="text-[length:var(--wm-size-text-sm)] text-muted-foreground">{sum.count} figures</span>
    </div>
  );
}

export { SelectionSum, figureOf, useColumnWidths, useRowDrag, useSelectionSum };

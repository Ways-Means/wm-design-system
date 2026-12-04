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
  /** Each column's usual width. Columns share the table's width in these proportions. */
  usual: number[];
};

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

/**
 * Columns that share out their table's width, with a handle at each heading's
 * right edge to make a column wider or narrower. Spread `tableProps` on the
 * Table, put `colgroup` first inside it, and give each TableHead
 * `aside={handle(i, name)}`. Widths are kept under `storageKey`.
 */
function useColumnWidths({ storageKey, usual }: ColumnWidthsOptions) {
  const [widths, setWidths] = React.useState(() => storedWidths(storageKey, usual));
  const shares = widths.length === usual.length ? widths : usual;
  const ref = React.useRef<HTMLTableElement>(null);
  const total = shares.reduce((a, b) => a + b, 0);
  // Narrower than this, the table's window scrolls sideways.
  const least = Math.max(shares.length * 64, Math.round(total * 0.5));

  const keep = (next: number[]) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Kept for this visit only.
    }
  };

  // The table's width on screen: a column's share per pixel.
  const [wide, setWide] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setWide(el.getBoundingClientRect().width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const scale = total / (wide || total);
  /** Column `i` at `share`, the one after it giving or taking the difference. */
  const shared = (i: number, share: number) =>
    shares.map((w, k) => (k === i ? share : k === i + 1 ? shares[i] + shares[i + 1] - share : w));
  const usually = () => {
    setWidths(usual);
    keep(usual);
  };

  const colgroup = (
    <colgroup>
      {shares.map((w, i) => (
        <col key={i} style={{ width: `${((w / total) * 100).toFixed(3)}%` }} />
      ))}
    </colgroup>
  );
  /** The handle at the right edge of heading `i`, named for the column it sizes. */
  const handle = (i: number, name: string): React.ReactNode => {
    if (i >= shares.length - 1) return null;
    // No column narrower than 28px.
    const narrowest = 28 * scale;
    return (
      <ResizeHandle
        // Against the head's right edge, with its line on the edge: heads are
        // sticky, so each sits over the one before it.
        className="absolute inset-y-0 right-0 z-[4] after:right-0 after:left-auto after:translate-x-0"
        aria-label={`Width of ${name}`}
        title="Drag, or use the arrow keys, to make this column wider or narrower. Double-click for the usual widths."
        value={shares[i]}
        min={narrowest}
        max={shares[i] + shares[i + 1] - narrowest}
        step={8 * scale}
        scale={scale}
        onValueChange={(share) => setWidths(shared(i, share))}
        onValueCommit={(share) => keep(shared(i, share))}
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
  return { tableProps, colgroup, handle };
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

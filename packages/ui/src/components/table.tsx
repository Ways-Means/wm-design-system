import * as React from "react";
import { cva } from "class-variance-authority";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import { cn } from "../lib/cn";

export type TableProps = React.ComponentProps<"table">;

/**
 * A table with collapsed borders and tabular figures. It has no scrolling
 * wrapper, so its header sticks to the window it is in; wrap it in
 * TableScroll only when it scrolls sideways on its own. Name it with a
 * TableCaption or `aria-label`.
 */
function Table({ className, ...props }: TableProps) {
  return (
    <table
      data-slot="table"
      className={cn("w-full border-collapse text-body text-foreground tabular-nums", className)}
      {...props}
    />
  );
}

export type TableScrollProps = Omit<React.ComponentProps<"div">, "aria-label"> & {
  /** What scrolls: "A Pre-Pro & Wrap Crew, its lines". */
  "aria-label": string;
};

/**
 * Scrolls a wide table sideways. Its header then sticks to this, not the
 * window. It is a named region and a Tab stop, so the keyboard can scroll it
 * when nothing inside can take focus.
 */
function TableScroll({ className, tabIndex = 0, ...props }: TableScrollProps) {
  return (
    <div
      data-slot="table-scroll"
      role="region"
      tabIndex={tabIndex}
      className={cn(
        "relative w-full overflow-x-auto rounded-control outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    />
  );
}

type TableHeaderVariant = "default" | "quiet";
const TableHeaderVariantContext = React.createContext<TableHeaderVariant>("default");

export type TableHeaderProps = React.ComponentProps<"thead"> & {
  /** `quiet` sets the heads on `card` at 12px, semibold, for a list or a log rather than a ledger. */
  variant?: TableHeaderVariant;
};

function TableHeader({ className, variant = "default", ...props }: TableHeaderProps) {
  return (
    <TableHeaderVariantContext.Provider value={variant}>
      <thead data-slot="table-header" data-variant={variant} className={cn(className)} {...props} />
    </TableHeaderVariantContext.Provider>
  );
}

export type TableBodyProps = React.ComponentProps<"tbody">;

function TableBody({ className, ...props }: TableBodyProps) {
  return <tbody data-slot="table-body" className={cn(className)} {...props} />;
}

export type TableFooterProps = React.ComponentProps<"tfoot">;

function TableFooter({ className, ...props }: TableFooterProps) {
  return <tfoot data-slot="table-footer" className={cn("font-semibold", className)} {...props} />;
}

// A row's look reaches its cells, so an app sets it once per row.
const tableRowVariants = cva("", {
  variants: {
    variant: {
      default: "",
      heading:
        "[&>td]:bg-transparent [&>td]:pt-2 [&>td]:text-[length:var(--wm-size-text-xs)] [&>td]:font-semibold [&>td]:tracking-[0.06em] [&>td]:text-muted-foreground",
      total:
        "[&>td]:border-t [&>td]:border-border-strong [&>td]:font-semibold [&>th]:border-t [&>th]:border-border-strong",
      detail: "[&>td]:h-auto [&>td]:p-0 [&>td]:whitespace-normal",
    },
    selected: {
      true: "[&>td]:bg-accent",
      false: "",
    },
    interactive: {
      true: "cursor-pointer hover:[&>td]:bg-accent",
      false: "",
    },
  },
  defaultVariants: { variant: "default", selected: false, interactive: false },
});

export type TableRowProps = React.ComponentProps<"tr"> & {
  /** `heading` names the rows under it; `total` sums them; `detail` holds an opened row's contents. */
  variant?: "default" | "heading" | "total" | "detail";
  /** The row is open or chosen. */
  selected?: boolean;
  /** The row opens when clicked. Put a button or link in it too, for the keyboard. */
  interactive?: boolean;
};

function TableRow({ className, variant = "default", selected = false, interactive = false, ...props }: TableRowProps) {
  return (
    <tr
      data-slot="table-row"
      data-variant={variant}
      data-selected={selected || undefined}
      className={cn(tableRowVariants({ variant, selected, interactive }), className)}
      {...props}
    />
  );
}

type CellOptions = {
  /** Right-aligned; a cell's figures in the mono face. */
  numeric?: boolean;
  /** The column being edited, on `accent`. */
  focus?: boolean;
  /** Stays in view as the table scrolls sideways: `true` at the left edge, or pixels from it. */
  sticky?: boolean | number;
};

const edge = "h-control-md border-b border-border px-2 text-left whitespace-nowrap";
const stuck = (sticky: boolean | number | undefined, style: React.CSSProperties | undefined) =>
  sticky === undefined || sticky === false ? style : { left: sticky === true ? 0 : sticky, ...style };

export type TableHeadProps = React.ComponentProps<"th"> &
  CellOptions & {
    /** The column sorts the rows: which way it does now, or `none` when another column does. */
    sort?: "ascending" | "descending" | "none";
    /** Sort by this column, or turn its order round. The app orders the rows. */
    onSort?: () => void;
    /** In the head after its label, and outside the sort button: a column's resize handle. */
    aside?: React.ReactNode;
  };

/**
 * A column header. It sticks to the top of the window, or of its TableScroll.
 * With `sort`, its label is a button that sorts by the column; `aside` stays
 * beside the button.
 */
function TableHead({
  className,
  numeric,
  focus,
  sticky,
  sort,
  onSort,
  aside,
  scope = "col",
  style,
  children,
  ...props
}: TableHeadProps) {
  const quiet = React.useContext(TableHeaderVariantContext) === "quiet";
  const Arrow = sort === "descending" ? ArrowDownIcon : ArrowUpIcon;
  // With an aside, the head is named by its label alone, not the handle's name too.
  const labelId = React.useId();
  const label = aside ? labelId : undefined;
  return (
    <th
      data-slot="table-head"
      scope={scope}
      aria-sort={sort}
      aria-labelledby={label}
      // An aside (a column's edge) reaches past the head's box, so an app's
      // own overflow rule mustn't clip it; the label truncates itself instead.
      style={aside ? { ...stuck(sticky, style), overflow: "visible" } : stuck(sticky, style)}
      className={cn(
        edge,
        "sticky top-0 z-1 bg-muted text-[length:var(--wm-size-text-xs)] font-medium text-muted-foreground",
        quiet && "bg-card text-[length:var(--wm-size-text-sm)] font-semibold",
        numeric && "text-right",
        focus && "bg-accent text-accent-foreground",
        sticky !== undefined && sticky !== false && "z-2",
        // The button takes the padding, so the whole head sorts.
        sort && "px-0",
        className,
      )}
      {...props}
    >
      {sort ? (
        // Every property an app's own button rule might set is set here.
        <button
          type="button"
          id={label}
          data-slot="table-head-sort"
          onClick={onSort}
          className={cn(
            "flex h-full w-full cursor-pointer items-center gap-1 rounded-none border-0 bg-transparent px-2 py-0 text-left text-inherit shadow-none outline-none [font:inherit] hover:bg-transparent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
            numeric && "flex-row-reverse",
            aside && "overflow-hidden",
            !focus && "hover:text-foreground",
            !focus && sort !== "none" && "text-foreground",
          )}
        >
          {children}
          <Arrow
            aria-hidden="true"
            data-slot="table-head-sort-icon"
            className={cn("size-3 shrink-0", sort === "none" && "invisible")}
          />
        </button>
      ) : aside ? (
        <span id={label} className="block truncate">
          {children}
        </span>
      ) : (
        children
      )}
      {aside}
    </th>
  );
}

export type TableCellProps = React.ComponentProps<"td"> & CellOptions;

function TableCell({ className, numeric, focus, sticky, style, ...props }: TableCellProps) {
  return (
    <td
      data-slot="table-cell"
      data-numeric={numeric || undefined}
      style={stuck(sticky, style)}
      className={cn(
        edge,
        // A figure chosen for useSelectionSum.
        "data-sum:bg-accent",
        numeric && "text-right font-mono text-[length:var(--wm-size-text-sm)]",
        focus && "bg-accent",
        sticky !== undefined && sticky !== false && "sticky z-1 bg-card",
        className,
      )}
      {...props}
    />
  );
}

export type TableCaptionProps = React.ComponentProps<"caption">;

/** Names the table. Give it `className="sr-only"` when the window's title already shows it. */
function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("caption-top pb-2 text-left text-[length:var(--wm-size-text-sm)] text-muted-foreground", className)}
      {...props}
    />
  );
}

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  TableScroll,
  tableRowVariants,
};

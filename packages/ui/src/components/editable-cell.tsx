import * as React from "react";
import { cn } from "../lib/cn";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "./context-menu";
import { SuggestionList, useSuggestions } from "./suggestions";

// A field with a spreadsheet's behaviour, for a table's cells and fields like
// them. Moved from The Means' Cell (#3); what a change means (formulas
// worked out, changes refused, undo, blocks of cells) stays the app's.

const isArrow = (key: string) =>
  key === "ArrowUp" || key === "ArrowDown" || key === "ArrowLeft" || key === "ArrowRight";

const rowOf = (el: Element): Element => el.closest("tr") ?? el;

/**
 * Move from one `[data-nav]` element to the next, within the nearest
 * `[data-nav-scope]`, or else the table: left and right along the row, up
 * and down to the nearest one in the next row that has one. Returns whether
 * it moved.
 */
function navigate(from: HTMLElement, key: string): boolean {
  const scope = from.closest("[data-nav-scope]") ?? from.closest("table") ?? document.body;
  const all = Array.from(scope.querySelectorAll<HTMLElement>("[data-nav]"));
  const at = all.indexOf(from);
  if (at === -1) return false;
  const row = rowOf(from);
  const land = (el: HTMLElement) => {
    el.focus();
    el.scrollIntoView({ block: "nearest", inline: "nearest" });
    return true;
  };
  if (key === "ArrowLeft" || key === "ArrowRight") {
    const next = all[at + (key === "ArrowRight" ? 1 : -1)];
    return next !== undefined && rowOf(next) === row && land(next);
  }
  if (key === "ArrowUp" || key === "ArrowDown") {
    const step = key === "ArrowDown" ? 1 : -1;
    let i = at + step;
    while (all[i] && rowOf(all[i]) === row) i += step;
    if (!all[i]) return false;
    const target = rowOf(all[i]);
    const middle = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.left + r.width / 2;
    };
    const x = middle(from);
    let best = all[i];
    for (; all[i] && rowOf(all[i]) === target; i += step) {
      if (Math.abs(middle(all[i]) - x) < Math.abs(middle(best) - x)) best = all[i];
    }
    return land(best);
  }
  return false;
}

/** A value beside its menu item: small, monospaced, cut short. */
const shown =
  "ml-auto max-w-[180px] truncate pl-4 font-mono text-[length:var(--wm-size-text-xs)] text-muted-foreground";

/**
 * A cell's look, drawn with the tokens: like the table until the pointer is
 * on it (a faint ring) or it is chosen (the primary ring), open for editing
 * on `card` with a soft halo, a formula marked with a corner and a tint, and
 * a block of cells chosen together washed in primary.
 */
const look = (editing: boolean, formula: boolean, numeric: boolean) =>
  cn(
    "h-[27px] w-full min-w-0 rounded-none border-0 bg-transparent px-2 py-0 leading-[27px] outline-none",
    "placeholder:text-muted-foreground placeholder:opacity-60",
    "hover:rounded-[5px] hover:shadow-[inset_0_0_0_1px_var(--wm-border-strong)]",
    "focus:rounded-[5px] focus:shadow-[inset_0_0_0_2px_var(--wm-primary)]",
    numeric && "text-right font-mono [font-size:12px] [font-feature-settings:'tnum','zero'_0]",
    formula &&
      !editing &&
      "bg-[color:color-mix(in_srgb,var(--wm-primary)_7%,transparent)] bg-[image:linear-gradient(225deg,var(--wm-primary)_5px,transparent_5px)] bg-no-repeat",
    // Chosen but not open, a cell drops its fill, a formula's mark too.
    !editing && "focus:bg-transparent focus:bg-none",
    editing &&
      "bg-card shadow-[inset_0_0_0_2px_var(--wm-primary),0_0_0_3px_color-mix(in_srgb,var(--wm-primary)_30%,transparent)] focus:shadow-[inset_0_0_0_2px_var(--wm-primary),0_0_0_3px_color-mix(in_srgb,var(--wm-primary)_30%,transparent)]",
    editing && formula && "text-left",
    "data-range:rounded-none data-range:bg-[color:color-mix(in_srgb,var(--wm-primary)_22%,transparent)] data-range:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--wm-primary)_55%,transparent)]",
  );

/** Put text on the clipboard. Works from a key press or a click without
 *  asking for permission. */
function copyText(text: string): void {
  const put = (e: ClipboardEvent) => {
    e.clipboardData?.setData("text/plain", text);
    e.preventDefault();
  };
  document.addEventListener("copy", put, { once: true });
  let done = false;
  try {
    done = document.execCommand("copy");
  } catch {
    done = false;
  }
  if (!done) {
    document.removeEventListener("copy", put);
    void navigator.clipboard?.writeText(text).catch(() => {});
  }
}

/** Something offered under a cell while its text is typed. */
export interface EditableCellSuggestion {
  /** Shown first, in the fixed-width face: a line number, say. */
  value: string;
  label: string;
  detail?: string;
  /** A name rather than a number: shown in the reading face, a line to itself. */
  named?: boolean;
  onPick: () => void;
}

export type EditableCellProps = {
  value: string;
  onCommit: (text: string) => void;
  label: string;
  className?: string;
  /** A figure: right-aligned, in the mono face. */
  numeric?: boolean;
  /** None of a table cell's look: the page it sits on draws it. `data-editing`
   *  and `data-formula` say its state. */
  bare?: boolean;
  placeholder?: string;
  /** Said when the pointer rests on the cell, where there is no formula to say. */
  title?: string;
  /** Wide enough for this many characters, as an input's size. */
  size?: number;
  type?: "text" | "date";
  list?: string;
  autoFocus?: boolean;
  /** The formula behind the value, as typed: "=1200*1.5". */
  formula?: string;
  /** The value in full, when what is shown has been shortened. */
  exact?: string;
  /** Choices to offer for the text typed so far. Picking one replaces typing. */
  suggest?: (text: string) => EditableCellSuggestion[];
  /** Offer every choice as soon as the cell is clicked or opened, before
   *  anything is typed. */
  suggestAtOnce?: boolean;
  /** Instead of moving to the next cell on an arrow key (or Enter), move as
   *  the app does; return whether it moved. */
  onArrow?: (from: HTMLElement, key: string) => boolean;
  ref?: React.Ref<HTMLInputElement>;
};

/**
 * A cell of a table that can be typed in. Landing on it selects it: the
 * arrow keys then move to the next cell, and typing replaces what is there. Enter, or a double click,
 * opens it for editing, where the arrow keys move within the text. Enter
 * again confirms the change and Escape puts back what was there. Leaving the
 * cell any other way also confirms.
 *
 * A cell may hold a formula. It then shows the result, and opening it shows
 * the formula. Copying a selected cell copies its formula, so pasting into
 * another cell carries the formula over; a right click offers the value.
 */
function EditableCell(props: EditableCellProps) {
  const [draft, setDraft] = React.useState<string | null>(null);
  const [editing, setEditing] = React.useState(false);
  const input = React.useRef<HTMLInputElement | null>(null);
  const stored = props.formula ?? props.value;
  // Escape closes the list of choices first; typing shows it again.
  const [hidden, setHidden] = React.useState(false);
  const offers =
    editing && props.suggest && (draft !== null || props.suggestAtOnce)
      ? props.suggest(draft === null || (props.suggestAtOnce && draft === stored) ? "" : draft)
      : [];
  const pick = (offer: EditableCellSuggestion) => {
    setDraft(null);
    setEditing(false);
    offer.onPick();
    reselect();
  };
  // Nothing is highlighted until an arrow key is pressed, so Enter keeps
  // what was typed unless a choice has been made.
  const choices = useSuggestions({
    items: offers,
    open: !hidden,
    onOpenChange: (open) => setHidden(!open),
    onPick: (offer) => pick(offer),
  });

  const finish = (keep: boolean) => {
    if (keep && draft !== null && draft !== stored) props.onCommit(draft);
    setDraft(null);
    setEditing(false);
  };
  const reselect = () =>
    setTimeout(() => {
      const el = input.current;
      if (el && document.activeElement === el && props.type !== "date") el.select();
    }, 0);
  /** Open the cell: a formula cell shows its formula, with the cursor at the end. */
  const open = () => {
    setEditing(true);
    setHidden(false);
    if (props.formula) setDraft(props.formula);
    if (props.type === "date") return;
    setTimeout(() => {
      const el = input.current;
      if (el) el.setSelectionRange(el.value.length, el.value.length);
    }, 0);
  };

  const move = props.onArrow ?? navigate;
  // The app's ref too, to the input.
  const setRef = (el: HTMLInputElement | null) => {
    input.current = el;
    const r = props.ref;
    if (typeof r === "function") r(el);
    else if (r) (r as React.RefObject<HTMLInputElement | null>).current = el;
  };

  const field = (
    <input
      ref={setRef}
      data-slot="editable-cell"
      data-nav=""
      // Nothing typed here yet: an app can take ⌘Z for its own undo.
      data-untouched={draft === null || draft === stored ? "" : undefined}
      data-cell=""
      data-editing={editing ? "" : undefined}
      data-formula={props.formula ? "" : undefined}
      className={cn(
        props.bare ? "outline-none" : look(editing, !!props.formula, !!props.numeric),
        props.className,
      )}
      type={props.type ?? "text"}
      size={props.size}
      list={props.list}
      autoFocus={props.autoFocus}
      {...(props.suggest ? choices.inputProps : {})}
      aria-label={props.formula ? `${props.label}, formula ${props.formula}` : props.label}
      title={props.formula ?? props.title}
      placeholder={props.placeholder}
      value={draft ?? props.value}
      onChange={(e) => {
        setDraft(e.target.value);
        setEditing(true);
        setHidden(false);
      }}
      onFocus={(e) => props.type !== "date" && e.target.select()}
      onDoubleClick={() => !editing && open()}
      onClick={() => {
        // Clicked: show what can be chosen at once, with the text still
        // selected so typing replaces it.
        if (props.suggestAtOnce && !editing) {
          setEditing(true);
          setHidden(false);
        }
      }}
      onBlur={() => finish(true)}
      onCopy={(e) => {
        // A selected formula cell copies its formula, not the result shown.
        if (editing || !props.formula) return;
        e.clipboardData.setData("text/plain", props.formula);
        e.preventDefault();
      }}
      onPaste={(e) => {
        // Pasting onto a selected cell replaces it at once, formula and all.
        if (editing) return;
        const text = e.clipboardData
          .getData("text/plain")
          .split(/[\t\r\n]/)[0]
          .trim();
        e.preventDefault();
        if (text !== "" && text !== stored) props.onCommit(text);
        reselect();
      }}
      onContextMenu={(e) => {
        // Text being typed keeps the browser's menu, not the row's.
        if (editing) e.stopPropagation();
      }}
      onKeyDown={(e) => {
        if (!editing && props.formula && (e.ctrlKey || e.metaKey) && e.shiftKey) {
          if (e.key.toLowerCase() === "c") {
            e.preventDefault();
            copyText(props.exact ?? props.value);
          }
          return;
        }
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (!editing) {
          if (isArrow(e.key)) {
            if (move(e.currentTarget, e.key)) e.preventDefault();
          } else if (e.key === "Enter") {
            e.preventDefault();
            open();
          }
          return;
        }
        // The choices' keys first: the arrows, Enter on a highlighted one, Escape.
        if (props.suggest && choices.onKeyDown(e)) return;
        if (e.key === "Enter" || e.key === "Escape") {
          e.preventDefault();
          finish(e.key === "Enter");
          // As in a spreadsheet: Enter keeps what was typed and goes to the
          // cell below (Shift+Enter, above). Outside a table it stays.
          const el = e.currentTarget;
          if (e.key === "Enter" && el.closest("table") && props.type !== "date") {
            const key = e.shiftKey ? "ArrowUp" : "ArrowDown";
            setTimeout(() => {
              if (document.activeElement === el) move(el, key);
            }, 0);
            return;
          }
          reselect();
        }
      }}
    />
  );

  return (
    <>
      {props.formula ? (
        // A formula cell offers its value and its formula to copy.
        <ContextMenu>
          <ContextMenuTrigger asChild disabled={editing}>
            {field}
          </ContextMenuTrigger>
          <ContextMenuContent bordered aria-label={props.label}>
            <ContextMenuItem onSelect={() => copyText(props.exact ?? props.value)}>
              Copy value <span className={shown}>{props.value}</span>
            </ContextMenuItem>
            <ContextMenuItem onSelect={() => copyText(props.formula ?? "")}>
              Copy formula <span className={shown}>{props.formula}</span>
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      ) : (
        field
      )}
      {props.suggest && <SuggestionList {...choices.listProps} anchor={input} />}
    </>
  );
}

export { EditableCell, navigate };

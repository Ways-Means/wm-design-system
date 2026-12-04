import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { cn } from "../lib/cn";

// Choices offered under a field the app owns, as its text is typed: a budget
// line for a cost, a vendor for an order. The field keeps focus throughout;
// the list points at its choices for the keyboard and screen readers.

export type SuggestionItem = {
  /** What the choice is called. */
  label: string;
  /** Shown first, in the mono face: a line number, say. */
  value?: string;
  /** Under the label, small and muted: a section, a rate. */
  detail?: React.ReactNode;
  /** A name rather than a number: the value in the reading face, a line to itself. */
  named?: boolean;
  disabled?: boolean;
};

export type SuggestionsOptions<T extends SuggestionItem> = {
  /** The choices for what is typed now. */
  items: readonly T[];
  /** Whether the list may show; it shows while this is true and there are items. */
  open: boolean;
  /** Called on Escape, or a click away from the field and the list. */
  onOpenChange?: (open: boolean) => void;
  /** A choice was made, with the pointer or Enter. */
  onPick: (item: T, index: number) => void;
};

export type SuggestionListProps<T extends SuggestionItem> = {
  id: string;
  open: boolean;
  items: readonly T[];
  active: number;
  setActive: (index: number) => void;
  pick: (index: number) => void;
  close: () => void;
  /** The field the list hangs under. */
  anchor: React.RefObject<HTMLElement | null>;
  className?: string;
};

/**
 * Wires a field to a SuggestionList. Spread `inputProps` on the field, call
 * `onKeyDown(e)` first in the field's own key handler (it returns true when it
 * used the key), and pass `listProps` to SuggestionList with the field's ref.
 * Nothing is highlighted until an arrow key or the pointer chooses, so Enter
 * keeps what was typed.
 */
function useSuggestions<T extends SuggestionItem>({ items, open, onOpenChange, onPick }: SuggestionsOptions<T>) {
  const id = React.useId();
  const shown = open && items.length > 0;
  const [active, setActive] = React.useState(-1);
  // A new set of choices starts with nothing highlighted.
  const key = items.map((item) => `${item.value ?? ""}\u0000${item.label}`).join("\u0001");
  React.useEffect(() => setActive(-1), [key, shown]);
  const at = active >= items.length ? -1 : active;
  const optionId = (i: number) => `${id}-option-${i}`;
  const close = () => onOpenChange?.(false);
  const pick = (i: number) => {
    const item = items[i];
    if (!item || item.disabled) return;
    onPick(item, i);
  };

  const onKeyDown = (e: React.KeyboardEvent): boolean => {
    if (!shown) return false;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      setActive(at < 0 ? (step === 1 ? 0 : items.length - 1) : (at + step + items.length) % items.length);
      return true;
    }
    if (e.key === "Enter" && at >= 0) {
      e.preventDefault();
      pick(at);
      return true;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      return true;
    }
    return false;
  };

  const inputProps = {
    role: "combobox" as const,
    "aria-autocomplete": "list" as const,
    "aria-expanded": shown,
    "aria-controls": shown ? `${id}-list` : undefined,
    "aria-activedescendant": shown && at >= 0 ? optionId(at) : undefined,
  };
  const listProps = { id, open: shown, items, active: at, setActive, pick, close };
  return { inputProps, onKeyDown, listProps };
}

/**
 * The choices, in a list under the field (above it when there's no room
 * below), drawn over everything, dialogs too. Clicking one picks it without
 * taking focus from the field.
 */
function SuggestionList<T extends SuggestionItem>({
  id,
  open,
  items,
  active,
  setActive,
  pick,
  close,
  anchor,
  className,
}: SuggestionListProps<T>) {
  const list = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (active < 0) return;
    list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);
  const inField = (target: EventTarget | null) => target instanceof Node && !!anchor.current?.contains(target);
  return (
    <PopoverPrimitive.Root open={open}>
      <PopoverPrimitive.Anchor virtualRef={anchor as React.RefObject<HTMLElement>} />
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          ref={list}
          id={`${id}-list`}
          role="listbox"
          data-slot="suggestion-list"
          side="bottom"
          align="start"
          sideOffset={2}
          collisionPadding={4}
          // The field keeps focus: nothing moves it in or back.
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
          // The field's key handler closes the list on Escape. Closing it here
          // too would run first, so the field's own Escape would see the list
          // already gone and run as well.
          onEscapeKeyDown={(e) => e.preventDefault()}
          onPointerDownOutside={(e) => (inField(e.target) ? e.preventDefault() : close())}
          onFocusOutside={(e) => (inField(e.target) ? e.preventDefault() : close())}
          // A press on a choice mustn't blur the field.
          onPointerDown={(e) => e.preventDefault()}
          onMouseDown={(e) => e.preventDefault()}
          className={cn(
            "z-(--wm-z-popover) max-h-80 w-(--radix-popover-trigger-width) max-w-115 min-w-70 overflow-y-auto rounded-panel border border-border bg-popover p-1 text-body text-popover-foreground shadow-popover outline-none",
            className,
          )}
        >
          {items.map((item, i) => (
            <div
              key={`${i}\u0000${item.value ?? ""}\u0000${item.label}`}
              id={`${id}-option-${i}`}
              role="option"
              data-index={i}
              aria-selected={i === active}
              aria-disabled={item.disabled || undefined}
              onPointerMove={() => i !== active && !item.disabled && setActive(i)}
              onClick={() => pick(i)}
              className={cn(
                "grid cursor-pointer grid-cols-[64px_1fr] items-baseline gap-x-2.5 rounded-sm px-2 py-1",
                item.named && "grid-cols-1",
                i === active && "bg-accent text-accent-foreground",
                item.disabled && "pointer-events-none opacity-50",
              )}
            >
              {item.value !== undefined && (
                <span
                  className={cn(
                    "truncate font-mono text-[length:var(--wm-size-text-sm)]",
                    item.named && "font-sans text-body font-semibold",
                  )}
                >
                  {item.value}
                </span>
              )}
              <span className={cn("min-w-0 truncate", item.value === undefined && !item.named && "col-span-2")}>
                {item.label}
              </span>
              {item.detail !== undefined && (
                <span
                  className={cn(
                    "col-start-2 text-[length:var(--wm-size-text-xs)] text-muted-foreground",
                    item.named && "col-start-1",
                  )}
                >
                  {item.detail}
                </span>
              )}
            </div>
          ))}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

export { SuggestionList, useSuggestions };

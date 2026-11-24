import { cva } from "class-variance-authority";

// The look shared by DropdownMenu, ContextMenu, Menubar and Popover. Each
// passes Radix's own measurement variables (available height, transform
// origin) for its primitive.

const surface =
  "z-(--wm-z-popover) rounded-lg bg-popover text-body text-popover-foreground shadow-popover outline-none data-[state=open]:animate-wm-pop-in";

/** The optional 1px edge on a menu or popover: `bordered`, for one that
 *  opens over a table or a card of the same tone. */
export const edgeVariants = cva("", {
  variants: { bordered: { true: "border border-border", false: "" } },
  defaultVariants: { bordered: false },
});

export type EdgeProps = {
  /** A 1px `border` edge, for a menu over a surface of the same tone. */
  bordered?: boolean;
};

export const menuContentClasses = `${surface} min-w-40 overflow-x-hidden overflow-y-auto p-1`;
export const popoverContentClasses = `${surface} w-72 p-3`;

// Radix marks a disabled item with an empty data-disabled; cmdk writes
// data-disabled="false" on every item, so Command matches the value instead.
export const menuRowClasses =
  "relative flex min-h-control-sm cursor-default items-center gap-2 rounded-sm px-2 outline-none select-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";
const row = `${menuRowClasses} data-[disabled]:pointer-events-none data-[disabled]:opacity-50`;

export const menuItemClasses = `${row} focus:bg-accent focus:text-accent-foreground data-[inset]:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive-wash data-[variant=destructive]:focus:text-destructive`;
export const menuCheckItemClasses = `${row} pl-7 focus:bg-accent focus:text-accent-foreground`;
export const menuSubTriggerClasses = `${row} focus:bg-accent focus:text-accent-foreground data-[inset]:pl-7 data-[state=open]:bg-accent data-[state=open]:text-accent-foreground`;
export const menuIndicatorClasses = "pointer-events-none absolute left-2 flex size-4 items-center justify-center";
export const menuLabelClasses = "px-2 py-1 text-[length:var(--wm-size-text-xs)] font-medium text-muted-foreground data-[inset]:pl-7";
export const menuSeparatorClasses = "-mx-1 my-1 h-px bg-border";
// The menu's name in a Menubar. It is a <button>, so it sets its own
// background and vertical padding: without Tailwind's preflight an app's
// button rule would fill it.
export const menubarTriggerClasses =
  "flex h-control-sm cursor-default items-center rounded-sm bg-transparent px-2 py-0 text-body font-medium outline-none select-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground";
export const menuShortcutClasses = "ml-auto pl-4 text-[length:var(--wm-size-text-xs)] text-muted-foreground";

import * as React from "react";
import { Command as CommandPrimitive, useCommandState } from "cmdk";
import { SearchIcon } from "lucide-react";
import { cn } from "../lib/cn";
import { menuRowClasses, menuSeparatorClasses, menuShortcutClasses } from "../lib/menu";
import { Kbd } from "./kbd";

export type CommandProps = React.ComponentProps<typeof CommandPrimitive>;

/**
 * A list filtered by typing: a CommandInput, then a CommandList of groups
 * and items. Up and down move, Enter chooses. Combobox puts one in a
 * Popover.
 */
function Command({ className, ...props }: CommandProps) {
  return (
    <CommandPrimitive
      data-slot="command"
      className={cn("flex size-full flex-col overflow-hidden bg-popover text-body text-popover-foreground", className)}
      {...props}
    />
  );
}

export type CommandInputProps = React.ComponentProps<typeof CommandPrimitive.Input>;

/** The search field. Give it a `placeholder` saying what is searched: "Find a vendor". */
function CommandInput({ className, ...props }: CommandInputProps) {
  return (
    <div data-slot="command-input-wrapper" className="flex h-control-md items-center gap-2 border-b border-border px-2">
      <SearchIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          "h-full w-full min-w-0 border-0 bg-transparent p-0 text-body text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    </div>
  );
}

export type CommandListProps = React.ComponentProps<typeof CommandPrimitive.List>;

/** The results. Scrolls after about ten rows. */
function CommandList({ className, ...props }: CommandListProps) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn("max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto p-1 outline-none", className)}
      {...props}
    />
  );
}

export type CommandEmptyProps = React.ComponentProps<typeof CommandPrimitive.Empty>;

/** Shown when nothing matches: "No vendor called that." */
function CommandEmpty({ className, ...props }: CommandEmptyProps) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn("px-2 py-4 text-center text-muted-foreground", className)}
      {...props}
    />
  );
}

export type CommandGroupProps = React.ComponentProps<typeof CommandPrimitive.Group>;

/** Items under a `heading`. */
function CommandGroup({ className, ...props }: CommandGroupProps) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        "**:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1 **:[[cmdk-group-heading]]:text-[length:var(--wm-size-text-xs)] **:[[cmdk-group-heading]]:font-medium **:[[cmdk-group-heading]]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export type CommandItemProps = React.ComponentProps<typeof CommandPrimitive.Item>;

/** One result. `onSelect` runs on click or Enter. */
function CommandItem({ className, ...props }: CommandItemProps) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        menuRowClasses,
        "data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export type CommandSeparatorProps = React.ComponentProps<"div"> & {
  /** Keep it while searching. By default it hides once there is a search. */
  alwaysRender?: boolean;
};

/**
 * A line between groups. Drawn only: cmdk's own separator is a `separator`
 * inside the listbox, which a listbox may not contain.
 */
function CommandSeparator({ className, alwaysRender = false, ...props }: CommandSeparatorProps) {
  const searching = useCommandState((state) => state.search !== "");
  if (searching && !alwaysRender) return null;
  return <div data-slot="command-separator" aria-hidden="true" className={cn(menuSeparatorClasses, className)} {...props} />;
}

export type CommandShortcutProps = React.ComponentProps<"kbd">;

/** The item's keyboard shortcut, at the end of the row. */
function CommandShortcut({ className, ...props }: CommandShortcutProps) {
  return <Kbd data-slot="command-shortcut" className={cn(menuShortcutClasses, className)} {...props} />;
}

export { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut };

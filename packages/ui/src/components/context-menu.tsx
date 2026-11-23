import * as React from "react";
import { ContextMenu as ContextMenuPrimitive } from "radix-ui";
import { CheckIcon, ChevronRightIcon, DotIcon } from "lucide-react";
import { cn } from "../lib/cn";
import {
  type EdgeProps,
  edgeVariants,
  menuCheckItemClasses,
  menuContentClasses,
  menuIndicatorClasses,
  menuItemClasses,
  menuLabelClasses,
  menuSeparatorClasses,
  menuShortcutClasses,
  menuSubTriggerClasses,
} from "../lib/menu";
import { Kbd } from "./kbd";

export type ContextMenuProps = React.ComponentProps<typeof ContextMenuPrimitive.Root>;

/**
 * A menu opened by right click, or the context-menu key, on its trigger: a
 * ContextMenuTrigger around the area and a ContextMenuContent.
 */
function ContextMenu(props: ContextMenuProps) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
}

export type ContextMenuTriggerProps = React.ComponentProps<typeof ContextMenuPrimitive.Trigger>;

/** The area that opens the menu, such as a row. Use `asChild` to keep the row's own element. */
function ContextMenuTrigger(props: ContextMenuTriggerProps) {
  return <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" {...props} />;
}

export type ContextMenuContentProps = React.ComponentProps<typeof ContextMenuPrimitive.Content> & EdgeProps;

/** The menu, in a portal at the end of the page so nothing clips it. */
function ContextMenuContent({ className, bordered, ...props }: ContextMenuContentProps) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        data-slot="context-menu-content"
        className={cn(
          menuContentClasses,
          edgeVariants({ bordered }),
          "max-h-(--radix-context-menu-content-available-height) origin-(--radix-context-menu-content-transform-origin)",
          className,
        )}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  );
}

export type ContextMenuGroupProps = React.ComponentProps<typeof ContextMenuPrimitive.Group>;

function ContextMenuGroup(props: ContextMenuGroupProps) {
  return <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />;
}

export type ContextMenuItemProps = React.ComponentProps<typeof ContextMenuPrimitive.Item> & {
  /** Line the text up with items that have a check or an icon. */
  inset?: boolean;
  /** `destructive` for an item that deletes or removes. */
  variant?: "default" | "destructive";
};

/** One command. Name it with a verb: "Duplicate line". */
function ContextMenuItem({ className, inset, variant = "default", ...props }: ContextMenuItemProps) {
  return (
    <ContextMenuPrimitive.Item
      data-slot="context-menu-item"
      data-inset={inset || undefined}
      data-variant={variant}
      className={cn(menuItemClasses, className)}
      {...props}
    />
  );
}

export type ContextMenuCheckboxItemProps = React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>;

/** An item that turns something on or off, with a check when on. */
function ContextMenuCheckboxItem({ className, children, ...props }: ContextMenuCheckboxItemProps) {
  return (
    <ContextMenuPrimitive.CheckboxItem data-slot="context-menu-checkbox-item" className={cn(menuCheckItemClasses, className)} {...props}>
      <span className={menuIndicatorClasses}>
        <ContextMenuPrimitive.ItemIndicator>
          <CheckIcon />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
}

export type ContextMenuRadioGroupProps = React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>;

/** Items of which exactly one is chosen. */
function ContextMenuRadioGroup(props: ContextMenuRadioGroupProps) {
  return <ContextMenuPrimitive.RadioGroup data-slot="context-menu-radio-group" {...props} />;
}

export type ContextMenuRadioItemProps = React.ComponentProps<typeof ContextMenuPrimitive.RadioItem>;

function ContextMenuRadioItem({ className, children, ...props }: ContextMenuRadioItemProps) {
  return (
    <ContextMenuPrimitive.RadioItem data-slot="context-menu-radio-item" className={cn(menuCheckItemClasses, className)} {...props}>
      <span className={menuIndicatorClasses}>
        <ContextMenuPrimitive.ItemIndicator>
          <DotIcon className="size-5" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
}

export type ContextMenuLabelProps = React.ComponentProps<typeof ContextMenuPrimitive.Label> & { inset?: boolean };

/** A heading for a group of items. Not clickable. */
function ContextMenuLabel({ className, inset, ...props }: ContextMenuLabelProps) {
  return (
    <ContextMenuPrimitive.Label
      data-slot="context-menu-label"
      data-inset={inset || undefined}
      className={cn(menuLabelClasses, className)}
      {...props}
    />
  );
}

export type ContextMenuSeparatorProps = React.ComponentProps<typeof ContextMenuPrimitive.Separator>;

function ContextMenuSeparator({ className, ...props }: ContextMenuSeparatorProps) {
  return <ContextMenuPrimitive.Separator data-slot="context-menu-separator" className={cn(menuSeparatorClasses, className)} {...props} />;
}

export type ContextMenuShortcutProps = React.ComponentProps<"kbd">;

/** The item's keyboard shortcut, at the end of the row: ⌘D. It only shows the keys; the app handles them. */
function ContextMenuShortcut({ className, ...props }: ContextMenuShortcutProps) {
  return <Kbd data-slot="context-menu-shortcut" className={cn(menuShortcutClasses, className)} {...props} />;
}

export type ContextMenuSubProps = React.ComponentProps<typeof ContextMenuPrimitive.Sub>;

/** A submenu: a ContextMenuSubTrigger and a ContextMenuSubContent. */
function ContextMenuSub(props: ContextMenuSubProps) {
  return <ContextMenuPrimitive.Sub data-slot="context-menu-sub" {...props} />;
}

export type ContextMenuSubTriggerProps = React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger> & { inset?: boolean };

function ContextMenuSubTrigger({ className, inset, children, ...props }: ContextMenuSubTriggerProps) {
  return (
    <ContextMenuPrimitive.SubTrigger
      data-slot="context-menu-sub-trigger"
      data-inset={inset || undefined}
      className={cn(menuSubTriggerClasses, className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </ContextMenuPrimitive.SubTrigger>
  );
}

export type ContextMenuSubContentProps = React.ComponentProps<typeof ContextMenuPrimitive.SubContent> & EdgeProps;

function ContextMenuSubContent({ className, bordered, ...props }: ContextMenuSubContentProps) {
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.SubContent
        data-slot="context-menu-sub-content"
        className={cn(menuContentClasses, edgeVariants({ bordered }), "origin-(--radix-context-menu-content-transform-origin)", className)}
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  );
}

export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
};

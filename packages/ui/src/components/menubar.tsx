import * as React from "react";
import { Menubar as MenubarPrimitive } from "radix-ui";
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

export type MenubarProps = React.ComponentProps<typeof MenubarPrimitive.Root>;

/** A bar of menus, as at the top of an app. The arrow keys move between them. */
function Menubar({ className, ...props }: MenubarProps) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={cn("flex h-control-md items-center gap-0.5", className)}
      {...props}
    />
  );
}

export type MenubarMenuProps = React.ComponentProps<typeof MenubarPrimitive.Menu>;

/** One menu in the bar: a MenubarTrigger and a MenubarContent. */
function MenubarMenu(props: MenubarMenuProps) {
  return <MenubarPrimitive.Menu data-slot="menubar-menu" {...props} />;
}

export type MenubarTriggerProps = React.ComponentProps<typeof MenubarPrimitive.Trigger>;

/** The menu's name in the bar. */
function MenubarTrigger({ className, ...props }: MenubarTriggerProps) {
  return (
    <MenubarPrimitive.Trigger
      data-slot="menubar-trigger"
      className={cn(
        "flex h-control-sm cursor-default items-center rounded-sm px-2 text-body font-medium outline-none select-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
        className,
      )}
      {...props}
    />
  );
}

export type MenubarContentProps = React.ComponentProps<typeof MenubarPrimitive.Content> & EdgeProps;

/** The menu, in a portal at the end of the page so nothing clips it. */
function MenubarContent({ className, bordered, align = "start", sideOffset = 4, ...props }: MenubarContentProps) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        data-slot="menubar-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          menuContentClasses,
          edgeVariants({ bordered }),
          "max-h-(--radix-menubar-content-available-height) origin-(--radix-menubar-content-transform-origin)",
          className,
        )}
        {...props}
      />
    </MenubarPrimitive.Portal>
  );
}

export type MenubarGroupProps = React.ComponentProps<typeof MenubarPrimitive.Group>;

function MenubarGroup(props: MenubarGroupProps) {
  return <MenubarPrimitive.Group data-slot="menubar-group" {...props} />;
}

export type MenubarItemProps = React.ComponentProps<typeof MenubarPrimitive.Item> & {
  /** Line the text up with items that have a check or an icon. */
  inset?: boolean;
  /** `destructive` for an item that deletes or removes. */
  variant?: "default" | "destructive";
};

/** One command. Name it with a verb: "Duplicate line". */
function MenubarItem({ className, inset, variant = "default", ...props }: MenubarItemProps) {
  return (
    <MenubarPrimitive.Item
      data-slot="menubar-item"
      data-inset={inset || undefined}
      data-variant={variant}
      className={cn(menuItemClasses, className)}
      {...props}
    />
  );
}

export type MenubarCheckboxItemProps = React.ComponentProps<typeof MenubarPrimitive.CheckboxItem>;

/** An item that turns something on or off, with a check when on. */
function MenubarCheckboxItem({ className, children, ...props }: MenubarCheckboxItemProps) {
  return (
    <MenubarPrimitive.CheckboxItem data-slot="menubar-checkbox-item" className={cn(menuCheckItemClasses, className)} {...props}>
      <span className={menuIndicatorClasses}>
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  );
}

export type MenubarRadioGroupProps = React.ComponentProps<typeof MenubarPrimitive.RadioGroup>;

/** Items of which exactly one is chosen. */
function MenubarRadioGroup(props: MenubarRadioGroupProps) {
  return <MenubarPrimitive.RadioGroup data-slot="menubar-radio-group" {...props} />;
}

export type MenubarRadioItemProps = React.ComponentProps<typeof MenubarPrimitive.RadioItem>;

function MenubarRadioItem({ className, children, ...props }: MenubarRadioItemProps) {
  return (
    <MenubarPrimitive.RadioItem data-slot="menubar-radio-item" className={cn(menuCheckItemClasses, className)} {...props}>
      <span className={menuIndicatorClasses}>
        <MenubarPrimitive.ItemIndicator>
          <DotIcon className="size-5" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  );
}

export type MenubarLabelProps = React.ComponentProps<typeof MenubarPrimitive.Label> & { inset?: boolean };

/** A heading for a group of items. Not clickable. */
function MenubarLabel({ className, inset, ...props }: MenubarLabelProps) {
  return (
    <MenubarPrimitive.Label
      data-slot="menubar-label"
      data-inset={inset || undefined}
      className={cn(menuLabelClasses, className)}
      {...props}
    />
  );
}

export type MenubarSeparatorProps = React.ComponentProps<typeof MenubarPrimitive.Separator>;

function MenubarSeparator({ className, ...props }: MenubarSeparatorProps) {
  return <MenubarPrimitive.Separator data-slot="menubar-separator" className={cn(menuSeparatorClasses, className)} {...props} />;
}

export type MenubarShortcutProps = React.ComponentProps<"kbd">;

/** The item's keyboard shortcut, at the end of the row: ⌘D. It only shows the keys; the app handles them. */
function MenubarShortcut({ className, ...props }: MenubarShortcutProps) {
  return <Kbd data-slot="menubar-shortcut" className={cn(menuShortcutClasses, className)} {...props} />;
}

export type MenubarSubProps = React.ComponentProps<typeof MenubarPrimitive.Sub>;

/** A submenu: a MenubarSubTrigger and a MenubarSubContent. */
function MenubarSub(props: MenubarSubProps) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />;
}

export type MenubarSubTriggerProps = React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & { inset?: boolean };

function MenubarSubTrigger({ className, inset, children, ...props }: MenubarSubTriggerProps) {
  return (
    <MenubarPrimitive.SubTrigger
      data-slot="menubar-sub-trigger"
      data-inset={inset || undefined}
      className={cn(menuSubTriggerClasses, className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" />
    </MenubarPrimitive.SubTrigger>
  );
}

export type MenubarSubContentProps = React.ComponentProps<typeof MenubarPrimitive.SubContent> & EdgeProps;

function MenubarSubContent({ className, bordered, ...props }: MenubarSubContentProps) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.SubContent
        data-slot="menubar-sub-content"
        className={cn(menuContentClasses, edgeVariants({ bordered }), "origin-(--radix-menubar-content-transform-origin)", className)}
        {...props}
      />
    </MenubarPrimitive.Portal>
  );
}

export {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
};

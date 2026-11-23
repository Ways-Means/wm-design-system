import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { cn } from "../lib/cn";
import { type EdgeProps, edgeVariants, popoverContentClasses } from "../lib/menu";

export type PopoverProps = React.ComponentProps<typeof PopoverPrimitive.Root>;

/**
 * Content that floats next to its trigger without blocking the page: a
 * PopoverTrigger and a PopoverContent. For a choice from a list use
 * Combobox; for commands use DropdownMenu.
 */
function Popover(props: PopoverProps) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

export type PopoverTriggerProps = React.ComponentProps<typeof PopoverPrimitive.Trigger>;

function PopoverTrigger(props: PopoverTriggerProps) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

export type PopoverAnchorProps = React.ComponentProps<typeof PopoverPrimitive.Anchor>;

/** Places the popover against something other than its trigger. */
function PopoverAnchor(props: PopoverAnchorProps) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

export type PopoverContentProps = React.ComponentProps<typeof PopoverPrimitive.Content> & EdgeProps;

/** The floating panel, in a portal at the end of the page so nothing clips it. 288px wide unless `className` sets a width. */
function PopoverContent({ className, bordered, align = "center", sideOffset = 4, ...props }: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(popoverContentClasses, edgeVariants({ bordered }), "origin-(--radix-popover-content-transform-origin)", className)}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}

export { Popover, PopoverAnchor, PopoverContent, PopoverTrigger };

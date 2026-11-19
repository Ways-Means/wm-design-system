import * as React from "react";
import { Tooltip as TooltipPrimitive } from "radix-ui";
import { cn } from "../lib/cn";

export type TooltipProviderProps = React.ComponentProps<typeof TooltipPrimitive.Provider>;

/**
 * Optional, around the app: once one tooltip has shown, the next shows at
 * once. Each Tooltip works without it.
 */
function TooltipProvider({ delayDuration = 500, ...props }: TooltipProviderProps) {
  return <TooltipPrimitive.Provider data-slot="tooltip-provider" delayDuration={delayDuration} {...props} />;
}

export type TooltipProps = React.ComponentProps<typeof TooltipPrimitive.Root>;

/**
 * A short label shown on hover and on keyboard focus after half a second: a
 * TooltipTrigger and a TooltipContent. Never the only way to learn what a
 * control does (touch never shows it), and never interactive.
 */
function Tooltip({ delayDuration = 500, ...props }: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipPrimitive.Provider>
  );
}

export type TooltipTriggerProps = React.ComponentProps<typeof TooltipPrimitive.Trigger>;

/** What the tooltip describes. Wrap a Button in it with `asChild`. */
function TooltipTrigger(props: TooltipTriggerProps) {
  return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

export type TooltipContentProps = React.ComponentProps<typeof TooltipPrimitive.Content>;

/** The label: a few words, no full stop. */
function TooltipContent({ className, sideOffset = 4, ...props }: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "z-(--wm-z-popover) w-fit max-w-xs origin-(--radix-tooltip-content-transform-origin) rounded-sm bg-foreground px-2 py-1 text-[length:var(--wm-size-text-xs)] text-background data-[state=delayed-open]:animate-wm-fade-in data-[state=instant-open]:animate-wm-fade-in",
          className,
        )}
        {...props}
      />
    </TooltipPrimitive.Portal>
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };

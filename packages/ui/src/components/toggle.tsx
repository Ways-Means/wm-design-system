import * as React from "react";
import { cva } from "class-variance-authority";
import { Toggle as TogglePrimitive } from "radix-ui";
import { cn } from "../lib/cn";

// Button's ghost look and sizes, with an on state on accent. Its own classes
// rather than buttonVariants, which has no pressed state; a test keeps the
// sizes equal to Button's.
const toggleVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-control border-0 bg-transparent py-0 text-body font-medium whitespace-nowrap text-foreground transition-[background-color] duration-(--wm-motion-duration-fast) ease-standard outline-none select-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground data-[state=on]:hover:bg-accent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      size: {
        md: "h-control-md px-3",
        sm: "h-control-sm px-2",
        xs: "h-control-xs px-1.5",
        icon: "size-control-md",
        "icon-sm": "size-control-sm",
      },
    },
    defaultVariants: { size: "md" },
  },
);

type ToggleBaseProps = Omit<React.ComponentProps<typeof TogglePrimitive.Root>, "aria-label">;

/** A toggle with a visible label. */
type LabelledToggleProps = ToggleBaseProps & {
  size?: "md" | "sm" | "xs";
  "aria-label"?: string;
};

/** An icon-only toggle: it has no visible text, so it must be named. */
type IconToggleProps = ToggleBaseProps & {
  size: "icon" | "icon-sm";
  "aria-label": string;
};

export type ToggleProps = LabelledToggleProps | IconToggleProps;

/** One thing on or off, such as Bold. Its state is read as pressed. */
function Toggle({ className, size = "md", ...props }: ToggleProps) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      data-size={size}
      className={cn(toggleVariants({ size }), className)}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };

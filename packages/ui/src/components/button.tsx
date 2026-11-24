import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "../lib/cn";

// Filled, borderless, quiet. One primary button per place. Vertical padding
// is set to none, not left to the app: without Tailwind's preflight an app's
// own button padding would push a link off its line of text.
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-control border border-transparent py-0 text-body font-medium whitespace-nowrap transition-[background-color,filter] duration-(--wm-motion-duration-fast) ease-standard outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:not-disabled:brightness-95 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-secondary text-secondary-foreground hover:bg-secondary-hover",
        primary: "bg-primary text-primary-foreground hover:brightness-110",
        destructive: "bg-destructive-wash text-destructive hover:brightness-95",
        ghost: "bg-transparent text-foreground hover:bg-secondary",
        link: "h-auto bg-transparent px-0 font-normal text-accent-foreground underline-offset-4 hover:underline",
      },
      size: {
        md: "h-control-md px-3",
        sm: "h-control-sm px-2",
        xs: "h-control-xs px-1.5",
        icon: "size-control-md",
        "icon-sm": "size-control-sm",
      },
    },
    // A link reads as text: no control height or padding, whatever the size.
    compoundVariants: [{ variant: "link", size: ["md", "sm", "xs"], className: "h-auto px-0" }],
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>["variant"]>;

type ButtonBaseProps = Omit<React.ComponentProps<"button">, "aria-label"> & {
  variant?: ButtonVariant;
  /** Render the child element (a link, say) with the button's look instead of a `button` element. */
  asChild?: boolean;
};

/** A button with a visible label. */
type LabelledButtonProps = ButtonBaseProps & {
  size?: "md" | "sm" | "xs";
  "aria-label"?: string;
};

/** An icon-only button: it has no visible text, so it must be named. */
type IconButtonProps = ButtonBaseProps & {
  size: "icon" | "icon-sm";
  "aria-label": string;
};

export type ButtonProps = LabelledButtonProps | IconButtonProps;

function Button({ className, variant = "default", size = "md", asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };

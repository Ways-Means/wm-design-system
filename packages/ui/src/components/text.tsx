import * as React from "react";
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "../lib/cn";

const textVariants = cva("", {
  variants: {
    variant: {
      body: "text-body text-foreground",
      /** Quiet, small, secondary: a note beside or under something. */
      hint: "text-[length:var(--wm-size-text-xs)] font-normal text-muted-foreground",
      label: "text-body font-medium text-foreground",
    },
  },
  defaultVariants: { variant: "body" },
});

export type TextVariant = "body" | "hint" | "label";

export type TextProps = React.ComponentProps<"span"> & {
  variant?: TextVariant;
  /** Render the child element (a `p`, say) with the text style instead of a `span`. */
  asChild?: boolean;
};

function Text({ className, variant = "body", asChild = false, ...props }: TextProps) {
  const Comp = asChild ? Slot.Root : "span";
  return <Comp data-slot="text" data-variant={variant} className={cn(textVariants({ variant }), className)} {...props} />;
}

export { Text, textVariants };

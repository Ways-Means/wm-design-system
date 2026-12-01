import * as React from "react";
import { Slot } from "radix-ui";
import { cn } from "../lib/cn";

export type EmptyProps = React.ComponentProps<"p"> & {
  /** Render the child element (a `td` spanning the row, say) with Empty's look instead of a `p`. */
  asChild?: boolean;
};

/**
 * Where a list or page has nothing yet: one quiet sentence, saying what will
 * be here and how to add the first. A link-style Button can be the way in.
 */
function Empty({ className, asChild = false, ...props }: EmptyProps) {
  const Comp = asChild ? Slot.Root : "p";
  return <Comp data-slot="empty" className={cn("m-0 p-3 text-body text-muted-foreground", className)} {...props} />;
}

export { Empty };

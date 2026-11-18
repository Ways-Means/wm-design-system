import * as React from "react";
import { cn } from "../lib/cn";
import { useFieldControl } from "./field";

// Bordered, on the card colour, at the standard control height.
export const controlClasses =
  "h-control-md w-full min-w-0 rounded-control border border-border-strong bg-card px-2 text-body text-foreground transition-colors duration-(--wm-motion-duration-fast) outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20";

export type InputProps = React.ComponentProps<"input">;

function Input({ className, type = "text", id, "aria-describedby": describedBy, "aria-invalid": invalid, ...props }: InputProps) {
  const control = useFieldControl({ id, "aria-describedby": describedBy, "aria-invalid": invalid });
  return <input type={type} data-slot="input" className={cn(controlClasses, className)} {...control} {...props} />;
}

export { Input };

import * as React from "react";
import { Slot } from "radix-ui";
import { cn } from "../lib/cn";

export type CardProps = React.ComponentProps<"div"> & {
  /** Render the child element (a `label` around a radio, say) with the card's look instead of a `div`. */
  asChild?: boolean;
};

/**
 * A surface that holds one thing. As a `label` around a RadioGroupItem or
 * Checkbox it is a choice: it shows itself chosen while that control is
 * checked, so the app sets nothing on the Card. Its description then
 * darkens: muted-foreground on accent misses 4.5:1.
 */
function Card({ className, asChild = false, ...props }: CardProps) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="card"
      className={cn(
        "flex flex-col gap-1.5 rounded-lg border border-border bg-card px-2.5 py-2 text-body text-card-foreground has-[[data-state=checked]]:border-ring has-[[data-state=checked]]:bg-accent has-[[data-state=checked]]:ring-1 has-[[data-state=checked]]:ring-ring has-[[data-state=checked]]:[&_[data-slot=card-description]]:text-foreground/70 [label&]:cursor-pointer",
        className,
      )}
      {...props}
    />
  );
}

export type CardHeaderProps = React.ComponentProps<"div">;

function CardHeader({ className, ...props }: CardHeaderProps) {
  return <div data-slot="card-header" className={cn("grid gap-0.5", className)} {...props} />;
}

export type CardTitleProps = React.ComponentProps<"div">;

function CardTitle({ className, ...props }: CardTitleProps) {
  return <div data-slot="card-title" className={cn("font-semibold", className)} {...props} />;
}

export type CardDescriptionProps = React.ComponentProps<"div">;

/** A line under the title, in `muted-foreground`. */
function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-[length:var(--wm-size-text-xs)] text-muted-foreground", className)}
      {...props}
    />
  );
}

export type CardContentProps = React.ComponentProps<"div">;

function CardContent({ className, ...props }: CardContentProps) {
  return <div data-slot="card-content" className={cn(className)} {...props} />;
}

export type CardFooterProps = React.ComponentProps<"div">;

/** Actions, at the end. */
function CardFooter({ className, ...props }: CardFooterProps) {
  return <div data-slot="card-footer" className={cn("flex items-center justify-end gap-1.5", className)} {...props} />;
}

export { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };

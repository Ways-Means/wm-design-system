import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../lib/cn";

// A plain (`default`) Button inside takes the Alert's colour, with no fill and
// a currentColor edge, so it reads on every wash. Other Button variants keep
// their look.
const alertVariants = cva(
  "flex w-full flex-wrap items-center gap-x-3 gap-y-1.5 px-4 py-2 text-body [&_[data-slot=button][data-variant=default]]:border-current [&_[data-slot=button][data-variant=default]]:bg-transparent [&_[data-slot=button][data-variant=default]]:text-current [&_[data-slot=button][data-variant=default]]:hover:bg-current/12",
  {
    variants: {
      tone: {
        info: "bg-accent text-accent-foreground",
        warn: "bg-warn-wash text-warn",
        destructive: "bg-destructive-wash text-destructive",
        neutral: "bg-secondary text-foreground",
      },
      variant: {
        band: "border-b border-border",
        inset: "rounded-md",
      },
    },
    defaultVariants: { tone: "info", variant: "band" },
  },
);

export type AlertTone = "info" | "warn" | "destructive" | "neutral";
export type AlertVariant = "band" | "inset";

export type AlertProps = React.ComponentProps<"div"> & {
  /** `info` (default), `warn`, `destructive` or `neutral`. */
  tone?: AlertTone;
  /** `band` (default): edge to edge with a rule under it. `inset`: rounded, inside a window or dialog. */
  variant?: AlertVariant;
};

/**
 * A message about a place: a description, an optional title and actions.
 * Read as `alert` when its tone is `destructive` or `warn`, as `status`
 * otherwise; pass `role` to change that. Either is announced only when it
 * appears after the page has loaded, so render it when the news arrives.
 */
function Alert({ className, tone = "info", variant = "band", role, ...props }: AlertProps) {
  return (
    <div
      data-slot="alert"
      data-tone={tone}
      data-variant={variant}
      role={role ?? (tone === "destructive" || tone === "warn" ? "alert" : "status")}
      className={cn(alertVariants({ tone, variant }), className)}
      {...props}
    />
  );
}

export type AlertTitleProps = React.ComponentProps<"strong">;

/** A few words in bold, at the start of the AlertDescription. Optional. */
function AlertTitle({ className, ...props }: AlertTitleProps) {
  return <strong data-slot="alert-title" className={cn("font-semibold", className)} {...props} />;
}

export type AlertDescriptionProps = React.ComponentProps<"div">;

/** What happened and what to do. It takes the room; the actions wrap below it when the line is narrow. */
function AlertDescription({ className, ...props }: AlertDescriptionProps) {
  return <div data-slot="alert-description" className={cn("min-w-0 flex-1 basis-60", className)} {...props} />;
}

export type AlertActionsProps = React.ComponentProps<"div">;

/** Buttons for the way out, at the end of the line. Use `size="sm"`. */
function AlertActions({ className, ...props }: AlertActionsProps) {
  return <div data-slot="alert-actions" className={cn("flex shrink-0 flex-wrap gap-1.5", className)} {...props} />;
}

export { Alert, AlertActions, AlertDescription, AlertTitle, alertVariants };

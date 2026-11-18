import * as React from "react";
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "../lib/cn";

const badgeVariants = cva(
  "inline-flex h-5 w-fit shrink-0 items-center gap-1 rounded-sm px-2 text-[length:var(--wm-size-text-xs)] font-medium whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-3",
  {
    variants: {
      tone: {
        neutral: "bg-secondary text-secondary-foreground",
        accent: "bg-accent text-accent-foreground",
        warn: "bg-warn-wash text-warn",
        good: "bg-good-wash text-good",
        destructive: "bg-destructive-wash text-destructive",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

// Written out in full so Tailwind sees every class. The keys are the tokens'
// cost categories (color.category.*); a test keeps them in step.
const categoryClasses = {
  invoice: "bg-category-invoice-bg text-category-invoice-fg",
  timecard: "bg-category-timecard-bg text-category-timecard-fg",
  expense: "bg-category-expense-bg text-category-expense-fg",
  check: "bg-category-check-bg text-category-check-fg",
  "petty-cash": "bg-category-petty-cash-bg text-category-petty-cash-fg",
  "credit-card": "bg-category-credit-card-bg text-category-credit-card-fg",
  eft: "bg-category-eft-bg text-category-eft-fg",
  projection: "bg-category-projection-bg text-category-projection-fg",
  internal: "bg-category-internal-bg text-category-internal-fg",
} as const;

export type BadgeTone = "neutral" | "accent" | "warn" | "good" | "destructive";
export type BadgeCategory = keyof typeof categoryClasses;

type BadgeBaseProps = React.ComponentProps<"span"> & { asChild?: boolean };

/** A status or label: either a tone, or a cost category's own colours. */
export type BadgeProps = BadgeBaseProps &
  ({ tone?: BadgeTone; category?: never } | { category: BadgeCategory; tone?: never });

function Badge({ className, tone, category, asChild = false, ...props }: BadgeProps) {
  const Comp = asChild ? Slot.Root : "span";
  return (
    <Comp
      data-slot="badge"
      data-tone={category ? undefined : (tone ?? "neutral")}
      data-category={category}
      className={cn(badgeVariants({ tone: category ? null : tone }), category && categoryClasses[category], className)}
      {...props}
    />
  );
}

const badgeCategories = Object.keys(categoryClasses) as BadgeCategory[];

export { Badge, badgeVariants, badgeCategories };

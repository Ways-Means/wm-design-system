import * as React from "react";
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";
import { categories, categoryClass, type Category } from "../lib/category";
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

export type BadgeTone = "neutral" | "accent" | "warn" | "good" | "destructive";
export type BadgeCategory = Category;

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
      className={cn(badgeVariants({ tone: category ? null : tone }), category && categoryClass(category), className)}
      {...props}
    />
  );
}

const badgeCategories = categories;

export { Badge, badgeVariants, badgeCategories };

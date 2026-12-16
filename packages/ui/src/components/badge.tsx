import * as React from "react";
import { cva } from "class-variance-authority";
import { Slot } from "radix-ui";
import { categories, categoryClass, type Category } from "../lib/category";
import { cn } from "../lib/cn";

const badgeVariants = cva(
  "inline-flex h-5 w-fit shrink-0 items-center gap-1 rounded-sm px-2 text-caption font-medium whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-3",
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

/**
 * A status or label: a tone, a cost category's own colours, or `tint`, a
 * colour known only at runtime (a label's chosen colour), drawn as a soft fill
 * behind `foreground` text. Only one of the three.
 */
export type BadgeProps = BadgeBaseProps &
  (
    | { tone?: BadgeTone; category?: never; tint?: never }
    | { category: BadgeCategory; tone?: never; tint?: never }
    | { tint: string; tone?: never; category?: never }
  );

function Badge({ className, tone, category, tint, style, asChild = false, ...props }: BadgeProps) {
  const Comp = asChild ? Slot.Root : "span";
  const own = category ?? tint;
  return (
    <Comp
      data-slot="badge"
      data-tone={own ? undefined : (tone ?? "neutral")}
      data-category={category}
      data-tint={tint ? "" : undefined}
      className={cn(
        badgeVariants({ tone: own ? null : tone }),
        category && categoryClass(category),
        tint && "bg-tint/16 text-foreground",
        className,
      )}
      // The runtime colour goes in only as --wm-tint, which the tint utilities read.
      style={tint ? ({ "--wm-tint": tint, ...style } as React.CSSProperties) : style}
      {...props}
    />
  );
}

const badgeCategories = categories;

export { Badge, badgeVariants, badgeCategories };

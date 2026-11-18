import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "../lib/cn";

// Figures line up: the mono face, tabular, right-aligned.
const numVariants = cva("font-mono text-[length:var(--wm-size-text-sm)] tabular-nums text-right", {
  variants: {
    tone: {
      over: "text-destructive",
      under: "text-good",
    },
  },
});

export type NumTone = "over" | "under";

export type NumProps = Omit<React.ComponentProps<"span">, "children"> & {
  /** The figure as it should read, already formatted. Num never formats or calculates. */
  children: React.ReactNode;
  /** `over` a budget or limit, or `under` it. */
  tone?: NumTone;
};

function Num({ className, tone, ...props }: NumProps) {
  return <span data-slot="num" data-tone={tone} className={cn(numVariants({ tone }), className)} {...props} />;
}

export { Num, numVariants };

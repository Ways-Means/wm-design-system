import * as React from "react";
import { cn } from "../lib/cn";

export type KbdProps = React.ComponentProps<"kbd">;

/** A key or shortcut, as in a menu: ⌘S. */
function Kbd({ className, ...props }: KbdProps) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-xs bg-muted px-1 font-sans text-[length:var(--wm-size-text-xs)] font-medium text-muted-foreground select-none [&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    />
  );
}

export type KbdGroupProps = React.ComponentProps<"kbd">;

function KbdGroup({ className, ...props }: KbdGroupProps) {
  return <kbd data-slot="kbd-group" className={cn("inline-flex items-center gap-1", className)} {...props} />;
}

export { Kbd, KbdGroup };

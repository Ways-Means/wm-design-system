import * as React from "react";
import { Slot } from "radix-ui";
import { cn } from "../lib/cn";

// A Panel is a region named by its PanelTitle.
const PanelTitleId = React.createContext<string | undefined>(undefined);

export type PanelProps = React.ComponentProps<"section">;

/** A titled region with a head and a scrolling body: a panel docked beside the work. */
function Panel({ className, ...props }: PanelProps) {
  const titleId = React.useId();
  return (
    <PanelTitleId value={titleId}>
      <section
        data-slot="panel"
        aria-labelledby={props["aria-label"] ? undefined : titleId}
        className={cn("flex min-h-0 flex-col text-body text-foreground", className)}
        {...props}
      />
    </PanelTitleId>
  );
}

export type PanelHeaderProps = React.ComponentProps<"div"> & {
  /** Show a ⠿ and the move cursor, for a panel the app lets people drag. Moving it is the app's. */
  grip?: boolean;
};

function PanelHeader({ className, grip = false, children, ...props }: PanelHeaderProps) {
  return (
    <div
      data-slot="panel-header"
      data-grip={grip || undefined}
      className={cn("flex flex-none items-center gap-2 pt-2 pr-3 pb-1 pl-4", grip && "cursor-move", className)}
      {...props}
    >
      {grip && (
        <span aria-hidden="true" className="text-muted-foreground select-none">
          ⠿
        </span>
      )}
      {children}
    </div>
  );
}

export type PanelTitleProps = React.ComponentProps<"h2"> & {
  /** Render the child heading (an `h3`, say) instead of an `h2`. */
  asChild?: boolean;
};

/** Short and in sentence case; it shows in capitals. */
function PanelTitle({ className, asChild = false, ...props }: PanelTitleProps) {
  const Comp = asChild ? Slot.Root : "h2";
  return (
    <Comp
      data-slot="panel-title"
      id={React.useContext(PanelTitleId)}
      className={cn(
        "m-0 min-w-0 flex-1 truncate text-[length:var(--wm-size-text-sm)] font-semibold tracking-[0.05em] uppercase",
        className,
      )}
      {...props}
    />
  );
}

export type PanelActionsProps = React.ComponentProps<"div">;

/** Icon Buttons at the end of the head. */
function PanelActions({ className, ...props }: PanelActionsProps) {
  return <div data-slot="panel-actions" className={cn("ml-auto flex items-center gap-1", className)} {...props} />;
}

export type PanelBodyProps = React.ComponentProps<"div">;

function PanelBody({ className, ...props }: PanelBodyProps) {
  return <div data-slot="panel-body" className={cn("flex min-h-0 flex-1 flex-col overflow-auto", className)} {...props} />;
}

export { Panel, PanelActions, PanelBody, PanelHeader, PanelTitle };

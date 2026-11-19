import * as React from "react";
import { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import { cn } from "../lib/cn";
import { useReturnFocus } from "../lib/focus";
import { Button } from "./button";
import { modalClasses, overlayClasses } from "./dialog";

export type AlertDialogProps = React.ComponentProps<typeof AlertDialogPrimitive.Root>;

/**
 * A confirm for something that can't be undone. Unlike Dialog, clicking the
 * backdrop does nothing: only Cancel, Escape or the action close it.
 */
function AlertDialog(props: AlertDialogProps) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

export type AlertDialogTriggerProps = React.ComponentProps<typeof AlertDialogPrimitive.Trigger>;

function AlertDialogTrigger(props: AlertDialogTriggerProps) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

export type AlertDialogContentProps = React.ComponentProps<typeof AlertDialogPrimitive.Content>;

/** The window: a title, a description and a footer with Cancel and the action. */
function AlertDialogContent({ className, onOpenAutoFocus, onCloseAutoFocus, ...props }: AlertDialogContentProps) {
  const focus = useReturnFocus(onOpenAutoFocus, onCloseAutoFocus);
  return (
    <AlertDialogPrimitive.Portal>
      <AlertDialogPrimitive.Overlay data-slot="alert-dialog-overlay" className={overlayClasses} />
      <AlertDialogPrimitive.Content
        data-slot="alert-dialog-content"
        className={cn(modalClasses, "max-w-sm gap-2 px-5 pt-4 pb-3", className)}
        {...focus}
        {...props}
      />
    </AlertDialogPrimitive.Portal>
  );
}

export type AlertDialogTitleProps = React.ComponentProps<typeof AlertDialogPrimitive.Title>;

/** The question, naming the thing: "Delete Harbor Coffee?" */
function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps) {
  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      className={cn("m-0 text-[length:var(--wm-size-text-lg)] leading-tight font-semibold", className)}
      {...props}
    />
  );
}

export type AlertDialogDescriptionProps = React.ComponentProps<typeof AlertDialogPrimitive.Description>;

/** What will happen, in a sentence. */
function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps) {
  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      className={cn("m-0 text-muted-foreground", className)}
      {...props}
    />
  );
}

export type AlertDialogFooterProps = React.ComponentProps<"div">;

function AlertDialogFooter({ className, ...props }: AlertDialogFooterProps) {
  return <div data-slot="alert-dialog-footer" className={cn("mt-2 flex justify-end gap-2", className)} {...props} />;
}

export type AlertDialogCancelProps = React.ComponentProps<typeof AlertDialogPrimitive.Cancel>;

/** Closes without doing anything. It has focus when the dialog opens. */
function AlertDialogCancel(props: AlertDialogCancelProps) {
  return (
    <Button asChild>
      <AlertDialogPrimitive.Cancel data-slot="alert-dialog-cancel" {...props} />
    </Button>
  );
}

export type AlertDialogActionProps = React.ComponentProps<typeof AlertDialogPrimitive.Action> & {
  /** `destructive` for deletes and other losses; `primary` when nothing is lost. */
  variant?: "destructive" | "primary";
};

/** Does the thing, then closes. Name it with a verb: "Delete", not "OK". */
function AlertDialogAction({ variant = "destructive", ...props }: AlertDialogActionProps) {
  return (
    <Button variant={variant} asChild>
      <AlertDialogPrimitive.Action data-slot="alert-dialog-action" {...props} />
    </Button>
  );
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
};

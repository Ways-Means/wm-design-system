import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Dialog as DialogPrimitive } from "radix-ui";
import { XIcon } from "lucide-react";
import { cn } from "../lib/cn";
import { useReturnFocus } from "../lib/focus";
import { Button } from "./button";

// Shared by Dialog and AlertDialog: the backdrop, and the window's place,
// layer, surface and motion.
export const overlayClasses =
  "fixed inset-0 z-(--wm-z-modal) bg-overlay data-[state=open]:animate-wm-fade-in data-[state=closed]:animate-wm-fade-out";
export const modalClasses =
  "fixed top-1/2 left-1/2 z-(--wm-z-modal) flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-panel bg-popover text-body text-popover-foreground shadow-dialog outline-none data-[state=open]:animate-wm-pop-in data-[state=closed]:animate-wm-pop-out";

const dialogContentVariants = cva(modalClasses, {
  variants: {
    size: {
      sm: "max-w-sm",
      md: "max-w-lg",
      lg: "max-w-5xl",
    },
  },
  defaultVariants: { size: "md" },
});

export type DialogSize = NonNullable<VariantProps<typeof dialogContentVariants>["size"]>;

export type DialogProps = React.ComponentProps<typeof DialogPrimitive.Root>;

/** A modal window. Holds a DialogTrigger and a DialogContent. */
function Dialog(props: DialogProps) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

export type DialogTriggerProps = React.ComponentProps<typeof DialogPrimitive.Trigger>;

function DialogTrigger(props: DialogTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

export type DialogCloseProps = React.ComponentProps<typeof DialogPrimitive.Close>;

/** Closes the dialog. Wrap a Button in it with `asChild`. */
function DialogClose(props: DialogCloseProps) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

export type DialogContentProps = React.ComponentProps<typeof DialogPrimitive.Content> & {
  /** `sm` for a short question, `md` for a form, `lg` for a preview or a table. */
  size?: DialogSize;
  /** A close button in the top corner, for dialogs with no Cancel in the footer. */
  showCloseButton?: boolean;
};

/**
 * The window, over a backdrop, in a portal at the end of the page. When it
 * closes, focus goes back to whatever had it when it opened, with or without a
 * DialogTrigger.
 */
function DialogContent({
  className,
  children,
  size,
  showCloseButton = false,
  onOpenAutoFocus,
  onCloseAutoFocus,
  ...props
}: DialogContentProps) {
  const focus = useReturnFocus(onOpenAutoFocus, onCloseAutoFocus);
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay data-slot="dialog-overlay" className={overlayClasses} />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        data-size={size ?? "md"}
        className={cn(dialogContentVariants({ size }), className)}
        {...focus}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close asChild>
            <Button variant="ghost" size="icon-sm" aria-label="Close" className="absolute top-3 right-3">
              <XIcon />
            </Button>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export type DialogHeaderProps = React.ComponentProps<"div">;

/** The title and its hint. */
function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <div data-slot="dialog-header" className={cn("flex flex-col gap-1 border-b border-border px-5 pt-4 pb-3", className)} {...props} />
  );
}

export type DialogTitleProps = React.ComponentProps<typeof DialogPrimitive.Title>;

/** What the dialog is for. Every dialog needs one; it names the dialog for screen readers. */
function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("m-0 text-[length:var(--wm-size-text-lg)] leading-tight font-semibold", className)}
      {...props}
    />
  );
}

export type DialogDescriptionProps = React.ComponentProps<typeof DialogPrimitive.Description>;

/** A sentence under the title. */
function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("m-0 text-[length:var(--wm-size-text-sm)] text-muted-foreground", className)}
      {...props}
    />
  );
}

export type DialogBodyProps = React.ComponentProps<"div">;

/** The content. It scrolls when the window is taller than the screen. */
function DialogBody({ className, ...props }: DialogBodyProps) {
  return <div data-slot="dialog-body" className={cn("min-h-0 flex-1 overflow-y-auto px-5 py-4", className)} {...props} />;
}

export type DialogFooterProps = React.ComponentProps<"div">;

/** The actions, at the end: Cancel first, the primary action last. */
function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex items-center justify-end gap-2 border-t border-border px-5 py-3", className)}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  dialogContentVariants,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
};

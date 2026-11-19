import * as React from "react";

type FocusHandler = ((event: Event) => void) | undefined;

/**
 * Radix returns focus to a dialog's DialogTrigger when it closes. A dialog
 * opened from state (no trigger, as most of The Means' are) would leave focus
 * nowhere, so remember what had focus when it opened and go back to that.
 */
export function useReturnFocus(onOpenAutoFocus: FocusHandler, onCloseAutoFocus: FocusHandler) {
  const opener = React.useRef<HTMLElement | null>(null);
  return {
    onOpenAutoFocus: (event: Event) => {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      onOpenAutoFocus?.(event);
    },
    onCloseAutoFocus: (event: Event) => {
      onCloseAutoFocus?.(event);
      if (event.defaultPrevented) return;
      const element = opener.current;
      if (element?.isConnected && element !== document.body) {
        event.preventDefault();
        element.focus();
      }
    },
  };
}

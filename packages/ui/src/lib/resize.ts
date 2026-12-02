import * as React from "react";

export type ResizeAxis = "x" | "y";

export type ResizeDragOptions = {
  /** `x` for a width (the pointer moves across), `y` for a height. */
  axis: ResizeAxis;
  /** The pointer went down on the handle. */
  onStart?: () => void;
  /** Pixels the pointer has moved along the axis since it went down. */
  onDelta: (pixels: number) => void;
  /** The pointer came up, or the drag was cancelled, with the last delta. */
  onEnd?: (pixels: number) => void;
};

/**
 * The pointer part of a resize handle: returns an `onPointerDown` that follows
 * the primary button until it comes up, reporting how far it has moved. While
 * it moves, `<html>` has `data-wm-resizing`, which styles.css uses to show the
 * resize cursor everywhere and stop text being selected.
 */
export function useResizeDrag(options: ResizeDragOptions) {
  const latest = React.useRef(options);
  latest.current = options;
  return React.useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const handle = e.currentTarget;
    const { axis } = latest.current;
    const from = axis === "x" ? e.clientX : e.clientY;
    let moved = 0;
    try {
      handle.setPointerCapture(e.pointerId);
    } catch {
      // A pointer the browser doesn't know (a synthetic event) can't be captured.
    }
    handle.dataset.dragging = "";
    document.documentElement.dataset.wmResizing = axis;
    latest.current.onStart?.();
    const move = (ev: PointerEvent) => {
      moved = (axis === "x" ? ev.clientX : ev.clientY) - from;
      latest.current.onDelta(moved);
    };
    const done = () => {
      handle.removeEventListener("pointermove", move);
      handle.removeEventListener("pointerup", done);
      handle.removeEventListener("pointercancel", done);
      delete handle.dataset.dragging;
      delete document.documentElement.dataset.wmResizing;
      latest.current.onEnd?.(moved);
    };
    handle.addEventListener("pointermove", move);
    handle.addEventListener("pointerup", done);
    handle.addEventListener("pointercancel", done);
  }, []);
}

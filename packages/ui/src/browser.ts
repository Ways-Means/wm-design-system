// The build for a page with no build step (a Claude artifact), as
// dist/browser.js: the components with React, ReactDOM and htm bundled in, so
// the page imports one module and there is only ever one React.
//
//   import { html, render, Button } from ".../@ways-means/ui@<version>/dist/browser.js";
//   render(html`<${Button}>Save<//>`, document.getElementById("root"));
import * as React from "react";
import { createRoot } from "react-dom/client";
import htm from "htm";

export * from "./index";
export { React, createRoot };

/** JSX-like markup without a compiler: html`<${Button} variant="ghost">Save<//>`. */
export const html = htm.bind(React.createElement);

/** Render into `container`, replacing what it held. */
export function render(element: React.ReactNode, container: Element) {
  const root = createRoot(container);
  root.render(element);
  return root;
}

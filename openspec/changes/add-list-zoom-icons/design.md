# Design

## Context

`packages/ui/vendor/lucide-react` holds the whole lucide 1.75.0 set, and `src/icons.ts` re-exports the icons in use, so the bundler keeps only those. All four icons are in the vendored set (`list-indent-decrease`, `list-indent-increase`, `zoom-in`, `zoom-out`), so the set itself doesn't change.

## Decisions

- **Export by lucide's name with the `Icon` suffix**, as the others are. No aliases: an app moving off `lucide-react` renames `ZoomIn` to `ZoomInIcon`, as it did for the earlier icons.
- **The Storybook requirement drops "fifteen".** The page reads the exports, so the count only goes stale; the list in Exported icons is the one place it's fixed.
- **Figma:** the four are drawn from the vendored path data at 16px with the stroke bound to `color/foreground`, like the other fifteen, and placed with them on the Icons page. Their Code Connect entries are added by hand with the rest (the `vendor-icons` change's task).

## Risks / Trade-offs

- [Each export adds to `browser.js`] → Four small icons; the browser test pins the count at nineteen.

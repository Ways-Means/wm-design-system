# Design

## Context

`@ways-means/ui` 0.1.0 has the first primitives (see the `components` spec).
Its rules are enforced by `test/rules.test.ts`: role utilities only, typed
`cva` variants, a story and an MDX page per component. Phase A already put
the overlay values in the tokens: `z.popover`/`z.modal`, `shadow.popover`/
`shadow.dialog`, `motion.duration.fast` and `motion.ease`, and `color.popover`.
The one value missing is a backdrop colour.

The Means will consume these with Tailwind's preflight off and its old
styles in a `legacy` layer under the utilities. Overlays render in a portal
at the end of `body`, outside `.app`.

## Goals / Non-Goals

**Goals:**
- Overlays The Means can move its 18 dialogs, its confirms, its menus and its browser menu bar onto without new variants.
- Behaviour that Radix gives (focus, Escape layering, scroll lock, portals) checked in stories, not re-implemented.

**Non-Goals:**
- Migrating The Means. That is separate PRs in the-means.
- Grid editing: Cell's suggestion list and LineCombo move to Combobox in phase G.
- Sheet/Drawer, HoverCard, NavigationMenu and toasts (Sonner, phase E).
- Components in Figma (phase F).

## Decisions

**shadcn source on the unified `radix-ui` package, as in 0.1.0.** Add each
with the shadcn CLI (`radix-nova`), then rewrite to the role names. The Dialog,
DropdownMenu, ContextMenu, Popover, Tooltip, AlertDialog and Menubar
primitives come from `radix-ui`, so the only new dependency is `cmdk` for
Command. Alternative: a headless library per pattern (Ariakit, React Aria).
Rejected to keep one primitive layer.

**Dialog takes structure as parts, not props.** `DialogContent`,
`DialogHeader`, `DialogTitle`, `DialogDescription` (the hint), `DialogBody`
and `DialogFooter`, as shadcn does, with `size` on the content. The Means'
dialogs vary too much (forms, previews, imports with tables) for a single
`title`/`actions` prop API. A `DialogFooter` puts the primary button last,
which matches The Means today.

**AlertDialog is separate from Dialog.** It uses Radix's AlertDialog, which
ignores backdrop clicks and focuses Cancel first, which is the right default
for deletes. Its action button takes Button's `destructive` (default) or
`primary` variant.

**One `color.overlay` role, two scrim primitives.** The Means uses black at
28% and 42% today; one value per appearance replaces both. Black at 30% in
light keeps the page readable behind a form; 50% in dark is needed for the
same separation on a dark page. `board` and `site` inherit The Means' values
through the theme layering. Alternative: a `backdrop-blur` like the bar.
Rejected because it is slow on large budget grids.

**Animations use the motion tokens and respect reduced motion.** Four
keyframe utilities in `styles.css` (`animate-wm-fade-in|out`,
`animate-wm-pop-in|out`) run at `motion.duration.fast` with `motion.ease`,
and only under `prefers-reduced-motion: no-preference`. That replaces
shadcn's `tw-animate-css` classes, whose `data-open:`/`data-closed:` variants
never match Radix's `data-state` anyway. Dialogs fade and scale both ways.
Menus, popovers and tooltips only animate opening: an exit animation keeps a
closing menu mounted, and Radix's Menubar then fails to move from one open
menu to the next with the arrow keys (found in the Menubar story).

**Combobox is generic over its value.** `Combobox<T>` takes `options:
{ value: T; label: string }[]`, `value`, `onValueChange`, and an optional
`renderOption`. It is the only new component with logic of its own; the rest
are styled Radix parts.

**Menubar is a component, not The Means' data model.** The Means keeps
`MenuBar`'s data (it drives the native Tauri menu) and renders it in the
browser with `Menubar`, `MenubarMenu`, `MenubarItem` and the rest.

**Radix's measurement variables are allowed.** Menus and popovers size
and place themselves with `--radix-*` variables (available height, trigger
width, transform origin). They never colour anything, so the components spec
names them as the one exception to "only `--wm-*`", and the rules test
checks Tailwind's `-(--x)` shorthand for any other variable.

**Command's separator is drawn, not announced.** cmdk renders its separator
as `role="separator"` inside the listbox, which axe rejects; ours is an
`aria-hidden` line that hides while searching, as cmdk's does.

**Tests.** Each component gets stories with `play` functions: open by
keyboard, Tab stays inside a modal, Escape closes one layer, focus returns to
the trigger. One story nests a DropdownMenu in a Dialog for the layering
case, and one puts a menu in an `overflow: hidden` box. `rules.test.ts`
already covers literal colours and exports; it gains the shorthand check above.

## Risks / Trade-offs

- [Legacy element rules in The Means reach into the components (unscoped `button`, `h2`, `input` rules apply to any property a component does not set)] → Found and scoped in The Means' first migration PR (PdfPreview), recorded in its QA issue. Not fixable from this package.
- [The Means' grid listens for keys on `window`; shortcuts could fire behind an open dialog] → Radix stops Escape propagating; other keys are checked per dialog in The Means' migration and recorded in its QA issue.
- [Radix's scroll lock sets `pointer-events: none` and padding on `body`, which may shift The Means' one-screen layout] → Checked in the first migration PR; Radix's `modal={false}` is the fallback for non-modal panels.
- [`cmdk` adds weight to every app that imports the package] → Apps bundle only what they import; the Command and Combobox exports are tree-shakeable.
- [Tooltips on touch never show] → Tooltips hold only labels that are also available another way (`aria-label`, visible text).

## Migration Plan

1. Tokens 0.6.0 (scrim primitives and `color.overlay`), with the Figma push.
2. ui 0.2.0 with the new components, stories and docs.
3. Merge, publish both, then The Means moves overlays over in its own PRs to `staging`, starting with a QA issue listing these risks.

Rollback: apps pin exact versions; staying on ui 0.1.0 and tokens 0.5.0 is
always possible.

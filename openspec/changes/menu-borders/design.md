# Design

## Context

DropdownMenu, ContextMenu and Menubar build their content and submenu content from `menuContentClasses`, and Popover from `popoverContentClasses`. Both come from one `surface` string in `packages/ui/src/lib/menu.ts`. Combobox opens a PopoverContent of its own.

## Goals / Non-Goals

**Goals:**
- An edge an app can turn on per menu or popover, typed like the other variants.
- A role colour, so each theme sets it.
- No change for anyone who doesn't ask.

**Non-Goals:**
- Dialogs, AlertDialogs and Tooltips.
- A new token, or a change to `shadow.popover` or `color.popover`.
- A default edge, or one set for the whole app at once (a provider). An app that wants every menu edged can wrap the components it uses, as The Means' `RowMenu` does.

## Decisions

- **The class:** `menu.ts` exports `edgeVariants`, a `cva` with a boolean `bordered` variant (`border border-border` when true, default false), and an `EdgeProps` type. The components spec asks for every visual variant to be a typed `cva` prop with a default. Each Content and SubContent component takes `bordered` and adds `edgeVariants({ bordered })` through `cn()`.
  - `color.border` is the role for hairline rules and outlines, The Means' old `--rule`. `color.border-strong` is the input outline; it would make a menu read as a control.
  - The `rules.test.ts` checks already allow role utilities like `border-border`.
- **The prop name is `bordered`:**
  - It reads as a state of the surface, like `inset` on items.
  - Other values ("strong", say) can come later as a separate prop if they're ever needed.
- **Submenus take their own `bordered`.** Radix renders a SubContent apart from its parent's content, and the parent can't pass it down without context. An app sets both, which `RowMenu`-style wrappers do once.
- **Combobox passes `bordered` to its PopoverContent.**
- **Considered:**
  - **A darker popover surface in means dark:** rejected. That's a token value change touching every overlay and the Figma variables.
  - **Bordered by default:** rejected. The edge is a choice per menu, and it wouldn't suit a menu opening over a plain page.

## Risks / Trade-offs

- **Sub-menus:** an app can edge a menu and forget its submenu. The stories show both set together.
- **Visual tests:** the stories' a11y and interaction tests don't compare pixels. A test checks the class is present only when asked for, and the PR shows before and after.

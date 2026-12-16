# Design

## Context

See proposal.md for why. A printed page shown in an app has three layers of
styling:

1. **The paper:** white, black ink, a print typeface, rules in ink, a shadow
   where it lies on the app. The same in light and dark.
2. **Editing states on the paper:** a placeholder, a hover or focus wash, a
   chosen cell or block with an outline, a block marked as brought in from
   elsewhere, non-printing guides and drag handles, and small tool menus that
   open over the page.
3. **The document's own content:** its geometry (page size, margins and
   indents in points), the size each block is set at, and colours the author
   chooses for text or an accent. This is data from the document, written by
   the app at runtime, and is not a token.

This change covers 1 and 2.

## Goals / Non-Goals

**Goals:**
- An app can draw a printed page with role utilities only (`bg-background`,
  `text-foreground`, `border-border`, `font-sans`, `shadow-page`,
  `bg-highlight`), with no literal colour, typeface or shadow.
- The page stays white with black ink inside a dark UI.
- Components from `@ways-means/ui` used on the page (a popover, a button in a
  tool menu) work there unchanged.

**Non-Goals:**
- A type scale or spacing in points. A page's geometry and each block's size
  come from the document, so the app sets them from its data. Only the page's
  base size and line height are tokens.
- Colours an author picks for document content. They belong to the document.
- Making PDF writers read the tokens. A PDF writer may read `tokens.json`, but
  this change doesn't require it.
- A dark paper. Paper is white in every appearance; that is its point.

## Decisions

**A theme, not a set of `paper.*` roles.** The theme mechanism already does
what the page needs: `data-wm-theme` on any element switches that subtree, and
a theme with one appearance always shows it, with `color-scheme: light`.
With a `paper` theme, the stock utilities and every component mean the right
thing on the page: `bg-background` is the paper, `text-foreground` the ink,
`border-border` a printed rule, and a popover opened from the page is the
light popover. Rejected: `color.paper`, `color.paper-ink` and so on in every
theme. They would duplicate the shadcn roles under other names, be identical
in every theme, and components on the page would still pick up the
surrounding dark theme's `background`, `border` and `ring`.

**Light only, layered on `means` light.** `paper` lists one appearance,
`light`, built from `means/light.json` then `paper/light.json`, as `site` is.
The paper file sets only what differs (background, card, foregrounds, border,
the three type roles), so selection, guides, placeholders and popovers come
from `means` light and follow it if it changes.

**Highlight as a new role pair, valued as warn.** A block brought in from
elsewhere is picked out, not warned about; roles are named by purpose, so it
gets `color.highlight` and `color.highlight-foreground` rather than borrowing
`warn-wash` and `warn`. Their values alias the same primitives as `warn-wash`
and `warn` in `means` (amber 100/700 in light, amber 950/300 in dark), and the
other themes inherit them from the `means` file they start from, so no new colour is added and the pair passes the contrast
check where warn does (5.8:1 in `means` light). They are roles in every theme
because a highlighter is useful off the page too.

**`shadow.page` as a role in every theme, the same value everywhere.** The
shadow sits on the page element, which carries `data-wm-theme="paper"`, so it
could be the paper theme's `shadow.panel`. But a card inside the page would
then cast a page's shadow, and an app showing a page without the theme (a
thumbnail) would have no name for it. A purpose-named role with one value
avoids both. Tailwind gets `shadow-page` through the existing `--shadow-<name>`
rule; it is not part of the stock `shadow-xs`…`lg` scale.

**A new typeface primitive, not `typeface.helvetica`.** `typeface.helvetica`
starts with Helvetica Neue, whose widths differ from Helvetica. A page shown
as it prints must break lines where the PDF does, and PDF writers set the
standard Helvetica, for which Arial and Liberation Sans are metric
compatible. So `typeface.helvetica-pdf` is `Helvetica, Arial, "Liberation
Sans", sans-serif`. All are system faces; the shipped-typefaces rule is
unchanged, and the test that lists faces on the device gains this one.

**Selection states through the existing roles and opacity steps.** Hover,
focus and chosen washes are the primary at low opacity (`bg-primary/5`,
`bg-primary/10`, `bg-primary/15`) or `bg-accent`; the outline is `ring-ring`
or `outline-ring/55`. These are Tailwind opacity modifiers on role colours,
not arbitrary values, so no extra roles are needed.

**Base size 12px.** `text.base` in paper aliases `size.text.sm` (12px, 9pt at
96 px/in) and `leading.base` the new `size.leading.snug` (1.25), the size and
line height a page's body is set in. Through `text-body`, the app gets both.

## Risks / Trade-offs

- **Three small visible changes when an app moves onto the theme** (placeholder
  grey, opaque highlight, accent wash): accepted for readability and to avoid
  new colours; each is listed in the proposal so the app can check them.
- **The exception to "one type stack"** weakens a rule made in
  `public-release`. It is limited to one theme whose purpose is print.
- **Ordering:** the deltas modify requirements as `public-release` writes
  them, so that change is archived first.

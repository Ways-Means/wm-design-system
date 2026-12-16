# Proposal

## Why

Apps that make documents show a printed page on screen: a sheet of white paper
with black ink, set in the typeface the PDF uses, drawn the same in light and
dark. Inside it, a document editor needs a few states of its own: a block
picked out, a cell chosen, a placeholder, a non-printing guide.

The tokens have nothing for this. Today such a page is styled with literal
values: `#fff` and `#000`, a hand-written two-layer shadow, the stack
`Helvetica, Arial, "Liberation Sans", sans-serif`, a line height of 1.25, a
grey placeholder (`#8e8e93`), a translucent yellow for marked blocks
(`rgba(255, 204, 0, 0.16)` with `#8a5300` text), and the blue accent at
6%, 10%, 14% and 55% for hover, focus, chosen and outline. None of it follows
the tokens, and an app that wants no literal values can't draw the page.

## What Changes

- **A `paper` theme**, `light` only, built from the `means` light appearance
  with its own file on top. `data-wm-theme="paper"` on a page element makes it
  white with black ink inside any theme or appearance, the way `site` already
  works inside a dark page. It sets:
  - `color.background` and `color.card` white, `color.foreground` and
    `color.card-foreground` black (the paper and its ink)
  - `color.border` black (rules printed on the page)
  - `font.sans` the PDF's Helvetica stack, `text.base` 12px (9pt) and
    `leading.base` 1.25
  - everything else from `means` light: the blue primary and ring for
    selection, `color.accent` for a chosen part, `color.border-strong` for
    non-printing guides, `color.muted-foreground` for placeholders, the
    popover and its shadow for tools that open over the page.
- **New roles, in every theme:**
  - `color.highlight` and `color.highlight-foreground`: something picked out
    or brought in from elsewhere, like a highlighter. The values of
    `color.warn-wash` and `color.warn` in `means` light and dark (the other
    themes inherit them), so no new colour.
  - `shadow.page`: a sheet of paper lying on the app, `0 1px 4px` black at 18%
    and `0 10px 30px` black at 12%, the same in every appearance. Tailwind:
    `shadow-page`.
- **New primitives:** `typeface.helvetica-pdf` (`Helvetica`, `Arial`,
  `Liberation Sans`, `sans-serif`: Helvetica as PDFs set it, with
  metric-compatible fallbacks; all on the device, none shipped) and
  `size.leading.snug` (1.25).
- **The single type stack rule gains one exception:** every appearance of
  every theme still uses Inter and JetBrains Mono, except `paper`, whose
  `font.sans` is the print stack.

No existing role is renamed, removed or changed in value.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `tokens/themes`: a fourth theme, `paper`, and the exception to the type
  stack rule.
- `tokens/roles`: 105 → 108 roles (`color.highlight`,
  `color.highlight-foreground`, `shadow.page`); the readable-text pairs cover
  `paper.light` and the highlight pair.
- `tokens/source`: the two new primitives (an added "Print primitives"
  requirement).
- `figma`: a `Paper` collection with a Light mode, a `Page` effect style, and
  Paper Light on the Colour page.
- `storybook`: a sample page in the paper theme.

## Impact

- **Consumers:**
  - **Apps on the package:** nothing changes until they use the roles or the
    theme. Apps that draw a printed page can drop their literal values. Where
    they move onto the theme, three values change a little, by design: the
    placeholder grey darkens from `#8e8e93` (3.3:1 on white) to `#6e6e73`
    (5.1:1), the marked-block yellow becomes the opaque `#fff4d6` (close to
    the translucent yellow over white, `#fff7d6`), and a chosen part takes
    `color.accent` (`#e9f2fd`) or the primary at an opacity step
    (`bg-primary/15`).
  - **Storybook:** the toolbar offers `paper`; the token pages and mapping
    show the new roles; a sample page.
  - **Figma:** a Paper collection, the new variables, a Page effect style and
    a Changelog line.
- **Visible values:** none change in `means`, `board` or `site`. The 25
  legacy variables resolve as before.
- **Version:** `@ways-means/tokens` **minor** (new theme, roles and
  primitives). `@ways-means/ui` needs no change; its components take the theme
  through the role utilities they already use.
- **Depends on** `public-release` being archived first: this change's
  "Current themes" builds on that change's wording (Inter and JetBrains Mono
  everywhere), and that change's "Primitive set" lists the typefaces exactly,
  so the new primitives are added to its list when this change is archived.

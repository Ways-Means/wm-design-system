# Design

## Context

See proposal.md for why. What the approach has to fit:

- Typeface primitives live in `src/primitives/size.json` under `typeface.*`
  and reach `tokens.json` as primitives (path, type `fontFamily`, resolved
  CSS stack, CSS name `--wm-typeface-*`). Roles `font.sans` and `font.mono`
  alias them per theme; `tokens.json` records each alias.
- `build.mjs` copies `src/fonts/` to `dist/fonts/` and writes `fonts.css`
  from a helper hard-wired to Inter.
- The Means already imports `tokens.css` and `fonts.css`
  (`web/src/styles.css`), and its dials (`web/src/dev/dials.ts`) read
  `tokens.json` directly. The "Type and shape" panel records changes for
  both appearances and compares numerically; export writes raw values.
- Dinamo's release of ABC Areal (in `--FONTS/ABCAreal_2026-09-14-074527_mlsx/`)
  has a variable WOFF2 per family. `ABCArealVariable.woff2` (177 KB) has axes
  `wght` 400–700, `slnt` −12–0 and a custom `DRKM` 0–1 (default 0). There
  are also static WOFF2s per weight and italic, and a superfamily variable
  file that adds the mono widths.
- Storybook has a Type page (`TypeScale`) that shows sizes in `font.sans`
  and `font.mono`, but no typeface listing.

## Goals / Non-Goals

**Goals:**
- A typeface added to the tokens becomes selectable in the dials with no
  code change in The Means; this change proves it with Areal.
- Areal's upright and italic both come from the shipped file, with no
  synthesised weight or slant.

**Non-Goals:**
- Areal Mono, Semi Mono or the superfamily file. Each can follow the same
  path later as its own primitive.
- The `DRKM` axis. It stays at its default; no dial for variation axes.
- Swift: font stacks are not emitted to `WMTokens.swift` (unchanged).
- Font size, weight or letter-spacing tuned per typeface. A face that needs
  different metrics is a separate change.

## Decisions

**One variable file, `ABCArealVariable.woff2`.** Covers 400–700 and the
slant in 177 KB, the same shape as Inter's setup. The six static files would
total more and need six `@font-face` rules; the superfamily file carries mono
widths we don't use yet.

**Italic from the `slnt` axis: the one file declared twice, `normal` and
`italic`.** Browsers set the slant axis for text matched to an `italic`
face, and the shared URL is downloaded once. Checked in Chrome during apply:
italic at 400, 500 and 700 is pixel-identical to the file with `slnt -12`
set directly, and identical with `font-synthesis` on or off (no skew).
Rejected after testing: a single face declared `oblique 0deg 12deg`. Chrome
matched italic text to it, set the axis, and then skewed the slanted glyphs
again (visibly double-slanted). Also rejected: Dinamo's static
`*Italic.woff2` files (three more files, ~200 KB, for the same result), and
`font-variation-settings` in `@font-face`, which browsers don't apply as a
descriptor. Safari still has to be checked by hand; if it draws italic
upright or skewed, the static italic files are the fallback.

**`typeface.areal` stack: `"ABC Areal"` then the system fallbacks Inter's
stack uses (`-apple-system` … `sans-serif`), without Inter.** Putting Inter
second would fetch Inter for any glyph Areal lacks, mixing two faces in one
line; system fallbacks are what an app gets before fonts load anyway.

**`fonts.css` is built from a list of shipped faces.** The helper takes
family, style, weight range and file; the list holds Inter's two faces and
Areal's two (one file). The file header names each typeface's licence file. Adding the
next typeface is one entry plus its files in `src/fonts/`. Rejected:
deriving faces from `typeface.*` primitives, since system stacks
(`helvetica`, `system`) have nothing to ship and the build would need a
second source to know which do.

**Licence travels with the file.** `Dinamo Licensing Terms.pdf` is copied
to `src/fonts/ABCAreal-LICENSE.pdf` (no spaces in package paths), and
`src/fonts/README.md` gains an Areal entry (release folder, date, axes).

**Dials read typefaces from `tokens.json` primitives, not a new list.** The
font selects are built from `tokens.primitives` with type `fontFamily`;
option labels are the path after `typeface.`. No parallel catalog, per the
rule that `tokens.json` is the one file other tools read.

**Dials store the alias, apply the value.** In "Type and shape", `sans` and
`mono` selects start at the means theme's alias (`role.values["means.light"].alias`,
the same in both appearances). A pick is recorded under `both` as the
primitive path; applying sets `--wm-font-sans` / `--wm-font-mono` to that
primitive's resolved stack. `record` gets a branch for `fontFamily` roles
that compares paths, not numbers; `diff` writes `{ "$value": "{typeface.areal}" }`.
**Reset** already clears `both` and calls `shape.resetValues()`.

**Storybook Type page gains a typeface specimen.** A table of every
`typeface.*` primitive: CSS name, stack, and a sample line set in it at 400,
500 and 700, upright and italic. Storybook already imports `fonts.css`. The
Storybook spec's Pages requirement already covers a Type page, so no spec
change.

**Tests.** `packages/tokens/test.mjs` gains: every `@font-face` in
`fonts.css` points at a file present in `dist/fonts/`; `typeface.areal`
exists and no theme appearance aliases it; `fonts.css` declares
`ABC Areal` with `font-weight: 400 700`. Rendering (no synthesis, no fetch
until used) is checked by hand in the browser, as for Inter.

## Risks / Trade-offs

- [Browsers synthesise Areal italic despite the oblique range] → checked in
  Chrome and Safari during apply; fallback is the static italic files above.
- [Package grows by 177 KB] → only apps that import `fonts.css` and set text
  in Areal download it; the package is private and installs are cached.
- [Dinamo's terms limit embedding to certain domains or page views] → the
  user has confirmed the licence covers this use; the terms ship alongside
  the file so any app maintainer can check them.
- [The mono dial lists sans typefaces] → accepted: it lists every typeface so
  nothing is hidden; picking a proportional face for figures is visibly
  wrong at once and isn't exported unless chosen.
- [Exported alias names a typeface the installed package lacks] → can't
  happen from the dials, which list only what the installed `tokens.json`
  has; a hand edit would fail the build's alias resolution.

## Migration Plan

1. Here: add files, primitive, `fonts.css` entry, Storybook specimen, tests;
   bump `@ways-means/tokens` to 0.3.0; merge to `main`, which publishes.
   Re-push Figma (adds `typeface/areal`) with a Changelog line.
2. In `the-means`: pin `@ways-means/tokens` 0.3.0 and add the font selects
   to `web/src/dev/dials.ts`, following that repo's own process. Its
   production build is unchanged (dials are dev-only; Areal unused).
3. Trying Areal: pick it in the dials, export, merge `tokens-diff.json` into
   `src/themes/means/` as its own change (a visible value change, minor bump).

Rollback: everything is additive; The Means can stay on 0.2.0, and
reverting the dials file removes the selects.

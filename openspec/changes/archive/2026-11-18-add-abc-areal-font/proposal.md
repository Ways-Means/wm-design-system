# Proposal

## Why

The tokens offer one shipped typeface (Inter), and the only way to see another
face in The Means is to edit CSS by hand. We want to try typefaces the way we
already try colours: swap one in with the dials, look at the real screens, and
export the choice as a token change. ABC Areal (a licensed Dinamo purchase) is
the first typeface to go through that path, and sets the pattern for the
next ones.

## What Changes

- Add an `areal` typeface primitive (ABC Areal, with Inter's fallbacks after
  it). It is an option only: no theme uses it, so `font.sans` stays Inter in
  `means` and `site`, and Helvetica in `board`.
- Ship ABC Areal's variable webfont in the package and declare it in
  `fonts.css` next to Inter. A face declared but not used is not downloaded,
  so apps that import `fonts.css` pay nothing until a role uses Areal.
- The Means' dials get a typeface select for each font role (`font.sans`,
  `font.mono`), listing every `typeface.*` primitive in `tokens.json`. Picking
  one applies it live; **Export changes** writes it as an alias
  (`{ "font": { "sans": { "$value": "{typeface.areal}" } } }`) into both
  `means` files, like the other type dials.
- This is the pattern for later typefaces: add the files and a `typeface.*`
  primitive here, publish, and the new face appears in the dials with no
  change to The Means.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `tokens/source`: the typeface primitives include `areal`.
- `tokens/outputs`: the Fonts requirement ships ABC Areal alongside Inter and
  `fonts.css` declares both.
- `change-intake`: the dials include a typeface select per font role,
  populated from the typeface primitives, and export the choice as an alias.

## Impact

- **Consumers:** The Means (new package version; dials gain typeface selects,
  in `web/src/dev/dials.ts`); Storybook (the Type page gains a specimen of
  each typeface primitive, so Areal can be seen before it is tried); Figma (one new string variable, `typeface/areal`, in
  Primitives on the next push). Statusboard and ways-means.co are untouched.
- **Visible values:** none change. No theme points at Areal until a dial
  export is merged on purpose.
- **Version:** `@ways-means/tokens` 0.2.0 → 0.3.0 (minor: a new primitive and
  a new shipped font, no role renamed or removed). Changelog line in Figma.
- **Files:** ABC Areal's WOFF2 and Dinamo's licence terms are copied from
  `~/Library/CloudStorage/Dropbox/--FONTS/ABCAreal_2026-09-14-074527_mlsx/`
  into `packages/tokens/src/fonts/`; `build.mjs` copies them to `dist/fonts/`
  and writes the extra `@font-face`. The package grows by the size of the
  variable font.
- **Two repos:** the token side lands here first and is published; the dials
  side is a change in `the-means` that bumps its pinned version.

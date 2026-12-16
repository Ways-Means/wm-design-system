# @ways-means/tokens

## 0.10.0

### Minor Changes

- [#22](https://github.com/Ways-Means/wm-design-system/pull/22) [`64906af`](https://github.com/Ways-Means/wm-design-system/commit/64906af263a25473196809815c34873791a468f3) Thanks [@dblodorn](https://github.com/dblodorn)! - A `paper` theme for a printed page shown on screen: `data-wm-theme="paper"` on an element makes it white with black ink and rules, set in Helvetica as PDFs set it (`typeface.helvetica-pdf`) at 12px with a line height of 1.25, inside any theme or appearance. Everything else on the page is `means` light. New roles in every theme: `color.highlight` and `color.highlight-foreground` (something picked out, valued as warn's wash and text) and `shadow.page` (Tailwind `shadow-page`). New primitives `typeface.helvetica-pdf` and `size.leading.snug`. No existing value changes.

- [#23](https://github.com/Ways-Means/wm-design-system/pull/23) [`bd4e99b`](https://github.com/Ways-Means/wm-design-system/commit/bd4e99b36dc8fcaf1b73d9efb46b06b1831f8a23) Thanks [@dblodorn](https://github.com/dblodorn)! - A colour set at runtime: `theme.css` and the v3 preset define the Tailwind colour `tint` as `var(--wm-tint, var(--wm-muted-foreground))`, so `bg-tint`, `bg-tint/20`, `border-tint`, `text-tint` and the other colour utilities read a colour an element sets inline as `--wm-tint` (a label's chosen colour, an external source's colour). It is an input, not a role: no theme sets it, and `tokens.json` describes it under `inputs`. Nothing changes until something sets it.

## 0.9.0

### Minor Changes

- [#11](https://github.com/Ways-Means/wm-design-system/pull/11) [`2a5150f`](https://github.com/Ways-Means/wm-design-system/commit/2a5150f682b87a3583d76976b23f79c79b4d2116) Thanks [@dblodorn](https://github.com/dblodorn)! - Apps can use their own typefaces. Write a typed config with `defineFonts` from `@ways-means/tokens/fonts` (a sans face, a mono face or both, each a family with its font files or the CSS variable a font loader gives it), and run `wm-fonts` to write its `@font-face` rules and the variables `--wm-custom-font-sans` and `--wm-custom-font-mono`. The `font.sans` and `font.mono` roles take those variables in every theme, so the faces reach Tailwind's `font-sans`/`font-mono` and every component. With nothing set, the fonts are Inter and JetBrains Mono as before. `tokens.json` gives each role's custom variable as `custom`.

- [#6](https://github.com/Ways-Means/wm-design-system/pull/6) [`dc5e9de`](https://github.com/Ways-Means/wm-design-system/commit/dc5e9debdf6ecb2190a4b489ee0aafd8831fc3af) Thanks [@dblodorn](https://github.com/dblodorn)! - Add type size roles, one per step of the scale (`text.caption`, `text.small`, `text.subtitle`, `text.title`, `text.heading`, `text.page-title`, `text.display`), with Tailwind utilities `text-caption` … `text-display`, and letter-spacing roles (`tracking.heading`, `tracking.label`, `tracking.caps`) with `tracking-heading|label|caps`, built on the new `size.tracking` primitives. `text-body` is unchanged, and Tailwind's stock `text-xs`, `text-sm` and `tracking-*` steps are still not defined.

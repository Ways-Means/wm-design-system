# Tasks

## 1. Tokens

- [x] 1.1 `build.mjs`: write `--color-tint: var(--wm-tint, var(--wm-muted-foreground))` into `theme.css`'s `@theme inline` block from a fixed list of inputs, with a comment saying it reads a runtime input and isn't a role; add `tint` to the v3 preset's colours the same way
- [x] 1.2 `tokens.json`: an `inputs` entry for `--wm-tint` (what it is, its fallback, the utilities that read it); `tokens.css` doesn't set it
- [x] 1.3 `test.mjs`: `theme.css` has the line above; `tokens.css` doesn't define `--wm-tint`; no theme appearance sets it; every value in `theme.css` is still a `var(--wm-*)` reference; the 25 legacy variables resolve as before in light and dark
- [x] 1.4 A minor changeset for `@ways-means/tokens` (no version edit); `npm test` in `packages/tokens` passes

## 2. Components

- [x] 2.1 Badge: `tint` as a third member of the `tone` / `category` union; sets `--wm-tint` on its root from the prop and `data-tint`; `bg-tint/16 text-foreground` in place of a tone's classes; the rest of the badge unchanged
- [x] 2.2 `test/rules.test.ts`: a component's `style` may set only `--wm-tint`; `bg-tint`, `border-tint` and `text-tint` pass the colour rules
- [x] 2.3 Badge tests: `tint` sets the property and the classes; with no tint the badge renders exactly as before for every tone and category
- [x] 2.4 `variants.json` unchanged for Badge's enum props (`tint` is not a variant)
- [x] 2.5 Raise the peer range on `@ways-means/tokens` to the new minor; a minor changeset for `@ways-means/ui` (no version edit); `npm test` at the root passes

## 3. Storybook

- [x] 3.1 A Tint story: Badge in several runtime colours, in both appearances; the utilities composed into a swatch (`bg-tint`), a bar with an edge (`bg-tint/20 border-l-3 border-tint`, `hover:bg-tint/35`) and a dashed outline; the guidance from design.md
- [x] 3.2 Token mapping lists `--color-tint` and the `--wm-tint` input
- [x] 3.3 `npm run build -w @ways-means/storybook` passes

## 4. Figma

- [x] 4.1 Beside Badge's component set (not a variant): an example of `tint` with a sample hue at 16% behind `foreground` text; the bindings check lists that fill as an allowed raw value, with the reason
- [x] 4.2 The Content page's Badge note says the colour is set at runtime
- [x] 4.3 Add a Changelog line naming both package versions, then publish the library (by hand)

## 5. Docs

- [x] 5.1 README: a short section on runtime colours (`--wm-tint`, the utilities, Badge's `tint`, the guidance)

# Tasks

## 1. Tokens

- [x] 1.1 Add `size.tracking` to `src/primitives/size.json` (`$type` dimension): `tight` −0.02em, `wide` 0.04em, `caps` 0.06em
- [x] 1.2 Add to `src/roles.json`, each with a description: `text.caption`, `text.small`, `text.subtitle`, `text.title`, `text.heading`, `text.page-title`, `text.display`, `tracking.heading`, `tracking.label`, `tracking.caps` (95 → 105 roles on today's main; 108 if `add-paper-theme` is archived first)
- [x] 1.3 Set them in `themes/means/light.json` and `means/dark.json`, aliasing `size.text.xs|sm|md|lg|xl|2xl|3xl` and `size.tracking.tight|wide|caps`; `board`, `site` (and `paper`, if present) inherit them through their file lists
- [x] 1.4 `build.mjs`: `tailwindName()` maps `text.<name>` to `--text-<name>` (keeping `base` → `body`) and a new `tracking` group to `--tracking-<name>`; the v3 preset gets `fontSize` entries without a line height for the new text roles and a `letterSpacing` group; verify `dist/theme.css` has `--text-caption: var(--wm-text-caption)` and `--tracking-caps: var(--wm-tracking-caps)`, and no `--text-xs`, `--text-sm`, `--text-base` or `--tracking-tight|wide|wider|widest`
- [x] 1.5 `test.mjs`: every new role resolves in every theme appearance; each text role equals its size primitive; the 25 legacy variables resolve as before in light and dark; `theme.css` defines no stock Tailwind text or tracking step
- [x] 1.6 A minor changeset for `@ways-means/tokens` (no version edit); `npm test` in `packages/tokens` passes

## 2. Components

- [x] 2.1 In `packages/ui/src`, replace each `text-[length:var(--wm-size-text-xs|sm|lg|2xl)]` with `text-caption|small|title|page-title`, and each `tracking-[0.05em]`/`tracking-[0.06em]` with `tracking-caps`; verify `grep -rE 'text-\[length:|tracking-\[' packages/ui/src` finds nothing (it finds only the two `text-[length:inherit]`, a cell select and a count in a segmented item that take their parent's size, which no role expresses; the rule in 2.2 allows `inherit`)
- [x] 2.2 `test/rules.test.ts`: forbid `text-[length:` and `tracking-[` in components and `dist/index.js`
- [x] 2.3 Check there's no visual change but PanelTitle's: render every Storybook story before and after and compare computed font size, line height and letter spacing for every element; only PanelTitle's letter spacing differs (0.05 → 0.06em)
- [x] 2.4 Raise the peer range on `@ways-means/tokens` to the new minor (0.9.0); a minor changeset for `@ways-means/ui` (no version edit); `npm test` at the root passes

## 3. Storybook

- [x] 3.1 The Type page lists each text role (size, utility, sample in sans and mono), then the tracking roles with an uppercase sample; Token mapping lists the new roles
- [x] 3.2 `npm run build -w @ways-means/storybook` passes

## 4. Figma

- [x] 4.1 Pull any Figma edits into `src/` first (see `change-intake`), then push from `tokens.json`: the `size/tracking/*` primitives, and the ten roles in each theme collection (text roles scoped to font size; tracking roles in percent with no scope, since Figma binds letter spacing in pixels)
- [x] 4.2 Rename the text styles by role (`Sans/Caption/Regular` for `Sans/xs/Regular`, `Mono/Small/Regular` for `Mono/sm/Regular`, …), binding sizes to the role variables, with the tracked styles at `tracking/caps`'s 6% (unbound); relabel the Type page by role
- [x] 4.3 Add a Changelog line naming both package versions, then publish the library (by hand)

## 5. Order with add-paper-theme

- [x] 5.1 (Not needed: `add-paper-theme` was not archived first.) If `add-paper-theme` is archived first, rebase this change's spec deltas on it (role count 108; its `highlight` roles and `shadow.page` stay in the Role groups list) and confirm the paper theme resolves every new role

# Tasks

## 1. Roles and values

- [x] 1.1 Add the 26 roles to `packages/tokens/src/roles.json`, each with a description: `radius.xs|sm|lg`, `shadow.popover|dialog`, `control.xs|sm|md`, `z.sticky|dock|popover|modal|toast`, `motion.duration.fast`, `motion.ease`, and the 11 `color.event.*`. Verify the role count is 93.
- [x] 1.2 Give them values:
  - in `src/themes/means/light.json` and `dark.json`: radii 4/6/10 as aliases of `size.radius.*`, the shadows from The Means' popover and dialog, controls 20/22/28px, layers 10/20/40/50/60, `120ms`, `cubicBezier [0.25, 0.1, 0.25, 1]`, and the event colours from `styles.css:3901-3956`
  - in `src/themes/board/dark.json`: radii 2/4/8

  Verify `npm run build` reports no role without a value.

## 2. Outputs

- [x] 2.1 In `packages/tokens/build.mjs`:
  - `tailwindName` cases: `control` → `--spacing-control-*`, `motion.ease` → `--ease-standard`, `z.*` and `motion.duration.*` → `null`
  - the `theme.css` writer skips null names and appends the radius and shadow scale aliases
  - the v3 preset skips null names and adds `spacing` for controls
  - add the `cubicBezier/css` transform

  Verify `dist/theme.css` has the aliases and every value matches `var(--wm-[a-z0-9-]+)`.
- [x] 2.2 Add tests to `packages/tokens/test.mjs`:
  - every `theme.css` value is a `var(--wm-*)` reference
  - event colours are identical in every appearance
  - the radius steps increase in every theme
  - the layers increase
  - `tailwind` is null exactly for `z.*` and `motion.duration.*`
  - Swift has no motion values

  Also update the role-count expectation in the MCP tests if they pin it. Verify `npm test` passes at the root.
- [x] 2.3 No visible change: diff `dist/tokens.css` against a 0.3.0 build. Only new declarations appear, and The Means' 25 old variables resolve the same in light and dark.

## 3. Storybook

- [x] 3.1 The Space/radius/shadow page shows the five radius steps and four shadows per theme. The Stage page (or a new Calendar section) shows the event colours. The mapping table shows `—` for null Tailwind names. Verify `npm run build -w @ways-means/storybook` passes and the page is checked in the browser, in light and dark.

## 4. Release

- [x] 4.1 Bump `packages/tokens/package.json` to `0.4.0` (and the lockfile). Verify `npm test`, the Storybook build and `openspec validate component-foundations --strict` pass.
- [ ] 4.2 Open a pull request (with the user's go-ahead). After merge, confirm `@ways-means/tokens@0.4.0` is published.
- [ ] 4.3 Pull Figma, then push from `dist/tokens.json`:
  - the new variables with the scopes in the figma spec
  - `Means/Light|Dark/Popover|Dialog` effect styles
  - a 0.4.0 Changelog line

  Verify by reading back the variable counts and the effect styles.

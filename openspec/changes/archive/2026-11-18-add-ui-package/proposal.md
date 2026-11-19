# Proposal

## Why

The Means hand-builds its controls:
- 471 raw `<button>` elements
- `.hint` ×182 and `.num` ×110
- tags, checkboxes and selects styled selector by selector in an 8,140-line stylesheet

Nothing stops a new screen inventing another variant. The plan in
the-means#3 replaces this with a typed component library. Phase A put the
values those components need into the tokens (0.4.0). This is phase B: the
package itself, its first primitives, and their documentation in this repo's
Storybook.

## What Changes

- **New package `@ways-means/ui`** in `packages/ui`:
  - React components written in TypeScript, from shadcn/ui source on Radix (style `radix-nova`), owned here and edited to use only the tokens' roles.
  - Built with `tsup` to ESM and type declarations.
  - Published privately to GitHub Packages like the tokens.
  - Exports the components and `@ways-means/ui/styles.css`. That file brings in the tokens' Tailwind theme and tells the app's Tailwind where the components' classes are.
- **First components**, each matching what The Means draws today:
  - **Button:** variants `default` (quiet, filled), `primary` (the one blue button), `destructive`, `ghost` (the old `.mini`) and `link`. Sizes `md` (28px), `sm` (22px) and `xs` (20px), plus `icon` and `icon-sm`.
  - **Badge:** tones `neutral`, `warn`, `good`, `destructive` and `accent`, and `category` (the nine cost categories) as a typed prop.
  - **Input**, **NativeSelect**, **Checkbox**, **Label**, **Field** (label, control and hint, with error text), **Separator** and **Kbd**.
  - **Text** with variants `body`, `hint` (replaces `.hint`) and `label`.
  - **Num:** right-aligned tabular figures in the mono face, with tone `over`/`under`. It displays a value it is given and never formats or calculates one.
- **Rules every component follows, enforced by tests:**
  - colours, radii, shadows and heights come only from role utilities that resolve to `--wm-*`
  - no literal colours, no Tailwind default palette, no `dark:` variants (appearance comes from the variables)
  - every variant is a typed prop
- **Storybook documents the components:**
  - Tailwind v4 is added to `apps/storybook`.
  - Each component gets a page with its props table generated from the types, every variant and state, usage guidelines and accessibility notes. The theme and appearance toolbar already there applies to them.
  - A "Writing" page holds the UI voice.
  - Accessibility checks and interaction tests run on every story in CI.
- **Publishing and deploys cover the new package:**
  - `publish.yml` publishes each package whose version is new.
  - Storybook deploys when `packages/ui` changes.

## Capabilities

### New Capabilities

- `components`: the `@ways-means/ui` package. Its exports, how components take the tokens, typed variants, the components in this version, accessibility, and the checks that enforce the rules.

### Modified Capabilities

- `storybook`:
  - it renders `@ways-means/ui` with Tailwind
  - Pages gains a Components section and a Writing page
  - stories are checked for accessibility and interactions in CI
  - deploys also follow `packages/ui`
- `distribution`: two packages instead of one. Publishing, versioning and installing cover `@ways-means/ui`, including importing its stylesheet.

## Impact

- **Consumers:**
  - **Storybook:** a new Components section.
  - **The Means:** nothing yet. It adopts the package in phase C, which also moves it to React 19, which the package requires.
  - **Statusboard, ways-means.co and Figma:** none. Figma component pages are phase F.
- **Visible values:** none from this change. It needs `@ways-means/tokens` 0.5.0, which fixed the contrast problems its accessibility tests found (the `accessible-contrast` change).
- **Versions:** new package `@ways-means/ui` 0.1.0. Its peer dependencies are `react` ^19 and `@ways-means/tokens` ^0.5.0.
- **Repo:**
  - `packages/ui` is TypeScript, the first TypeScript outside Storybook. CLAUDE.md is updated to say so.
  - New dev dependencies: `tailwindcss`, `@tailwindcss/vite`, `tsup`, `shadcn` (CLI), `@storybook/addon-a11y`, `@storybook/addon-vitest`, `vitest` and Playwright's Chromium for story tests.
  - CI gets longer by the story tests.

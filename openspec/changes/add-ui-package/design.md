# Design

## Context

See proposal.md for why, and specs/ for what each part must do.

**Where things stand:**
- `wm-design-system` is an npm workspace: `packages/tokens` (plain ESM, Style
  Dictionary), `packages/mcp`, and `apps/storybook` (Storybook 10, React 19,
  Vite 8, TypeScript). No Tailwind is compiled anywhere yet.
- The tokens' `theme.css` (0.4.0) is an `@theme inline` block. It maps every
  role to a Tailwind theme variable pointing at `--wm-*`, including Tailwind's
  radius (`md`, `xl`) and shadow (`xs`…`lg`) steps.

**The precedent** for current shadcn on Radix and Tailwind v4 is
`~/dev/wysiwig-brochureware`:
- style `radix-nova`
- the unified `radix-ui` package, `class-variance-authority`, `shadcn` 4
- `tw-animate-css`

Its stock components also use unprefixed variables in arbitrary values, for
example `hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)]`,
and `dark:` variants. Both have to go in our copies.

**The looks being matched** come from The Means' `styles.css`:
- **Buttons** (line 1324): filled and borderless. The default is `--control`
  (`secondary`) with a hover of `--control-hover` (`secondary-hover`).
  `primary` is `--accent-fill`. `link` is `--accent` text that underlines on
  hover. `mini` is transparent.
- **`.hint`:** 11px `--muted`.
- **`.num`:** right-aligned mono at 12px with `tnum`; `.over`/`.under` use
  `--bad`/`--good`.
- **`.tag`:** a 6px radius with 2×8px padding on `--control`; `.example` is on
  `--warn-wash`.
- **Inputs:** a 1px `--rule-strong` border, `--surface` background, and the
  control radius.
- **Focus:** a 3px outline of `--accent-fill` at 55%.

## Goals / Non-Goals

**Goals:**
- An app gets typed, documented primitives that can only take the tokens'
  values, from one import and one stylesheet.
- Storybook is where each component is documented and tested.

**Non-Goals:**
- Overlays: Dialog, menus, Combobox, Tooltip (phase D). Layout and feedback
  components: Tabs, Alert, Card, Empty (phase E). Table (phase G).
- The Means adopting the package (phase C).
- Figma component pages (phase F).
- An MCP tool for components. That comes later, once there are enough
  components to be worth asking about.
- A strict mode that removes Tailwind's default palette from apps. Each app
  decides that when it adopts the package. The rule binds the components,
  not the apps.

## Decisions

**Package layout.**
```
packages/ui/
  package.json      exports ".", "./styles.css"; peer react/react-dom ^19, @ways-means/tokens ^0.5.0
  components.json   shadcn config: style radix-nova, aliases into src/
  styles.css        @import "@ways-means/tokens/theme.css"; @source "./dist";
  tsup.config.ts    src/index.ts → dist/index.js + index.d.ts (ESM), react and radix external
  src/index.ts      re-exports every component and props type
  src/lib/cn.ts     clsx + a tailwind-merge configured for the token names
  src/components/<name>.tsx
  test/*.test.ts    rules tests (vitest)
  test/types.ts     compile-time checks (@ts-expect-error cases), part of tsc
```
TypeScript is strict. It's the first TypeScript outside Storybook, and the global
default for new code. `packages/tokens` and `packages/mcp` stay plain ESM.

**shadcn source, then owned.** `npx shadcn@4 add button badge input
native-select checkbox label field separator kbd` runs once in `packages/ui`.
The CLI's CSS output goes to a scratch file and is thrown away, since the
variables come from the tokens. Then each file is edited:
- unprefixed `var(--x)` and `color-mix(...)` arbitrary values become role
  utilities. The default button's hover becomes `hover:bg-secondary-hover`,
  a role that exists for this.
- `dark:` variants are removed.
- heights move to `h-control-*` and radii to the token steps
- variants and sizes are renamed to the spec's
- `data-slot` attributes are kept for styling hooks

Text and Num are ours.
Rejected: a shadcn registry that apps copy from. It was decided against in the
plan, because copies drift.

**tailwind-merge must know the token names.** `cn()` uses
`extendTailwindMerge`, registering:
- font size `body`, so `text-body text-muted-foreground` isn't collapsed
- radius `control` and `panel`
- shadows `panel`, `raised`, `popover` and `dialog`
- spacing `control-xs|sm|md`

Without this, tailwind-merge treats `text-body` as a colour and silently drops
classes. A unit test covers each case.

**Field shares ids through context.** `Field` takes `label`, `hint`, `error`
and one control as its child. It makes ids with `useId` and provides them via
`FieldContext`. Input, NativeSelect and Checkbox read the context to set `id`,
`aria-describedby` (hint and error) and `aria-invalid`. A control used outside
a Field works unchanged. Rejected: `cloneElement` (fragile with `asChild` and
wrappers), and shadcn's loose `FieldLabel`/`FieldDescription` parts on their own
(easy to wire wrong; they stay internal building blocks).

**Icon buttons need a name, by type.** `ButtonProps` is a union: when `size` is
`icon` or `icon-sm`, `"aria-label": string` is required. `test/types.ts` holds
`@ts-expect-error` cases for this and for an unknown variant, and `tsc`
fails if either compiles.

**Badge categories come from the tokens.** `category` is a typed key of a
literal map from category to `bg-category-<name>-bg text-category-<name>-fg`.
It's written out so Tailwind sees every class. A test compares the map's keys
with the `color.category.*` roles in `tokens.json`.

**Rules tests** (`packages/ui/test/rules.test.ts`, run by `npm test`) scan
`src/` and `dist/` for:
- literal colours: `#rgb`, `#rrggbb`, `rgb(`, `hsl(`, `oklch(`
- default-palette utilities, matching
  `(bg|text|border|ring|fill|stroke|outline|from|to|via|shadow|accent|caret|decoration|divide)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|black|white)(-\d+)?`
- `dark:` variants
- `var(--` other than `--wm-*` and Tailwind theme namespaces

They also check that every component file is exported from `index.ts` and has a
story in `apps/storybook`.

**Storybook renders the source.**
- `.storybook/main.ts` adds `@tailwindcss/vite` and an alias from
  `@ways-means/ui` to `packages/ui/src/index.ts`, so edits show at once.
- A new `apps/storybook/src/app.css` imports `tailwindcss`, the tokens'
  `tokens.css`, `fonts.css` and `@ways-means/ui/styles.css`, plus
  `@source "../../../packages/ui/src"`.
- `preview.tsx` imports it in place of the separate token stylesheets.
- Tailwind's preflight resets the token pages' headings and tables, so
  `page.css` is adjusted until those pages look as they do now (checked by
  screenshot before and after).

**Component docs.** Each component has
`apps/storybook/src/components/<Name>.stories.tsx` and `<Name>.mdx`:
- **Stories** (`tags: ["autodocs"]`): one per variant, size and state, with
  `play` checks where there's behaviour (a click, a checkbox toggle, Field
  wiring).
- **MDX:** when to use it, when not to, accessibility, and a code example.

The sidebar order is Introduction, Writing, Tokens, Components.

**Story tests.**
- `@storybook/addon-vitest` with Vitest browser mode on Playwright Chromium,
  plus `@storybook/addon-a11y` with `parameters.a11y.test = "error"`.
- Two Vitest projects run every story: means light and means dark. `preview.tsx`
  reads the appearance from `import.meta.env.VITE_APPEARANCE` when set.
- `check.yml` installs Chromium and runs `npm run test-storybook`.

**Publishing.**
- `publish.yml` triggers on `packages/tokens/**` and `packages/ui/**`. For each
  of `@ways-means/tokens` and `@ways-means/ui` it publishes if the version is
  new. `packages/ui` builds in `prepack`.
- `storybook.yml` adds `packages/ui/**` to its paths.
- Root `npm run build` and `npm test` cover the ui package: typecheck, build,
  then rules tests.
- The org package needs Actions access granted once, like the tokens. That is
  noted in the README.

## Risks / Trade-offs

- [React 19 as a peer, while The Means is on 18.3] → intended. Phase C moves
  The Means to 19 before it installs the package. shadcn's current components
  pass `ref` as a prop and need 19.
- [Preflight changes the token pages] → `page.css` is adjusted and checked
  against screenshots of the current pages.
- [Story tests make CI slower and need a browser] → Chromium is cached by
  `actions/setup-node` caching plus Playwright's install, and stories are
  small. Failing fast on a11y is the point.
- [The regex rules miss an exotic way to write a colour] → the checks
  run on `dist/` as well as source, and code review covers the rest. The
  patterns are easy to extend.
- [shadcn source moves on after we copy it] → we own the copy. Upstream fixes
  come in deliberately, by re-running `shadcn add` into a scratch folder and
  diffing.
- [Two packages to version] → independent semver. `@ways-means/ui` states its
  tokens range as a peer, and the tokens stay usable without the components.

## Migration Plan

1. Merge here and publish `@ways-means/ui` 0.1.0. Grant the package Actions
   access for The Means' repo.
2. Storybook's production deploy shows the Components section.
3. Phase C (The Means: React 19, Tailwind v4, install) is its own change and
   PR in that repo.

Rollback: unpublishing isn't needed. Nothing consumes the package until phase
C, and a fix is a patch release.

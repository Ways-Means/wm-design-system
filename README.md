# Ways & Means design system

Design tokens shared by Ways & Means apps, with a Storybook reference. The
tokens are the system: DTCG JSON in `packages/tokens/src`, built by Style
Dictionary into everything else.

| Path | What it is |
|---|---|
| `packages/tokens/src/primitives` | Palette, type sizes, space, radii, typefaces |
| `packages/tokens/src/roles.json` | Every role (shadcn names plus `warn`, `good`, `stage.*`, `category.*`), what it is for, and The Means' old name for it |
| `packages/tokens/src/themes.json` | The themes and the files each is built from |
| `packages/tokens/src/themes` | Each theme's values for the roles: `means` (light, dark), `board` (dark), `site` (light, from ways-means.co) |
| `packages/tokens/dist` | Built: `tokens.css`, `theme.css` (Tailwind v4), `tailwind-preset.cjs` (v3), `WMTokens.swift`, `tokens.json` |
| `apps/storybook` | Token pages, all drawn from `tokens.json` |

```
npm install
npm run build        # the tokens
npm test             # build, then check every role resolves in every theme
npm run storybook    # http://localhost:6006
```

## Themes

A theme gives every role a value; apps use the roles (`--wm-primary`), never
a theme's values directly. `themes.json` lists each theme's appearances and
the files they are built from, in order, so a theme only states what differs
from the one it starts from (`board` and `site` start from `means`). The build
fails if any theme leaves a role without a value.

On a page, `tokens.css` applies `means` by default. `data-wm-theme="board"` or
`"site"` on `<html>` (or any element, for a part of the page) switches theme,
and `data-theme="light"|"dark"` overrides the device's appearance where the
theme has both. To add a theme, add its file under `src/themes/` and an entry
in `themes.json`.

## Specs

The system is specified with OpenSpec in `openspec/specs/` (tokens, themes,
outputs, validation, Storybook, Figma, change intake). New work starts as a
proposal in `openspec/changes/`; see `CLAUDE.md`.

Change a token in the JSON, never in a built file. In The Means, `npm run dev`
has dials (bottom right) to try values live; **Export changes** gives a DTCG
file to merge into `src/themes/`.

Figma: [Ways & Means Design System](https://www.figma.com/design/b7iGYLKt8osuuMeRIVizvM)
(variables and token pages, pushed from `tokens.json`; never edited by hand).
For now it is in a personal Figma team, not a Ways & Means one.

Repo: https://github.com/Ways-Means/wm-design-system (private). Packages are
not published yet: The Means links `packages/tokens` with a `file:` dependency,
so this repo must sit beside `the-means` and be built first.

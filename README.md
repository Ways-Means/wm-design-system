# Ways & Means design system

The design tokens and components of [Ways & Means](https://ways-means.co),
public on npm under the MIT licence and documented in Storybook. The tokens
are the system: DTCG JSON in `packages/tokens/src`, built by Style Dictionary
into everything else. The components are shadcn/ui on Radix and Tailwind v4,
taking every value from the tokens.

| Package | What it is |
|---|---|
| [`@ways-means/tokens`](https://www.npmjs.com/package/@ways-means/tokens) | CSS variables, a Tailwind v4 theme and v3 preset, Swift values, `tokens.json`, and the fonts (Inter, JetBrains Mono) |
| [`@ways-means/ui`](https://www.npmjs.com/package/@ways-means/ui) | React components, plus a compiled stylesheet and a one-file browser build for pages with no build step |
| [`@ways-means/mcp`](https://www.npmjs.com/package/@ways-means/mcp) | A read-only MCP server that lets agents look tokens up by any name |

**Storybook:** https://wm-design-system.vercel.app (not indexed by search
engines). It is deployed by `.github/workflows/storybook.yml` from `main`
after the tests pass; each pull request gets a preview link in its run summary.

## Use in an artifact (no build step)

A static page, such as a Claude artifact, can use the system straight from
jsDelivr: three stylesheets and one module. Pin the versions.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@ways-means/tokens@0.8.0/dist/tokens.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@ways-means/tokens@0.8.0/dist/fonts.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@ways-means/ui@0.19.0/dist/ui.css" />

<div id="root" class="bg-background text-foreground"></div>
<script type="module">
  import { html, render, React, Button } from "https://cdn.jsdelivr.net/npm/@ways-means/ui@0.19.0/dist/browser.js";

  function App() {
    const [saved, setSaved] = React.useState(false);
    return html`
      <main className="flex flex-col gap-4 p-6">
        <h1 className="text-xl font-semibold">Budget summary</h1>
        <${Button} variant="primary" onClick=${() => setSaved(true)}>${saved ? "Saved" : "Save"}<//>
      </main>`;
  }
  render(html`<${App} />`, document.getElementById("root"));
</script>
```

- `ui.css` holds the components' styles and the utilities a page needs around
  them (layout, spacing, type, and every colour role as `bg-`, `text-` and
  `border-`), compiled; it includes Tailwind's base styles. It isn't all of
  Tailwind: for anything else, use the role variables (`var(--wm-primary)`).
- `browser.js` has React, ReactDOM and [htm](https://github.com/developit/htm)
  inside. Take `React` from it, so the page has one React; `html` writes
  markup without a compiler and `render` puts it on the page.
- The full page is on Storybook's **Use in an artifact** page.

## Use in an app

Install with a pinned version; no registry setup or token is needed:

```sh
npm install --save-exact @ways-means/tokens@0.8.0 @ways-means/ui@0.19.0
```

The components need React 19 and Tailwind v4. The app's stylesheet imports,
in this order:

```css
@import "tailwindcss";
@import "@ways-means/tokens/tokens.css";
@import "@ways-means/tokens/fonts.css";
@import "@ways-means/ui/styles.css";
```

`styles.css` brings the tokens' Tailwind theme and points Tailwind at the
components' classes, so nothing else needs configuring. Then
`import { Button, Field, Input } from "@ways-means/ui"`. Every component and
variant is on its Storybook page, with its props.

**Icons.** `@ways-means/ui` exports the icons the system uses (`CheckIcon`,
`ChevronDownIcon`, `PlusIcon`, `SearchIcon`, `XIcon` and the rest on
Storybook's Icons page), with their props type `IconProps`. They are lucide's
drawings, from a copy of the whole lucide set the package owns, so an app
installs no icon package:

```tsx
import { Button, PlusIcon } from "@ways-means/ui";

<Button size="icon" aria-label="Add">
  <PlusIcon />
</Button>
```

Take icons only from `@ways-means/ui`; don't add `lucide-react` or another
icon package to an app. For an icon that isn't exported yet, propose a change
here that exports it (see `openspec/specs/icons`); it ships in a minor release.
An icon lucide doesn't have can be drawn here, on lucide's 24px grid and
stroke, in its own file in `packages/ui/src/icons`.

Tokens only: `@import "@ways-means/tokens/tokens.css";` (and `theme.css` for
Tailwind v4, or the `@ways-means/tokens/tailwind-preset` preset for v3).

**Fonts.** Every theme sets text in Inter and figures and code in JetBrains
Mono, which most devices don't have. `fonts.css` loads both from the package
itself (variable fonts, every weight, upright and italic), with no request to
any other host; your bundler copies the files. `tokens.css` doesn't load any
font. Both faces are under the SIL Open Font License; their licences ship
beside them.

**Your own fonts.** An app can name its own sans face (text), mono face
(figures and code) or both, once. They replace Inter and JetBrains Mono in
every theme, including a theme set on an inner element, and in Tailwind's
`font-sans`/`font-mono`, every component, `ui.css` and the browser build.
Write a typed config:

```ts
// fonts.config.ts
import { defineFonts } from "@ways-means/tokens/fonts";

export default defineFonts({
  sans: {
    family: "Your Sans",
    fallback: ["system-ui", "sans-serif"], // the default
    faces: [
      { src: "./fonts/your-sans.woff2", weight: "100 900" },
      { src: "./fonts/your-sans-italic.woff2", weight: "100 900", style: "italic" },
    ],
  },
  // A face a font loader already declares, by the variable holding its
  // family: next/font's `variable` option, for example.
  mono: { variable: "--font-your-mono" },
});
```

Then run `npx wm-fonts --out src/styles/fonts.css` (add it to `prebuild` or
commit the output) and import that file after `tokens.css`. It holds an
`@font-face` per file, with URLs relative to the CSS file (a `src` that is a
full URL or starts with `/` is kept as it is), and sets
`--wm-custom-font-sans` and `--wm-custom-font-mono`. The command stops
without writing if the config is wrong or a font file is missing. A
TypeScript config needs Node 22.18 or later; `fonts.config.mjs` works on any.
`fontsCss(config)` from the same module returns the CSS to a script.

On a page with no build step, set the two variables yourself after your
`@font-face` rules:

```css
:root {
  --wm-custom-font-sans: "Your Sans", system-ui, sans-serif;
  --wm-custom-font-mono: "Your Mono", ui-monospace, monospace;
}
```

Never override `--wm-font-sans`, `--wm-font-mono` or Tailwind's `--font-*`:
each theme sets them again. Include weights 400 to 700, upright and italic,
so the browser doesn't fake them; the type sizes are tuned to Inter, so check
dense tables and controls in your face. The fonts are yours to license for
the web; this package ships only Inter and JetBrains Mono. Storybook's Fonts
page shows it working, and its toolbar can switch every story to the system
fonts the same way.

Dialogs, menus, popovers and tooltips are drawn in a portal at the end of
`<body>`, so put `data-wm-theme` and `data-theme` on `<html>` (or `<body>`),
not on an inner element, or the overlays fall back to the default theme.

Components only use the tokens: no literal colours, no Tailwind default
palette, no `dark:` (light and dark come from the variables), each variant a
typed prop. `npm test` enforces this.

**Trying unpublished packages:** in the app,
`npm install --no-save ../wm-design-system/packages/tokens` (after
`npm run build` here) uses your local build until the next `npm ci`.

## Colours set at runtime

Some colours aren't the design's: a label's colour a person picked, or the
colour an external source (a shared calendar) brings. Set it on the element
that shows it as `--wm-tint`, and draw with the `tint` colour utilities:

```tsx
<div style={{ "--wm-tint": label.colour } as React.CSSProperties} className="border-l-3 border-tint bg-tint/20 hover:bg-tint/35">
  {label.name}
</div>
```

`bg-tint` is a solid fill, `bg-tint/20` a soft one; `border-tint`,
`text-tint`, `ring-tint`, `outline-tint`, `fill-tint` and `stroke-tint` work
too. Unset, they are `muted-foreground`. `--wm-tint` is an input, not a role:
no theme sets it. Badge takes it as a prop, `<Badge tint={label.colour}>`.

TableHead and TableCell take `tint` too, to colour a table's column: give the
same colour to the column's head and each of its cells. Cells take a soft fill
(`/8`); the head lays the colour at `/16` over its own fill, with a top edge
and its label in `foreground`. The column being edited (`focus`) keeps its colour, stronger, with a `primary` edge under its head; `sticky` and a row's own fill win.

```tsx
<TableHead numeric tint={group.colour}>{group.name}</TableHead>
// …and in every row:
<TableCell numeric tint={group.colour}>{figure}</TableCell>
```

- A tint marks and groups; pair it with a label.
- Put text on a soft tint (`/16` to `/35`) in `foreground`, not in
  `text-tint`: a runtime colour may be too faint on a card or in Dark. Large
  marks and icons are the exception.
- Solid fills are for marks with no text: swatches and edges.
- Set `--wm-tint` on the item, not high up the page.

## Themes

A theme gives every role a value; apps use the roles (`--wm-primary`), never
a theme's values directly. `themes.json` lists each theme's appearances and
the files they are built from, in order, so a theme only states what differs
from the one it starts from (`board`, `site` and `paper` start from `means`). The build
fails if any theme leaves a role without a value.

On a page, `tokens.css` applies `means` by default. `data-wm-theme="board"` or
`"site"` on `<html>` (or any element, for a part of the page) switches theme,
and `data-theme="light"|"dark"` overrides the device's appearance where the
theme has both.

`paper` is for a printed page shown on screen: put `data-wm-theme="paper"` on
the page element and it is white with black ink, set in Helvetica as PDFs set
it, inside any theme or appearance. Use the usual role utilities on it, with
`shadow-page` on the sheet and `bg-highlight text-highlight-foreground` for a
block picked out. A popover or menu opened from the page needs
`data-wm-theme="paper"` on its content too, since it renders in a portal.
Storybook's Paper page shows a sample.

## MCP server

`@ways-means/mcp` lets agents use the tokens without guessing names. It
answers from the `@ways-means/tokens` installed beside it and changes nothing.

```sh
claude mcp add wm-design-system -- npx -y @ways-means/mcp
```

| Tool | Gives |
|---|---|
| `get_system` | themes and appearances, how to apply them, what to import, the rules |
| `find_tokens` | roles matching a name, purpose ("error text") or value ("#ff5f1f") |
| `get_token` | one role by any name: `color.primary`, `--wm-primary`, `--color-primary`, `primary` |
| `get_theme` | every role's value in one theme and appearance |
| `compare_themes` | the roles that differ between themes |

## Working on it

| Path | What it is |
|---|---|
| `packages/tokens/src/primitives` | Palette, type sizes, space, radii, typefaces |
| `packages/tokens/src/roles.json` | Every role (shadcn names plus `warn`, `good`, `stage.*`, `category.*`) and what it is for |
| `packages/tokens/src/themes.json` | The themes and the files each is built from |
| `packages/tokens/src/themes` | Each theme's values for the roles: `means` (light, dark), `board` (dark), `site` (light), `paper` (light) |
| `packages/tokens/src/fonts` | Inter and JetBrains Mono, with their licences |
| `packages/ui` | The components (TypeScript, built with `tsup`), `styles.css`, and the `ui.css` and `browser.js` builds |
| `packages/ui/src/icons` | The icons the package exports, a file each: lucide's from the vendored set, or drawn here |
| `packages/ui/vendor/lucide-react` | The whole lucide icon set, copied in by `packages/ui/scripts/vendor-lucide.ts`; never edited by hand |
| `apps/storybook` | Token pages drawn from `tokens.json`, and a page per component |
| `packages/mcp` | The MCP server |

```sh
npm install
npm run build        # the tokens, then the components
npm test             # tokens, components (typecheck, build, rules), then the MCP server
npm run storybook    # http://localhost:6006
npm run mcp          # the MCP server, on stdio, from this checkout
```

The system is specified with OpenSpec in `openspec/specs/`. New work starts as
a proposal in `openspec/changes/`; see `CLAUDE.md`. Change a token in the
JSON, never in a built file.

Figma: [Ways & Means Design System](https://www.figma.com/design/b7iGYLKt8osuuMeRIVizvM)
(variables and token pages, pushed from `tokens.json`; never edited by hand;
component pages kept to `variants.json`), published as a library. Apps
design their screens in their own Figma files that use the library.

Changes come from members of the Ways-Means organisation; issues are welcome.
See [CONTRIBUTING.md](CONTRIBUTING.md).

## Releasing

Merging a pull request publishes nothing. A release happens only when someone
merges the "Version packages" pull request.

1. **Each pull request adds a changeset.** Run `npx changeset`, pick each
   package you changed and its bump (see "Versions" below), and write the line
   for its changelog. It writes a file in `.changeset/` to commit with the
   change. A change to a package that needs no release (tests, docs, tooling)
   adds `npx changeset --empty`. Never edit a package's `version` by hand: the
   pull request check fails on a missing changeset or a hand-edited version.
2. **Merged changesets wait in the "Version packages" pull request.**
   `.github/workflows/publish.yml` keeps it open and up to date: it bumps the
   versions, updates the lockfile and writes each package's `CHANGELOG.md`.
3. **Merging it is the release.** The workflow runs the tests and the
   Storybook build, publishes each package whose version is new to npm with
   provenance, through npm trusted publishing (no stored token), and gives
   each published version a tag (`@ways-means/ui@0.21.0`) and a GitHub
   release with its changelog entry.

### Cutting a release

1. **Read the Version packages pull request.** Check the versions it bumps
   and its changelog entries, and that `check` passed. Each entry is what an
   app's developer reads before upgrading, so fix any unclear entry in its
   changeset on `main`. The pull request then updates itself.
2. **Bring Figma up to date** (see "Figma" below) when the release changes
   tokens or components, and publish the library.
3. **Merge it.** Watch the "Publish packages" run on `main`
   (`gh run watch`). It publishes in the order tokens, ui, mcp.
4. **Check that it went out.** Each package's new version should be on npm
   with provenance, with a tag and GitHub release for each:

   ```sh
   npm view @ways-means/ui@0.21.0 version dist.attestations.provenance.predicateType
   gh release list
   ```

   npm can take a few minutes to show a new version.
5. **Afterwards:** archive the OpenSpec changes the release shipped
   (`/opsx:archive`). Apps upgrade by changing their pinned version.

### When publishing fails

A failed run doesn't undo anything. Versions it published stay published, and
nothing after the failure is published, tagged or released. Fix the cause,
then re-run the failed job (`gh run rerun <run id> --failed`, or "Re-run
failed jobs" in Actions). The publish step skips any version already on npm,
so a re-run finishes the release. Don't add a changeset or bump a version to
retry.

`ENEEDAUTH` (or a 404 on `PUT`) means npm doesn't trust the workflow for that
package. Check the package's trusted publisher (see "Setup" below).

### Versions

Versions follow semver. Before 1.0:

- **Tokens:** a changed value or a new role is a minor bump; a renamed or
  removed role or primitive is a minor bump, marked breaking; a fix that keeps
  the specs true is a patch.
- **Components:** a new component, variant or prop is a minor bump; renaming
  or removing one, or visibly changing an existing variant, is a minor bump
  marked breaking.
- **MCP server:** a new tool or a changed answer is a minor bump.

Below 1.0 there is no major: a breaking change is a minor whose changeset
summary starts with "**Breaking:**" (the check rejects a major changeset).
Apps take a new version by changing their pinned version.

`@ways-means/ui`'s peer range on `@ways-means/tokens` is kept by hand. When
components start using new tokens, the same pull request raises the range's
lower bound to the tokens version its tokens changeset will release (0.8.0
with a minor changeset: `>=0.9.0 <1.0.0`). `test/rules.test.ts` checks the
range against the tokens version after its pending changesets.

### Figma

Before merging a release that changes tokens or components:

- **Tokens:** first pull any edits made in Figma into `packages/tokens/src`,
  then push the new and changed variables and styles from `dist/tokens.json`
  through the Figma MCP (`openspec/specs/figma`).
- **Components** (the release bumps `@ways-means/ui`): check Figma's
  component sets against the release's variants. Run
  `scripts/figma-read-variants.js` through the Figma MCP (`use_figma`) once
  per component page, save the merged result, and run
  `node scripts/compare-figma-variants.mjs packages/ui/dist/variants.json <figma-sets.json>`.
  Fix every difference it lists, in Figma or in the code through a change.

Then add an entry to the Figma file's Changelog page naming the package
versions ("tokens 0.9.0, ui 0.21.0"), including "Variants match ui
<version>" when components were checked. Publish the file as a library
(Assets → Publish) so files that use it get the update.

### Setup

These are set once and don't need changing between releases.

- **npm trusted publishing.** Each package's settings on npmjs.com
  (Settings → Trusted publishing) name the GitHub Actions publisher
  `Ways-Means` / `wm-design-system` / `publish.yml`, with no environment.
  Renaming the workflow file breaks publishing until each package's trusted
  publisher is updated. A trusted publisher is set on an existing package, so
  a new package's first version is published by hand by an owner of the
  `@ways-means` scope, and its trusted publisher is added before the next
  release.
- **The release GitHub App** ("W&M Release": contents and pull requests read
  and write, installed only on this repository) opens the Version packages
  pull request, so `check` runs on it like any other. Its client ID is the
  repository variable `RELEASE_APP_CLIENT_ID` and its private key the secret
  `RELEASE_APP_PRIVATE_KEY`. A pull request opened with the workflow's own
  token wouldn't run `check`, which `main` requires.
- **`main` is protected:** changes arrive by pull request with `check`
  passing, administrators included.

## Licence

MIT, © Ways & Means. The fonts are under the SIL Open Font License 1.1; see
`packages/tokens/src/fonts`. The icons are lucide's, under the ISC licence; see
`packages/ui/vendor/lucide-react/LICENSE`.

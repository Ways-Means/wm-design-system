# Design

## Context

Roles are decided in `src/` and resolved per theme, and `build.mjs` refuses any theme value that isn't a primitive or a role. That's right for a design's colours. It's wrong for a colour that arrives with the data: there's no value to put in `themes/*`, and the colour differs per item on the same screen.

An app with such colours today does it outside the system:
- an inline `--k: <colour>` on each item;
- a stylesheet of its own rules, such as `background: color-mix(in srgb, var(--k) 20%, <card>)`, `border-left: 3px solid var(--k)`, and a stronger mix on hover.

That stylesheet is the last thing keeping such a screen from being "only the system". The property name and the mix strengths are made up per app.

## Goals / Non-Goals

**Goals:**
- An app or component can colour a mark, an edge or a soft fill from a colour known only at runtime, using utilities that read one documented input.
- Nothing visible changes for anything that doesn't opt in.
- Components take a runtime colour the same way apps do.

**Non-goals:**
- **Choosing colours.** A palette of pickable colours, or rules for which ones a person may pick, belongs to the app or to a future set of roles.
- **Patterns.** Hatching or striping in a runtime colour (`repeating-linear-gradient`) isn't covered. An app that wants to tell one kind of mark from another uses an edge style (`border-dashed`) or opacity instead.
- **Contrast checking.** A runtime colour can be anything, so the system can't guarantee its contrast. The guidance (below) says where a tint may carry text.
- **A role per runtime colour.** Roles stay design decisions.

## Decisions

### 1. One input property, not a role

**Option A: a `tint` role** with a theme value. That would need a value per theme. It would be one colour where the need is a different colour per item, and the role list would hold something that isn't a design decision.

**Option B: an input custom property, `--wm-tint`**, set on an element by whoever knows the colour. It inherits like any custom property, so it can be set once on a row and read by everything inside. It carries the `--wm-` prefix, so the components rule ("only `--wm-*` and Tailwind theme variables") already allows reading it.

**Chosen: B.** `tokens.css` doesn't set it. `theme.css` reads it with a fallback (Decision 2), so an element with no tint set renders as a neutral mark rather than as an invalid colour.

### 2. A Tailwind colour, so every colour utility and modifier works

`theme.css` gets `--color-tint: var(--wm-tint, var(--wm-muted-foreground))`, inside the existing `@theme inline` block. Being `inline`, the utilities read `--wm-tint` where they're used, not where the theme is declared. That's what lets each item have its own colour. Every value in `theme.css` stays a `var(--wm-*)` reference, as the outputs spec requires.

This gives `bg-tint`, `border-tint`, `text-tint` and the rest with no custom utilities. Opacity modifiers (`bg-tint/20`) give soft fills.

`build.mjs` writes the line next to the role colours. It's an input, not a role, so it's written from a small fixed list in `build.mjs` (with a comment), not from `roles.json`. `tokens.json` gets an `inputs` entry describing `--wm-tint`, so the MCP server and Storybook can show it from the same file.

### 3. Soft fills: translucent modifiers, not opaque mixes

**Option A: opacity modifiers** (`bg-tint/20`). Tailwind writes these as `color-mix(in oklab, var(--color-tint) 20%, transparent)`, a translucent layer.

**Option B: opaque washes**, for example `bg-tint-wash` = `color-mix(in srgb, var(--wm-tint) 20%, var(--wm-card))`. That matches what app stylesheets do today, but it means:
- a fixed set of strengths to name;
- an assumption about what's behind the mark (the card colour).

**Chosen: A.**
- On `card`, a 20% translucent tint and a 20% opaque mix with `card` come out within a level or two of each other per channel.
- On a shaded background, the translucent one lets the shading show through. That's usually what's wanted for a mark laid over a striped or highlighted area.
- Any strength is available without naming it. Hover is `hover:bg-tint/35`.

An app moving from opaque mixes may see a slight change where marks sit on shaded areas. It says so in its own change.

### 4. Badge's `tint`

`<Badge tint="…">`:
- sets `style={{ "--wm-tint": tint }}` on its root;
- uses `bg-tint/16 text-foreground` in place of a tone's classes;
- leaves the rest of the badge as it is (height, radius, padding, type).

Text stays in `foreground`, so its contrast doesn't depend on the runtime colour (see Guidance).

`tone`, `category` and `tint` are a union, so TypeScript lets only one be set. `data-tint` is set (to `""`) when `tint` is, for tests and styling hooks. The variant manifest (`variants.json`) lists only enum props, so `tint`, a free value like `className`, isn't a variant. Figma draws it as an example (Decision 6).

### 5. The rules test

`test/rules.test.ts` today forbids any variable other than `--wm-*`, `--radix-*` and Tailwind theme variables. Setting `--wm-tint` from a prop is a `--wm-*` variable, so it passes as is. The test gains:
- a check that `style` in a component sets only `--wm-tint`, so components can't set literal colours inline;
- a check that `bg-tint`, `border-tint` and `text-tint` are allowed.

### 6. Figma

A runtime colour has no Figma variable.
- Badge's component set gets an example of `tint`: a sample hue at 16% behind `foreground` text.
- The fill is raw, listed in the bindings check's allowed raw values with the reason.
- The Content page's Badge note says the colour comes from the app.

No variable is pushed.

## Guidance (goes into the Badge story and the README)

- A tint marks and groups; it doesn't carry meaning alone. Pair it with a label.
- **Text:** put text on a soft tint (`/16` to `/35`) in `foreground`.
  - Don't put text in `text-tint`. A runtime colour may be too light on `card` or too dark on dark backgrounds.
  - The exception is large marks or icons, where some contrast loss is acceptable.
- **Solid fills** (`bg-tint`) are for marks with no text: swatches and edges.
- **Setting it:** set `--wm-tint` as close as possible to where it's read (the item), not high in the page. A child then can't pick up a stale colour by accident.

## Risks / Trade-offs

- **[A runtime colour can be any string]** → it goes into a custom property through React's `style`, which can't inject other declarations. An invalid colour makes the declaration that reads it invalid at computed-value time, so that fill or edge isn't drawn. The `var()` fallback applies only when `--wm-tint` is unset. Apps validate colours they accept from people, as they do now.
- **[Translucent fills differ slightly from opaque mixes]** → documented (Decision 3). Apps that need opacity over shaded areas get it. Those that don't won't see it on `card`.
- **[Someone uses `text-tint` for body text]** → guidance in the story and README. The system can't check a runtime colour's contrast.

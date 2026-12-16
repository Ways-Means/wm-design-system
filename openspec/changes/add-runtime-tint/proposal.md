# Proposal

## Why

Every colour in the system is a role with a value per theme. That covers the colours a design decides. It doesn't cover the ones a person decides while using an app:
- a label or category whose colour is picked from a palette and saved with the data;
- an item drawn in the colour of an external source, such as a shared calendar or feed, which brings its own colour.

Those colours are only known at runtime. An app that follows the system's rules (no literal colours, no hand-written `var(--…)`, no arbitrary colour values) has no legal way to:
- fill a mark with such a colour;
- give it an edge in that colour;
- tint a background with it.

Today such an app keeps a stylesheet of its own for it. That sheet sets a custom property inline and mixes it with `color-mix()`. Each app ends up with its own property name and its own mix strengths, outside the system.

## What Changes

- **One input for a runtime colour: `--wm-tint`.**
  - Whatever knows the colour sets this custom property on an element: a component through a prop, or an app on a container, inline.
  - It's an input, not a role. No theme sets it, and `tokens.css` doesn't define it.
  - Unset, it falls back to `muted-foreground`, so a mark with no colour still reads as a neutral mark.
- **A Tailwind colour `tint`.** `theme.css` defines `--color-tint: var(--wm-tint, var(--wm-muted-foreground))`. Every colour utility then works with it, including opacity modifiers:
  - `bg-tint` for a solid fill;
  - `bg-tint/20` for a soft fill;
  - `border-tint` and `border-l-tint` for an edge;
  - `text-tint`, `ring-tint`, `outline-tint`, `fill-tint` and `stroke-tint`.

  The v3 preset gets the same colour.
- **Badge takes `tint`.**
  - `<Badge tint={colour}>` is a label in a runtime colour: a soft fill of the colour (`bg-tint/16`) with text in `foreground`.
  - It sets `--wm-tint` on its root from the prop.
  - It's an alternative to `tone` and `category`. Only one of the three is set.
- **The rules test allows a component to set `--wm-tint`**, and only that, through `style`. Every other colour stays a role utility.
- **Storybook** gets a Tint story:
  - Badge in several runtime colours, in both appearances;
  - examples of the utilities composed into a swatch, a bar with an edge, and a soft fill.
- **Figma** draws Badge's tint as an example colour. A runtime colour has no variable to bind to, so the bindings check lists it as an allowed raw value.

## Capabilities

### New Capabilities

### Modified Capabilities
- `tokens/outputs`: `theme.css` and the v3 preset define the `tint` colour from `--wm-tint`.
- `components`: Badge's `tint`; how a component takes a runtime colour.
- `storybook`: the Tint story.
- `figma`: Badge's tint example and its exception in the bindings check.

## Impact

- **Consumers:**
  - **Apps on the packages:** they gain the `tint` colour utilities and Badge's `tint`. Nothing they use today changes. An app can replace its own runtime-colour stylesheet with `--wm-tint` and the utilities.
  - **Components:** only Badge changes, and only when `tint` is set.
  - **Figma:** one more example in Badge's set, and one more entry in the bindings check's list of raw values.
  - **Storybook:** a Tint story.
- **Visible values:** none change. Nothing sets `--wm-tint` until an app or a Badge does.
- **Versions:**
  - `@ways-means/tokens`: 0.9.0 → next minor, by changeset (a new Tailwind colour; no role renamed or removed).
  - `@ways-means/ui`: next minor, by changeset (Badge's new prop; raise its peer range to the new tokens).
- **Order with `add-paper-theme`** (open as #5): independent. `tint` isn't a role, so the role count and the themes aren't touched.

# Design

## Context

- **Figma variables:** pushed from `dist/tokens.json` (the figma spec), in collections Primitives (hidden from pickers), Means (Light, Dark), Board (Dark) and Site (Light). Type sizes are primitives (`size/text/xs` 11px … `3xl` 28px). Line heights are unitless primitives (`size/leading/tight` 1.2, `normal` 1.4).
- **Variant definitions:** most visual variants are `cva()` calls: eleven in `src/components` and four in `src/lib` (`menu.ts`, `segmented.ts`), shared by several components. Some visual props are typed unions or booleans passed to those calls or to classes by hand: the menu items' `variant`, `bordered` on the menus, Popover and Combobox, Badge's and NativeSelect's `category`, Tabs' `size`, ToggleGroup's `variant` and `size`, and AlertDialog's action `variant`. Other components have no visual props, only states (checked, open, disabled) that Radix sets.
- **Reference renders:** Storybook renders every component and state from the source, in light and dark, so it is the reference for drawing them.
- **The file:** in a personal Pro team, so Code Connect and team library publishing to an organisation aren't available.

## Goals / Non-Goals

**Goals:**
- Every component in `packages/ui` exists in Figma, with the code's variant names and values, bound only to the file's variables and styles.
- A drift between the code's variants and Figma is found on each release, without a secret in the public repo.

**Non-Goals:** Code Connect; Figma-side editing of components that flows back into code automatically (edits still come back by hand through change-intake); app screens, which apps design in their own Figma files; new tokens.

## Decisions

**`variants.json` read from the source with the type checker, not from runtime.** `cva()` returns a function and doesn't expose its config, so the manifest can't be read from the built bundle. `build-variants.mjs` loads `src/` into a TypeScript program (TypeScript is already a dev dependency). For each component exported from `src/index.ts`, it records each of its props declared in the package's own source (so `bordered` from `lib/menu.ts` counts; props inherited from Radix, React or the HTML element don't) whose type resolves to string literals or `boolean`, with:
- its values, in source order;
- its default, from the function's parameter default or the cva call's `defaultVariants`.

Two short lists in the script carry a reason for each entry:
- **Behaviour:** typed props that change behaviour, not looks, which it leaves out: `asChild`, `activationMode`, ToggleGroup's `type`, `alwaysRender`, `autoFocus`, `suggestAtOnce`, ResizeHandle's `reverse`. `disabled` is also left out, because Figma's `state` property draws it.
- **Internal:** `cva()` calls that only follow another component's prop: NativeSelect's `chevronVariants`, and `segmentedItemVariants`, whose size comes from TabsList or ToggleGroup.

Every other `cva()` prop must be a prop, with all its values, of an exported component that calls it, or the build fails. Matching only callers matters: a stray `lg` on the segmented list would otherwise pass because Dialog also has a `size` with `lg`. *Alternative:* read only `cva()` configs. That misses the visual props listed above.

**Shape:** keyed by the exported component name, which is also the Figma component set's name.
```json
{ "Button": { "file": "button.tsx", "props": {
    "variant": { "values": ["default","primary","destructive","ghost","link"], "default": "default" },
    "size": { "values": ["md","sm","xs","icon","icon-sm"], "default": "md" } } },
  "DropdownMenuItem": { "file": "dropdown-menu.tsx", "props": {
    "variant": { "values": ["default","destructive"], "default": "default" } } } }
```
Booleans are `"values": [false, true]`. Components with no visual props are listed with `"props": {}`, so the comparison also finds a component missing from Figma.

**Figma properties: the manifest's props, plus `state` and Radix states.** Each component in the manifest has a Figma component set of the same name. Its variant properties include every manifest prop, with the same name and values (booleans as `false`/`true`). It may also have `state` (default, hover, focus, disabled) and properties for states Radix sets (`checked`, `open`, `selected`) where the code has them. Everything else is a text or instance-swap component property. The comparison checks the manifest props both ways, so states can be drawn without touching the manifest. A component that gives no classes to what it renders and renders no other package component (a Radix root, trigger, group or provider, 27 of them) has no look, so the manifest marks it `"figma": "none"` and Figma has no set for it.

**Where Figma can't bind what CSS does:**
- **Partial opacity:** an instance resolves a bound paint's opacity from the variable, so a bound paint at 50% shows at 100% in every instance. Partial opacity therefore goes on the layer, never on a bound paint.
- **`border-transparent`:** the component has a 1px inset bound to `space/1`, and an inner Content frame carries the real padding and gap. A stroke can't be both transparent and counted in layout in instances. The 1px matters: without it a Button is 2px narrower than in the browser.
- **The focus ring (`ring-3 ring-ring/50`):** an absolute layer the component's size, with its radius variable and a 3px outside stroke bound to `color/ring`, at 50% layer opacity.
- **`brightness()` on hover:** an overlay layer bound to `palette/white` at 10% (`brightness-110`) or `palette/black` at 5% (`brightness-95`).
- **Shadows:** applied as the existing effect styles. Effect styles don't follow variable modes, so a raised item in a Dark frame shows the Light shadow, which is a Figma limitation.

**Bound, never raw:**
- **Colours:** Means variables.
- **Radii and control heights:** their role variables (`radius/*`, `control/md|sm|xs`).
- **Spacing:** the `space/*` primitives.
- **Type:** the new text styles.
- **Line heights:** a Figma text style's line height can bind only to a pixel variable, so text styles set it as a percentage (120% or 140%, the two leading primitives). That is the one raw value, and the bindings check allows it.

**Built with the Plugin API through the Figma MCP** (`use_figma`), not captured from Storybook. A capture gives frames, not component sets with variant properties.
- **Checking each component:** draw it from its Storybook story, then compare a screenshot of the story with `get_screenshot` of the set, in light and dark.
- **Icons:** placed from `lucide-react`'s SVGs at the version ui pins, so they match.

**Published as a library; apps' screens stay out.** The file is published as a library, so an app designs its screens in its own Figma file from the published components, and a design-system push reaches them as a library update. `space/*` is published (scoped to gap) so those files can bind padding and gaps; the other primitives stay hidden. Nothing app-specific is drawn in this file or written in this repository.

**Publishing the library is a manual step.** The Plugin API can't publish, so a push to the design system file ends with publishing it from Figma (Assets → Publish); until then files that use it keep the previous version.

**The release comparison is a documented step, not CI.** CI would need a Figma token as a secret in a public repo, and the file isn't in an organisation team. The step reads every component set's properties through the MCP (as the token push already does), diffs them against `variants.json`, and records "Variants: match" or the fixes in the Changelog line.

## Risks / Trade-offs

- **Figma drifts between releases if someone edits a component there:** the release comparison catches renamed properties and values. Visual edits come back through change-intake as today.
- **36 files is a lot to draw in one change:** the tasks go family by family, and each family is checked against Storybook before the next. The change is done when all are.
- **Line heights as percentages, not variables:** if `leading.*` changes, the text styles are updated in the same push. The figma spec's token-push requirement already covers re-pushing.

## Migration Plan

Nothing to migrate. The ui release adds a file. The Figma pages are new, and the existing token pages are unchanged apart from a Changelog line.

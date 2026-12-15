# Design

## Context

- `src/icons.ts` re-exports nineteen icons and `LucideProps` (as `IconProps`) from the vendored barrel, `vendor/lucide-react/dist/esm/lucide-react.mjs`.
- Components import from `../icons`, and `src/index.ts` does `export * from "./icons"`.
- Each vendored icon is `createLucideIcon({ name, size: 24, node })`. The barrel also exports lucide's `Icon` base, which takes an `iconNode`.
- The package is on React 19, so `ref` is an ordinary prop.

## Decisions

### 1. A wrapper function per icon
`src/icons/zoom-in.tsx` holds `export function ZoomInIcon(props: IconProps) { return <ZoomIn {...props} />; }`, importing `ZoomIn` by name from the vendored barrel.

- **A function rather than a re-export,** because that is what Code Connect reads.
- **A named import from the barrel** (`"sideEffects": false`) keeps tree-shaking as it is, so `browser.js` still holds only the exported icons.
- **No `forwardRef`:** under React 19, `ref` passes through the spread.

### 2. A custom icon uses lucide's `Icon` base
A custom icon renders `<Icon iconNode={node} {...props} />` with its own `node`, and its file says it is drawn here. Lucide's base applies the same defaults (24px, `currentColor`, stroke 2, round caps and joins, `aria-hidden` unless named), so there is one drawing path, not two. Its class is `lucide` without an icon name, which nothing relies on. The pattern is written in `src/icons/index.ts`. No custom icon ships until one is needed.

### 3. `src/icons/` replaces `src/icons.ts`
Imports of `./icons` and `../icons` resolve to `src/icons/index.ts` under the package's bundler resolution, so components and `src/index.ts` don't change.

### 4. The checks follow the files
- `test/icons.test.ts` stops identifying icons by identity with the vendored set, which wrappers break. Instead:
  - the root's exports ending in `Icon` are exactly the list;
  - each has `src/icons/<kebab>.tsx` exporting only that function;
  - the folder holds nothing else besides `index.ts` and `types.ts`.
- The vendor-import rule allows `src/icons/` instead of `src/icons.ts`.
- `test/browser.test.ts` counts lucide icon definitions (`name:"…",size:24`), so a custom icon would need its own check when the first one lands. A comment there says so.

## Risks / Trade-offs

- [Wrapping adds a component layer] → It is one function call per icon render. The markup is checked identical before and after (all nineteen, with and without props).
- [The panel reads `main`] → Code Connect is entered after the merge, and the tasks keep that step open until then.

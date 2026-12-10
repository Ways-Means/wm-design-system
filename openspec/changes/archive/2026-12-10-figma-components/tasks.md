# Tasks

## 1. Variant manifest

- [x] 1.1 Add `packages/ui/build-variants.mjs`: load `src/` into a TypeScript program, and for each component exported from `src/index.ts` write its props declared in `src/` (not in `node_modules` types) whose types are string literals or boolean, with their values and defaults (parameter default or `defaultVariants`) to `dist/variants.json`, leaving out `asChild`, `activationMode` and ToggleGroup's `type` (each with a reason in the script); run it after tsup in `build`, and add `"./variants.json": "./dist/variants.json"` to `exports`
- [x] 1.2 Add `packages/ui/test/variants.test.ts` covering the spec's scenarios (Button, DropdownMenuItem/DropdownMenuContent, Checkbox with no props), and that every prop of every `cva()` call under `src/` appears under some component; verify by adding a stray value to `segmented.ts` locally and seeing it fail; `npm test -w @ways-means/ui`

## 2. Figma foundations

- [x] 2.1 Pull Figma first: read the variables and compare with `dist/tokens.json` (change-intake); stop if anything differs (459 values compared, none differ)
- [x] 2.2 Text styles `Sans/<size>/<Regular|Medium|Semibold>`, `Mono/<size>/<Regular|Medium>` and `Sans/xs/Bold` (41) for the eight sizes, font size bound to `size/text/*`, line height 140%, plus `Sans/base/Medium/None` (100%) and `Sans/lg|2xl/Semibold/Tight` (125%) for the components that set their own; verify by reading two styles back
- [x] 2.3 Icons page: the ten lucide icons from `lucide-react` 1.75.0 as 16px components, stroke bound to `color/foreground`
- [x] 2.4 The eight family pages, empty, after the token pages and before Changelog

## 3. Components (each family checked before the next)

For each family, draw each component set from its Storybook story, then compare Playwright shots of the deployed stories (light and dark, each state) with `get_screenshot` of the set, and fix differences before moving on.

- [x] 3.1 Buttons & toggles: Button, Toggle, ToggleGroup and ToggleGroupItem, Kbd and KbdGroup (measured against Storybook: within 1px)
- [x] 3.2 Form controls: Input, Textarea, Checkbox, RadioGroup and RadioGroupItem, NativeSelect, Label, Field
- [x] 3.3 Content: Text, Num, Badge, Card and its parts, Separator, Tabs and its parts, Empty
- [x] 3.4 Feedback: Alert and its parts, Tooltip, SelectionSum
- [x] 3.5 Overlays: Dialog and its parts, AlertDialog and its parts, Popover, with composed examples
- [x] 3.6 Menus: DropdownMenu, ContextMenu, Menubar (items, destructive, checkbox, radio, label, separator, shortcut, submenu), Command and its parts, Combobox, SuggestionList, with composed examples
- [x] 3.7 Table & cells: Table and its parts (row `variant`, `interactive`, `selected`; TableHead `numeric`, `focus`, `sort`, `aside`), EditableCell, ResizeHandle, the row-drag handle, with a composed table
- [x] 3.8 Layout: Panel and its parts, Page and its parts, Toolbar and its parts, with composed examples
- [x] 3.9 Bindings check (2,914 nodes on the eight pages; the raw values left are the listed ones: pr-7/pr-5/pl-7/px-5/pb-8 Tailwind steps and EditableCell's 5px corners; fixed a formula mark's stray stroke and the grip radius): a read-only `use_figma` scan of the family pages lists every fill, stroke, radius, gap, padding or text not bound to a variable or style; expect none besides text-style line heights
- [x] 3.10 Variant comparison (115 components in Figma, 115 expected, 0 differences; `scripts/figma-read-variants.js` and `scripts/compare-figma-variants.mjs`): read every component set's properties through the MCP and diff them with `dist/variants.json`; expect no differences

## 4. Published library

- [x] 4.1 Publish the design system file as a library (by hand)
- [x] 4.2 Publish `space/*` from the Primitives collection (unhidden, scoped to gap) so files using the library can bind spacing; publish the library again (by hand)
- [x] 4.3 The design system file holds no app's screens: remove the app screens drawn there earlier

## 5. Docs and release

- [x] 5.1 README → Releasing: the step of comparing Figma's component sets with `variants.json` on each ui release, and the "Variants match ui <version>" Changelog line
- [x] 5.2 Changelog line in Figma for this push ("Components; variants match ui 0.20.0")
- [x] 5.3 Bump `@ways-means/ui` to 0.20.0 and the lockfile; `npm test`, the Storybook build and `openspec validate --all` pass
- [x] 5.4 Open the PR with a screenshot of each family page: #2
- [x] 5.5 After merge and publish, archive this change (ui 0.20.0 published 2026-12-10)

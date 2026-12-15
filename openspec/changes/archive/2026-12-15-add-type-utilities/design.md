# Design

## Context

`build.mjs` turns every role into a Tailwind theme variable with `tailwindName()`. Only `text.base` and `leading.base` are type roles today, and they map to `--text-body` and `--text-body--line-height`. The code says why it isn't `--text-base`: "Tailwind's text-base is 16px and other apps rely on it." The rest of the scale (`size.text.xs` … `3xl`) is primitives. Primitives reach CSS as `--wm-size-text-*` on `:root`, but they get no Tailwind name, so the components write `text-[length:var(--wm-size-text-xs)]`. An app can't write that without breaking the system's own rule against arbitrary values and hand-written variables.

## Goals / Non-Goals

**Goals:**
- Every step of the type scale, and a small letter-spacing scale, usable as plain utilities that resolve to `--wm-*` variables.
- Nothing an app or component uses today changes size.
- The components use the same utilities apps do.

**Non-goals:**
- New sizes. 10px, 16px and 18px, which some app code uses, stay off the scale; such code moves to the nearest step when it adopts the utilities.
- A line-height scale. `leading.base` and Tailwind's stock `leading-*` cover what the components use.
- Composite text styles, such as a `caption-caps` utility with size, weight, case and spacing together. Components already compose these from utilities, and a variant (Text's `hint`, say) is the place to name a combination.

## Decisions

### 1. Utility names: new purpose names, not Tailwind's stock steps

**Option A: remap Tailwind's names.** Set `--text-xs`, `--text-sm`, `--text-base`, `--text-lg` … to the token sizes. These names are familiar, and shadcn snippets would pick up the tokens on paste.

The cost is that every app's existing `text-sm` and `text-xs` silently changes: `text-xs` would drop 12 → 11px, `text-sm` 14 → 12px, and `text-base` 16 → 13px. One app on the package uses `text-sm` 14 times and `text-xs` twice, and other apps may use them in places that aren't on the system at all. That would be a breaking minor release whose effects can only be found by looking at every screen. It would also reverse the decision `build.mjs` already records for `text-base`.

**Option B: role names that don't collide** (`text-caption`, `text-small`, `text-subtitle`, `text-title`, `text-heading`, `text-page-title`, `text-display`, next to the existing `text-body`). They add rather than change anything: a minor release, not breaking. Each name says what the size is for, which matches how roles are named ("by role, never by primitive or value"). Code using them reads as intent: `text-caption` rather than `text-xs`.

**Chosen: B.** Tailwind's stock steps keep their stock values. That's stated in the outputs spec so they aren't remapped later by accident. Pasted shadcn code that uses `text-sm` will still be 14px; reviews and an app's own checks catch it, as they would a stock palette colour.

### 2. Size only, no line height

Tailwind v4 sets a line height with a `--text-*` utility only when `--text-<name>--line-height` is defined. The new roles define none, so `text-caption` etc. set the font size and leave the line height inherited. That's exactly what `text-[length:…]` does today, so the components' swap is a no-op. `text-body` keeps its own line height (`leading.base`) as before. In the v3 preset the new sizes are plain strings (size only) for the same reason.

### 3. A three-step letter-spacing scale

Today's values and where they go:

| Today | Becomes | Moves by |
|---|---|---|
| −0.025em | `tracking-heading` (−0.02em) | +0.005em |
| −0.02em | `tracking-heading` | none |
| −0.01em | `tracking-heading` | −0.01em |
| −0.003em | none (`tracking-normal`, 0) | +0.003em |
| 0.02em | `tracking-label` (0.04em) | +0.02em |
| 0.04em | `tracking-label` | none |
| 0.05em | `tracking-caps` (0.06em) | +0.01em |
| 0.06em | `tracking-caps` | none |
| 0.08em | `tracking-caps` | −0.02em |

The largest move is 0.02em, about a quarter of a pixel per letter at 11–13px. Three steps cover the three uses: tight headings, labels, uppercase.

Names are by purpose and avoid Tailwind's stock `tracking-tight|wide|wider|widest`, which keep their values (same reasoning as Decision 1). The values are new primitives `size.tracking.tight|wide|caps`, aliased by the roles, so a theme could change a role without touching another.

### 4. The components switch, guarded by a test

The swaps:
- `text-[length:var(--wm-size-text-xs)]` → `text-caption`
- `-sm` → `text-small`
- `-lg` → `text-title`
- `-2xl` → `text-page-title`
- `tracking-[0.06em]` (table heading rows, the selection sum) → `tracking-caps`
- `tracking-[0.05em]` (PanelTitle) → `tracking-caps`

Sizes are identical, since each utility resolves to the same variable as before. PanelTitle's spacing moves 0.05 → 0.06em: it's the one component outside the 0.06em uppercase style. Keeping it at 0.05em would need a fourth step for one component.

`leading-[27px]` in EditableCell is a row's height minus its edge, not a type value. It stays and is out of scope.

`test/rules.test.ts` gains two forbidden patterns, `text-[length:` and `tracking-[`, so components can't drift back. Because the Figma variant check reads `variants.json`, the swap shows up there only as changed class strings, not changed props.

### 5. Figma and Storybook

- **Figma:** each theme collection gains the ten roles as variables. Text roles alias `size/text/*` and are scoped to font size. Tracking roles alias the new `size/tracking/*` primitives (in percent: −2%, 4%, 6%) but have no scope: Figma binds a number variable to letter spacing in pixels, so binding 6 would give 6px, not 6%. They are kept for reference, like the font stacks.
- **Figma text styles** are renamed by role instead of primitive (`Sans/Caption/Regular` for `Sans/xs/Regular`, `Mono/Small/Regular` for `Mono/sm/Regular`, …). Their sizes bind to the role variables; the tracked styles set `tracking/caps`'s 6% directly, unbound. Renaming keeps each style's ID, so instances in files that use the library keep their links.
- **Storybook:** the Type page shows each role with its size, its utility and a sample, then the letter-spacing roles. The Token mapping page lists them like every other role.

## Risks / Trade-offs

- **Two ways to say 12px in pasted code** (`text-xs` from Tailwind, `text-small` from the tokens). That's accepted for compatibility. An app that wants to forbid the stock steps can do it in its own checks.
- **PanelTitle's spacing** is a visible change to a component, so `@ways-means/ui`'s release notes name it. It's a tenth of a pixel per letter.
- **Conflicts with `add-paper-theme`.** Both edit the role list and count, so the second to be archived rebases (see proposal → Impact). The paper theme layers over `means` light, so it inherits the new roles without listing them.

## Open Questions

- Names: `caption`, `small`, `subtitle`, `title`, `heading`, `page-title`, `display`. In particular, is `small` acceptable for 12px figures, or would a purpose name like `figure` be better? Figures already have their own face (`font-mono`), so a size named after them would couple two choices.
- Should the paper theme bring its smaller steps down with its 12px body? Proposed: no. Paper sets only what printed pages need, and decides it in its own change if it does.

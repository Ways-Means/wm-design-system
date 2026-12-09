# Tasks

## 1. Hook

- [x] 1.1 Rewrite `useColumnWidths` in `packages/ui/src/components/table-tools.tsx`: pixel widths, `fill` (default the first widest), `names`, `edge(i)` centred on the edge in the right-hand head, reverse edges right of the fill column, limits that include the current width, `min-width` from the other columns plus the fill column's least
- [x] 1.1b A TableHead with an `aside` keeps its overflow visible (inline style, since The Means' `.ledger.sized th` hides it) and truncates its label; found while checking in The Means
- [x] 1.2 Update `packages/ui/test/types.tsx` for the new options and `edge`; verify `npm test -w @ways-means/ui`

## 2. Storybook

- [x] 2.1 Update the Column widths story and its play test to the spec's scenarios (keys, pointer narrower, wider than the window, no jump) and the Table tools page text; verify the Storybook tests pass

## 3. Check in The Means

- [x] 3.1 In a local worktree of The Means with this build, move Fringes, Globals, Rates and overage items to `names` plus `edge(i)`, and drag columns both ways in Chrome: only the dragged column changes, by the pointer's distance, and grabbing either side of the line works (dragged in overage items and Fringes; Globals and Rates typecheck with the same change but weren't dragged)

## 4. Release

- [x] 4.1 Bump `@ways-means/ui` to 0.18.0 (marked breaking in the changelog/PR) and the lockfile; `npm test` and the Storybook build pass; `openspec validate --all` passes

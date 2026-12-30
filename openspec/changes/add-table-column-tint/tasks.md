# Tasks

## 1. Components

- [x] 1.1 TableHead and TableCell: `tint` prop (CellOptions); sets `--wm-tint` (merged with `sticky`'s style and the app's) and `data-tint`; cell `bg-tint/8`; head the colour at 16% over its fill, a top edge and its label in `foreground`; `focus` and `sticky` win
- [x] 1.2 Tests: a tinted cell and head have the property, `data-tint` and the classes; `focus` keeps `accent` and the head's edge; `sticky` keeps `card`; without `tint` every variant renders exactly as before; the rules test still passes
- [x] 1.3 `variants.json` unchanged (`tint` is a value, not a variant)
- [x] 1.4 A minor changeset for `@ways-means/ui` (no version edit); `npm test` at the root passes

## 2. Storybook

- [x] 2.1 The Tint story: a table of figures with three tinted columns, one `focus`, in Light and Dark
- [x] 2.2 `npm run build -w @ways-means/storybook` passes

## 3. Figma

- [ ] 3.1 Beside Table: an example of a tinted column (sample hue at 8% in cells, 16% and a top edge in the head); the bindings check lists those fills as allowed raw values
- [ ] 3.2 A Changelog line naming the `@ways-means/ui` version at release, then publish the library (by hand)

## 4. Docs

- [x] 4.1 README's runtime colour section: TableHead's and TableCell's `tint`, and tinting a column by passing it to each cell

## 5. The column being edited keeps its colour

- [x] 5.1 A tinted `focus` column: cells `bg-tint/16`; head the colour at 28%, its top edge, and `border-b-2 border-b-primary`; untinted `focus` stays on `accent`
- [x] 5.2 Tests and the Tint story's play function for it; the story's note

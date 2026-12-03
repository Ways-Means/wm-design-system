# Proposal

## Why

Three families of The Means' tables have headings that aren't Table's: History and Past jobs (the-means#64), Petty cash (#67), and now the clashes dialog, which shows the changes two people made to the same things. Each wants the same quieter heading: on the surface the table sits on, at 12px, semibold. History and Petty cash get it from overrides today (`bg-card text-[length:var(--wm-size-text-sm)]` on each TableHead, or `[&_th]:` classes on the Table). A third copy should be a variant instead.

Table's own heading is 11px, medium, on `muted`. That suits a ledger, a dense grid where the head band separates headings from rows. A list or a log reads better without the band.

## What Changes

- **TableHeader `variant`:** `default` (as now) or `quiet`. In `quiet`, its TableHeads are on `card`, at `size.text.sm` (12px), semibold, still `muted-foreground`, with the same `border` rule under them. They still stick to the top. A `focus` head keeps its `accent` look.
- **Storybook:** a Table story "Quiet headings" (a log), with a play test, and an MDX section saying when to use which.

## Capabilities

### Modified Capabilities

- `components`: TableHeader's `quiet` variant.

## Impact

- **Consumers:**
  - **The Means**, in its own PRs: History and Past jobs, Petty cash and `SortTh` drop their heading overrides for `<TableHeader variant="quiet">`, and the clashes dialog moves onto Table with it. Petty cash keeps its own 6px padding.
  - **Storybook:** one new story.
  - **Figma, statusboard and ways-means.co:** none.
- **Visible values:** none for existing uses. The default is unchanged, and The Means' quiet headings already have these values.
- **Version:** `@ways-means/ui` 0.11.1 → 0.12.0, a minor bump for a new variant. `@ways-means/tokens` is unchanged.

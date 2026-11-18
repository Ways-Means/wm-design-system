# Design

## Context

See proposal.md. The values come from a contrast computation over the built
`tokens.json`, using the WCAG relative-luminance formula. Every hex pair in the
list in the spec was checked in each theme appearance. The only failures in
The Means and the board were white on dark `primary` (3.65:1). The site's
failures (`secondary-foreground` on `secondary` 1.83, `accent-foreground` on
`accent` 2.52, and so on) are ways-means.co's own values, kept on purpose since
0.1.0.

## Goals / Non-Goals

**Goals:** every text-on-fill pair the components draw reads at AA in The Means
and the board, and a test keeps it that way.

**Non-Goals:**
- Changing the site theme.
- Non-text contrast (focus rings, borders), which axe checks separately and
  doesn't flag.
- AAA.

## Decisions

**Dark primary is `palette.blue.600`, the light one's blue.** It passes with
white (4.70:1) and needs no new primitive. It also makes "the one blue" the same
colour in both appearances. Rejected options:
- `blue.700` (`#0066cc`, 5.6:1): darker than needed, and heavy on the dark
  background.
- dark text on the bright blue: unlike every other filled control.

`ring` stays `blue.500`. A focus ring is non-text and needs 3:1, which it has.

**`good-wash` as a role, with primitives `green.100` and `green.950`.** It
mirrors `warn-wash` (`amber.100`/`amber.950`) and `destructive-wash`
(`red.100`/`red.950`). The light value is a pale green that `green.700` text
clears at 4.83:1. The dark value is a deep green that `green.400` clears at
7.07:1, and the board's `green.300` at 7.96:1. Board and site inherit it from
the means file they start from.

**The test lives in `packages/tokens/test.mjs`.** It computes contrast from
`tokens.json` for the spec's list of pairs in `means.light`, `means.dark` and
`board.dark`, and names any pair below 4.5:1.

## Risks / Trade-offs

- [The Means' dark buttons look deeper and less "system blue"] → It's the
  colour the light appearance already uses. The dials can try alternatives,
  and any value under 4.5:1 now fails the test.
- [The board's primary changes with it] → The statusboard isn't on the tokens
  yet. The board theme can set its own `primary` when it is.

## Migration Plan

Tokens 0.5.0, published on merge, then Figma. `@ways-means/ui` then requires
`^0.5.0`. The Means sees the dark change when it takes 0.5.0 (with phase C).

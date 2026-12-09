# Spec Delta

## MODIFIED Requirements

### Requirement: Current themes
There SHALL be three themes, and every appearance of each SHALL set `font.sans` to Inter (`typeface.inter`) and `font.mono` to JetBrains Mono (`typeface.jetbrains-mono`):
- `means` (default): The Means, with `light` and `dark`; soft grey surfaces, blue accent (`color.primary` `#0071e3` light, `#0a84ff` dark)
- `board`: the office statusboard, `dark` only; statusboard's cool greys (`color.background` `#0e1013`), radii 6px and 8px, starting from The Means' dark
- `site`: ways-means.co, `light` only; `color.background` `#e4e4e4`, `color.foreground` black, `color.primary` `#ff5f1f` with black text, `color.muted-foreground` `#666666`, `color.accent-foreground` `#999999`, `color.border` and `color.input` `#bbbbbb`, `color.secondary` `#aaaaaa` with `#e4e4e4` text, white cards and popovers, starting from The Means' light

#### Scenario: Site theme accent
- **WHEN** the `site` theme is shown
- **THEN** `--wm-primary` is `#ff5f1f` and `--wm-primary-foreground` is `#000000`

#### Scenario: The Means' typeface
- **WHEN** the `means` theme is shown in either appearance
- **THEN** `--wm-font-sans` starts with Inter and `--wm-font-mono` starts with JetBrains Mono

#### Scenario: One type stack
- **WHEN** any theme is shown in any of its appearances
- **THEN** `--wm-font-sans` starts with Inter and `--wm-font-mono` starts with JetBrains Mono

#### Scenario: Board's sans
- **WHEN** `tokens.json` is read
- **THEN** `font.sans` in `board.dark` aliases `typeface.inter`, not `typeface.helvetica`

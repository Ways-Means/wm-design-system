## MODIFIED Requirements

### Requirement: Current themes
There SHALL be three themes:
- `means` (default): The Means, with `light` and `dark`; Inter (`typeface.inter`) for `font.sans` and the system monospace for `font.mono`, soft grey surfaces, blue accent (`color.primary` `#0071e3` light, `#0a84ff` dark)
- `board`: the office statusboard, `dark` only; statusboard's cool greys (`color.background` `#0e1013`), Helvetica Neue and JetBrains Mono, radii 6px and 8px, starting from The Means' dark
- `site`: ways-means.co, `light` only; `color.background` `#e4e4e4`, `color.foreground` black, `color.primary` `#ff5f1f` with black text, `color.muted-foreground` `#666666`, `color.accent-foreground` `#999999`, `color.border` and `color.input` `#bbbbbb`, `color.secondary` `#aaaaaa` with `#e4e4e4` text, white cards and popovers, `font.sans` Inter, starting from The Means' light

#### Scenario: Site theme accent
- **WHEN** the `site` theme is shown
- **THEN** `--wm-primary` is `#ff5f1f` and `--wm-primary-foreground` is `#000000`

#### Scenario: The Means' typeface
- **WHEN** the `means` theme is shown in either appearance
- **THEN** `--wm-font-sans` starts with Inter and `--wm-font-mono` starts with `ui-monospace`

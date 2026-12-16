# Spec Delta

## MODIFIED Requirements

### Requirement: Current themes
There SHALL be four themes. Every appearance of each SHALL set `font.mono` to JetBrains Mono (`typeface.jetbrains-mono`), and every appearance except `paper.light` SHALL set `font.sans` to Inter (`typeface.inter`):
- `means` (default): `light` and `dark`; soft grey surfaces, blue accent (`color.primary` `#0071e3` light, `#0a84ff` dark)
- `board`: `dark` only; cool greys (`color.background` `#0e1013`), radii 6px and 8px, starting from `means` dark
- `site`: `light` only; `color.background` `#e4e4e4`, `color.foreground` black, `color.primary` `#ff5f1f` with black text, `color.muted-foreground` `#666666`, `color.accent-foreground` `#999999`, `color.border` and `color.input` `#bbbbbb`, `color.secondary` `#aaaaaa` with `#e4e4e4` text, white cards and popovers, starting from `means` light
- `paper`: a printed page shown on screen, `light` only; `color.background` and `color.card` white, `color.foreground`, `color.card-foreground` and `color.border` black, `font.sans` the print stack (`typeface.helvetica-pdf`), `text.base` 12px and `leading.base` 1.25, starting from `means` light

#### Scenario: Site theme accent
- **WHEN** the `site` theme is shown
- **THEN** `--wm-primary` is `#ff5f1f` and `--wm-primary-foreground` is `#000000`

#### Scenario: The Means' typeface
- **WHEN** the `means` theme is shown in either appearance
- **THEN** `--wm-font-sans` starts with Inter and `--wm-font-mono` starts with JetBrains Mono

#### Scenario: One type stack for interfaces
- **WHEN** the `means`, `board` or `site` theme is shown in any of its appearances
- **THEN** `--wm-font-sans` starts with Inter and `--wm-font-mono` starts with JetBrains Mono

#### Scenario: Board's sans
- **WHEN** `tokens.json` is read
- **THEN** `font.sans` in `board.dark` aliases `typeface.inter`, not `typeface.helvetica`

#### Scenario: Paper's type
- **WHEN** the `paper` theme is shown
- **THEN** `--wm-font-sans` starts with `Helvetica,` (not `Helvetica Neue`), `--wm-font-mono` starts with JetBrains Mono, `--wm-text-base` is 12px and `--wm-leading-base` is 1.25

## ADDED Requirements

### Requirement: A printed page inside any theme
`data-wm-theme="paper"` on an element SHALL show that element and its descendants as a white page with black ink, whatever theme and appearance surround it and whatever the device's colour scheme. Roles the paper theme does not set SHALL take their `means` light values, so selection, guides, placeholders and popovers on the page look as they do in `means` light.

#### Scenario: A page in a dark interface
- **WHEN** an element with `data-wm-theme="paper"` is inside `<html data-theme="dark">` on a device set to dark
- **THEN** inside it `--wm-background` is `#ffffff`, `--wm-foreground` is `#000000`, `--wm-border` is `#000000` and `color-scheme` is light

#### Scenario: Utilities on the page
- **WHEN** an element inside the page has `bg-background text-foreground border-border font-sans`
- **THEN** it is white, with black text and rules, set in the print stack

#### Scenario: Selection on the page
- **WHEN** `--wm-ring`, `--wm-primary` and `--wm-accent` are read inside the page
- **THEN** they are `means` light's values (`#0071e3`, `#0071e3`, `#e9f2fd`)

#### Scenario: A popover from the page
- **WHEN** a popover is opened from an element inside the page, and its content, which is portalled out of the page, also carries `data-wm-theme="paper"`
- **THEN** it takes `means` light's `--wm-popover` and `--wm-shadow-popover`, whatever theme and appearance surround the page

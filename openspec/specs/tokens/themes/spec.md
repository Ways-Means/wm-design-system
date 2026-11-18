# tokens/themes Specification

## Purpose

Themes give every role a value for one product, in one or two appearances, and let a page or part of a page choose which theme it shows.

## Requirements

### Requirement: Theme definitions
`src/themes.json` SHALL list each theme with a description and its appearances (`light`, `dark` or both). Each appearance SHALL be built from an ordered list of files under `src/themes/`, where a later file overrides an earlier one, so a theme states only what differs from the theme it starts from. The first theme listed SHALL be the default.

#### Scenario: A theme built on another
- **WHEN** `board.dark` is built from `means/dark.json` then `board/dark.json`
- **THEN** roles board does not set keep The Means' dark values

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

### Requirement: Every role in every appearance
Every role SHALL have a value in every theme appearance, and a theme file SHALL NOT set a token that is neither a primitive nor a role. The build SHALL fail and name each gap otherwise.

#### Scenario: A missing role
- **WHEN** a role is added to `roles.json` but a theme appearance has no value for it
- **THEN** `npm run build` fails and lists that theme appearance and role

### Requirement: Choosing a theme on a page
With `tokens.css` loaded, `means` SHALL apply by default. `data-wm-theme="<theme>"` on `<html>` or any element SHALL switch that element and its descendants to the theme. For a theme with both appearances, the device's colour scheme SHALL choose the appearance unless `data-theme="light"` or `data-theme="dark"` is set on the same element. A theme with one appearance SHALL always show it. Each block SHALL set `color-scheme` to its appearance.

#### Scenario: Light-only theme on a dark device
- **WHEN** `<html data-wm-theme="site" data-theme="dark">` is shown on a device set to dark
- **THEN** `--wm-background` is `#e4e4e4`, `--wm-font-sans` starts with Inter and `color-scheme` is light

#### Scenario: Part of a page
- **WHEN** an element inside a page in The Means' dark appearance has `data-wm-theme="site"`
- **THEN** that element and its children show the site theme

#### Scenario: Forcing dark
- **WHEN** `<html data-theme="dark">` is shown on a device set to light
- **THEN** `--wm-background` is `#111112`

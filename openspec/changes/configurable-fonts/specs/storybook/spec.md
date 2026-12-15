# Spec Delta

## MODIFIED Requirements

### Requirement: Theme and appearance toolbar
The toolbar SHALL offer every theme in `tokens.json` and light/dark, applied to the page as `data-wm-theme` and `data-theme`. A theme with one appearance SHALL show that appearance whatever is chosen. It SHALL also offer fonts: the shipped ones (the default, setting nothing) or the system's, which sets `--wm-custom-font-sans` and `--wm-custom-font-mono` on the page to the system font stacks, as an app's font config would.

#### Scenario: Site theme with dark chosen
- **WHEN** the toolbar is set to `site` and `dark`
- **THEN** the pages show the site theme's light values

#### Scenario: System fonts chosen
- **WHEN** the toolbar's fonts are set to the system's
- **THEN** every component story renders its text in the system sans and its figures in the system monospace, in every theme, and choosing the shipped fonts again returns them to Inter and JetBrains Mono

## ADDED Requirements

### Requirement: Fonts page
Storybook SHALL have a Fonts page on using an app's own fonts: the config, the command, importing its CSS, the variables by hand for a page with no build step, and what to check before switching. It SHALL show a Button and a `Num` in the default theme and in `board` set on an element inside the page, and its story tests SHALL check their computed fonts with the shipped fonts and with the system's.

#### Scenario: The page with the system's fonts
- **WHEN** the Fonts page's story with the system's fonts runs as a test
- **THEN** the Button's font in both themes starts with the system sans and the `Num`'s with `ui-monospace`

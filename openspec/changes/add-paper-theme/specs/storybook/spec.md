# Spec Delta

## ADDED Requirements

### Requirement: A sample printed page
Storybook SHALL have a story showing a sheet of paper drawn with role utilities only: an element with `data-wm-theme="paper"` and `shadow-page`, holding a heading, body text, a printed rule, a placeholder, a highlighted block, a chosen cell and a popover. It SHALL be shown inside whichever theme and appearance the toolbar chooses.

#### Scenario: Paper in a dark interface
- **WHEN** the sample page is opened with the toolbar set to `means` and `dark`
- **THEN** the surrounding canvas is dark and the sheet is white with black ink, set in the print stack

#### Scenario: Paper chosen in the toolbar
- **WHEN** the toolbar is set to `paper` and `dark`
- **THEN** the pages show the paper theme's light values

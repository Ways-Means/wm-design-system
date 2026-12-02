## MODIFIED Requirements

### Requirement: Accessible by default
Interactive components SHALL be keyboard operable and show a visible focus ring on `color.ring`. Field SHALL connect its label, hint and error to its control. Tabs SHALL connect each panel to its trigger, so the panel is labelled by the trigger. The list and a ToggleGroup SHALL each be one Tab stop, with the arrow keys moving within them. A ToggleGroup SHALL take an accessible name (`aria-label` or `aria-labelledby`). A `multiple` ToggleGroup SHALL be a `group`, not a `toolbar`, and a Toggle and its items SHALL expose their state as pressed. A `single` ToggleGroup SHALL be exposed as a radio group whose chosen item is checked. An Alert SHALL be `role="alert"` when its tone is `destructive` or `warn` and `role="status"` otherwise, unless the app passes a `role`. A Toolbar SHALL take an accessible name and be one Tab stop: the left and right arrow keys move through all its buttons and toggle items across its groups, Home and End go to the first and last, and a toggle group inside it SHALL be a `group` rather than a nested `toolbar` or `radiogroup`. Icon-only buttons, icon-only Toggles and icon-only ToolbarButtons SHALL require an accessible name (`aria-label`) in their props type. Every story SHALL pass the axe accessibility checks Storybook runs, in The Means' light and dark appearances. (Other themes keep values their sources chose, such as the site's faint link grey, and are not held to contrast here.)

#### Scenario: Field wiring
- **WHEN** a Field with label "Vendor", hint "As it appears on the invoice" and an error is rendered
- **THEN** the input's accessible name is "Vendor" and its description includes the hint and the error

#### Scenario: Icon button without a name
- **WHEN** an app renders `<Button size="icon">` with no `aria-label`
- **THEN** TypeScript reports an error

#### Scenario: A panel named by its tab
- **WHEN** a Tabs with a "Rates" trigger is showing that trigger's panel
- **THEN** the panel's role is `tabpanel` and its accessible name is "Rates"

#### Scenario: Moving through a toolbar
- **WHEN** focus is on the last item of a Toolbar's first ToolbarToggleGroup and the right arrow is pressed
- **THEN** focus moves to the first item of the next group or button, and one Tab from it leaves the toolbar

#### Scenario: A multiple group is a group
- **WHEN** a `type="multiple"` ToggleGroup named "Text style" is rendered outside a Toolbar
- **THEN** its role is `group` and its name is "Text style", and its items report `aria-pressed`

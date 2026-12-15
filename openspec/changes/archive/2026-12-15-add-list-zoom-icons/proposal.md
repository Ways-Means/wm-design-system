# Proposal

## Why

An app on the system still installs `lucide-react` for four icons `@ways-means/ui` doesn't export: list indent and outdent (for nesting items in a list) and zoom in and out (for a zoomable page view). The rule is that apps take icons only from `@ways-means/ui`, so these go through the package, and the app can drop `lucide-react`.

## What Changes

- **Four new icon exports** from the vendored lucide set (1.75.0, already in the package): `ListIndentDecreaseIcon`, `ListIndentIncreaseIcon`, `ZoomInIcon` and `ZoomOutIcon`. The list in Exported icons grows from fifteen to nineteen.
- **Storybook:** the Icons page reads the package's exports, so it shows the four with no page change. Its requirement no longer states a count.
- **Figma:** `Icon/ListIndentDecrease`, `Icon/ListIndentIncrease`, `Icon/ZoomIn` and `Icon/ZoomOut` on the Icons page, drawn like the others.
- **Tests:** the icon list in `test/icons.test.ts` and the browser build's icon count follow the list.

## Capabilities

### Modified Capabilities

- `icons`: four more exported icons; the Storybook Icons page requirement drops its count.
- `figma`: four more icon components.

## Impact

- **Apps on the package:** four new exports; nothing existing changes. An app using these icons from `lucide-react` can import them from `@ways-means/ui` and remove the dependency.
- **Storybook:** four more icons on the Icons page.
- **Figma:** four new components on the Icons page, and a Changelog line; the library is published again.
- **Visible values:** none.
- **Versions:** `@ways-means/ui` minor (new exports), through a changeset. `@ways-means/tokens` and `@ways-means/mcp` are unchanged.
- **Order:** the icons and figma specs these requirements modify are added by `vendor-icons`, so this change is archived after it.

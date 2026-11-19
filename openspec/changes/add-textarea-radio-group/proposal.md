# Proposal

## Why

Moving The Means' overlays onto `@ways-means/ui` (phase D of
the-means#3) found two controls the package doesn't have yet:
- **Textarea:** the client address in the field editor is several lines. It is a plain `<textarea>` styled with token utilities, copying Input's classes by hand.
- **RadioGroup:** bringing in a Showbiz file ("Open as a new budget" or "Bring into…") and settling each vendor conflict (update, separate, leave) are one-of-several choices. They are native radio buttons, the last raw inputs in those windows.

## What Changes

- **Textarea:**
  - Input's look (bordered with `border-strong`, `card` background, the same focus ring and `aria-invalid` state), several lines tall, resizing vertically only.
  - It takes its id, description and invalid state from a Field, as Input does.
- **RadioGroup and RadioGroupItem** (Radix):
  - One choice of several. The arrow keys move between items and choose; Tab enters and leaves the group as one stop.
  - An item is a circle on `border-strong`. Chosen, it shows a `primary` dot on a `primary` ring.
  - The group is `vertical` (default) or `horizontal`. It is named with `aria-label`, or by a heading through `aria-labelledby`.
  - Each item is labelled by a Label beside it.
- **Label** dims when the control it wraps is disabled, as it already does when the control is beside it. This is a radio item wrapped in its Label.
- **Without Tailwind's preflight** (as in The Means today), Checkbox and RadioGroupItem got the app's `button` padding and stretched into ovals, and a Textarea took the browser's monospace. Now:
  - Checkbox and RadioGroupItem set their padding to zero.
  - The shared control styles set the typeface to `font.sans`, for Input and Textarea alike.
- **Storybook:** a page for each, with play tests:
  - Textarea takes several lines and is described by its Field's hint.
  - RadioGroup chooses with a click and with the arrow keys, and Tab treats it as one stop.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `components`: Textarea and RadioGroup join the components in this version.

## Impact

- **Consumers:**
  - **The Means:** the address field, and the radio buttons in bringing in a Showbiz file and in vendor conflicts, move onto these in its own PR against `staging`, lowering its `check:ui` count of raw inputs.
  - **Storybook:** two new component pages.
  - **Figma, statusboard, ways-means.co:** none.
- **Visible values:** none change; no tokens are added.
- **Version:** `@ways-means/ui` 0.2.2 → 0.3.0 (minor: new components). `@ways-means/tokens` is unchanged.

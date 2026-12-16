# Spec Delta

## ADDED Requirements

### Requirement: Badge's runtime colour drawn as an example
Badge's component set SHALL include an example of `tint`: a sample hue at 16% behind text in `foreground`. Its fill has no variable to bind to, because the colour is set at runtime, so the bindings check SHALL list it as an allowed raw value, with that reason. The Content page's Badge note SHALL say the colour comes from the app at runtime. No variable SHALL be pushed for `--wm-tint`.

#### Scenario: The bindings check
- **WHEN** the bindings check runs over the Content page
- **THEN** Badge's tint example's fill is reported as an allowed raw value, and no other raw fill in the Badge set is

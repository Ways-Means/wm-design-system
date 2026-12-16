# Spec Delta

## ADDED Requirements

### Requirement: Badge's runtime colour drawn as an example
The Content page SHALL show an example of Badge's `tint` beside its component set, in Light and Dark: instances of Badge with a sample hue at 16% behind text in `foreground`. It is not a variant, since `tint` is a value, not a variant property. Its fill has no variable to bind to, because the colour is set at runtime, so the bindings check SHALL list it as an allowed raw value, with that reason. The Content page's Badge note SHALL say the colour comes from the app at runtime. No variable SHALL be pushed for `--wm-tint`.

#### Scenario: The bindings check
- **WHEN** the bindings check runs over the Content page
- **THEN** the tint example's fills are reported as allowed raw values, and no fill in the Badge component set is raw

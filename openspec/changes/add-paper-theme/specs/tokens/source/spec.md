# Spec Delta

## ADDED Requirements

### Requirement: Print primitives
The primitives SHALL include a typeface `typeface.helvetica-pdf` (`Helvetica`, `Arial`, `Liberation Sans`, `sans-serif`: Helvetica as PDF writers set it, with metric-compatible fallbacks, every face a system face) and a line height `size.leading.snug` (1.25), for pages shown as they print. They sit alongside the other primitives and follow the same rules: a typeface primitive names only faces the package ships or that are on the device.

#### Scenario: Helvetica as a PDF sets it
- **WHEN** `typeface.helvetica-pdf` is read from `tokens.json`
- **THEN** it is `Helvetica`, `Arial`, `Liberation Sans`, `sans-serif`, in that order, and does not start with `Helvetica Neue`

#### Scenario: Line heights
- **WHEN** the line-height primitives are read
- **THEN** they are `tight` 1.2, `snug` 1.25 and `normal` 1.4

---
"@ways-means/tokens": minor
---

A colour set at runtime: `theme.css` and the v3 preset define the Tailwind colour `tint` as `var(--wm-tint, var(--wm-muted-foreground))`, so `bg-tint`, `bg-tint/20`, `border-tint`, `text-tint` and the other colour utilities read a colour an element sets inline as `--wm-tint` (a label's chosen colour, an external source's colour). It is an input, not a role: no theme sets it, and `tokens.json` describes it under `inputs`. Nothing changes until something sets it.

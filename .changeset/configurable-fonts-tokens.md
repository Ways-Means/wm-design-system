---
"@ways-means/tokens": minor
---

Apps can use their own typefaces. Write a typed config with `defineFonts` from `@ways-means/tokens/fonts` (a sans face, a mono face or both, each a family with its font files or the CSS variable a font loader gives it), and run `wm-fonts` to write its `@font-face` rules and the variables `--wm-custom-font-sans` and `--wm-custom-font-mono`. The `font.sans` and `font.mono` roles take those variables in every theme, so the faces reach Tailwind's `font-sans`/`font-mono` and every component. With nothing set, the fonts are Inter and JetBrains Mono as before. `tokens.json` gives each role's custom variable as `custom`.

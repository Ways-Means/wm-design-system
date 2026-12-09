Inter 4.1 by Rasmus Andersson and the Inter Project Authors, from
https://github.com/rsms/inter (tag v4.1, `docs/font-files/`), under the SIL
Open Font License 1.1 (`Inter-OFL.txt`). The variable fonts cover weights
100–900.

JetBrains Mono by JetBrains and the JetBrains Mono Project Authors, from
https://github.com/JetBrains/JetBrainsMono (commit `02bb50b`,
`fonts/webfonts/JetBrainsMono[wght].woff2` and `JetBrainsMono-Italic[wght].woff2`,
renamed without the brackets), under the SIL Open Font License 1.1
(`JetBrainsMono-OFL.txt`). The variable fonts cover weights 100–800.

The package is public, so only fonts whose licence lets anyone pass them on
belong here.

`npm run build` copies the fonts and licences in this folder to `dist/fonts/`
and writes `dist/fonts.css`. To update a face, replace its files from a new
release and change the version or commit here and in `build.mjs`.

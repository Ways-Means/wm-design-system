// Configs TypeScript must reject; fonts.test.mts checks this compiles with no
// unused @ts-expect-error.
import { defineFonts } from "@ways-means/tokens/fonts";

defineFonts({ sans: { family: "Test Sans", faces: [{ src: "./a.woff2", weight: "100 900", style: "italic" }] } });
defineFonts({ mono: { variable: "--font-mono", fallback: ["monospace"] } });

// @ts-expect-error neither face
defineFonts({});
// @ts-expect-error family and variable
defineFonts({ sans: { family: "Test Sans", variable: "--font-sans" } });
// @ts-expect-error a face with neither
defineFonts({ sans: { fallback: ["sans-serif"] } });
// @ts-expect-error an unknown key
defineFonts({ sans: { family: "Test Sans", size: 13 } });
// @ts-expect-error a variable that isn't a custom property
defineFonts({ mono: { variable: "font-mono" } });
// @ts-expect-error a style that isn't normal or italic
defineFonts({ sans: { family: "Test Sans", faces: [{ src: "./a.woff2", style: "bold" }] } });
// @ts-expect-error files with a variable
defineFonts({ sans: { variable: "--font-sans", faces: [{ src: "./a.woff2" }] } });

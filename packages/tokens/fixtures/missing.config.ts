// A config naming a font file that doesn't exist (fonts.test.mts).
import { defineFonts } from "@ways-means/tokens/fonts";

export default defineFonts({ sans: { family: "Test Sans", faces: [{ src: "./fonts/missing.woff2" }] } });

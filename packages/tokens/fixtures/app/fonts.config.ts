// An app's font config, as wm-fonts reads it (fonts.test.mts).
import { defineFonts } from "@ways-means/tokens/fonts";

export default defineFonts({
  sans: {
    family: "Test Sans",
    faces: [
      { src: "./fonts/face.woff2", weight: "100 900" },
      { src: "./fonts/face-italic.woff2", weight: "100 900", style: "italic" },
    ],
  },
  mono: { variable: "--font-test-mono" },
});
